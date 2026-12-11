'use strict';
/* vj_v6 — الاكتشاف التلقائي على الشبكة المحلية عبر mDNS / DNS-SD (بدون إنترنت وبدون خادم خارجي)
   - يعلن الخدمة _vjremote._tcp.local واسم الجهاز vj-xxxxxxxx.local
   - تطبيق أندرويد يجد البرنامج بواسطة NsdManager، والمتصفح يفتح http://vj-xxxxxxxx.local:8790
   - إن كان المنفذ 5353 مشغولًا ولا يمكن مشاركته يبقى الاتصال بالرمز أو بالعنوان يعمل كما هو. */
const dgram = require('dgram');

const MCAST = '224.0.0.251';
const PORT = 5353;
const SERVICE = '_vjremote._tcp.local';
const META = '_services._dns-sd._udp.local';
const T_A = 1, T_PTR = 12, T_TXT = 16, T_SRV = 33, T_ANY = 255;
const TTL = 120;

const M = { sock: null, on: false, port: 0, id: '', name: '', addrs: [], host: '', inst: '', annT: 0, err: '', answered: 0 };

function cleanLabel(s) { return String(s || 'vj').replace(/[.\u0000-\u001f]/g, ' ').trim().slice(0, 60) || 'vj'; }
function encName(name) {
  const parts = name.split('.').filter(Boolean);
  const bufs = [];
  for (const p of parts) { const b = Buffer.from(p, 'utf8').subarray(0, 63); bufs.push(Buffer.from([b.length]), b); }
  bufs.push(Buffer.from([0]));
  return Buffer.concat(bufs);
}
/* قراءة اسم مع دعم الضغط (المؤشرات) */
function readName(buf, off) {
  const labels = [];
  let jumped = false, end = off, guard = 0;
  while (guard++ < 128) {
    if (off >= buf.length) throw new Error('short');
    const len = buf[off];
    if (len === 0) { off++; break; }
    if ((len & 0xc0) === 0xc0) {
      if (off + 1 >= buf.length) throw new Error('short');
      const ptr = ((len & 0x3f) << 8) | buf[off + 1];
      if (!jumped) end = off + 2;
      jumped = true; off = ptr; continue;
    }
    if (off + 1 + len > buf.length) throw new Error('short');
    labels.push(buf.toString('utf8', off + 1, off + 1 + len));
    off += 1 + len;
  }
  return { name: labels.join('.'), next: jumped ? end : off };
}
function parseQuery(buf) {
  if (buf.length < 12) return null;
  const id = buf.readUInt16BE(0), flags = buf.readUInt16BE(2), qd = buf.readUInt16BE(4);
  if (flags & 0x8000) return null; // رد وليس سؤالًا
  const qs = [];
  let off = 12;
  for (let i = 0; i < qd && i < 32; i++) {
    const n = readName(buf, off); off = n.next;
    if (off + 4 > buf.length) return null;
    qs.push({ name: n.name.toLowerCase(), type: buf.readUInt16BE(off), qu: !!(buf.readUInt16BE(off + 2) & 0x8000), raw: n.name });
    off += 4;
  }
  return { id, qs };
}
function rr(name, type, ttl, data, flush) {
  const h = Buffer.alloc(10);
  h.writeUInt16BE(type, 0);
  h.writeUInt16BE(flush ? 0x8001 : 0x0001, 2);
  h.writeUInt32BE(ttl, 4);
  h.writeUInt16BE(data.length, 8);
  return Buffer.concat([encName(name), h, data]);
}
function records(ttl) {
  const inst = M.inst + '.' + SERVICE;
  const srv = Buffer.alloc(6); srv.writeUInt16BE(0, 0); srv.writeUInt16BE(0, 2); srv.writeUInt16BE(M.port, 4);
  const txt = Buffer.concat(['v=1', 'p=vjremote', 'path=/ws', 'id=' + M.id].map((s) => { const b = Buffer.from(s); return Buffer.concat([Buffer.from([b.length]), b]); }));
  return {
    metaPtr: rr(META, T_PTR, ttl, encName(SERVICE)),
    ptr: rr(SERVICE, T_PTR, ttl, encName(inst)),
    srv: rr(inst, T_SRV, ttl, Buffer.concat([srv, encName(M.host)]), true),
    txt: rr(inst, T_TXT, ttl, txt, true),
    a: M.addrs.map((ip) => rr(M.host, T_A, ttl, Buffer.from(ip.split('.').map(Number)), true))
  };
}
function packet(id, answers, extra, question) {
  const h = Buffer.alloc(12);
  h.writeUInt16BE(id, 0);
  h.writeUInt16BE(0x8400, 2); // رد موثوق
  h.writeUInt16BE(question ? 1 : 0, 4);
  h.writeUInt16BE(answers.length, 6);
  h.writeUInt16BE(0, 8);
  h.writeUInt16BE(extra.length, 10);
  return Buffer.concat([h, question || Buffer.alloc(0)].concat(answers, extra));
}
function sendMulticast(buf) {
  if (!M.sock) return;
  for (const ip of M.addrs) {
    try { M.sock.setMulticastInterface(ip); M.sock.send(buf, PORT, MCAST, () => {}); } catch (e) { /* واجهة غير صالحة */ }
  }
  if (!M.addrs.length) { try { M.sock.send(buf, PORT, MCAST, () => {}); } catch (e) { /* لا شيء */ } }
}
function answerFor(q) {
  const R = records(TTL);
  const inst = (M.inst + '.' + SERVICE).toLowerCase();
  const all = q.type === T_ANY;
  if (q.name === META && (q.type === T_PTR || all)) return { ans: [R.metaPtr], extra: [] };
  if (q.name === SERVICE && (q.type === T_PTR || all)) return { ans: [R.ptr], extra: [R.srv, R.txt].concat(R.a) };
  if (q.name === inst) {
    if (q.type === T_SRV) return { ans: [R.srv], extra: R.a };
    if (q.type === T_TXT) return { ans: [R.txt], extra: [] };
    if (all) return { ans: [R.srv, R.txt], extra: R.a };
  }
  if (q.name === M.host.toLowerCase() && (q.type === T_A || all)) return { ans: R.a, extra: [] };
  return null;
}
function onMessage(buf, rinfo) {
  let q;
  try { q = parseQuery(buf); } catch (e) { return; }
  if (!q || !q.qs.length) return;
  for (const one of q.qs) {
    const r = answerFor(one);
    if (!r || !r.ans.length) continue;
    M.answered++;
    if (rinfo.port !== PORT) {
      // سؤال عادي من برنامج (Legacy unicast): نرد عليه مباشرة بنفس الرقم ومع السؤال
      const qb = Buffer.alloc(4); qb.writeUInt16BE(one.type, 0); qb.writeUInt16BE(1, 2);
      const pk = packet(q.id, r.ans, r.extra, Buffer.concat([encName(one.raw), qb]));
      try { M.sock.send(pk, rinfo.port, rinfo.address, () => {}); } catch (e) { /* لا شيء */ }
    } else if (one.qu) {
      try { M.sock.send(packet(0, r.ans, r.extra), rinfo.port, rinfo.address, () => {}); } catch (e) { /* لا شيء */ }
    } else sendMulticast(packet(0, r.ans, r.extra));
  }
}
function announce(ttl) {
  const R = records(ttl);
  sendMulticast(packet(0, [R.ptr, R.srv, R.txt].concat(R.a), []));
}
/* opts: {port, id, name, addrs[]} */
function start(opts) {
  stop();
  M.port = opts.port; M.id = String(opts.id || '').slice(0, 16); M.name = opts.name || 'vj';
  M.addrs = (opts.addrs || []).slice(0, 8);
  M.host = 'vj-' + M.id.slice(0, 8) + '.local';
  M.inst = cleanLabel('vj_v10 ' + M.name);
  M.err = '';
  try {
    const s = dgram.createSocket({ type: 'udp4', reuseAddr: true });
    s.on('error', (e) => { M.err = String(e && e.code || e); M.on = false; try { s.close(); } catch (x) { /* لا شيء */ } if (M.sock === s) M.sock = null; });
    s.on('message', onMessage);
    s.bind(PORT, '0.0.0.0', () => {
      try { s.setMulticastTTL(255); s.setMulticastLoopback(true); } catch (e) { /* لا شيء */ }
      let joined = 0;
      for (const ip of M.addrs) { try { s.addMembership(MCAST, ip); joined++; } catch (e) { /* واجهة لا تدعم */ } }
      if (!joined) { try { s.addMembership(MCAST); joined++; } catch (e) { /* لا شيء */ } }
      M.on = joined > 0;
      if (!M.on) M.err = 'no_multicast';
      announce(TTL);
      M.annT = setTimeout(() => announce(TTL), 1000);
    });
    M.sock = s;
  } catch (e) { M.err = String(e && e.message || e); }
}
/* تحديث العناوين عند تغير الشبكة (مثلًا تشغيل الهوت سبوت) */
function updateAddrs(addrs) {
  const next = (addrs || []).slice(0, 8);
  if (!M.sock || JSON.stringify(next) === JSON.stringify(M.addrs)) return;
  for (const ip of next) if (!M.addrs.includes(ip)) { try { M.sock.addMembership(MCAST, ip); } catch (e) { /* لا شيء */ } }
  M.addrs = next;
  announce(TTL);
}
function stop() {
  clearTimeout(M.annT);
  if (M.sock) {
    try { announce(0); } catch (e) { /* لا شيء */ } // وداع: TTL صفر
    const s = M.sock; M.sock = null;
    setTimeout(() => { try { s.close(); } catch (e) { /* لا شيء */ } }, 50);
  }
  M.on = false;
}
function status() { return { on: M.on, host: M.host, service: SERVICE, instance: M.inst, error: M.err, answered: M.answered }; }

module.exports = { start, stop, status, updateAddrs, parseQuery, encName, readName, SERVICE };
