'use strict';
/* vj_v6 — الوصول عبر الإنترنت (اختياري): نفق Cloudflare المجاني. لا يؤثر على العمل المحلي بلا إنترنت. */
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

/* ===================== الوصول عبر الإنترنت: نفق Cloudflare المجاني ===================== */
const T = { userData: '', port: 0, tunnel: null, tunnelUrl: '', send: null };
function cloudflaredPath() { return path.join(T.userData, 'cloudflared.exe'); }
function download(url, dest, redirects) {
  return new Promise((resolve, reject) => {
    const https = require('https');
    https.get(url, { headers: { 'User-Agent': 'vj_v10' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && (redirects || 0) < 6) {
        res.resume();
        download(new URL(res.headers.location, url).toString(), dest, (redirects || 0) + 1).then(resolve, reject);
        return;
      }
      if (res.statusCode !== 200) { res.resume(); reject(new Error('HTTP ' + res.statusCode)); return; }
      const tmp = dest + '.part';
      const f = fs.createWriteStream(tmp);
      res.pipe(f);
      f.on('finish', () => f.close(() => { fs.rename(tmp, dest, (e) => (e ? reject(e) : resolve())); }));
      f.on('error', reject);
    }).on('error', reject);
  });
}
async function tunnelStart(onStatus) {
  if (T.tunnelUrl) return { ok: true, url: T.tunnelUrl };
  if (!T.port) return { ok: false, error: 'server' };
  if (process.platform !== 'win32') return { ok: false, error: 'notwindows' };
  const exe = cloudflaredPath();
  if (!fs.existsSync(exe) || fs.statSync(exe).size < 1e6) {
    if (onStatus) onStatus('downloading');
    try { await download('https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe', exe); }
    catch (e) { return { ok: false, error: 'download: ' + (e && e.message || e) }; }
  }
  if (onStatus) onStatus('starting');
  return new Promise((resolve) => {
    let done = false;
    const proc = spawn(exe, ['tunnel', '--no-autoupdate', '--url', 'http://127.0.0.1:' + T.port], { windowsHide: true });
    T.tunnel = proc;
    const timer = setTimeout(() => { if (!done) { done = true; tunnelStop(); resolve({ ok: false, error: 'timeout' }); } }, 45000);
    const scan = (d) => {
      const m = String(d).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
      if (m && !done) { done = true; clearTimeout(timer); T.tunnelUrl = m[0]; resolve({ ok: true, url: m[0] }); }
    };
    proc.stdout.on('data', scan);
    proc.stderr.on('data', scan);
    proc.on('error', (e) => { if (!done) { done = true; clearTimeout(timer); T.tunnel = null; resolve({ ok: false, error: String(e && e.message || e) }); } });
    proc.on('exit', () => {
      T.tunnel = null; T.tunnelUrl = '';
      if (!done) { done = true; clearTimeout(timer); resolve({ ok: false, error: 'exit' }); }
      if (T.send) T.send('vj:remote-tunnel', { url: '' });
    });
  });
}
function tunnelStop() {
  if (T.tunnel) { try { T.tunnel.kill(); } catch (e) { /* لا شيء */ } }
  T.tunnel = null; T.tunnelUrl = '';
  return { ok: true };
}


module.exports = { T, tunnelStart, tunnelStop };
