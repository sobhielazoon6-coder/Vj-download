'use strict';
const { app, BrowserWindow, protocol, net, screen, ipcMain, Menu, shell } = require('electron');
const remote = require('./remote/server');
const { hotspot } = require('./remote/hotspot');
const tunnel = require('./remote/tunnel');
const conv = require('./media/convert');
const project = require('./media/project'); // v9: حفظ المشروع وملفات المستخدم
const capture = require('./media/capture'); // v10: جذب فيديو وصوت من نافذة أو موقع
const path = require('path');
const dgram = require('dgram');
const { pathToFileURL } = require('url');

// ---- أداء: البطاقة الرسومية القوية، وعدم إبطاء النوافذ في الخلفية ----
app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('enable-zero-copy');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('disable-background-timer-throttling');
app.commandLine.appendSwitch('disable-backgrounding-occluded-windows');
app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');

protocol.registerSchemesAsPrivileged([{
  scheme: 'vj',
  privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true }
}]);

const RENDERER_DIR = path.join(__dirname, 'renderer');
let mainWin = null;
const outputTargets = new Map(); // frameName -> { full, bounds }

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWin) {
      if (mainWin.isMinimized()) mainWin.restore();
      mainWin.focus();
    }
  });
  app.whenReady().then(start);
}

function displayList() {
  const primary = screen.getPrimaryDisplay();
  return screen.getAllDisplays().map((d, i) => ({
    id: d.id,
    index: i + 1,
    label: d.label || '',
    width: d.size.width,
    height: d.size.height,
    pixelWidth: Math.round(d.size.width * d.scaleFactor),
    pixelHeight: Math.round(d.size.height * d.scaleFactor),
    scaleFactor: d.scaleFactor,
    primary: d.id === primary.id
  }));
}

/* ===================== Art-Net (DMX عبر الشبكة) ===================== */
let artSock = null;
const artPending = new Map(); // universe -> Buffer(512)
let artTimer = null;
function artnetStop() {
  if (artTimer) { clearInterval(artTimer); artTimer = null; }
  if (artSock) { try { artSock.close(); } catch (e) { /* مغلق */ } artSock = null; }
  artPending.clear();
}
function artnetStart(port) {
  artnetStop();
  return new Promise((resolve) => {
    const sock = dgram.createSocket({ type: 'udp4', reuseAddr: true });
    let settled = false;
    sock.on('error', (err) => {
      if (!settled) { settled = true; resolve({ ok: false, error: String(err && err.code || err) }); }
      try { sock.close(); } catch (e) { /* مغلق */ }
      if (artSock === sock) artSock = null;
    });
    sock.on('message', (msg) => {
      if (msg.length < 18 || msg.toString('latin1', 0, 7) !== 'Art-Net' || msg[7] !== 0) return;
      const op = msg.readUInt16LE(8);
      if (op !== 0x5000) return;
      const uni = ((msg[15] & 0x7f) << 8) | msg[14];
      const len = Math.min(512, msg.readUInt16BE(16), msg.length - 18);
      if (len <= 0) return;
      let buf = artPending.get(uni);
      if (!buf) { buf = Buffer.alloc(512); artPending.set(uni, buf); }
      msg.copy(buf, 0, 18, 18 + len);
      buf.dirty = true;
    });
    sock.bind(port || 6454, '0.0.0.0', () => {
      settled = true;
      artSock = sock;
      artTimer = setInterval(() => {
        if (!mainWin || mainWin.isDestroyed()) return;
        for (const [uni, buf] of artPending) {
          if (!buf.dirty) continue;
          buf.dirty = false;
          mainWin.webContents.send('vj:artnet', uni, Uint8Array.from(buf));
        }
      }, 20);
      resolve({ ok: true });
    });
  });
}

/* v7: البرنامج المثبّت اسمه الثابت «vj» حتى تبقى إعداداته بعد كل تحديث.
   في أول تشغيل ننسخ إعدادات vj_v6 أو vj_v5 (إن وُجدت على الجهاز) فلا يبدأ من الصفر. النسخة القديمة لا تُمس. */
function migrateOld() {
  try {
    const ud = app.getPath('userData');
    if (fs.existsSync(path.join(ud, 'Local Storage'))) return;
    const base = app.getPath('appData');
    for (const old of ['vj_v6', 'vj_v5', 'vj_v4']) {
      const od = path.join(base, old);
      if (!fs.existsSync(path.join(od, 'Local Storage'))) continue;
      fs.mkdirSync(ud, { recursive: true });
      fs.cpSync(path.join(od, 'Local Storage'), path.join(ud, 'Local Storage'), { recursive: true });
      for (const f of fs.readdirSync(od)) if (/^vj_remote_.*\.json$/.test(f)) fs.copyFileSync(path.join(od, f), path.join(ud, f));
      return;
    }
  } catch (e) { /* نبدأ بإعدادات جديدة */ }
}

function start() {
  Menu.setApplicationMenu(null);
  migrateOld();

  protocol.handle('vj', (request) => {
    let p = '/index.html';
    try {
      const u = new URL(request.url);
      p = decodeURIComponent(u.pathname || '/');
    } catch (e) { /* يبقى index.html */ }
    if (p === '/' || p === '') p = '/index.html';
    // v7: الفيديو المحوّل من مجلد البرنامج فقط (لا وصول لأي ملف آخر)
    if (p.startsWith('/__media/')) return conv.serve(p.slice(9), request);
    // v9: ملف أضافه المستخدم بنفسه (برقمه فقط)
    if (p.startsWith('/__file/')) return project.serve(p.slice(8).split('/')[0], request);
    const file = path.normalize(path.join(RENDERER_DIR, p));
    if (!file.startsWith(RENDERER_DIR + path.sep)) {
      return new Response('forbidden', { status: 403 });
    }
    return net.fetch(pathToFileURL(file).toString());
  });

  ipcMain.handle('vj:displays', () => displayList());
  ipcMain.handle('vj:app-version', () => app.getVersion());

  ipcMain.handle('vj:prepare-output', (_e, frameName, displayId) => {
    const all = screen.getAllDisplays();
    const primary = screen.getPrimaryDisplay();
    let d = all.find((x) => x.id === Number(displayId));
    if (!d) d = primary;
    const full = d.id !== primary.id;
    outputTargets.set(String(frameName), { full, bounds: d.bounds });
    return {
      full,
      pixelWidth: Math.round(d.size.width * d.scaleFactor),
      pixelHeight: Math.round(d.size.height * d.scaleFactor)
    };
  });

  ipcMain.handle('vj:artnet', async (_e, on, port) => {
    if (!on) { artnetStop(); return { ok: true }; }
    return artnetStart(Number(port) || 6454);
  });

  /* ===== التحكم عن بعد (الهاتف والآيباد) ===== */
  const toUi = (ch, data) => { if (mainWin && !mainWin.isDestroyed()) mainWin.webContents.send(ch, data); };
  remote.S.userData = app.getPath('userData');
  tunnel.T.userData = app.getPath('userData');
  tunnel.T.send = toUi;
  remote.S.notify = (ev, data) => toUi('vj:remote-event', { ev, data });
  // تنفيذ أمر من الهاتف داخل محرك البرنامج، وانتظار النتيجة الحقيقية
  const pending = new Map();
  let execSeq = 0;
  remote.S.exec = (cmd, params, dev) => new Promise((resolve) => {
    if (!mainWin || mainWin.isDestroyed()) { resolve({ ok: false, error: 'not_ready' }); return; }
    const cid = ++execSeq;
    pending.set(cid, resolve);
    setTimeout(() => { if (pending.has(cid)) { pending.delete(cid); resolve({ ok: false, error: 'timeout' }); } }, 3500);
    mainWin.webContents.send('vj:remote-cmd', { cid, cmd, params, dev: { id: dev.id, name: dev.name, role: dev.role } });
  });
  ipcMain.on('vj:remote-cmd-result', (_e, r) => {
    if (!r || !pending.has(r.cid)) return;
    const f = pending.get(r.cid); pending.delete(r.cid);
    f({ ok: !!r.ok, error: r.error ? String(r.error).slice(0, 60) : undefined, data: r.data && typeof r.data === 'object' ? r.data : undefined });
  });
  ipcMain.handle('vj:remote-start', async () => { const r = await remote.start(); tunnel.T.port = remote.S.port; return r; });
  ipcMain.handle('vj:remote-stop', () => { tunnel.tunnelStop(); tunnel.T.port = 0; return remote.stop(); });
  ipcMain.handle('vj:remote-info', () => Object.assign(remote.status(), { tunnel: tunnel.T.tunnelUrl }));
  ipcMain.handle('vj:remote-pair-new', (_e, role) => { const r = remote.DEV.newPairCode(role); remote.pairChanged(); return r; });
  ipcMain.handle('vj:remote-revoke', (_e, id) => remote.revokeDevice(String(id)));
  ipcMain.handle('vj:remote-forget', (_e, id) => remote.forgetDevice(String(id)));
  ipcMain.handle('vj:remote-role', (_e, id, role) => remote.setDeviceRole(String(id), String(role)));
  ipcMain.handle('vj:remote-unlock', () => remote.releaseLock());
  ipcMain.handle('vj:sys-stats', () => sysStats());
  ipcMain.handle('vj:remote-disconnect-all', () => { remote.disconnectAll(null); return { ok: true }; });
  ipcMain.on('vj:remote-state', (_e, txt) => remote.pushState(txt));
  ipcMain.on('vj:remote-frame', (_e, dataUrl) => remote.pushFrame(dataUrl));
  ipcMain.on('vj:remote-thumbs', (_e, map) => remote.pushThumbs(map));
  ipcMain.handle('vj:hotspot', (_e, on, ssid, pass) => {
    ssid = String(ssid || '').slice(0, 32); pass = String(pass || '').slice(0, 63);
    if (on && (!/^[\x20-\x7e]{1,32}$/.test(ssid) || !/^[\x20-\x7e]{8,63}$/.test(pass))) return { ok: false, error: 'invalid' };
    return hotspot(!!on, ssid, pass);
  });
  ipcMain.handle('vj:hotspot-settings', () => { shell.openExternal('ms-settings:network-mobilehotspot'); return { ok: true }; });
  ipcMain.handle('vj:tunnel', (_e, on) => (on ? tunnel.tunnelStart((st) => toUi('vj:remote-tunnel', { status: st })) : tunnel.tunnelStop()));

  /* ===== v7: تحويل الفيديو غير المدعوم ===== */
  conv.C.dir = path.join(app.getPath('userData'), 'converted');
  // v9: المشروع يُحفظ في ملف ويُقرأ عند البدء، والملفات المضافة تُسجَّل للتشغيل بعد إعادة الفتح
  project.P.dir = app.getPath('userData');
  ipcMain.on('vj:project-load', (e) => { let d = null; try { d = project.load(); } catch (x) { d = null; } e.returnValue = d; });
  ipcMain.on('vj:project-save', (_e, text) => { project.save(text); });
  ipcMain.on('vj:project-save-sync', (e, text) => { e.returnValue = project.save(text); });
  ipcMain.on('vj:media-allow', (e, p) => { e.returnValue = project.allow(p); });
  ipcMain.handle('vj:converted-exists', (_e, name) => /^[\w.-]+$/.test(String(name || '')) && project.exists(path.join(conv.C.dir, String(name))));
  conv.C.send = (d) => toUi('vj:convert-progress', d);
  ipcMain.handle('vj:convert', (_e, id, src) => conv.request(id, src));
  ipcMain.handle('vj:convert-available', () => conv.hasFfmpeg());

  /* ===== v7: التحديث التلقائي من رابط التحميل نفسه ===== */
  setupUpdater(toUi);

  createMainWindow();
  capture.setup(() => mainWin);

  const notify = () => {
    if (mainWin && !mainWin.isDestroyed()) mainWin.webContents.send('vj:displays-changed');
  };
  screen.on('display-added', notify);
  screen.on('display-removed', notify);
  screen.on('display-metrics-changed', notify);
}

function createMainWindow() {
  mainWin = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    show: false,
    title: 'vj_v10',
    backgroundColor: '#0a0c11',
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false,
      spellcheck: false
    }
  });

  mainWin.once('ready-to-show', () => {
    mainWin.maximize();
    mainWin.show();
  });

  // منع فتح ملف بالخطأ عند سحبه خارج الشبكة
  mainWin.webContents.on('will-navigate', (e) => e.preventDefault());

  mainWin.webContents.setWindowOpenHandler(({ url, frameName }) => {
    if (url !== 'about:blank') return { action: 'deny' };
    const t = outputTargets.get(String(frameName)) || { full: false, bounds: screen.getPrimaryDisplay().workArea };
    const opts = {
      title: 'vj_v10 — ' + String(frameName || 'output'),
      backgroundColor: '#000000',
      autoHideMenuBar: true,
      show: true,
      icon: path.join(__dirname, 'icon.ico'),
      webPreferences: { backgroundThrottling: false }
    };
    if (t.full) {
      Object.assign(opts, {
        x: t.bounds.x, y: t.bounds.y, width: t.bounds.width, height: t.bounds.height,
        frame: false, resizable: false, movable: false, minimizable: false,
        skipTaskbar: true, fullscreenable: true, alwaysOnTop: true
      });
    } else {
      const wa = screen.getPrimaryDisplay().workArea;
      const w = 800, h = 450;
      const n = outputTargets.size;
      Object.assign(opts, {
        x: Math.round(wa.x + (wa.width - w) / 2 + (n % 4) * 30), y: Math.round(wa.y + (wa.height - h) / 2 + (n % 4) * 30),
        width: w, height: h, frame: true
      });
    }
    return { action: 'allow', overrideBrowserWindowOptions: opts };
  });

  mainWin.webContents.on('did-create-window', (child, details) => {
    const t = outputTargets.get(String(details && details.frameName));
    child.setMenu(null);
    child.webContents.on('will-navigate', (e) => e.preventDefault());
    if (t && t.full) {
      child.setBounds(t.bounds);
      child.setFullScreen(true);
    }
  });

  mainWin.on('closed', () => {
    mainWin = null;
    try { capture.closeAll(); } catch (e) { /* لا شيء */ }
    app.quit();
  });

  mainWin.loadURL('vj://app/index.html');
}

/* ===================== مراقبة الحاسوب =====================
   المعالج من الفرق بين قراءتين، الذاكرة، ذاكرة البرنامج نفسه، المساحة الحرة على قرص البرنامج.
   درجات الحرارة لا يعطيها Windows للبرامج العادية بلا صلاحيات أو برامج تشغيل خاصة، فنعيدها null بصدق. */
const os = require('os');
const fs = require('fs');
let cpuPrev = null;
function cpuTimes() {
  let idle = 0, total = 0;
  for (const c of os.cpus()) { const t = c.times; idle += t.idle; total += t.user + t.nice + t.sys + t.idle + t.irq; }
  return { idle, total };
}
function sysStats() {
  const now = cpuTimes();
  let cpu = null;
  if (cpuPrev && now.total > cpuPrev.total) cpu = Math.round(100 * (1 - (now.idle - cpuPrev.idle) / (now.total - cpuPrev.total)));
  cpuPrev = now;
  let appMem = 0;
  try { for (const m of app.getAppMetrics()) appMem += (m.memory && m.memory.workingSetSize) || 0; } catch (e) { /* لا شيء */ }
  let disk = null;
  try {
    const dir = process.platform === 'win32' ? path.parse(app.getPath('userData')).root : app.getPath('userData');
    const st = fs.statfsSync(dir);
    disk = { free: st.bavail * st.bsize, total: st.blocks * st.bsize, path: dir };
  } catch (e) { /* غير مدعوم */ }
  return {
    cpu, cores: os.cpus().length, cpuName: (os.cpus()[0] && os.cpus()[0].model || '').trim(),
    ramTotal: os.totalmem(), ramFree: os.freemem(), appMem: appMem * 1024,
    disk, temp: null, uptime: Math.round(process.uptime()), platform: process.platform
  };
}

/* ===================== التحديث التلقائي (v7) =====================
   يعمل فقط في النسخة المثبّتة بالمثبّت. يبحث عن إصدار أحدث في صفحة التحميل نفسها (GitHub Releases)،
   ينزّله في الخلفية دون أن يقطع العرض، ثم يُثبّت عند الضغط على «أعد التشغيل الآن» أو عند إغلاق البرنامج.
   الإعدادات تبقى لأنها محفوظة في مجلد المستخدم وليس مع ملفات البرنامج. */
let UPD = null;
function setupUpdater(toUi) {
  const st = { state: 'off', version: '', pct: 0, current: app.getVersion() };
  const push = () => toUi('vj:update', Object.assign({}, st));
  ipcMain.handle('vj:update-status', () => Object.assign({}, st));
  ipcMain.handle('vj:update-check', () => { if (UPD) UPD.checkForUpdates().catch(() => {}); return Object.assign({}, st); });
  ipcMain.handle('vj:update-install', () => {
    if (!UPD || st.state !== 'ready') return { ok: false };
    setImmediate(() => UPD.quitAndInstall(true, true));
    return { ok: true };
  });
  if (!app.isPackaged || process.platform !== 'win32') return;
  try {
    if (!fs.existsSync(path.join(process.resourcesPath, 'app-update.yml'))) return;
    // النسخة المضغوطة (zip) لا تحدّث نفسها؛ المثبّت يضع ملف إزالة التثبيت بجانب البرنامج
    const dir = path.dirname(process.execPath);
    if (!fs.readdirSync(dir).some((f) => /^Uninstall .*\.exe$/i.test(f))) { st.state = 'portable'; return; }
    UPD = require('electron-updater').autoUpdater;
  } catch (e) { UPD = null; return; }
  UPD.autoDownload = true;
  UPD.autoInstallOnAppQuit = true;
  UPD.allowDowngrade = false;
  st.state = 'idle';
  UPD.on('checking-for-update', () => { st.state = 'checking'; push(); });
  UPD.on('update-available', (i) => { st.state = 'downloading'; st.version = (i && i.version) || ''; st.pct = 0; push(); });
  UPD.on('update-not-available', () => { st.state = 'latest'; push(); });
  UPD.on('download-progress', (p) => { st.pct = Math.round((p && p.percent) || 0); push(); });
  UPD.on('update-downloaded', (i) => { st.state = 'ready'; st.version = (i && i.version) || st.version; push(); });
  UPD.on('error', () => { st.state = 'error'; push(); });
  setTimeout(() => UPD.checkForUpdates().catch(() => {}), 8000);
  setInterval(() => { if (st.state !== 'ready' && st.state !== 'downloading') UPD.checkForUpdates().catch(() => {}); }, 30 * 60 * 1000); // v10: كل نصف ساعة
}

app.on('window-all-closed', () => { capture.closeAll(); conv.cancelAll(); artnetStop(); tunnel.tunnelStop(); remote.stop(); app.quit(); });
app.on('before-quit', () => { tunnel.tunnelStop(); remote.stop(); });
