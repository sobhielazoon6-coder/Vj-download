'use strict';
/* vj_v9 — حفظ المشروع كاملًا في ملف داخل مجلد البرنامج، وتشغيل ملفات المستخدم بعد إعادة الفتح.
   - المشروع يُحفظ في vj_project.json (مع نسخة احتياطية) فيبقى بعد التحديث أو الإغلاق المفاجئ.
   - لا يُقرأ من الحاسوب إلا ملف وسائط أضافه المستخدم بنفسه إلى البرنامج، ويُطلب برقم وليس بمسار. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const P = { dir: '', allow: new Map() };      // id -> مسار الملف
const MEDIA_EXT = /\.(mp4|m4v|mov|webm|mkv|ogv|avi|wmv|mpg|mpeg|mp3|wav|m4a|aac|flac|ogg|oga|opus|wma|png|jpe?g|gif|webp|bmp|svg|avif)$/i;
const TYPES = {
  mp4: 'video/mp4', m4v: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm', mkv: 'video/x-matroska', ogv: 'video/ogg',
  avi: 'video/x-msvideo', wmv: 'video/x-ms-wmv', mpg: 'video/mpeg', mpeg: 'video/mpeg',
  mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', aac: 'audio/aac', flac: 'audio/flac', ogg: 'audio/ogg', oga: 'audio/ogg', opus: 'audio/ogg', wma: 'audio/x-ms-wma',
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', bmp: 'image/bmp', svg: 'image/svg+xml', avif: 'image/avif'
};

function file() { return path.join(P.dir, 'vj_project.json'); }
function idFor(p) { return crypto.createHash('sha1').update(String(p)).digest('hex').slice(0, 20); }

/* ملف أضافه المستخدم: نحفظ مساره ونعطيه رقمًا */
function allow(p) {
  try {
    p = String(p || '');
    if (!p || !path.isAbsolute(p) || !MEDIA_EXT.test(p)) return '';
    const st = fs.statSync(p);
    if (!st.isFile()) return '';
    const id = idFor(p);
    P.allow.set(id, p);
    return id;
  } catch (e) { return ''; }
}
function exists(p) { try { return fs.statSync(String(p)).isFile(); } catch (e) { return false; } }

function load() {
  for (const f of [file(), file() + '.bak']) {
    try {
      const data = JSON.parse(fs.readFileSync(f, 'utf8'));
      if (!data || typeof data !== 'object') continue;
      // كل ملف في المشروع المحفوظ مسموح بقراءته من جديد
      for (const c of Array.isArray(data.clips) ? data.clips : []) {
        if (c && typeof c.path === 'string') {
          const id = allow(c.path);
          c.mid = id;
          c.missing = !id;
        }
      }
      return data;
    } catch (e) { /* نجرب النسخة الاحتياطية */ }
  }
  return null;
}

let lastText = '';
function save(text) {
  try {
    text = String(text || '');
    if (!text || text === lastText || text.length > 20 * 1024 * 1024) return true;
    JSON.parse(text);  // لا نحفظ نصًا معطوبًا
    fs.mkdirSync(P.dir, { recursive: true });
    const f = file(), tmp = f + '.tmp';
    fs.writeFileSync(tmp, text);
    if (fs.existsSync(f)) { try { fs.copyFileSync(f, f + '.bak'); } catch (e) { /* لا شيء */ } }
    fs.renameSync(tmp, f);
    lastText = text;
    return true;
  } catch (e) { return false; }
}

function serve(id, request) {
  const p = P.allow.get(String(id || ''));
  if (!p) return new Response('forbidden', { status: 403 });
  let st;
  try { st = fs.statSync(p); } catch (e) { return new Response('not found', { status: 404 }); }
  const ext = (path.extname(p).slice(1) || '').toLowerCase();
  const type = TYPES[ext] || 'application/octet-stream';
  const { Readable } = require('stream');
  const range = request.headers.get('range');
  if (range) {
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    let start = m && m[1] ? parseInt(m[1], 10) : 0;
    let end = m && m[2] ? parseInt(m[2], 10) : st.size - 1;
    if (m && !m[1] && m[2]) { start = Math.max(0, st.size - parseInt(m[2], 10)); end = st.size - 1; }
    end = Math.min(end, st.size - 1);
    if (start > end || start >= st.size) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + st.size } });
    return new Response(Readable.toWeb(fs.createReadStream(p, { start, end })), {
      status: 206,
      headers: { 'Content-Type': type, 'Content-Length': String(end - start + 1), 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Accept-Ranges': 'bytes' }
    });
  }
  return new Response(Readable.toWeb(fs.createReadStream(p)), {
    status: 200, headers: { 'Content-Type': type, 'Content-Length': String(st.size), 'Accept-Ranges': 'bytes' }
  });
}

module.exports = { P, allow, exists, load, save, serve };
