'use strict';
/* vj_v10: جذب فيديو وصوت من نافذة (متصفح أو أي برنامج) أو من موقع يُفتح داخل vj.
   - نافذة أو شاشة: الصورة من النافذة المختارة، والصوت من صوت الكمبيوتر (ويندوز فقط).
   - موقع داخل vj: نافذة متصفح خاصة بالبرنامج، صورتها وصوتها فقط (بلا صدى ولا أصوات أخرى).
   لا شيء يعمل إلا بعد أن يختار المستخدم المصدر بنفسه من قائمة البرنامج. */
const { BrowserWindow, desktopCapturer, ipcMain, session } = require('electron');

const WEB = new Map(); // id -> BrowserWindow
let webUid = 1;
let pick = null;       // الاختيار الذي ينتظر طلب الجذب التالي

function isOwn(name) { return /^vj_v\d+/.test(String(name || '')) || /^vj —/.test(String(name || '')); }

function setup(getMainWin) {
  ipcMain.handle('vj:cap-sources', async () => {
    let list = [];
    try { list = await desktopCapturer.getSources({ types: ['window', 'screen'], thumbnailSize: { width: 320, height: 180 }, fetchWindowIcons: false }); } catch (e) { list = []; }
    const out = [];
    for (const s of list) {
      if (isOwn(s.name)) continue;
      let thumb = '';
      try { thumb = s.thumbnail && !s.thumbnail.isEmpty() ? s.thumbnail.toDataURL() : ''; } catch (e) { thumb = ''; }
      out.push({ id: s.id, name: s.name, screen: s.id.startsWith('screen:'), thumb });
    }
    for (const [id, w] of WEB) if (!w.isDestroyed()) out.unshift({ id: 'web:' + id, name: w.webContents.getTitle() || w.webContents.getURL(), web: true, screen: false, thumb: '' });
    return out;
  });
  ipcMain.handle('vj:cap-pick', (_e, id, audio) => {
    pick = { id: String(id || ''), audio: !!audio, at: Date.now() };
    return true;
  });
  ipcMain.handle('vj:web-open', (_e, url) => {
    let u;
    try { u = new URL(String(url || '').trim()); } catch (e) { return { ok: false, err: 'url' }; }
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return { ok: false, err: 'url' };
    const id = webUid++;
    const w = new BrowserWindow({
      width: 1280, height: 760, title: 'vj — ' + u.hostname, autoHideMenuBar: true, backgroundColor: '#000000',
      webPreferences: { partition: 'persist:vjweb', contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false }
    });
    w.webContents.setWindowOpenHandler(({ url: u2 }) => { try { const x = new URL(u2); if (x.protocol === 'https:' || x.protocol === 'http:') w.loadURL(u2); } catch (e) { /* لا شيء */ } return { action: 'deny' }; });
    w.on('closed', () => { WEB.delete(id); const m = getMainWin(); if (m && !m.isDestroyed()) m.webContents.send('vj:web-closed', id); });
    WEB.set(id, w);
    w.loadURL(u.toString()).catch(() => {});
    return { ok: true, id };
  });
  ipcMain.handle('vj:web-close', (_e, id) => { const w = WEB.get(Number(id)); if (w && !w.isDestroyed()) w.close(); return true; });
  ipcMain.handle('vj:web-show', (_e, id) => { const w = WEB.get(Number(id)); if (w && !w.isDestroyed()) { w.show(); w.focus(); } return true; });

  // طلب الجذب من صفحة البرنامج: نعطيها المصدر الذي اختاره المستخدم للتو فقط
  session.defaultSession.setDisplayMediaRequestHandler(async (req, cb) => {
    const p = pick; pick = null;
    const m = getMainWin();
    if (!p || Date.now() - p.at > 15000 || !m || m.isDestroyed() || req.frame !== m.webContents.mainFrame) { cb({}); return; }
    try {
      if (p.id.startsWith('web:')) {
        const w = WEB.get(Number(p.id.slice(4)));
        if (!w || w.isDestroyed()) { cb({}); return; }
        const f = w.webContents.mainFrame;
        cb(p.audio ? { video: f, audio: f } : { video: f });
        return;
      }
      const list = await desktopCapturer.getSources({ types: ['window', 'screen'], thumbnailSize: { width: 0, height: 0 } });
      const src = list.find((s) => s.id === p.id);
      if (!src) { cb({}); return; }
      const st = { video: src };
      if (p.audio && process.platform === 'win32') st.audio = 'loopbackWithMute';
      cb(st);
    } catch (e) { cb({}); }
  }, { useSystemPicker: false });
}

function closeAll() { for (const w of WEB.values()) if (!w.isDestroyed()) w.destroy(); WEB.clear(); }

module.exports = { setup, closeAll };
