'use strict';
const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('vjAPI', {
  version: 'vj_v10',
  getDisplays: () => ipcRenderer.invoke('vj:displays'),
  prepareOutput: (frameName, displayId) => ipcRenderer.invoke('vj:prepare-output', frameName, displayId),
  onDisplaysChanged: (cb) => {
    ipcRenderer.on('vj:displays-changed', () => cb());
  },
  artnet: (on, port) => ipcRenderer.invoke('vj:artnet', !!on, port),
  onArtnet: (cb) => {
    ipcRenderer.on('vj:artnet', (_e, uni, data) => cb(uni, data));
  },
  // التحكم عن بعد
  remoteStart: () => ipcRenderer.invoke('vj:remote-start'),
  remoteStop: () => ipcRenderer.invoke('vj:remote-stop'),
  remoteInfo: () => ipcRenderer.invoke('vj:remote-info'),
  remotePairNew: (role) => ipcRenderer.invoke('vj:remote-pair-new', role),
  remoteRevoke: (id) => ipcRenderer.invoke('vj:remote-revoke', id),
  remoteForget: (id) => ipcRenderer.invoke('vj:remote-forget', id),
  remoteRole: (id, role) => ipcRenderer.invoke('vj:remote-role', id, role),
  remoteUnlock: () => ipcRenderer.invoke('vj:remote-unlock'),
  sysStats: () => ipcRenderer.invoke('vj:sys-stats'),
  remoteDisconnectAll: () => ipcRenderer.invoke('vj:remote-disconnect-all'),
  remoteState: (txt) => ipcRenderer.send('vj:remote-state', txt),
  remoteFrame: (dataUrl) => ipcRenderer.send('vj:remote-frame', dataUrl),
  remoteThumbs: (map) => ipcRenderer.send('vj:remote-thumbs', map),
  remoteCmdResult: (r) => ipcRenderer.send('vj:remote-cmd-result', r),
  onRemoteCmd: (cb) => { ipcRenderer.on('vj:remote-cmd', (_e, cmd) => cb(cmd)); },
  onRemoteEvent: (cb) => { ipcRenderer.on('vj:remote-event', (_e, d) => cb(d)); },
  onRemoteTunnel: (cb) => { ipcRenderer.on('vj:remote-tunnel', (_e, d) => cb(d)); },
  hotspot: (on, ssid, pass) => ipcRenderer.invoke('vj:hotspot', !!on, ssid, pass),
  hotspotSettings: () => ipcRenderer.invoke('vj:hotspot-settings'),
  tunnel: (on) => ipcRenderer.invoke('vj:tunnel', !!on),
  // v7: تحويل الفيديو غير المدعوم (الملف الذي اختاره المستخدم فقط)
  pathOf: (file) => { try { return webUtils.getPathForFile(file) || ''; } catch (e) { return ''; } },
  convert: (id, src) => ipcRenderer.invoke('vj:convert', String(id), String(src || '')),
  convertAvailable: () => ipcRenderer.invoke('vj:convert-available'),
  onConvert: (cb) => { ipcRenderer.on('vj:convert-progress', (_e, d) => cb(d)); },
  // v7: التحديث التلقائي
  updateStatus: () => ipcRenderer.invoke('vj:update-status'),
  updateCheck: () => ipcRenderer.invoke('vj:update-check'),
  updateInstall: () => ipcRenderer.invoke('vj:update-install'),
  onUpdate: (cb) => { ipcRenderer.on('vj:update', (_e, d) => cb(d)); },
  appVersion: () => ipcRenderer.invoke('vj:app-version'),
  // v9: حفظ المشروع كاملًا في ملف، وتسجيل ملف أضافه المستخدم ليُفتح بعد إعادة التشغيل
  projectLoad: () => { try { return ipcRenderer.sendSync('vj:project-load'); } catch (e) { return null; } },
  projectSave: (text) => ipcRenderer.send('vj:project-save', String(text || '')),
  projectSaveSync: (text) => { try { return ipcRenderer.sendSync('vj:project-save-sync', String(text || '')); } catch (e) { return false; } },
  mediaAllow: (p) => { try { return ipcRenderer.sendSync('vj:media-allow', String(p || '')); } catch (e) { return ''; } },
  convertedExists: (name) => ipcRenderer.invoke('vj:converted-exists', String(name || '')),
  // v10: جذب فيديو وصوت من نافذة أو من موقع يُفتح داخل البرنامج
  capSources: () => ipcRenderer.invoke('vj:cap-sources'),
  capPick: (id, audio) => ipcRenderer.invoke('vj:cap-pick', String(id || ''), !!audio),
  webOpen: (url) => ipcRenderer.invoke('vj:web-open', String(url || '')),
  webClose: (id) => ipcRenderer.invoke('vj:web-close', Number(id)),
  webShow: (id) => ipcRenderer.invoke('vj:web-show', Number(id)),
  onWebClosed: (cb) => { ipcRenderer.on('vj:web-closed', (_e, id) => cb(id)); },
  updateInstallNow: () => ipcRenderer.invoke('vj:update-install')
});
