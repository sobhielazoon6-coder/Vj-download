'use strict';
/* vj_v5 — الأجهزة الموثوقة والإقران
   - رمز إقران مؤقت (6 أرقام) يصلح لجهاز واحد فقط وينتهي بعد 5 دقائق.
   - بعد الإقران يأخذ الجهاز مفتاحًا طويلًا خاصًا به. نحفظ بصمته فقط (SHA-256) لا المفتاح نفسه.
   - يمكن إلغاء أي جهاز في أي وقت، فيُرفض مفتاحه فورًا. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { isRole } = require('./protocol');

const D = {
  file: '', list: [],          // { id, name, role, hash, created, lastSeen, revoked }
  pair: null,                  // { code, role, expires }
  pairTtl: 5 * 60 * 1000,
  fails: new Map()             // عنوان -> { n, until }
};

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
const now = () => Date.now();

function load(dir) {
  D.file = path.join(dir, 'vj_remote_devices.json');
  try {
    const j = JSON.parse(fs.readFileSync(D.file, 'utf8'));
    if (Array.isArray(j.devices)) D.list = j.devices.filter((d) => d && typeof d.id === 'string' && typeof d.hash === 'string' && isRole(d.role));
  } catch (e) { D.list = []; }
}
function save() {
  if (!D.file) return;
  try {
    const tmp = D.file + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify({ version: 1, devices: D.list }, null, 1));
    fs.renameSync(tmp, D.file);
  } catch (e) { /* القرص ممتلئ أو محمي: نتابع بالذاكرة */ }
}

/* رمز الإقران */
function newPairCode(role) {
  const r = isRole(role) ? role : 'operator';
  const code = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
  D.pair = { code, role: r, expires: now() + D.pairTtl };
  return pairInfo();
}
function pairInfo() {
  if (!D.pair) return null;
  return { code: D.pair.code, role: D.pair.role, expires: D.pair.expires, left: Math.max(0, D.pair.expires - now()) };
}
function clearPair() { D.pair = null; }

/* محاولات خاطئة: خمس محاولات تقفل العنوان دقيقة */
function locked(ip) { const f = D.fails.get(ip); return !!(f && f.until > now()); }
function fail(ip) {
  const f = D.fails.get(ip);
  const n = (f && f.until && f.until <= now() ? 0 : (f ? f.n : 0)) + 1;
  D.fails.set(ip, { n, until: n >= 5 ? now() + 60000 : 0 });
}
function okIp(ip) { D.fails.delete(ip); }

function cleanName(n) { return String(n || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 40) || 'Phone'; }

/* الإقران: يعيد الجهاز الجديد ومفتاحه (يُرسل مرة واحدة فقط) */
function pairWith(code, name, ip) {
  if (locked(ip)) return { error: 'locked' };
  if (!D.pair || typeof code !== 'string' || !/^\d{6}$/.test(code)) { fail(ip); return { error: 'bad_code' }; }
  if (D.pair.expires < now()) { fail(ip); return { error: 'code_expired' }; }
  const a = Buffer.from(code), b = Buffer.from(D.pair.code);
  if (!crypto.timingSafeEqual(a, b)) { fail(ip); return { error: 'bad_code' }; }
  okIp(ip);
  const token = crypto.randomBytes(32).toString('base64url');
  const dev = { id: crypto.randomBytes(8).toString('hex'), name: cleanName(name), role: D.pair.role, hash: sha(token), created: now(), lastSeen: now(), revoked: false };
  D.list.push(dev);
  // الرمز لجهاز واحد فقط: نصنع رمزًا جديدًا للجهاز التالي
  newPairCode(D.pair.role);
  save();
  return { device: dev, token };
}

/* الدخول بمفتاح جهاز محفوظ */
function authToken(token, ip) {
  if (locked(ip)) return { error: 'locked' };
  if (typeof token !== 'string' || token.length < 20 || token.length > 100) { fail(ip); return { error: 'bad_token' }; }
  const h = sha(token);
  const dev = D.list.find((d) => d.hash === h);
  if (!dev) { fail(ip); return { error: 'bad_token' }; }
  if (dev.revoked) return { error: 'revoked' };
  okIp(ip);
  dev.lastSeen = now();
  return { device: dev };
}
function touch(dev) { dev.lastSeen = now(); }

function revoke(id) {
  const d = D.list.find((x) => x.id === id);
  if (!d) return false;
  d.revoked = true; save();
  return true;
}
function remove(id) {
  const i = D.list.findIndex((x) => x.id === id);
  if (i < 0) return false;
  D.list.splice(i, 1); save();
  return true;
}
function setRole(id, role) {
  const d = D.list.find((x) => x.id === id);
  if (!d || !isRole(role)) return false;
  d.role = role; save();
  return true;
}
function publicList() {
  return D.list.map((d) => ({ id: d.id, name: d.name, role: d.role, created: d.created, lastSeen: d.lastSeen, revoked: d.revoked }));
}

module.exports = { D, load, save, newPairCode, pairInfo, clearPair, pairWith, authToken, touch, revoke, remove, setRole, publicList, locked, fail, okIp };
