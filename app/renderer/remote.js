'use strict';
/* vj_v6 — التحكم عن بعد من جهة البرنامج:
   نافذة «الهاتف» (الإقران والأجهزة الموثوقة وطرق الاتصال)، وإرسال الحالة للأجهزة، وتنفيذ أوامرها بنتيجة حقيقية. */

i18nAdd({
  ar: {
    phone: 'الهاتف', phoneTitle: 'التحكم من الهاتف والآيباد', phOn: 'تشغيل خادم التحكم', phOff: 'إيقاف خادم التحكم',
    phOffNote: 'خادم التحكم متوقف. اضغط «تشغيل خادم التحكم» ليظهر رمز الإقران.',
    phHowTitle: 'طريقة الاتصال', phModeHotspot: 'هوت سبوت من اللابتوب', phModeLan: 'نفس الراوتر (بلا إنترنت)', phModeNet: 'عبر الإنترنت',
    phHotspotNote: 'اللابتوب يفتح شبكة واي فاي خاصة به. لا يحتاج إنترنت ولا راوتر.',
    phLanNote: 'صِل اللابتوب والهاتف بنفس الراوتر أو الواي فاي، ثم امسح رمز الإقران. لا يحتاج إنترنت.',
    phNetNote: 'اختياري: للتحكم من أي مكان عندما يكون على الجهازين إنترنت. أول مرة يُنزَّل برنامج النفق المجاني من Cloudflare (حوالي 60 ميغابايت). العمل المحلي لا يتأثر.',
    phSsid: 'اسم الشبكة', phPass: 'كلمة السر', phNewPass: 'كلمة سر جديدة', phShow: 'إظهار', phHide: 'إخفاء',
    phHsStart: 'تشغيل الهوت سبوت', phHsStop: 'إيقاف الهوت سبوت', phHsSettings: 'إعدادات الهوت سبوت في ويندوز',
    phHsWorking: 'جارٍ تشغيل الهوت سبوت…', phHsOn: 'الهوت سبوت يعمل: {ssid}', phHsOff: 'الهوت سبوت متوقف',
    phHsFail: 'لم يقبل ويندوز تشغيل الهوت سبوت من البرنامج ({e}). افتح «إعدادات الهوت سبوت في ويندوز» وشغّله يدويًا بنفس الاسم وكلمة السر، أو استعمل راوترًا.',
    phHsNoProfile: 'ويندوز يحتاج اتصالًا بشبكة (واي فاي أو كابل) ليشغّل الهوت سبوت. بدون أي شبكة استعمل راوترًا صغيرًا.',
    phStep1: '١) امسح هذا الرمز بكاميرا الهاتف للاتصال بالشبكة', phStep2: '٢) ثم امسح رمز الإقران',
    phScanCtl: 'امسح رمز الإقران بكاميرا الهاتف', phAddr: 'أو افتح في متصفح الهاتف ثم اكتب الرمز:',
    phPairTitle: 'إقران جهاز جديد', phPairCode: 'رمز الإقران', phPairRole: 'صلاحية الجهاز الجديد', phNewCode: 'رمز جديد',
    phPairLeft: 'ينتهي بعد {t}', phPairExpired: 'انتهى الرمز. اضغط «رمز جديد».', phPairNote: 'الرمز يصلح لجهاز واحد فقط، وينتهي بعد 5 دقائق.',
    roleOwner: 'مالك: تحكم كامل', roleOperator: 'مشغّل: المشاهد والوسائط', roleLighting: 'إضاءة: السطوع والإطفاء', roleViewer: 'مشاهد: مراقبة فقط',
    rOwner: 'مالك', rOperator: 'مشغّل', rLighting: 'إضاءة', rViewer: 'مشاهد',
    phDevices: 'الأجهزة الموثوقة', phNoDevices: 'لا توجد أجهزة بعد.', phOnline: 'متصل الآن', phOffline: 'غير متصل', phRevoked: 'مُلغى',
    phRevoke: 'إلغاء الوصول', phForget: 'حذف', phDisconnectAll: 'فصل كل الأجهزة',
    phConfirmRevoke: 'إلغاء وصول «{n}»؟ سيُفصل فورًا ولن يدخل إلا بإقران جديد.', phConfirmDisc: 'فصل كل الأجهزة المتصلة الآن؟ تستطيع الأجهزة الموثوقة العودة.',
    phNoNet: 'لا توجد شبكة على اللابتوب الآن. شغّل الهوت سبوت أو اتصل براوتر.',
    phLocked: 'القفل مع «{n}»: الأجهزة الأخرى تشاهد فقط (المالك يستطيع التحكم دائمًا).', phUnlock: 'فتح القفل', phMdns: 'الاسم على الشبكة',
    phClients: 'الأجهزة المتصلة: {n}', phAuto: 'تشغيل خادم التحكم تلقائيًا عند فتح البرنامج',
    phNetStart: 'تشغيل الوصول عبر الإنترنت', phNetStop: 'إيقاف الوصول عبر الإنترنت',
    phNetDownloading: 'تنزيل برنامج النفق (أول مرة فقط)…', phNetStarting: 'جارٍ فتح النفق…', phNetFail: 'تعذر فتح الوصول عبر الإنترنت: {e}',
    phNetOn: 'الرابط يعمل من أي مكان، ويحتاج الإقران مثل الشبكة المحلية.', phNotWin: 'هذه الميزة تعمل على ويندوز فقط.',
    phStartFail: 'تعذر تشغيل خادم التحكم: {e}', phStarted: 'خادم التحكم يعمل. امسح رمز الإقران بالهاتف.',
    phConnected: 'اتصل «{n}» بالبرنامج.', phTip: 'نصيحة: على الهاتف اختر «إضافة إلى الشاشة الرئيسية» ليصبح تطبيقًا بأيقونة.',
    phFirewall: 'إن سألك جدار الحماية في ويندوز، اختر «سماح» للشبكات الخاصة والعامة.', phServer: 'اسم هذا الكمبيوتر'
  },
  en: {
    phone: 'Phone', phoneTitle: 'Phone and iPad control', phOn: 'Start control server', phOff: 'Stop control server',
    phOffNote: 'The control server is off. Press "Start control server" to show the pairing code.',
    phHowTitle: 'How to connect', phModeHotspot: 'Laptop hotspot', phModeLan: 'Same router (no internet)', phModeNet: 'Over the internet',
    phHotspotNote: 'The laptop opens its own Wi-Fi network. No internet or router needed.',
    phLanNote: 'Put the laptop and the phone on the same router or Wi-Fi, then scan the pairing code. No internet needed.',
    phNetNote: 'Optional: control from anywhere when both devices have internet. The first time, the free Cloudflare tunnel program is downloaded (about 60 MB). Local control is not affected.',
    phSsid: 'Network name', phPass: 'Password', phNewPass: 'New password', phShow: 'Show', phHide: 'Hide',
    phHsStart: 'Start hotspot', phHsStop: 'Stop hotspot', phHsSettings: 'Windows hotspot settings',
    phHsWorking: 'Starting hotspot…', phHsOn: 'Hotspot is on: {ssid}', phHsOff: 'Hotspot is off',
    phHsFail: 'Windows did not let the program start the hotspot ({e}). Open "Windows hotspot settings" and turn it on by hand with the same name and password, or use a router.',
    phHsNoProfile: 'Windows needs a network connection (Wi-Fi or cable) to start the hotspot. With no network at all, use a small router.',
    phStep1: '1) Scan this with the phone camera to join the network', phStep2: '2) Then scan the pairing code',
    phScanCtl: 'Scan the pairing code with the phone camera', phAddr: 'Or open this in the phone browser and type the code:',
    phPairTitle: 'Pair a new device', phPairCode: 'Pairing code', phPairRole: 'New device permission', phNewCode: 'New code',
    phPairLeft: 'Expires in {t}', phPairExpired: 'The code expired. Press "New code".', phPairNote: 'The code works for one device only and expires after 5 minutes.',
    roleOwner: 'Owner: full control', roleOperator: 'Operator: scenes and media', roleLighting: 'Lighting: brightness and blackout', roleViewer: 'Viewer: monitor only',
    rOwner: 'Owner', rOperator: 'Operator', rLighting: 'Lighting', rViewer: 'Viewer',
    phDevices: 'Trusted devices', phNoDevices: 'No devices yet.', phOnline: 'Online', phOffline: 'Offline', phRevoked: 'Revoked',
    phRevoke: 'Revoke', phForget: 'Delete', phDisconnectAll: 'Disconnect all',
    phConfirmRevoke: 'Revoke access for "{n}"? It is disconnected now and needs a new pairing.', phConfirmDisc: 'Disconnect all connected devices now? Trusted devices can come back.',
    phNoNet: 'The laptop has no network right now. Start the hotspot or connect to a router.',
    phLocked: 'Locked by "{n}": other devices can only watch (the owner can always control).', phUnlock: 'Unlock', phMdns: 'Network name',
    phClients: 'Devices connected: {n}', phAuto: 'Start the control server when the program opens',
    phNetStart: 'Turn on internet access', phNetStop: 'Turn off internet access',
    phNetDownloading: 'Downloading the tunnel program (first time only)…', phNetStarting: 'Opening the tunnel…', phNetFail: 'Could not open internet access: {e}',
    phNetOn: 'The link works from anywhere and still needs pairing.', phNotWin: 'This feature works on Windows only.',
    phStartFail: 'Could not start the control server: {e}', phStarted: 'The control server is on. Scan the pairing code with the phone.',
    phConnected: '"{n}" connected.', phTip: 'Tip: on the phone choose "Add to Home screen" to get an app icon.',
    phFirewall: 'If Windows Firewall asks, choose "Allow" for private and public networks.', phServer: 'This computer'
  }
});

const RM = {
  on: false, port: 0, ips: [], ipSel: '', name: '', clients: [], pvClients: 0, devices: [], pair: null, pairRole: 'operator',
  mode: 'hotspot', ssid: '', pass: '', showPass: false, hsOn: false, hsBusy: false, hsMsg: '', hsErr: false,
  netUrl: '', netBusy: false, netMsg: '', auto: false,
  lastState: '', sentThumbs: new Set(), timer: null, frameCanvas: null, sys: null, lock: null, mdns: null
};
const ROLE_LIST = ['owner', 'operator', 'lighting', 'viewer'];
const ROLE_KEY = { owner: 'rOwner', operator: 'rOperator', lighting: 'rLighting', viewer: 'rViewer' };
const ROLE_LONG = { owner: 'roleOwner', operator: 'roleOperator', lighting: 'roleLighting', viewer: 'roleViewer' };

function rnd(n, chars) {
  const a = new Uint32Array(n); crypto.getRandomValues(a);
  let s = ''; for (let i = 0; i < n; i++) s += chars[a[i] % chars.length];
  return s;
}
/* كلمة سر قوية للشبكة: 16 حرفًا ورقمًا (يسهل كتابتها يدويًا عند الحاجة) */
function newPass() { return rnd(16, 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'); }
function remoteSerialize() { return { ssid: RM.ssid, pass: RM.pass, mode: RM.mode, auto: RM.auto, pairRole: RM.pairRole }; }

/* ===================== الحالة المرسلة للأجهزة ===================== */
const R_NUM = { opacity: [0, 1], volume: [0, 1], transDur: [0, 4], bright: [0, 2], contrast: [0, 2], sat: [0, 2], hue: [-180, 180], tint: [0, 1], blur: [0, 1], pixel: [0, 1], strobe: [0, 1], speed: [0.1, 3], imgDur: [1, 30] };
const R_BOOL = ['mute', 'mirror', 'invert', 'audioFade'];
const r3 = (v) => Math.round(v * 1000) / 1000;
function remoteBuildState() {
  const layers = state.layers.map((L, i) => {
    const P = L.params;
    const o = { id: L.id, n: i + 1, color: L.color, cur: L.cur ? L.cur.uid : null, pend: L.pending ? L.pending.uid : null,
      pos: L.cur ? r3(clipPos(L.cur)) : 0, len: L.cur ? r3(clipLen(L.cur)) : 0,
      playMode: P.playMode, transMode: P.transMode, blend: P.blend | 0, tintColor: P.tintColor, clips: [] };
    for (const k of Object.keys(R_NUM)) o[k] = r3(P[k]);
    for (const k of R_BOOL) o[k] = !!P[k];
    for (let c = 0; c < COLS; c++) {
      const cl = L.clips[c];
      if (cl) o.clips.push({ c, u: cl.uid, n: cl.name, ty: cl.type, len: r3(clipLen(cl)), tr: hasTrim(cl), err: !!cl.error, th: !!cl.thumb });
    }
    return o;
  });
  const prog = scProgram(), used = scUsed();
  const mon = remoteMonitor();
  return {
    app: 'vj_v6', lang: currentLang(), master: r3(state.master), masterVol: r3(state.masterVol),
    muteAll: state.muteAll, blackout: state.blackout, live: typeof outputsAnyLive === 'function' && outputsAnyLive(),
    fps: Number(($('#fps') && $('#fps').textContent) || 0), sel: selL() ? selL().id : null,
    active: state.layers.filter((L) => L.cur).length, layers,
    // المشاهد: كل عمود فيه مقاطع هو مشهد. البرنامج = ما يعرض الآن، والمعاينة/التالي = المشهد الجاهز
    scenes: used.map((c) => ({ c, n: state.layers.filter((L) => L.clips[c]).length, on: state.layers.filter((L) => L.cur && L.cur.col === c).length })),
    program: prog, cue: used.includes(SC.cue) ? SC.cue : -1, next: scNext(prog),
    media: LIB.list.slice(-300).map((e) => ({ id: e.id, n: e.name, ty: e.type, len: r3(e.dur || 0), sz: e.size, th: RM.sentThumbs.has(e.id),
      at: remoteMediaAt(e.id) })),
    outputs: typeof outputsInfo === 'function' ? outputsInfo() : [],
    mon, alerts: remoteAlerts(mon)
  };
}

/* ===================== المشاهد (أعمدة الشبكة) ===================== */
const SC = { cue: -1, last: -1 };
function scUsed() {
  const out = [];
  for (let c = 0; c < COLS; c++) if (state.layers.some((L) => L.clips[c])) out.push(c);
  return out;
}
/* المشهد المعروض: العمود الذي تعرض منه كل الطبقات العاملة. إن اختلطت الأعمدة نعتمد آخر مشهد شُغّل منها */
function scProgram() {
  const cols = new Set(state.layers.filter((L) => L.cur).map((L) => L.cur.col));
  if (!cols.size) return -1;
  if (cols.size === 1) return cols.values().next().value;
  return cols.has(SC.last) ? SC.last : -2; // -2 = مختلط
}
function scNext(from) {
  const used = scUsed();
  if (!used.length) return -1;
  if (used.includes(SC.cue) && SC.cue !== from) return SC.cue;
  for (const c of used) if (c > from) return c;
  return used[0];
}
function scTrigger(c) {
  let n = 0;
  for (const x of state.layers) if (x.clips[c]) { trigger(x, x.clips[c]); n++; }
  if (!n) throw new Error('no_scene');
  SC.last = c;
  if (SC.cue === c) SC.cue = -1;
}
function remoteMediaAt(id) {
  const at = [];
  for (const L of state.layers) for (const cl of L.clips) if (cl && cl.lib === id) at.push([L.id, cl.col]);
  return at;
}
function freeCol(L) { for (let c = 0; c < COLS; c++) if (!L.clips[c]) return c; return -1; }

/* ===================== مراقبة الحاسوب والتنبيهات ===================== */
function remoteMonitor() {
  const sys = RM.sys || {};
  let vDrop = 0;
  for (const L of state.layers) {
    const v = L.cur && L.cur.video;
    if (v && v.getVideoPlaybackQuality) { try { vDrop += v.getVideoPlaybackQuality().droppedVideoFrames | 0; } catch (e) { /* لا شيء */ } }
  }
  return {
    fps: PERF.fps, dropped: PERF.dropped, drop10: perfRecentDrops(10000), vDrop,
    gpu: state.gpuText || '', sw: !!state.software, quality: state.autoLevel || '',
    comp: state.comp.w + '×' + state.comp.h,
    cpu: sys.cpu == null ? null : sys.cpu, cores: sys.cores || 0, cpuName: sys.cpuName || '',
    ramT: sys.ramTotal || 0, ramF: sys.ramFree || 0, appMem: sys.appMem || 0,
    diskF: sys.disk ? sys.disk.free : null, diskT: sys.disk ? sys.disk.total : null,
    temp: null, up: sys.uptime || 0,
    rec: null, stream: null, // البرنامج لا يسجّل ولا يبث، فلا نعرض حالة وهمية
    phones: RM.clients.length
  };
}
function remoteAlerts(m) {
  const a = [];
  const busy = state.layers.some((L) => L.cur);
  if (busy && m.fps > 0 && m.fps < 25) a.push({ k: 'fpsLow', v: m.fps, lv: 'warn' });
  if (m.drop10 >= 20) a.push({ k: 'drops', v: m.drop10, lv: 'warn' });
  if (m.diskF != null && m.diskF < 2 * 1024 ** 3) a.push({ k: 'diskLow', v: Math.round(m.diskF / 1024 ** 2), lv: 'bad' });
  if (m.ramT && (1 - m.ramF / m.ramT) > 0.9) a.push({ k: 'ramHigh', v: Math.round(100 * (1 - m.ramF / m.ramT)), lv: 'warn' });
  if (m.cpu != null && m.cpu > 90) a.push({ k: 'cpuHigh', v: m.cpu, lv: 'warn' });
  if (m.sw) a.push({ k: 'swGpu', lv: 'info' });
  if (typeof OUT !== 'undefined') {
    for (const o of OUT.list) {
      if (o.lost) a.push({ k: 'outLost', n: o.name, lv: 'bad' });
      const live = o.rt && o.rt.win && !o.rt.win.closed;
      if (live && o.displayId !== '' && o.displayId != null && !findDisplay(o)) a.push({ k: 'dispMissing', n: o.name, lv: 'bad' });
      if (live && o.view === 'black') a.push({ k: 'outBlack', n: o.name, lv: 'info' });
      if (live && o.view === 'test') a.push({ k: 'outTest', n: o.name, lv: 'info' });
    }
  }
  const errs = state.layers.reduce((n, L) => n + L.clips.filter((c) => c && c.error).length, 0);
  if (errs) a.push({ k: 'clipErr', v: errs, lv: 'warn' });
  if (state.blackout) a.push({ k: 'blackout', lv: 'info' });
  return a;
}
async function remoteSysPoll() {
  if (!RM.on || !window.vjAPI.sysStats) return;
  try { RM.sys = await window.vjAPI.sysStats(); } catch (e) { /* لا شيء */ }
}
let rmTick = 0;
function remotePushTick(force) {
  if (!RM.on) return;
  // بلا أجهزة متصلة نحدّث الحالة مرة كل ثانية فقط
  if (!RM.clients.length && !force && (++rmTick % 5)) return;
  const map = {}; let any = false;
  for (const L of state.layers) for (const cl of L.clips) {
    if (cl && cl.thumb && !RM.sentThumbs.has(cl.uid) && cl.thumb.startsWith('data:image/jpeg')) { map[cl.uid] = cl.thumb; RM.sentThumbs.add(cl.uid); any = true; }
  }
  for (const e of LIB.list) {
    if (RM.sentThumbs.has(e.id)) continue;
    if (!e.thumb) { for (const L of state.layers) for (const cl of L.clips) if (cl && cl.lib === e.id && cl.thumb && cl.thumb.startsWith('data:image/jpeg')) e.thumb = cl.thumb; }
    if (e.thumb) { map[e.id] = e.thumb; RM.sentThumbs.add(e.id); any = true; }
  }
  if (any) window.vjAPI.remoteThumbs(map);
  const txt = JSON.stringify(remoteBuildState());
  if (txt !== RM.lastState) { RM.lastState = txt; window.vjAPI.remoteState(txt); }
  if (RM.pvClients > 0) {
    const src = $('#preview');
    if (!RM.frameCanvas) RM.frameCanvas = document.createElement('canvas');
    const fc = RM.frameCanvas;
    const w = 400, h = Math.max(2, Math.round(w * state.comp.h / state.comp.w));
    if (fc.width !== w || fc.height !== h) { fc.width = w; fc.height = h; }
    const x = fc.getContext('2d', { alpha: false });
    try { x.drawImage(src, 0, 0, w, h); window.vjAPI.remoteFrame(fc.toDataURL('image/jpeg', 0.62)); } catch (e) { /* لا شيء */ }
  }
}

/* ===================== تنفيذ أوامر الأجهزة (نتيجة حقيقية لكل أمر) ===================== */
function remoteExec(name, p) {
  const L = p && typeof p.l === 'string' ? layerById(p.l) : null;
  const needL = () => { if (!L) throw new Error('no_layer'); return L; };
  switch (name) {
    case 'clip.trigger': { const lay = needL(); const c = lay.clips[p.c]; if (!c) throw new Error('no_clip'); trigger(lay, c); return; }
    case 'column.trigger': { if (p.c >= COLS) throw new Error('no_clip'); let n = 0; for (const x of state.layers) if (x.clips[p.c]) { trigger(x, x.clips[p.c]); n++; } if (!n) throw new Error('no_clip'); SC.last = p.c; return; }
    // المشاهد
    case 'scene.cue': { if (!scUsed().includes(p.c)) throw new Error('no_scene'); SC.cue = p.c; return { cue: p.c }; }
    case 'scene.take': {
      const used = scUsed(); if (!used.length) throw new Error('no_scene');
      const c = used.includes(SC.cue) ? SC.cue : scNext(scProgram());
      scTrigger(c); SC.cue = scNext(c) === c ? -1 : scNext(c);
      return { program: c, cue: SC.cue };
    }
    case 'scene.go': {
      const used = scUsed(); if (!used.length) throw new Error('no_scene');
      const prog = scProgram(); let c = -1;
      for (const x of used) if (x > prog) { c = x; break; }
      if (c < 0) c = used[0];
      scTrigger(c);
      return { program: c };
    }
    case 'scene.stop': { let n = 0; for (const x of state.layers) if (x.cur && x.cur.col === p.c) { stopLayer(x); n++; } if (!n) throw new Error('nothing_playing'); return; }
    // مكتبة الوسائط
    case 'media.play': {
      const e = libById(p.id); if (!e) throw new Error('not_found');
      const lay = p.l !== undefined ? needL() : null;
      for (const x of (lay ? [lay] : state.layers)) for (const cl of x.clips) if (cl && cl.lib === e.id && !cl.error) { trigger(x, cl); return { l: x.id, c: cl.col }; }
      const tgt = lay || selL(); if (!tgt) throw new Error('no_layer');
      const c = freeCol(tgt); if (c < 0) throw new Error('layer_full');
      createClip(e.file, tgt, c); trigger(tgt, tgt.clips[c]); refreshRow(tgt);
      return { l: tgt.id, c };
    }
    case 'media.add': {
      const e = libById(p.id); if (!e) throw new Error('not_found');
      const lay = needL(); const c = freeCol(lay); if (c < 0) throw new Error('layer_full');
      createClip(e.file, lay, c); refreshRow(lay);
      return { l: lay.id, c };
    }
    case 'clip.remove': { const lay = needL(); if (!lay.clips[p.c]) throw new Error('no_clip'); removeClip(lay, p.c); return; }
    // الشاشات واحدة واحدة
    case 'output.start': { const o = outputById(p.id); if (!o) throw new Error('not_found'); return outputStartOne(o).then((ok) => { if (!ok) throw new Error('open_failed'); }); }
    case 'output.stop': { const o = outputById(p.id); if (!o) throw new Error('not_found'); if (!(o.rt && o.rt.win && !o.rt.win.closed)) throw new Error('not_live'); outputStopOne(o); return; }
    case 'output.mode': { const o = outputById(p.id); if (!o) throw new Error('not_found'); outputSetView(o, p.mode); return; }
    case 'layer.stop': stopLayer(needL()); return;
    case 'show.stopAll': for (const x of state.layers) stopLayer(x); return;
    case 'layer.playAll': playAllFromStart(needL()); return;
    case 'layer.next': advanceLayer(needL()); return;
    case 'layer.restart': { const lay = needL(); if (!lay.cur) throw new Error('nothing_playing'); trigger(lay, lay.cur); return; }
    case 'layer.select': selectLayer(layerIndex(needL())); return;
    case 'video.master': setMaster(clamp(p.v, 0, 1)); return;
    case 'audio.master': setMasterVol(clamp(p.v, 0, 1)); return;
    case 'video.blackout': if (state.blackout !== p.on) toggleBlackout(); return;
    case 'audio.muteAll': { const want = p.on === undefined ? !state.muteAll : p.on; if (state.muteAll !== want) toggleMuteAll(); return; }
    case 'output.live':
      if (typeof outputsAnyLive !== 'function') throw new Error('not_supported');
      if (p.on && !outputsAnyLive()) outputsStartAll();
      else if (!p.on && outputsAnyLive()) outputsStopAll();
      return;
    case 'layer.param': {
      const lay = needL(), P = lay.params, k = p.k, v = p.v;
      if (R_NUM[k]) { if (typeof v !== 'number') throw new Error('bad_value'); setParam(lay, k, clamp(v, R_NUM[k][0], R_NUM[k][1])); }
      else if (R_BOOL.includes(k)) { if (typeof v !== 'boolean') throw new Error('bad_value'); P[k] = v; paintLayerMute(lay); }
      else if (k === 'transMode') { if (!Number.isInteger(v) || v < 0 || v > 4) throw new Error('bad_value'); P.transMode = v; }
      else if (k === 'blend') { if (!Number.isInteger(v) || v < 0 || v > 3) throw new Error('bad_value'); P.blend = v; }
      else if (k === 'playMode') { if (!['loop', 'next', 'random'].includes(v)) throw new Error('bad_value'); P.playMode = v; for (const c of lay.clips) if (c) applyLoopFlag(lay, c); }
      else if (k === 'tintColor') { if (typeof v !== 'string' || !/^#[0-9a-f]{6}$/i.test(v)) throw new Error('bad_value'); P.tintColor = v; if (P.tint < 0.05) P.tint = 0.6; }
      else throw new Error('bad_param');
      remoteRepaintSoon(); saveSoon();
      return;
    }
    default: throw new Error('unknown_command');
  }
}
async function remoteOnCmd(msg) {
  let res;
  try { const d = await remoteExec(msg.cmd, msg.params || {}); res = { cid: msg.cid, ok: true, data: d && typeof d === 'object' ? d : undefined }; }
  catch (e) { res = { cid: msg.cid, ok: false, error: String(e && e.message || e) }; }
  window.vjAPI.remoteCmdResult(res);
  remotePushTick(true);
}
let rmPaint = false;
function remoteRepaintSoon() {
  if (rmPaint) return; rmPaint = true;
  requestAnimationFrame(() => { rmPaint = false; repaintAll(); });
}

/* ===================== الخادم ===================== */
async function remoteSetOn(on, quiet) {
  if (on) {
    const r = await window.vjAPI.remoteStart();
    if (!r || !r.ok) { RM.on = false; toast(t('phStartFail', { e: (r && r.error) || '?' }), true); phPaint(); return false; }
    RM.on = true; applyInfo(r);
    if (!RM.pair || RM.pair.role !== RM.pairRole) RM.pair = await window.vjAPI.remotePairNew(RM.pairRole);
    RM.sentThumbs.clear(); RM.lastState = '';
    remotePushTick(true);
    if (!quiet) toast(t('phStarted'));
  } else {
    await window.vjAPI.remoteStop();
    RM.on = false; RM.clients = []; RM.pvClients = 0; RM.netUrl = '';
  }
  phPaint(); saveSoon();
  return true;
}
function applyInfo(r) {
  RM.port = r.port; RM.ips = r.ips || []; RM.name = r.name || '';
  if (r.pair) RM.pair = r.pair;
  if (r.devices) RM.devices = r.devices;
  if ('lock' in r) RM.lock = r.lock || null;
  if (r.mdns) RM.mdns = r.mdns;
  if (typeof r.tunnel === 'string') RM.netUrl = r.tunnel;
}
async function remoteRefreshIps() {
  if (!RM.on) return;
  const r = await window.vjAPI.remoteInfo();
  if (r && r.ok) { const before = JSON.stringify([RM.ips, RM.devices]); applyInfo(r); if (before !== JSON.stringify([RM.ips, RM.devices])) phPaint(); }
}
function phIp() {
  if (!RM.ips.length) return '';
  if (RM.ipSel && RM.ips.some((a) => a.address === RM.ipSel)) return RM.ipSel;
  if (RM.mode === 'hotspot') { const h = RM.ips.find((a) => a.hotspot); if (h) return h.address; }
  return RM.ips[0].address;
}
function phBase() {
  if (RM.mode === 'net') return RM.netUrl || '';
  const ip = phIp();
  return ip ? 'http://' + ip + ':' + RM.port : '';
}
/* رابط الإقران: الرمز بعد # فلا يصل إلى أي سجل في الشبكة */
function phPairLink() {
  const b = phBase();
  return b && RM.pair ? b + '/#pair=' + RM.pair.code : '';
}
function wifiQrText() {
  const esc = (s) => String(s).replace(/([\\;,:"])/g, '\\$1');
  return 'WIFI:T:WPA;S:' + esc(RM.ssid) + ';P:' + esc(RM.pass) + ';;';
}
function qrImg(text, size) {
  try {
    const q = qrcode(0, 'M'); q.addData(text); q.make();
    const n = q.getModuleCount();
    const cell = Math.max(2, Math.floor((size || 200) / (n + 8)));
    return q.createDataURL(cell, cell * 4);
  } catch (e) { return ''; }
}
function pairLeft() { return RM.pair ? Math.max(0, RM.pair.expires - Date.now()) : 0; }
function mmss(ms) { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

/* ===================== الهوت سبوت والإنترنت ===================== */
async function hotspotToggle() {
  if (RM.hsBusy) return;
  RM.hsBusy = true; RM.hsErr = false; RM.hsMsg = t('phHsWorking'); phPaint();
  const want = !RM.hsOn;
  const r = await window.vjAPI.hotspot(want, RM.ssid, RM.pass);
  RM.hsBusy = false;
  if (r && r.ok) { RM.hsOn = want; RM.hsMsg = want ? t('phHsOn', { ssid: RM.ssid }) : t('phHsOff'); }
  else {
    RM.hsErr = true;
    const e = (r && r.error) || '?';
    RM.hsMsg = e === 'notwindows' ? t('phNotWin') : e === 'noprofile' ? t('phHsNoProfile') : t('phHsFail', { e });
  }
  setTimeout(remoteRefreshIps, 2500);
  setTimeout(remoteRefreshIps, 6000);
  phPaint();
}
async function netToggle() {
  if (RM.netBusy) return;
  if (!RM.on && !(await remoteSetOn(true, true))) return;
  RM.netBusy = true; RM.netMsg = t('phNetStarting'); phPaint();
  if (RM.netUrl) { await window.vjAPI.tunnel(false); RM.netUrl = ''; RM.netMsg = ''; RM.netBusy = false; phPaint(); return; }
  const r = await window.vjAPI.tunnel(true);
  RM.netBusy = false;
  if (r && r.ok) { RM.netUrl = r.url; RM.netMsg = t('phNetOn'); }
  else RM.netMsg = r && r.error === 'notwindows' ? t('phNotWin') : t('phNetFail', { e: (r && r.error) || '?' });
  phPaint();
}

/* ===================== النافذة ===================== */
function fmtAgo(ms) {
  const d = new Date(ms);
  return d.toLocaleDateString(currentLang() === 'ar' ? 'ar' : 'en', { day: 'numeric', month: 'short' }) + ' ' + d.toLocaleTimeString(currentLang() === 'ar' ? 'ar' : 'en', { hour: '2-digit', minute: '2-digit' });
}
function paintDevices() {
  const box = $('#phDevList');
  box.innerHTML = '';
  const online = new Set(RM.clients.map((c) => c.id));
  const list = RM.devices.slice().sort((a, b) => (online.has(b.id) - online.has(a.id)) || (b.lastSeen - a.lastSeen));
  if (!list.length) { const p = document.createElement('p'); p.className = 'note'; p.textContent = t('phNoDevices'); box.appendChild(p); }
  for (const d of list) {
    const row = document.createElement('div');
    row.className = 'ph-dev' + (online.has(d.id) ? ' online' : '') + (d.revoked ? ' revoked' : '');
    row.innerHTML = '<span class="ph-dot"></span><div class="ph-dev-txt"><b></b><small></small></div><select></select><button class="btn sm danger"></button>';
    $('b', row).textContent = d.name;
    $('small', row).textContent = d.revoked ? t('phRevoked') : online.has(d.id) ? t('phOnline') : t('phOffline') + ' · ' + fmtAgo(d.lastSeen);
    const sel = $('select', row);
    for (const r of ROLE_LIST) { const o = document.createElement('option'); o.value = r; o.textContent = t(ROLE_KEY[r]); sel.appendChild(o); }
    sel.value = d.role; sel.disabled = d.revoked;
    sel.addEventListener('change', async () => { await window.vjAPI.remoteRole(d.id, sel.value); remoteRefreshIps(); });
    const b = $('button', row);
    b.textContent = d.revoked ? t('phForget') : t('phRevoke');
    b.addEventListener('click', async () => {
      if (d.revoked) { await window.vjAPI.remoteForget(d.id); }
      else { if (!(await askConfirm(t('phConfirmRevoke', { n: d.name }), t('delete')))) return; await window.vjAPI.remoteRevoke(d.id); }
      remoteRefreshIps();
    });
    box.appendChild(row);
  }
  $('#phDiscAll').disabled = !RM.clients.length;
  $('#phLockRow').hidden = !RM.lock;
  if (RM.lock) $('#phLockTxt').textContent = t('phLocked', { n: RM.lock.name });
}
function phPaint() {
  const btn = $('#btnPhone');
  if (btn) {
    btn.classList.toggle('on', RM.on);
    $('.ph-count', btn).textContent = RM.clients.length ? String(RM.clients.length) : '';
  }
  const box = $('#phModal');
  if (!box || box.hidden) return;
  $('#phPower').textContent = RM.on ? t('phOff') : t('phOn');
  $('#phPower').classList.toggle('primary', !RM.on);
  $('#phBody').hidden = !RM.on;
  $('#phOffNote').hidden = RM.on;
  if (!RM.on) return;
  for (const b of $$('#phModeSeg button')) b.classList.toggle('on', b.dataset.v === RM.mode);
  $('#phHs').hidden = RM.mode !== 'hotspot';
  $('#phLanNote').hidden = RM.mode !== 'lan';
  $('#phNet').hidden = RM.mode !== 'net';
  $('#phSsid').value = RM.ssid;
  const pw = $('#phPass');
  pw.type = RM.showPass ? 'text' : 'password';
  if (document.activeElement !== pw) pw.value = RM.pass;
  $('#phShowPass').textContent = RM.showPass ? t('phHide') : t('phShow');
  $('#phHsBtn').textContent = RM.hsOn ? t('phHsStop') : t('phHsStart');
  $('#phHsBtn').disabled = RM.hsBusy;
  const hm = $('#phHsMsg'); hm.textContent = RM.hsMsg; hm.classList.toggle('err', RM.hsErr);
  $('#phWifiBox').hidden = RM.mode !== 'hotspot';
  if (RM.mode === 'hotspot') $('#phWifiQr').src = qrImg(wifiQrText(), 200);
  $('#phNetBtn').textContent = RM.netUrl ? t('phNetStop') : t('phNetStart');
  $('#phNetBtn').disabled = RM.netBusy;
  $('#phNetMsg').textContent = RM.netMsg;
  // العنوان
  const sel = $('#phIpSel');
  sel.innerHTML = '';
  for (const a of RM.ips) {
    const o = document.createElement('option');
    o.value = a.address; o.textContent = '‎' + a.address + (a.hotspot ? ' · Hotspot' : '') + ' · ' + a.name;
    sel.appendChild(o);
  }
  sel.value = phIp();
  sel.hidden = RM.mode === 'net' || RM.ips.length < 2;
  const link = phPairLink();
  $('#phLink').textContent = phBase() || (RM.mode === 'net' ? '—' : t('phNoNet'));
  $('#phCtlQr').src = link ? qrImg(link, 240) : '';
  $('#phCtlBox').classList.toggle('empty', !link);
  $('#phStep2').textContent = RM.mode === 'hotspot' ? t('phStep2') : t('phScanCtl');
  $('#phServerName').textContent = RM.name;
  const md = RM.mdns && RM.mdns.on && RM.mode !== 'net' ? 'http://' + RM.mdns.host + ':' + RM.port : '';
  $('#phMdnsRow').hidden = !md; $('#phMdns').textContent = md;
  // رمز الإقران
  $('#phRole').value = RM.pairRole;
  paintPairCode();
  $('#phClients').textContent = t('phClients', { n: RM.clients.length });
  $('#phAuto').checked = RM.auto;
  paintDevices();
}
function paintPairCode() {
  if ($('#phModal').hidden || !RM.on) return;
  const left = pairLeft();
  $('#phPairVal').textContent = RM.pair ? RM.pair.code.replace(/(\d{3})(\d{3})/, '$1 $2') : '— — —';
  $('#phPairVal').classList.toggle('expired', !left);
  $('#phPairLeft').textContent = left ? t('phPairLeft', { t: mmss(left) }) : t('phPairExpired');
  const bar = $('#phPairBar i'); if (bar) bar.style.transform = 'scaleX(' + (left / (5 * 60 * 1000)).toFixed(3) + ')';
}
function phOpen() { $('#phModal').hidden = false; phPaint(); remoteRefreshIps(); }
function phClose() { $('#phModal').hidden = true; }

async function remoteInit(saved) {
  saved = saved || {};
  RM.ssid = typeof saved.ssid === 'string' && /^[\x20-\x7e]{1,32}$/.test(saved.ssid) ? saved.ssid : 'VJ-' + rnd(4, '0123456789');
  RM.pass = typeof saved.pass === 'string' && /^[\x20-\x7e]{12,63}$/.test(saved.pass) ? saved.pass : newPass();
  RM.mode = ['hotspot', 'lan', 'net'].includes(saved.mode) ? saved.mode : 'hotspot';
  RM.pairRole = ROLE_LIST.includes(saved.pairRole) ? saved.pairRole : 'operator';
  RM.auto = !!saved.auto;
  if (!window.vjAPI || !window.vjAPI.remoteStart) { const b = $('#btnPhone'); if (b) b.hidden = true; return; }
  window.vjAPI.onRemoteCmd(remoteOnCmd);
  window.vjAPI.onRemoteEvent((e) => {
    if (!e) return;
    if (e.ev === 'clients') {
      const before = new Set(RM.clients.map((c) => c.id));
      RM.clients = (e.data && e.data.list) || []; RM.pvClients = (e.data && e.data.preview) | 0;
      for (const c of RM.clients) if (!before.has(c.id)) toast(t('phConnected', { n: c.name }));
      if (RM.clients.length) RM.lastState = '';
    } else if (e.ev === 'devices') RM.devices = e.data || [];
    else if (e.ev === 'pair') RM.pair = e.data;
    else if (e.ev === 'lock') RM.lock = e.data || null;
    phPaint();
  });
  window.vjAPI.onRemoteTunnel((d) => {
    if (d && d.status === 'downloading') RM.netMsg = t('phNetDownloading');
    else if (d && d.status === 'starting') RM.netMsg = t('phNetStarting');
    else if (d && d.url === '') { RM.netUrl = ''; RM.netMsg = ''; }
    phPaint();
  });

  $('#btnPhone').addEventListener('click', () => { if (!isLearning()) phOpen(); });
  $('#phClose').addEventListener('click', phClose);
  $('#phModal').addEventListener('click', (e) => { if (e.target.id === 'phModal') phClose(); });
  $('#phPower').addEventListener('click', () => remoteSetOn(!RM.on));
  for (const b of $$('#phModeSeg button')) b.addEventListener('click', () => { RM.mode = b.dataset.v; RM.ipSel = ''; phPaint(); saveSoon(); });
  $('#phSsid').addEventListener('change', (e) => { const v = e.target.value.trim(); if (/^[\x20-\x7e]{1,32}$/.test(v)) RM.ssid = v; phPaint(); saveSoon(); });
  $('#phPass').addEventListener('change', (e) => { const v = e.target.value; if (/^[\x20-\x7e]{12,63}$/.test(v)) RM.pass = v; phPaint(); saveSoon(); });
  $('#phShowPass').addEventListener('click', () => { RM.showPass = !RM.showPass; phPaint(); });
  $('#phNewPassBtn').addEventListener('click', () => { RM.pass = newPass(); phPaint(); saveSoon(); });
  $('#phHsBtn').addEventListener('click', hotspotToggle);
  $('#phHsSet').addEventListener('click', () => window.vjAPI.hotspotSettings());
  $('#phNetBtn').addEventListener('click', netToggle);
  $('#phIpSel').addEventListener('change', (e) => { RM.ipSel = e.target.value; phPaint(); });
  $('#phRole').addEventListener('change', async (e) => { RM.pairRole = e.target.value; RM.pair = await window.vjAPI.remotePairNew(RM.pairRole); phPaint(); saveSoon(); });
  $('#phNewCode').addEventListener('click', async () => { RM.pair = await window.vjAPI.remotePairNew(RM.pairRole); phPaint(); });
  $('#phUnlock').addEventListener('click', async () => { await window.vjAPI.remoteUnlock(); RM.lock = null; phPaint(); });
  $('#phDiscAll').addEventListener('click', async () => { if (!(await askConfirm(t('phConfirmDisc'), 'Disconnect All'))) return; await window.vjAPI.remoteDisconnectAll(); });
  $('#phAuto').addEventListener('change', (e) => { RM.auto = e.target.checked; saveSoon(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#phModal').hidden) { phClose(); e.stopImmediatePropagation(); } }, true);

  RM.timer = setInterval(remotePushTick, 200);
  setInterval(remoteSysPoll, 2000);
  setInterval(paintPairCode, 1000);
  setInterval(() => { if (RM.on && !$('#phModal').hidden) remoteRefreshIps(); }, 4000);
  if (RM.auto) await remoteSetOn(true, true);
  remoteRelabel();
}
function remoteRelabel() {
  const sel = $('#phRole');
  if (sel) for (const o of sel.options) o.textContent = t(ROLE_LONG[o.value]);
  phPaint();
}
