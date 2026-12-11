'use strict';
/* vj_v6 — خادم التحكم عن بعد داخل البرنامج
   - HTTP: صفحة لوحة التحكم للمتصفح، وواجهة REST للعمليات البسيطة.
   - WebSocket على /ws: التحكم اللحظي والحالة والمعاينة.
   - يعمل بلا إنترنت ولا خادم خارجي. الإنترنت اختياري (tunnel.js). */
const http = require('http');
const os = require('os');
const fs = require('fs');
const path = require('path');
const dgram = require('dgram');
const crypto = require('crypto');
const { WebSocketServer, WebSocket } = require('ws');
const P = require('./protocol');
const DEV = require('./devices');
const MDNS = require('./mdns');

const PHONE_DIR = path.join(__dirname, '..', 'phone');
const BASE_PORT = 8790;
const DISCOVERY_PORT = 8791;
const HEARTBEAT_MS = 5000;
const DEAD_MS = 15000;
const AUTH_TIMEOUT_MS = 10000;
const DEDUP_MS = 10 * 60 * 1000;
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon'
};

const S = {
  http: null, wss: null, port: 0, userData: '', serverId: '', name: os.hostname(),
  exec: null,                 // (cmd, params, device) => Promise<{ok, error?}> ينفّذها محرك البرنامج
  notify: null,               // (event, data) => إشعار واجهة البرنامج
  sessions: new Set(),        // جلسات WebSocket المصادق عليها
  stateJson: '{}', stateSeq: 0, frame: null, thumbs: new Map(),
  dedup: new Map(),           // deviceId -> Map(id -> {t, res})
  beacon: null, beaconTimer: null, hbTimer: null,
  lock: null,                 // {id, name, role, t}: الجهاز الذي يملك قفل الأوامر
  log: null
};

/* ===================== أدوات ===================== */
function lanAddresses() {
  const out = [];
  const ifs = os.networkInterfaces();
  for (const name of Object.keys(ifs)) {
    for (const a of ifs[name] || []) {
      if (a.family !== 'IPv4' && a.family !== 4) continue;
      if (a.internal || /^169\.254\./.test(a.address)) continue;
      out.push({ name, address: a.address, netmask: a.netmask, hotspot: a.address === '192.168.137.1' });
    }
  }
  const rank = (ip) => (/^192\.168\./.test(ip) ? 3 : /^10\./.test(ip) ? 2 : /^172\./.test(ip) ? 1 : 0);
  out.sort((x, y) => (y.hotspot - x.hotspot) || (rank(y.address) - rank(x.address)));
  return out;
}
function broadcastOf(a) {
  const ip = a.address.split('.').map(Number), m = a.netmask.split('.').map(Number);
  return ip.map((v, i) => (v & m[i]) | (~m[i] & 255)).join('.');
}
function ipOf(req) { return String(req.socket.remoteAddress || '').replace(/^::ffff:/, ''); }
function sendJson(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}
function serverId() {
  if (S.serverId) return S.serverId;
  const f = path.join(S.userData || os.tmpdir(), 'vj_remote_id.txt');
  try { S.serverId = fs.readFileSync(f, 'utf8').trim(); } catch (e) { /* أول مرة */ }
  if (!/^[a-f0-9]{16}$/.test(S.serverId)) { S.serverId = crypto.randomBytes(8).toString('hex'); try { fs.writeFileSync(f, S.serverId); } catch (e) { /* لا شيء */ } }
  return S.serverId;
}

/* ===================== سجل الأوامر المهمة ===================== */
function logLine(kind, dev, detail) {
  if (!S.userData) return;
  const f = path.join(S.userData, 'vj_remote_log.txt');
  const line = new Date().toISOString() + '\t' + kind + '\t' + (dev ? dev.name + ' (' + dev.id + ', ' + dev.role + ')' : '-') + '\t' + (detail || '') + '\n';
  try {
    try { if (fs.statSync(f).size > 1024 * 1024) fs.renameSync(f, f + '.old'); } catch (e) { /* لا يوجد بعد */ }
    fs.appendFileSync(f, line);
  } catch (e) { /* لا شيء */ }
}

/* ===================== تنفيذ الأوامر مع منع التكرار ===================== */
function dedupMap(devId) {
  let m = S.dedup.get(devId);
  if (!m) { m = new Map(); S.dedup.set(devId, m); }
  const t = Date.now();
  if (m.size > 300) for (const [k, v] of m) if (t - v.t > DEDUP_MS || m.size > 500) m.delete(k);
  return m;
}
async function runCommand(dev, id, name, params) {
  if (typeof id !== 'string' || id.length < 4 || id.length > 64) return { ok: false, error: 'bad_id' };
  const m = dedupMap(dev.id);
  const seen = m.get(id);
  if (seen) {
    // نفس الأمر وصل مرة ثانية (إعادة إرسال بعد انقطاع): لا ننفّذه مرة أخرى
    return seen.res ? Object.assign({ dup: true }, seen.res) : seen.wait.then((r) => Object.assign({ dup: true }, r));
  }
  const chk = P.checkCommand(name, params || {}, dev.role);
  if (!chk.error && S.lock && S.lock.id !== dev.id && dev.role !== 'owner' && name !== 'control.lock') chk.error = 'locked_by_other';
  if (chk.error) { const r = { ok: false, error: chk.error }; m.set(id, { t: Date.now(), res: r }); return r; }
  let resolve;
  const entry = { t: Date.now(), res: null, wait: new Promise((r) => { resolve = r; }) };
  m.set(id, entry);
  let res;
  try {
    if (chk.def.local) res = localCommand(dev, name, params);
    else if (S.exec) res = await Promise.race([S.exec(name, params, dev), new Promise((r) => setTimeout(() => r({ ok: false, error: 'timeout' }), 4000))]);
    else res = { ok: false, error: 'not_ready' };
  } catch (e) { res = { ok: false, error: 'exec_error' }; }
  res = { ok: !!(res && res.ok), error: res && res.error ? String(res.error) : undefined, data: res && res.data };
  entry.res = res; resolve(res);
  if (chk.danger || chk.def.local) logLine('cmd', dev, name + ' ' + JSON.stringify(params || {}) + ' => ' + (res.ok ? 'ok' : res.error));
  return res;
}
function localCommand(dev, name, p) {
  if (name === 'devices.list') return { ok: true, data: devList() };
  if (name === 'devices.revoke') { if (p.id === dev.id) return { ok: false, error: 'self' }; const ok = DEV.revoke(p.id); if (ok) kickDevice(p.id, 'revoked'); devicesChanged(); return { ok }; }
  if (name === 'devices.role') { if (p.id === dev.id) return { ok: false, error: 'self' }; const ok = DEV.setRole(p.id, p.role); if (ok) kickDevice(p.id, 'role_changed'); devicesChanged(); return { ok }; }
  if (name === 'control.lock') {
    if (p.on) {
      if (S.lock && S.lock.id !== dev.id && dev.role !== 'owner') return { ok: false, error: 'locked_by_other' };
      setLock({ id: dev.id, name: dev.name, role: dev.role, t: Date.now() }, dev);
    } else {
      if (S.lock && S.lock.id !== dev.id && dev.role !== 'owner') return { ok: false, error: 'locked_by_other' };
      setLock(null, dev);
    }
    return { ok: true, data: srvInfo() };
  }
  if (name === 'devices.disconnectAll') { setTimeout(() => disconnectAll(dev.id), 50); return { ok: true }; }
  return { ok: false, error: 'unknown_command' };
}

/* ===================== قفل الأوامر ===================== */
function srvInfo() { return { lock: S.lock ? { id: S.lock.id, name: S.lock.name, role: S.lock.role } : null }; }
function setLock(v, by) {
  const before = JSON.stringify(S.lock && S.lock.id);
  S.lock = v;
  if (before === JSON.stringify(S.lock && S.lock.id)) return;
  logLine(v ? 'lock' : 'unlock', by || null, v ? v.name : '');
  rebroadcastState();
  if (S.notify) S.notify('lock', srvInfo().lock);
}
function releaseLock() { setLock(null, null); return { ok: true }; }

/* ===================== HTTP ===================== */
function serveStatic(res, p) {
  if (p === '/' || p === '') p = '/index.html';
  let file;
  try { file = path.normalize(path.join(PHONE_DIR, decodeURIComponent(p))); } catch (e) { res.writeHead(400); res.end(); return; }
  if (!file.startsWith(PHONE_DIR + path.sep)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}
function bearer(req) {
  const h = String(req.headers.authorization || '');
  return h.startsWith('Bearer ') ? h.slice(7).trim() : '';
}
function readBody(req, max) {
  return new Promise((resolve) => {
    let b = '';
    req.on('data', (d) => { b += d; if (b.length > max) { req.destroy(); resolve(null); } });
    req.on('end', () => { try { resolve(JSON.parse(b || '{}')); } catch (e) { resolve(null); } });
    req.on('error', () => resolve(null));
  });
}
function info() {
  return {
    protocol: P.PROTOCOL, version: P.PROTOCOL_VERSION, app: 'vj_v10', name: S.name, id: serverId(),
    port: S.port, ws: '/ws', pairing: !!DEV.pairInfo() && DEV.pairInfo().left > 0
  };
}
async function handleHttp(req, res) {
  let url;
  try { url = new URL(req.url, 'http://x'); } catch (e) { res.writeHead(400); res.end(); return; }
  const p = url.pathname;
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  if (!p.startsWith('/api/')) {
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); res.end(); return; }
    serveStatic(res, p); return;
  }
  const ip = ipOf(req);
  if (p === '/api/v1/info') { sendJson(res, 200, info()); return; }
  if (p === '/api/v1/pair' && req.method === 'POST') {
    const body = await readBody(req, 2048);
    if (!body) { sendJson(res, 400, { error: 'bad_json' }); return; }
    const r = DEV.pairWith(body.code, body.name, ip);
    if (r.error) { logLine('pair_fail', null, ip + ' ' + r.error); sendJson(res, r.error === 'locked' ? 429 : 401, { error: r.error }); return; }
    logLine('paired', r.device, ip + ' http');
    devicesChanged(); pairChanged();
    sendJson(res, 200, { token: r.token, device: pubDev(r.device), server: info() });
    return;
  }
  // كل ما بعد هذا يحتاج مفتاح جهاز
  const a = DEV.authToken(bearer(req), ip);
  if (a.error) { sendJson(res, a.error === 'locked' ? 429 : 401, { error: a.error }); return; }
  const dev = a.device;
  if (p === '/api/v1/state') { res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(S.stateJson); return; }
  if (p === '/api/v1/server') { sendJson(res, 200, srvInfo()); return; }
  if (p === '/api/v1/frame') {
    if (!S.frame) { res.writeHead(204); res.end(); return; }
    res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'no-store' }); res.end(S.frame); return;
  }
  if (p.startsWith('/api/v1/thumb/')) {
    const b = S.thumbs.get(p.slice(14));
    if (!b) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=3600' }); res.end(b); return;
  }
  if (p === '/api/v1/cmd' && req.method === 'POST') {
    const body = await readBody(req, 8192);
    if (!body) { sendJson(res, 400, { error: 'bad_json' }); return; }
    const r = await runCommand(dev, body.id, body.cmd, body.params);
    sendJson(res, 200, Object.assign({ id: body.id }, r));
    return;
  }
  sendJson(res, 404, { error: 'not_found' });
}

/* ===================== WebSocket ===================== */
function pubDev(d) { return { id: d.id, name: d.name, role: d.role }; }
function wsSend(ws, obj) { if (ws.readyState === WebSocket.OPEN) { try { ws.send(typeof obj === 'string' ? obj : JSON.stringify(obj)); } catch (e) { /* أُغلق */ } } }
function onConnection(ws, req) {
  const sess = { ws, ip: ipOf(req), dev: null, pv: false, lastSeen: Date.now(), client: {}, sentThumbs: new Set() };
  const authTimer = setTimeout(() => { if (!sess.dev) { wsSend(ws, { type: 'error', error: 'auth_timeout' }); ws.close(4001, 'auth_timeout'); } }, AUTH_TIMEOUT_MS);
  ws.on('pong', () => { sess.lastSeen = Date.now(); });
  ws.on('message', async (raw, isBinary) => {
    sess.lastSeen = Date.now();
    if (isBinary) return;
    let m; try { m = JSON.parse(String(raw)); } catch (e) { wsSend(ws, { type: 'error', error: 'bad_json' }); return; }
    if (!m || typeof m.type !== 'string') return;
    if (m.type === 'ping') { wsSend(ws, { type: 'pong', t: m.t }); return; }
    if (!sess.dev) {
      if (m.type === 'hello') { sess.client = { name: String(m.client && m.client.name || '').slice(0, 40), platform: String(m.client && m.client.platform || '').slice(0, 20) }; wsSend(ws, { type: 'hello', server: info() }); return; }
      let r;
      if (m.type === 'pair') r = DEV.pairWith(m.code, m.name || sess.client.name, sess.ip);
      else if (m.type === 'auth') r = DEV.authToken(m.token, sess.ip);
      else { wsSend(ws, { type: 'error', error: 'auth_required' }); return; }
      if (r.error) {
        logLine(m.type + '_fail', null, sess.ip + ' ' + r.error);
        wsSend(ws, { type: 'auth_failed', error: r.error });
        ws.close(4003, r.error); return;
      }
      clearTimeout(authTimer);
      sess.dev = r.device;
      S.sessions.add(sess);
      if (m.type === 'pair') { logLine('paired', r.device, sess.ip + ' ws'); devicesChanged(); pairChanged(); } else logLine('connected', r.device, sess.ip);
      wsSend(ws, {
        type: 'welcome', protocol: P.PROTOCOL, version: P.PROTOCOL_VERSION, server: info(), device: pubDev(r.device),
        token: m.type === 'pair' ? r.token : undefined, allowed: P.allowedCommands(r.device.role), danger: P.dangerList(), heartbeat: HEARTBEAT_MS
      });
      sendThumbsTo(sess);
      wsSend(ws, stateMsg());
      if (P.roleRank(r.device.role) >= P.roleRank('owner')) wsSend(ws, { type: 'devices', list: devList() });
      clientsChanged();
      return;
    }
    if (m.type === 'cmd') {
      const res = await runCommand(sess.dev, m.id, m.cmd, m.params);
      wsSend(ws, Object.assign({ type: 'ack', id: m.id }, res));
      return;
    }
    if (m.type === 'sub') { sess.pv = !!m.preview; clientsChanged(); return; }
    wsSend(ws, { type: 'error', error: 'unknown_type' });
  });
  ws.on('close', () => {
    clearTimeout(authTimer);
    if (S.sessions.delete(sess)) {
      logLine('disconnected', sess.dev, sess.ip); clientsChanged();
      // الجهاز الذي يملك القفل خرج نهائيًا: يُفتح القفل حتى لا يبقى البرنامج مقفلًا
      if (S.lock && S.lock.id === sess.dev.id && !Array.from(S.sessions).some((x) => x.dev.id === sess.dev.id)) setLock(null, sess.dev);
    }
  });
  ws.on('error', () => { /* يُغلق تلقائيًا */ });
}
function heartbeat() {
  const t = Date.now();
  if (!S.wss) return;
  for (const ws of S.wss.clients) {
    const sess = Array.from(S.sessions).find((s) => s.ws === ws);
    if (sess && t - sess.lastSeen > DEAD_MS) { ws.terminate(); continue; }
    try { ws.ping(); } catch (e) { /* لا شيء */ }
  }
}
function kickDevice(id, reason) {
  for (const s of Array.from(S.sessions)) if (s.dev.id === id) { wsSend(s.ws, { type: 'bye', reason }); s.ws.close(4004, reason); }
}
// v8: هاتف المسؤول (owner) لا يُفصل أبدًا بزر «فصل الكل»؛ يُلغى وصوله فقط بإلغاء صريح من قائمة الأجهزة
function disconnectAll(exceptId) {
  for (const s of Array.from(S.sessions)) if (s.dev.id !== exceptId && s.dev.role !== 'owner') { wsSend(s.ws, { type: 'bye', reason: 'disconnect_all' }); s.ws.close(4005, 'disconnect_all'); }
  logLine('disconnect_all', null, '');
}
function clientsChanged() {
  const ol = devList();
  for (const s of S.sessions) if (s.dev.role === 'owner') wsSend(s.ws, { type: 'devices', list: ol });
  if (!S.notify) return;
  const list = Array.from(S.sessions).map((s) => ({ id: s.dev.id, name: s.dev.name, role: s.dev.role, ip: s.ip, pv: s.pv }));
  S.notify('clients', { n: list.length, preview: list.filter((c) => c.pv).length, list });
}
/* أوامر الأجهزة من نافذة البرنامج نفسه (تُسجَّل في سجل الأوامر) */
function revokeDevice(id) { const ok = DEV.revoke(id); if (ok) { kickDevice(id, 'revoked'); logLine('revoke', null, id + ' (from laptop)'); } devicesChanged(); return { ok }; }
function forgetDevice(id) { kickDevice(id, 'revoked'); const ok = DEV.remove(id); logLine('forget', null, id + ' (from laptop)'); devicesChanged(); return { ok }; }
function setDeviceRole(id, role) { const ok = DEV.setRole(id, role); if (ok) { kickDevice(id, 'role_changed'); logLine('role', null, id + ' -> ' + role + ' (from laptop)'); } devicesChanged(); return { ok }; }
function devList() {
  const on = new Set(Array.from(S.sessions).map((x) => x.dev.id));
  return DEV.publicList().map((d) => Object.assign(d, { online: on.has(d.id) }));
}
function devicesChanged() {
  const list = DEV.publicList();
  const ol = devList();
  for (const s of S.sessions) if (s.dev.role === 'owner') wsSend(s.ws, { type: 'devices', list: ol });
  if (S.notify) S.notify('devices', list);
}
function pairChanged() { if (S.notify) S.notify('pair', DEV.pairInfo()); }

/* ===================== ما يرسله البرنامج للهواتف ===================== */
function stateMsg() { return '{"type":"state","seq":' + S.stateSeq + ',"data":' + S.stateJson + ',"srv":' + JSON.stringify(srvInfo()) + '}'; }
function rebroadcastState() {
  S.stateSeq++;
  const msg = stateMsg();
  for (const s of S.sessions) wsSend(s.ws, msg);
}
function pushState(jsonText) {
  if (typeof jsonText !== 'string' || jsonText === S.stateJson) return;
  S.stateJson = jsonText;
  rebroadcastState();
}
function pushFrame(dataUrl) {
  if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/jpeg;base64,')) return;
  const b64 = dataUrl.slice(23);
  S.frame = Buffer.from(b64, 'base64');
  const msg = '{"type":"frame","data":"' + b64 + '"}';
  for (const s of S.sessions) if (s.pv && s.ws.bufferedAmount < 512 * 1024) wsSend(s.ws, msg);
}
function sendThumbsTo(sess) {
  const map = {};
  let any = false;
  for (const [k, v] of S.thumbs) if (!sess.sentThumbs.has(k)) { map[k] = v.toString('base64'); sess.sentThumbs.add(k); any = true; }
  if (any) wsSend(sess.ws, { type: 'thumbs', map });
}
function pushThumbs(map) {
  if (!map || typeof map !== 'object') return;
  for (const k of Object.keys(map)) {
    const v = map[k];
    if (v === null) { S.thumbs.delete(k); continue; }
    if (typeof v === 'string' && v.startsWith('data:image/jpeg;base64,')) S.thumbs.set(k, Buffer.from(v.slice(23), 'base64'));
  }
  for (const s of S.sessions) sendThumbsTo(s);
}

/* ===================== الاكتشاف التلقائي على الشبكة ===================== */
function beaconMsg() { return Buffer.from(JSON.stringify({ p: P.PROTOCOL, v: P.PROTOCOL_VERSION, port: S.port, name: S.name, id: serverId() })); }
function startBeacon() {
  stopBeacon();
  try {
    const s = dgram.createSocket({ type: 'udp4', reuseAddr: true });
    s.on('error', () => { /* المنفذ مشغول: الاكتشاف غير متاح، والاتصال بالرمز أو العنوان يعمل */ });
    s.on('message', (msg, rinfo) => { if (msg.toString() === 'VJREMOTE?') s.send(beaconMsg(), rinfo.port, rinfo.address, () => {}); });
    s.bind(DISCOVERY_PORT, '0.0.0.0', () => { try { s.setBroadcast(true); } catch (e) { /* لا شيء */ } });
    S.beacon = s;
    S.beaconTimer = setInterval(() => {
      MDNS.updateAddrs(lanAddresses().map((a) => a.address));
      for (const a of lanAddresses()) { try { s.send(beaconMsg(), DISCOVERY_PORT, broadcastOf(a), () => {}); } catch (e) { /* لا شيء */ } }
    }, 2000);
  } catch (e) { /* لا شيء */ }
}
function stopBeacon() {
  if (S.beaconTimer) { clearInterval(S.beaconTimer); S.beaconTimer = null; }
  if (S.beacon) { try { S.beacon.close(); } catch (e) { /* لا شيء */ } S.beacon = null; }
}

/* ===================== تشغيل وإيقاف ===================== */
function listenOn(port) {
  return new Promise((resolve) => {
    const srv = http.createServer((q, r) => { handleHttp(q, r).catch(() => { try { r.writeHead(500); r.end(); } catch (e) { /* لا شيء */ } }); });
    srv.keepAliveTimeout = 65000;
    srv.on('error', (e) => resolve({ ok: false, error: String(e && e.code || e) }));
    srv.listen(port, '0.0.0.0', () => resolve({ ok: true, srv }));
  });
}
async function start() {
  if (S.http) return status();
  DEV.load(S.userData || os.tmpdir());
  let lastErr = '';
  for (let port = BASE_PORT; port < BASE_PORT + 10; port++) {
    if (port === DISCOVERY_PORT) continue;
    const r = await listenOn(port);
    if (r.ok) { S.http = r.srv; S.port = port; break; }
    lastErr = r.error;
  }
  if (!S.http) return { ok: false, error: lastErr || 'listen' };
  S.wss = new WebSocketServer({ server: S.http, path: '/ws', maxPayload: 64 * 1024, perMessageDeflate: false });
  S.wss.on('connection', onConnection);
  S.hbTimer = setInterval(heartbeat, HEARTBEAT_MS);
  if (!DEV.pairInfo() || DEV.pairInfo().left <= 0) DEV.newPairCode('operator');
  startBeacon();
  MDNS.start({ port: S.port, id: serverId(), name: S.name, addrs: lanAddresses().map((a) => a.address) });
  logLine('server_start', null, 'port ' + S.port);
  return status();
}
function stop() {
  stopBeacon();
  MDNS.stop();
  if (S.hbTimer) { clearInterval(S.hbTimer); S.hbTimer = null; }
  for (const s of Array.from(S.sessions)) { wsSend(s.ws, { type: 'bye', reason: 'server_stop' }); try { s.ws.terminate(); } catch (e) { /* لا شيء */ } }
  S.sessions.clear();
  S.lock = null;
  if (S.wss) { try { S.wss.close(); } catch (e) { /* لا شيء */ } S.wss = null; }
  if (S.http) { try { S.http.close(); S.http.closeAllConnections && S.http.closeAllConnections(); } catch (e) { /* لا شيء */ } S.http = null; }
  if (S.port) logLine('server_stop', null, '');
  S.port = 0;
  clientsChanged();
  return { ok: true };
}
function status() {
  return { lock: srvInfo().lock, mdns: MDNS.status(), ok: !!S.http, port: S.port, ips: lanAddresses(), name: S.name, id: serverId(), pair: DEV.pairInfo(), devices: DEV.publicList(), clients: S.sessions.size };
}

module.exports = { S, DEV, start, stop, status, pushState, pushFrame, pushThumbs, disconnectAll, kickDevice, devicesChanged, pairChanged, lanAddresses, runCommand, revokeDevice, forgetDevice, setDeviceRole, releaseLock, srvInfo };
