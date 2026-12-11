'use strict';
/* vj_v7 — تحويل الفيديو الذي لا يقرؤه المحرك (مثل mov بترميز ProRes أو HAP) إلى صيغة يقرؤها.
   - يعمل على الجهاز فقط، بلا إنترنت، بأداة ffmpeg المرفقة مع البرنامج.
   - الملف الأصلي لا يُلمس أبداً. النسخة المحوّلة تُحفظ في مجلد البرنامج (converted) وتُستعمل مرة أخرى دون تحويل جديد.
   - يُجرّب ترميز بطاقة الرسم أولاً (NVIDIA ثم Intel ثم AMD) لأنه أسرع بكثير، ثم المعالج إن لم تتوفر.
   - لا يقبل إلا ملفات فيديو اختارها المستخدم بنفسه (سحب أو اختيار)، ولا يفتح أي ملف آخر. */
const { spawn } = require('child_process');
const crypto = require('crypto');
const path = require('path');
const fs = require('fs');

const C = { dir: '', bin: null, queue: [], busy: false, child: null, jobs: new Map(), send: () => {} };
const VIDEO_OK = /\.(mov|mp4|m4v|mkv|avi|wmv|mpg|mpeg|webm|ogv|mxf|flv|ts|m2ts|dv|hap)$/i;
const NAME_OK = /^[a-f0-9]{40}\.(mp4|webm)$/;

function exeName() { return process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg'; }
function findFfmpeg() {
  if (C.bin !== null) return C.bin;
  const cands = [];
  if (process.resourcesPath) cands.push(path.join(process.resourcesPath, 'ffmpeg', exeName()));
  cands.push(path.join(__dirname, '..', 'ffmpeg', exeName()));
  for (const p of cands) { try { if (fs.statSync(p).isFile()) { C.bin = p; return p; } } catch (e) { /* ليس هنا */ } }
  C.bin = exeName(); // من مسار النظام إن وُجد (للتجربة على لينكس)
  return C.bin;
}
function hasFfmpeg() {
  return new Promise((resolve) => {
    let done = false;
    try {
      const p = spawn(findFfmpeg(), ['-hide_banner', '-version'], { windowsHide: true });
      p.on('error', () => { if (!done) { done = true; resolve(false); } });
      p.on('close', (code) => { if (!done) { done = true; resolve(code === 0); } });
    } catch (e) { resolve(false); }
  });
}

function keyFor(src) {
  const st = fs.statSync(src);
  return crypto.createHash('sha1').update(path.resolve(src) + '|' + st.size + '|' + Math.floor(st.mtimeMs)).digest('hex');
}
function secs(s) { const m = /(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(s || ''); return m ? (+m[1]) * 3600 + (+m[2]) * 60 + parseFloat(m[3]) : 0; }

function run(args, onLine) {
  return new Promise((resolve) => {
    let err = '';
    let p;
    try { p = spawn(findFfmpeg(), args, { windowsHide: true }); } catch (e) { resolve({ code: -1, err: String(e) }); return; }
    C.child = p;
    p.stderr.on('data', (d) => {
      const s = d.toString();
      err = (err + s).slice(-6000);
      if (onLine) onLine(s);
    });
    p.on('error', (e) => resolve({ code: -1, err: String(e) }));
    p.on('close', (code) => { if (C.child === p) C.child = null; resolve({ code, err }); });
  });
}

async function probe(src) {
  const r = await run(['-hide_banner', '-i', src]);
  const txt = r.err || '';
  const dur = secs((/Duration:\s*([0-9:.]+)/.exec(txt) || [])[1]);
  const vline = (/Stream #[^\n]*Video:[^\n]*/.exec(txt) || [''])[0];
  const audio = /Stream #[^\n]*Audio:/.test(txt);
  const alpha = /yuva|rgba|argb|bgra|abgr|gbrap|ya8|hap_alpha|4444/i.test(vline);
  const wh = /,\s*(\d{2,5})x(\d{2,5})/.exec(vline);
  return { dur, audio, alpha, video: !!vline, w: wh ? +wh[1] : 0, h: wh ? +wh[2] : 0, codec: (/Video:\s*([a-z0-9_]+)/i.exec(vline) || [])[1] || '' };
}

function encoders(info) {
  const big = info.w > 4096 || info.h > 4096; // ترميز البطاقات لـ H.264 يقف عند 4096
  const list = [];
  if (!big) {
    list.push(['h264_nvenc', ['-c:v', 'h264_nvenc', '-preset', 'p5', '-rc', 'vbr', '-cq', '19', '-b:v', '0', '-pix_fmt', 'yuv420p']]);
    list.push(['h264_qsv', ['-c:v', 'h264_qsv', '-global_quality', '20', '-pix_fmt', 'nv12']]);
    list.push(['h264_amf', ['-c:v', 'h264_amf', '-quality', 'quality', '-rc', 'cqp', '-qp_i', '18', '-qp_p', '20', '-pix_fmt', 'nv12']]);
  }
  list.push(['libx264', ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p']]);
  return list;
}

async function convertOne(job) {
  const { src, id } = job;
  const info = await probe(src);
  if (!info.video) return { ok: false, error: 'no_video' };
  const key = keyFor(src);
  const alpha = info.alpha;
  const name = key + (alpha ? '.webm' : '.mp4');
  const out = path.join(C.dir, name);
  try { if (fs.statSync(out).size > 0 && fs.existsSync(out + '.ok')) return { ok: true, name, cached: true }; } catch (e) { /* غير موجود */ }
  fs.mkdirSync(C.dir, { recursive: true });
  const tmp = out + '.part' + (alpha ? '.webm' : '.mp4');
  const common = ['-hide_banner', '-y', '-i', src, '-map', '0:v:0', '-map', '0:a:0?', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', '-g', '30'];
  const audio = info.audio ? (alpha ? ['-c:a', 'libopus', '-b:a', '160k'] : ['-c:a', 'aac', '-b:a', '192k']) : ['-an'];
  const tries = alpha
    ? [['vp9', ['-c:v', 'libvpx-vp9', '-pix_fmt', 'yuva420p', '-b:v', '0', '-crf', '24', '-deadline', 'realtime', '-cpu-used', '8', '-row-mt', '1', '-auto-alt-ref', '0']]]
    : encoders(info);
  let last = '';
  for (const [enc, vargs] of tries) {
    if (job.cancel) return { ok: false, error: 'cancelled' };
    C.send({ id, state: 'run', pct: 0, enc });
    let lastSent = 0;
    const r = await run(common.concat(vargs, audio, alpha ? [] : ['-movflags', '+faststart'], [tmp]), (s) => {
      const m = /time=\s*([0-9:.]+)/.exec(s);
      if (!m || !info.dur) return;
      const pct = Math.max(0, Math.min(99, Math.floor(100 * secs(m[1]) / info.dur)));
      const t = Date.now();
      if (t - lastSent > 400) { lastSent = t; C.send({ id, state: 'run', pct, enc }); }
    });
    if (r.code === 0) {
      try { fs.renameSync(tmp, out); fs.writeFileSync(out + '.ok', enc); } catch (e) { return { ok: false, error: 'write' }; }
      return { ok: true, name, enc };
    }
    try { fs.unlinkSync(tmp); } catch (e) { /* لا شيء */ }
    last = (r.err || '').split('\n').filter((x) => x.trim()).slice(-2).join(' ').slice(0, 160);
  }
  return { ok: false, error: 'encode', detail: last };
}

async function pump() {
  if (C.busy) return;
  const job = C.queue.shift();
  if (!job) return;
  C.busy = true;
  let res;
  try { res = await convertOne(job); } catch (e) { res = { ok: false, error: 'fail', detail: String(e && e.message || e).slice(0, 160) }; }
  C.jobs.delete(job.id);
  C.busy = false;
  job.resolve(res);
  pump();
}

/* طلب تحويل: id يحدده البرنامج، src مسار ملف اختاره المستخدم */
async function request(id, src) {
  if (typeof src !== 'string' || !path.isAbsolute(src) || !VIDEO_OK.test(src)) return { ok: false, error: 'bad_path' };
  try { if (!fs.statSync(src).isFile()) return { ok: false, error: 'bad_path' }; } catch (e) { return { ok: false, error: 'missing' }; }
  if (!(await hasFfmpeg())) return { ok: false, error: 'no_ffmpeg' };
  return new Promise((resolve) => {
    const job = { id: String(id), src, resolve, cancel: false };
    C.jobs.set(job.id, job);
    C.queue.push(job);
    C.send({ id: job.id, state: 'queued', pct: 0 });
    pump();
  });
}
function cancelAll() {
  for (const j of C.queue) j.resolve({ ok: false, error: 'cancelled' });
  C.queue.length = 0;
  for (const j of C.jobs.values()) j.cancel = true;
  if (C.child) { try { C.child.kill(); } catch (e) { /* انتهى */ } }
}

/* تقديم الملف المحوّل للمحرك مع دعم القفز داخل الفيديو (Range) */
function serve(name, request) {
  if (!NAME_OK.test(name)) return new Response('forbidden', { status: 403 });
  const file = path.join(C.dir, name);
  let st;
  try { st = fs.statSync(file); } catch (e) { return new Response('not found', { status: 404 }); }
  const type = name.endsWith('.webm') ? 'video/webm' : 'video/mp4';
  const range = request.headers.get('range');
  const { Readable } = require('stream');
  if (range) {
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    let start = m && m[1] ? parseInt(m[1], 10) : 0;
    let end = m && m[2] ? parseInt(m[2], 10) : st.size - 1;
    if (m && !m[1] && m[2]) { start = Math.max(0, st.size - parseInt(m[2], 10)); end = st.size - 1; }
    end = Math.min(end, st.size - 1);
    if (start > end || start >= st.size) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + st.size } });
    return new Response(Readable.toWeb(fs.createReadStream(file, { start, end })), {
      status: 206,
      headers: { 'Content-Type': type, 'Content-Length': String(end - start + 1), 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Accept-Ranges': 'bytes' }
    });
  }
  return new Response(Readable.toWeb(fs.createReadStream(file)), {
    status: 200, headers: { 'Content-Type': type, 'Content-Length': String(st.size), 'Accept-Ranges': 'bytes' }
  });
}

module.exports = { C, request, cancelAll, serve, hasFfmpeg, probe };
