'use strict';
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('vjAPI', {
  version: 'vj_v5',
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
  tunnel: (on) => ipcRenderer.invoke('vj:tunnel', !!on)
});
