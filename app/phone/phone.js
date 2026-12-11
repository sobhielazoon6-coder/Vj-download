'use strict';
/* vj_v6 — لوحة التحكم على الهاتف */

const I18N = {
  ar: {
    pinAsk: 'أدخل رمز الإقران الظاهر في البرنامج على اللابتوب', pinBad: 'الرمز غير صحيح أو انتهت مدته', pinLocked: 'محاولات كثيرة. انتظر دقيقة ثم حاول.',
    noConn: 'لا يوجد اتصال بالبرنامج. تأكد أن الهاتف على نفس الشبكة.', connected: 'متصل', connecting: 'جارٍ الاتصال…', offline: 'غير متصل',
    preview: 'المعاينة', livePreview: 'مباشر', live: 'تشغيل الشاشات', liveOn: 'الشاشات تعمل', blackout: 'إطفاء الصورة',
    master: 'السطوع العام', masterVol: 'الصوت العام', muteAll: 'كتم الكل', stopAll: 'إيقاف الكل',
    columns: 'تشغيل عمود كامل', layers: 'الطبقات', layer: 'طبقة', noClips: 'لا توجد مقاطع في هذه الطبقة. أضفها من اللابتوب.',
    noCols: 'أضف مقاطع من اللابتوب', opacity: 'الشفافية', volume: 'الصوت', close: 'إغلاق', fx: 'المؤثرات',
    playAll: 'الكل', next: 'التالي', restart: 'من البداية', stop: 'إيقاف', mute: 'كتم',
    transition: 'الانتقال', trCut: 'قطع', trFade: 'تلاشٍ', trWipe: 'مسح', trBlack: 'عبر الأسود', trZoom: 'تكبير', transDur: 'مدة الانتقال',
    blendMode: 'طريقة الدمج', bmNormal: 'عادي', bmAdd: 'إضافة', bmScreen: 'شاشة', bmMultiply: 'ضرب',
    playMode: 'عند انتهاء المقطع', pmLoop: 'تكرار', pmNext: 'التالي', pmRandom: 'عشوائي',
    colors: 'الألوان', bright: 'السطوع', contrast: 'التباين', sat: 'التشبع', hue: 'تدوير اللون', tint: 'صبغة لونية',
    effects: 'المؤثرات', blur: 'تمويه', pixel: 'بكسلة', strobe: 'وميض', speed: 'السرعة', mirror: 'مرآة', invert: 'عكس الألوان', audioFade: 'تلاشي الصوت مع الانتقال',
    tip: 'اضغط على أي مقطع لتشغيله من البداية. اسحب الشريط لترى كل المقاطع.', notLive: 'لا شيء يعمل',
    sent: 'تم',
    revoked: 'ألغى البرنامج وصول هذا الهاتف. اطلب رمز إقران جديد.', kicked: 'فُصل هذا الهاتف من البرنامج. اضغط لإعادة الاتصال.', reconnect: 'إعادة الاتصال',
    serverStop: 'توقف خادم التحكم في البرنامج. سيعود الاتصال تلقائيًا عند تشغيله.', denied: 'ليست لديك صلاحية لهذا الأمر',
    failed: 'لم يُنفَّذ الأمر', notSent: 'لم يُرسل الأمر لأن الاتصال انقطع. أعد المحاولة.', confirm: 'تأكيد', cancel: 'إلغاء',
    cfBlack: 'إطفاء الصورة على كل الشاشات الآن؟', cfStopAll: 'إيقاف كل الطبقات الآن؟', cfLiveOff: 'إيقاف الشاشات الخارجية الآن؟ سيرى الجمهور شاشة سوداء.',
    rOwner: 'مالك', rOperator: 'مشغّل', rLighting: 'إضاءة', rViewer: 'مشاهد', logout: 'خروج', cfLogout: 'إلغاء إقران هذا الهاتف؟ ستحتاج رمزًا جديدًا للعودة.',
    program: 'على الهواء', nextScene: 'التالي', activeLayers: 'طبقات تعمل', takeSub: 'تشغيل الجاهز', goSub: 'المشهد التالي', blackSub: 'تأكيد أولًا',
    scene: 'مشهد', scenes: 'المشاهد', noScenes: 'لا توجد مشاهد بعد. أضف مقاطع من اللابتوب.', mixed: 'مختلط', none: '—',
    pgm: 'على الهواء', cue: 'جاهز', play: 'تشغيل', setCue: 'جهّز', clipsN: '{n} مقطع', playingN: '{n} تعمل',
    tHome: 'الرئيسية', tScenes: 'المشاهد', tMedia: 'الوسائط', tScreens: 'الشاشات', tMonitor: 'المراقبة', tDevices: 'الأجهزة',
    toLayer: 'إلى الطبقة', search: 'ابحث في الوسائط…', noMedia: 'لا توجد وسائط. الملفات التي تضيفها في البرنامج تظهر هنا.', noMatch: 'لا نتائج',
    mediaNote: 'تظهر هنا الملفات التي أُضيفت إلى البرنامج فقط، ولا يستطيع الهاتف تصفح ملفات الحاسوب.', add: 'إضافة', inGrid: 'في',
    tyVideo: 'فيديو', tyImage: 'صورة', tyAudio: 'صوت', cfRemove: 'حذف هذا المقطع من الطبقة؟', added2: 'أُضيف إلى الطبقة {l} في الخانة {c}',
    outs: 'الشاشات', noOuts: 'لا توجد شاشات معرّفة في البرنامج.', outLive: 'تعمل', outOff: 'متوقفة', vNormal: 'الصورة', vTest: 'اختبار', vBlack: 'أسود',
    start: 'تشغيل', testWin: 'نافذة تجريبية', dispMissing: 'الشاشة غير موصولة', outsNote: 'كل الشاشات تعرض صورة البرنامج نفسها (مقسّمة حسب إعداد الشاشات في البرنامج).',
    cfOutStop: 'إيقاف «{n}» الآن؟', cfOutMode: 'تغيير ما تعرضه «{n}» الآن؟ سيرى الجمهور التغيير.',
    fps: 'إطارات/ث', dropped: 'إطارات ضائعة', last10: 'آخر 10 ث', total: 'المجموع', cpu: 'المعالج', ram: 'الذاكرة', appMem: 'ذاكرة البرنامج', disk: 'المساحة الحرة',
    gpu: 'كرت الشاشة', temp: 'الحرارة', notAvail: 'غير متاحة', rec: 'التسجيل/البث', notInApp: 'غير موجود في البرنامج', notInAppS: 'لا يوجد', ofT: '{a} من {b}', ofTotal: 'من أصل {b}', ping: 'سرعة الاتصال', phonesN: 'الأجهزة المتصلة',
    quality: 'جودة الرسم', vDrop: 'إطارات فيديو ضائعة', monNote: 'الحرارة لا يعطيها Windows للبرامج العادية دون برامج تشغيل خاصة، لذلك لا نعرض رقمًا غير حقيقي.',
    noAlerts: 'لا توجد تنبيهات. كل شيء طبيعي.', alertsN: '{n} تنبيه',
    aFpsLow: 'الإطارات منخفضة: {v} في الثانية', aDrops: 'ضاع {v} إطار في آخر 10 ثوانٍ', aDiskLow: 'المساحة الحرة قليلة: {v} ميغابايت', aRamHigh: 'الذاكرة ممتلئة {v}%',
    aCpuHigh: 'المعالج مشغول {v}%', aSwGpu: 'الرسم يعمل بالمعالج لا بكرت الشاشة', aOutLost: '«{n}» أُغلقت من خارج البرنامج', aDispMissing: '«{n}»: الشاشة غير موصولة',
    aOutBlack: '«{n}» على الأسود', aOutTest: '«{n}» تعرض صورة اختبار', aClipErr: '{v} مقطع لا يعمل', aBlackout: 'الصورة مطفأة',
    lockMe: 'قفل التحكم لي', unlock: 'فتح القفل', lockedMe: 'التحكم مقفل لهذا الهاتف. الأجهزة الأخرى تشاهد فقط.', lockedOther: 'التحكم مقفل مع «{n}». يمكنك المشاهدة فقط.',
    lockedErr: 'التحكم مقفل مع جهاز آخر', thisPhone: 'هذا الهاتف', devices: 'الأجهزة الموثوقة', disconnectAll: 'فصل كل الأجهزة',
    online: 'متصل', offlineD: 'غير متصل', revokedD: 'ملغى', revoke: 'إلغاء', cfRevoke: 'إلغاء وصول «{n}»؟', cfDiscAll: 'فصل كل الأجهزة الأخرى الآن؟ هواتف المسؤول تبقى متصلة.',
    ownerOnly: 'إدارة الأجهزة للمالك فقط.', noScene: 'لا يوجد مشهد', mb: 'م.ب', gb: 'غ.ب'
  },
  en: {
    pinAsk: 'Enter the pairing code shown in the program on the laptop', pinBad: 'Wrong or expired code', pinLocked: 'Too many tries. Wait a minute and try again.',
    noConn: 'Cannot reach the program. Make sure the phone is on the same network.', connected: 'Connected', connecting: 'Connecting…', offline: 'Offline',
    preview: 'Preview', livePreview: 'LIVE', live: 'Start screens', liveOn: 'Screens on', blackout: 'Blackout',
    master: 'Master', masterVol: 'Master volume', muteAll: 'Mute all', stopAll: 'Stop all',
    columns: 'Trigger a whole column', layers: 'Layers', layer: 'Layer', noClips: 'No clips in this layer. Add them on the laptop.',
    noCols: 'Add clips on the laptop', opacity: 'Opacity', volume: 'Volume', close: 'Close', fx: 'Effects',
    playAll: 'All', next: 'Next', restart: 'Restart', stop: 'Stop', mute: 'Mute',
    transition: 'Transition', trCut: 'Cut', trFade: 'Fade', trWipe: 'Wipe', trBlack: 'Via black', trZoom: 'Zoom', transDur: 'Duration',
    blendMode: 'Blend mode', bmNormal: 'Normal', bmAdd: 'Add', bmScreen: 'Screen', bmMultiply: 'Multiply',
    playMode: 'When a clip ends', pmLoop: 'Loop', pmNext: 'Next', pmRandom: 'Random',
    colors: 'Colors', bright: 'Brightness', contrast: 'Contrast', sat: 'Saturation', hue: 'Hue', tint: 'Tint',
    effects: 'Effects', blur: 'Blur', pixel: 'Pixelate', strobe: 'Strobe', speed: 'Speed', mirror: 'Mirror', invert: 'Invert', audioFade: 'Fade audio with transition',
    tip: 'Tap any clip to play it from the start. Swipe a row to see all clips.', notLive: 'Nothing playing',
    sent: 'Done',
    revoked: 'The program revoked this phone. Ask for a new pairing code.', kicked: 'This phone was disconnected by the program. Tap to reconnect.', reconnect: 'Reconnect',
    serverStop: 'The control server was stopped. The phone reconnects by itself when it starts again.', denied: 'You do not have permission for this',
    failed: 'The command did not run', notSent: 'Not sent because the connection dropped. Try again.', confirm: 'Confirm', cancel: 'Cancel',
    cfBlack: 'Black out all screens now?', cfStopAll: 'Stop all layers now?', cfLiveOff: 'Turn off the external screens now? The audience will see black.',
    rOwner: 'Owner', rOperator: 'Operator', rLighting: 'Lighting', rViewer: 'Viewer', logout: 'Log out', cfLogout: 'Unpair this phone? You will need a new code to come back.',
    program: 'On air', nextScene: 'Next', activeLayers: 'Layers on', takeSub: 'Play the cued scene', goSub: 'Next scene', blackSub: 'asks first',
    scene: 'Scene', scenes: 'Scenes', noScenes: 'No scenes yet. Add clips on the laptop.', mixed: 'Mixed', none: '—',
    pgm: 'On air', cue: 'Cued', play: 'Play', setCue: 'Cue', clipsN: '{n} clips', playingN: '{n} playing',
    tHome: 'Home', tScenes: 'Scenes', tMedia: 'Media', tScreens: 'Screens', tMonitor: 'Monitor', tDevices: 'Devices',
    toLayer: 'To layer', search: 'Search media…', noMedia: 'No media. Files you add in the program show here.', noMatch: 'No results',
    mediaNote: 'Only files added to the program show here. The phone cannot browse the computer\'s files.', add: 'Add', inGrid: 'In',
    tyVideo: 'Video', tyImage: 'Image', tyAudio: 'Audio', cfRemove: 'Remove this clip from the layer?', added2: 'Added to layer {l}, slot {c}',
    outs: 'Screens', noOuts: 'No screens set up in the program.', outLive: 'Live', outOff: 'Off', vNormal: 'Picture', vTest: 'Test', vBlack: 'Black',
    start: 'Start', testWin: 'Test window', dispMissing: 'Display not connected', outsNote: 'All screens show the same program image (split as set up in the program).',
    cfOutStop: 'Stop "{n}" now?', cfOutMode: 'Change what "{n}" shows now? The audience will see it.',
    fps: 'FPS', dropped: 'Dropped frames', last10: 'last 10 s', total: 'total', cpu: 'CPU', ram: 'Memory', appMem: 'Program memory', disk: 'Free disk',
    gpu: 'GPU', temp: 'Temperature', notAvail: 'not available', rec: 'Recording/stream', notInApp: 'not part of the program', notInAppS: 'None', ofT: '{a} of {b}', ofTotal: 'of {b}', ping: 'Connection', phonesN: 'Devices connected',
    quality: 'Render quality', vDrop: 'Video frames dropped', monNote: 'Windows does not give temperatures to normal programs without special drivers, so no fake number is shown.',
    noAlerts: 'No alerts. Everything is normal.', alertsN: '{n} alert(s)',
    aFpsLow: 'Low frame rate: {v} fps', aDrops: '{v} frames dropped in the last 10 s', aDiskLow: 'Low disk space: {v} MB', aRamHigh: 'Memory {v}% full',
    aCpuHigh: 'CPU busy {v}%', aSwGpu: 'Rendering on the CPU, not the GPU', aOutLost: '"{n}" was closed outside the program', aDispMissing: '"{n}": display not connected',
    aOutBlack: '"{n}" is on black', aOutTest: '"{n}" shows a test pattern', aClipErr: '{v} clip(s) cannot play', aBlackout: 'Blackout is on',
    lockMe: 'Lock control to me', unlock: 'Unlock', lockedMe: 'Control is locked to this phone. Other devices can only watch.', lockedOther: 'Control is locked by "{n}". You can only watch.',
    lockedErr: 'Control is locked by another device', thisPhone: 'This phone', devices: 'Trusted devices', disconnectAll: 'Disconnect all devices',
    online: 'Online', offlineD: 'Offline', revokedD: 'Revoked', revoke: 'Revoke', cfRevoke: 'Revoke "{n}"?', cfDiscAll: 'Disconnect all other devices now? Owner phones stay connected.',
    ownerOnly: 'Only the owner manages devices.', noScene: 'No scene', mb: 'MB', gb: 'GB'
  }
};
const TINTS = ['#ff3d7f', '#ff7a1a', '#ffd21a', '#3ddc84', '#3ee0ff', '#3b6bff', '#b06bff', '#ffffff'];
const RANGES = { opacity: [0, 1, 0.01], volume: [0, 1, 0.01], transDur: [0, 4, 0.05], bright: [0, 2, 0.01], contrast: [0, 2, 0.01], sat: [0, 2, 0.01], hue: [-180, 180, 1], tint: [0, 1, 0.01], blur: [0, 1, 0.01], pixel: [0, 1, 0.01], strobe: [0, 1, 0.01], speed: [0.1, 3, 0.05] };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const S = {
  token: localStorage.getItem('vjv6_token') || '', lang: localStorage.getItem('vjv6_lang') || '', st: null, sig: '', ws: null, pv: false,
  lastMsg: 0, dragging: new Set(), sendT: {}, sheetL: null, thumbs: {}, allowed: new Set(), role: '', server: null, dev: null,
  pending: new Map(), retry: 0, retryT: 0, pingT: 0, stopped: false, pairing: false,
  srv: { lock: null }, devices: [], danger: new Set(), tab: localStorage.getItem('vjv6_tab') || 'home', mLayer: '', q: '', rtt: 0, sigs: {}
};

function t(k, o) { let s = (I18N[lang()] && I18N[lang()][k]) || I18N.en[k] || k; if (o) for (const x in o) s = s.split('{' + x + '}').join(String(o[x])); return s; }
function lang() { return S.lang || (S.st && S.st.lang) || 'ar'; }
function applyLang() {
  document.documentElement.lang = lang();
  document.documentElement.dir = lang() === 'ar' ? 'rtl' : 'ltr';
  for (const el of $$('[data-t]')) el.textContent = t(el.dataset.t);
  $('#bLang').textContent = lang() === 'ar' ? 'EN' : 'ع';
  $('#kLang').textContent = lang() === 'ar' ? 'EN' : 'ع';
  $('#mSearch').placeholder = t('search');
}
function toggleLang() { S.lang = lang() === 'ar' ? 'en' : 'ar'; localStorage.setItem('vjv6_lang', S.lang); applyLang(); S.sig = ''; render(); }
let toastT = 0;
function toast(m, err) {
  const el = $('#toast'); el.textContent = m; el.classList.toggle('err', !!err); el.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200);
}
function fmt(s) {
  if (!isFinite(s) || s < 0) s = 0;
  s = Math.round(s);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0');
}
function vib(ms) { try { if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(ms || 12); } catch (e) { /* لا شيء */ } }

/* ===================== الإقران ===================== */
let pinBuf = '';
function paintDots() { $$('#pinDots i').forEach((d, i) => d.classList.toggle('on', i < pinBuf.length)); }
function showLogin(msg) {
  S.stopped = true; closeWs();
  $('#app').hidden = true; $('#login').hidden = false;
  pinBuf = ''; paintDots();
  $('#lgErr').textContent = msg || '';
}
function submitCode(code) {
  S.pairing = true; S.stopped = false;
  connect(code);
}
function pairFailed(err) {
  S.pairing = false;
  const dots = $('#pinDots'); dots.classList.remove('shake'); void dots.offsetWidth; dots.classList.add('shake'); vib(80);
  pinBuf = ''; paintDots();
  $('#lgErr').textContent = err === 'locked' ? t('pinLocked') : err === 'net' ? t('noConn') : t('pinBad');
}
function bindKeypad() {
  for (const b of $$('#keypad button')) {
    b.addEventListener('click', () => {
      if (b.id === 'kLang') { toggleLang(); return; }
      if (S.pairing) return;
      vib(8);
      if (b.dataset.del) pinBuf = pinBuf.slice(0, -1);
      else if (pinBuf.length < 6) pinBuf += b.textContent;
      paintDots();
      if (pinBuf.length === 6) submitCode(pinBuf);
    });
  }
}

/* ===================== الاتصال (WebSocket) =====================
   - عند الانقطاع يعود الاتصال تلقائيًا بانتظار متزايد (0.5 ثم 1 ثم 2… حتى 5 ثوانٍ).
   - لكل أمر رقم فريد؛ إن انقطع الاتصال قبل وصول التأكيد يُعاد إرساله بالرقم نفسه فلا ينفَّذ مرتين.
   - الأمر الذي لم يُرسل خلال 4 ثوانٍ يُلغى ولا يُنفَّذ متأخرًا (والأمر الخطِر خلال ثانيتين). */
function setConn(kind) {
  const d = $('#connDot'); d.className = 'dot' + (kind === 'ok' ? ' ok' : kind === 'wait' ? ' wait' : '');
  const name = S.server && S.server.name ? ' · ' + S.server.name : '';
  $('#connTxt').textContent = t(kind === 'ok' ? 'connected' : kind === 'wait' ? 'connecting' : 'offline') + (kind === 'ok' ? name : '');
}
function wsUrl() { return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws'; }
function closeWs() {
  clearTimeout(S.retryT); clearInterval(S.pingT);
  if (S.ws) { const w = S.ws; S.ws = null; w.onclose = null; w.onmessage = null; w.onerror = null; try { w.close(); } catch (e) { /* لا شيء */ } }
}
function wsSend(obj) { if (S.ws && S.ws.readyState === 1) { S.ws.send(JSON.stringify(obj)); return true; } return false; }
function devName() {
  const ua = navigator.userAgent;
  const m = ua.match(/;\s*([^;)]+?)\s+Build\//) || ua.match(/(iPhone|iPad)/);
  return (m ? m[1] : (/Android/.test(ua) ? 'Android' : 'Phone')).slice(0, 40);
}
function connect(code) {
  closeWs();
  if (!S.token && !code) { showLogin(''); return; }
  setConn('wait');
  let ws;
  try { ws = new WebSocket(wsUrl()); } catch (e) { scheduleReconnect(); return; }
  S.ws = ws;
  let authed = false;
  ws.onopen = () => {
    wsSend({ type: 'hello', client: { name: devName(), platform: 'web' } });
    if (code) wsSend({ type: 'pair', code, name: devName() });
    else wsSend({ type: 'auth', token: S.token });
  };
  ws.onmessage = (ev) => {
    S.lastMsg = Date.now();
    let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
    switch (m.type) {
      case 'welcome':
        authed = true; S.retry = 0; S.pairing = false;
        if (m.token) { S.token = m.token; localStorage.setItem('vjv6_token', m.token); }
        S.server = m.server; S.dev = m.device; S.role = m.device.role; S.allowed = new Set(m.allowed || []); S.danger = new Set(m.danger || []);
        if (code) { history.replaceState(null, '', location.pathname); }
        $('#login').hidden = true; $('#app').hidden = false;
        applyLang(); setConn('ok'); applyRole();
        if (S.pv) wsSend({ type: 'sub', preview: true });
        clearInterval(S.pingT);
        S.pingT = setInterval(() => {
          if (Date.now() - S.lastMsg > 12000) { try { ws.close(); } catch (e) { /* لا شيء */ } return; }
          wsSend({ type: 'ping', t: Date.now() });
        }, 4000);
        flushPending();
        break;
      case 'auth_failed':
        S.stopped = true;
        if (code) { closeWs(); pairFailed(m.error); return; }
        if (m.error === 'locked') { S.stopped = false; return; }
        localStorage.removeItem('vjv6_token'); S.token = '';
        showLogin(m.error === 'revoked' ? t('revoked') : t('pinBad'));
        return;
      case 'state': if (m.srv) S.srv = m.srv; onState(m.data); break;
      case 'devices': S.devices = m.list || []; S.sigs.dev = ''; renderDevices(); break;
      case 'pong': if (m.t) S.rtt = Date.now() - m.t; break;
      case 'thumbs': for (const k in m.map) S.thumbs[k] = 'data:image/jpeg;base64,' + m.map[k]; S.sig = ''; render(); break;
      case 'frame': if (S.pv) $('#pvImg').src = 'data:image/jpeg;base64,' + m.data; break;
      case 'ack': onAck(m); break;
      case 'bye':
        if (m.reason === 'revoked') { localStorage.removeItem('vjv6_token'); S.token = ''; showLogin(t('revoked')); return; }
        if (m.reason === 'server_stop') toast(t('serverStop'), true);
        if (m.reason === 'disconnect_all' || m.reason === 'kicked') { S.stopped = true; closeWs(); setConn('off'); showKicked(); return; }
        break;
      default: break;
    }
  };
  ws.onclose = () => {
    if (S.ws !== ws) return;
    S.ws = null; clearInterval(S.pingT);
    if (code && !authed) { pairFailed('net'); return; }
    if (S.stopped) return;
    setConn('wait');
    scheduleReconnect();
  };
  ws.onerror = () => { /* يتبعه onclose */ };
}
function scheduleReconnect() {
  clearTimeout(S.retryT);
  const d = Math.min(5000, 500 * Math.pow(2, S.retry++));
  S.retryT = setTimeout(() => { if (!S.stopped) connect(); }, d);
}
function showKicked() {
  const b = $('#kicked'); b.hidden = false;
  $('span', b).textContent = t('kicked');
}
function onState(st) {
  if (!st || !st.layers) return;
  setConn('ok');
  const first = !S.st;
  S.st = st;
  if (first) applyLang();
  render();
}

/* ===================== الأوامر ===================== */
const LAYER_CMD = { playall: 'layer.playAll', next: 'layer.next', restart: 'layer.restart', stop: 'layer.stop' };
function uid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const a = new Uint8Array(16); crypto.getRandomValues(a);
  return Array.from(a, (x) => x.toString(16).padStart(2, '0')).join('');
}
/* نفس قواعد الخادم: الأمر الخطِر يحتاج تأكيدًا قبل الإرسال */
function isDanger(cmd, p) {
  if (cmd === 'video.blackout') return p.on === true;
  if (cmd === 'output.live') return p.on === false;
  if (cmd === 'output.mode') return p.mode !== 'normal';
  return ['show.stopAll', 'clip.remove', 'output.stop', 'devices.revoke', 'devices.disconnectAll'].includes(cmd) || (S.danger.has(cmd) && !['video.blackout', 'output.live', 'output.mode'].includes(cmd));
}
function dangerMsg(cmd, p, label) {
  switch (cmd) {
    case 'show.stopAll': return t('cfStopAll');
    case 'video.blackout': return t('cfBlack');
    case 'output.live': return t('cfLiveOff');
    case 'clip.remove': return t('cfRemove');
    case 'output.stop': return t('cfOutStop', { n: label || '' });
    case 'output.mode': return t('cfOutMode', { n: label || '' });
    case 'devices.revoke': return t('cfRevoke', { n: label || '' });
    case 'devices.disconnectAll': return t('cfDiscAll');
    default: return t('confirm') + '?';
  }
}
function confirmBox(msg) {
  return new Promise((resolve) => {
    const box = $('#cfm'); $('#cfmTxt').textContent = msg;
    $('#cfmOk').textContent = t('confirm'); $('#cfmNo').textContent = t('cancel');
    box.hidden = false;
    const done = (v) => { box.hidden = true; $('#cfmOk').onclick = null; $('#cfmNo').onclick = null; resolve(v); };
    $('#cfmOk').onclick = () => { vib(20); done(true); };
    $('#cfmNo').onclick = () => done(false);
  });
}
async function send(cmd, params, opts) {
  params = Object.assign({}, params || {});
  opts = opts || {};
  if (!S.allowed.has(cmd)) { if (!opts.quiet) toast(t('denied'), true); return; }
  const danger = isDanger(cmd, params);
  if (danger) {
    if (!(await confirmBox(dangerMsg(cmd, params, opts.label)))) return;
    params.confirm = true;
  }
  const id = uid();
  return new Promise((resolve) => {
    const p = { id, cmd, params, at: Date.now(), danger, quiet: !!opts.quiet, resolve };
    S.pending.set(id, p);
    if (!wsSend({ type: 'cmd', id, cmd, params })) p.queued = true;
  });
}
function flushPending() {
  const now = Date.now();
  for (const p of Array.from(S.pending.values())) {
    if (now - p.at > (p.danger ? 2000 : 4000)) { S.pending.delete(p.id); if (p.resolve) p.resolve(null); if (!p.quiet) toast(t('notSent'), true); continue; }
    wsSend({ type: 'cmd', id: p.id, cmd: p.cmd, params: p.params });
  }
}
function onAck(m) {
  const p = S.pending.get(m.id);
  S.pending.delete(m.id);
  if (p && p.resolve) p.resolve(m);
  if (!p || m.ok || p.quiet) return;
  toast(m.error === 'forbidden' ? t('denied') : m.error === 'locked_by_other' ? t('lockedErr') : t('failed') + ' (' + m.error + ')', true);
}
setInterval(() => { // تنظيف الأوامر التي لم يصل تأكيدها
  const now = Date.now();
  for (const p of Array.from(S.pending.values())) if (now - p.at > 8000) { S.pending.delete(p.id); if (p.resolve) p.resolve(null); }
}, 2000);
/* إرسال الأشرطة بهدوء: أمر كل 60 ملّي ثانية على الأكثر، والقيمة الأخيرة دائمًا */
function sendThrottled(key, cmd, params) {
  const o = S.sendT[key] || (S.sendT[key] = { t: 0, timer: 0, cmd: null, params: null });
  o.cmd = cmd; o.params = params;
  const now = Date.now();
  if (now - o.t >= 60) { o.t = now; send(cmd, params, { quiet: true }); return; }
  clearTimeout(o.timer);
  o.timer = setTimeout(() => { o.t = Date.now(); send(o.cmd, o.params, { quiet: true }); }, 60 - (now - o.t));
}
/* إخفاء ما لا تسمح به صلاحية الهاتف (لا أزرار شكلية) */
function applyRole() {
  const A = (c) => S.allowed.has(c);
  $('#roleTag').textContent = S.role ? t({ owner: 'rOwner', operator: 'rOperator', lighting: 'rLighting', viewer: 'rViewer' }[S.role]) : '';
  $('#bLive').hidden = !A('output.live');
  $('#bBlack').hidden = !A('video.blackout');
  $('.big-btns').hidden = $('#bLive').hidden;
  $('#bTake').hidden = !A('scene.take');
  $('#bGo').hidden = !A('scene.go');
  $('.act4').hidden = !A('scene.take') && !A('video.blackout') && !A('show.stopAll');
  $('#mMaster').parentNode.hidden = !A('video.master');
  $('#mVol').parentNode.hidden = !A('audio.master');
  $('#bMuteAll').hidden = !A('audio.muteAll');
  $('#bStopAll').hidden = !A('show.stopAll');
  $('#bLock').hidden = !A('control.lock');
  $('.row2', $('.card.master')).hidden = !A('audio.muteAll') && !A('control.lock');
  $('.card.master').hidden = !A('video.master') && !A('audio.master') && !A('audio.muteAll') && !A('control.lock');
  $('#devBox').hidden = !A('devices.list');
  $('#mSearch').hidden = false;
  for (const el of $$('[data-t="columns"], #cols')) el.hidden = !A('column.trigger');
  for (const b of $$('.clip')) b.disabled = !A('clip.trigger');
  for (const el of $$('.sls, .ly-btns')) el.hidden = !A('layer.param');
}

/* ===================== الرسم ===================== */
function paintRange(inp) {
  const mn = parseFloat(inp.min), mx = parseFloat(inp.max);
  inp.style.setProperty('--p', ((parseFloat(inp.value) - mn) / (mx - mn) * 100) + '%');
}
function fmtVal(k, v) {
  if (k === 'hue') return Math.round(v) + '°';
  if (k === 'speed') return v.toFixed(2) + '×';
  if (k === 'transDur') return v.toFixed(1) + 's';
  if (k === 'master' || k === 'masterVol') return Math.round(v * 100) + '%';
  return Math.round(v * 100) + '%';
}
function slider(key, label, val, onInput, color) {
  const r = RANGES[key] || [0, 1, 0.01];
  const w = document.createElement('div'); w.className = 'sl';
  w.innerHTML = '<label></label><input type="range"><output></output>';
  $('label', w).textContent = label;
  const inp = $('input', w); inp.min = r[0]; inp.max = r[1]; inp.step = r[2]; inp.value = val; inp.dataset.k = key;
  if (color) inp.style.setProperty('--c', color);
  const out = $('output', w); out.textContent = fmtVal(key, val);
  paintRange(inp);
  const id = key + ':' + (onInput.lid || '');
  inp.addEventListener('pointerdown', () => S.dragging.add(inp));
  const end = () => setTimeout(() => S.dragging.delete(inp), 400);
  inp.addEventListener('pointerup', end); inp.addEventListener('pointercancel', end); inp.addEventListener('change', end);
  inp.addEventListener('input', () => { const v = parseFloat(inp.value); out.textContent = fmtVal(key, v); paintRange(inp); onInput(v, id); });
  phEnhance(w, key);
  return w;
}
/* v9: كل رقم على الهاتف: اضغط عليه لتكتبه، و − و + للضبط الدقيق، و ↺ لإعادته كما كان */
const PH_DEF = { opacity: 1, volume: 1, transDur: 0.6, bright: 1, contrast: 1, sat: 1, hue: 0, tint: 0, blur: 0, pixel: 0, strobe: 0, speed: 1, master: 1, masterVol: 1 };
function phUnit(key) {
  if (key === 'hue') return { f: 1, step: 1 };
  if (key === 'speed') return { f: 1, step: 0.05 };
  if (key === 'transDur') return { f: 1, step: 0.1 };
  return { f: 100, step: 1 };
}
function phSet(inp, raw) {
  const mn = parseFloat(inp.min), mx = parseFloat(inp.max);
  if (!isFinite(raw)) return;
  inp.value = Math.min(mx, Math.max(mn, raw));
  inp.dispatchEvent(new Event('input', { bubbles: true }));
  inp.dispatchEvent(new Event('change', { bubbles: true }));
}
function phEnhance(w, key) {
  if (w.dataset.ph === '1') return;
  w.dataset.ph = '1'; w.classList.add('phx');
  const inp = $('input', w), out = $('output', w);
  const u = phUnit(key);
  const box = document.createElement('div'); box.className = 'phn';
  const mk = (txt, cls) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = txt; box.appendChild(b); return b; };
  const minus = mk('−', 'm'), plus = mk('+', 'p'), rst = mk('↺', 'r');
  w.appendChild(box);
  const nudge = (d) => { const cur = parseFloat(inp.value) * u.f; const n = Math.round((cur + d * u.step) / u.step) * u.step; phSet(inp, n / u.f); };
  const rep = (b, d) => {
    let tm = 0, iv = 0;
    const stop = () => { clearTimeout(tm); clearInterval(iv); };
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); vib(); nudge(d); stop(); tm = setTimeout(() => { iv = setInterval(() => nudge(d), 80); }, 400); });
    for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, stop);
  };
  rep(minus, -1); rep(plus, 1);
  rst.addEventListener('click', () => { vib(); phSet(inp, PH_DEF[key] !== undefined ? PH_DEF[key] : parseFloat(inp.min)); });
  const mark = () => w.classList.toggle('chg', PH_DEF[key] !== undefined && Math.abs(parseFloat(inp.value) - PH_DEF[key]) > 1e-4);
  inp.addEventListener('input', mark); mark(); w._phMark = mark;
  out.addEventListener('click', () => {
    if (w.querySelector('.phedit')) return;
    const ed = document.createElement('input');
    ed.className = 'phedit'; ed.type = 'text'; ed.inputMode = 'decimal'; ed.dir = 'ltr';
    ed.value = String(Math.round(parseFloat(inp.value) * u.f * 100) / 100);
    out.hidden = true; out.after(ed); ed.focus(); ed.select();
    let done = false;
    const fin = (ok) => {
      if (done) return; done = true;
      if (ok) { const v = parseFloat(String(ed.value).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(',', '.')); if (isFinite(v)) phSet(inp, v / u.f); }
      ed.remove(); out.hidden = false;
    };
    ed.addEventListener('keydown', (e) => { if (e.key === 'Enter') fin(true); else if (e.key === 'Escape') fin(false); });
    ed.addEventListener('blur', () => fin(true));
  });
}
function setSlider(w, v, key) {
  const inp = $('input', w);
  if (S.dragging.has(inp)) return;
  if (Math.abs(parseFloat(inp.value) - v) > 1e-6) { inp.value = v; paintRange(inp); }
  $('output', w).textContent = fmtVal(key, v);
  if (w._phMark) w._phMark();  // v9
}
function structSig(st) {
  return lang() + '|' + st.layers.map((L) => L.id + ':' + L.color + ':' + L.clips.map((c) => c.c + '.' + c.u + '.' + (c.th && S.thumbs[c.u] ? 1 : 0) + '.' + c.ty).join(',')).join(';');
}
function layerName(L) {
  const c = L.cur != null ? L.clips.find((x) => x.u === L.cur) : null;
  return c ? c.n : t('notLive');
}
function buildLayers() {
  const st = S.st, box = $('#layers');
  box.innerHTML = '';
  st.layers.forEach((L, i) => {
    const card = document.createElement('div');
    card.className = 'card layer'; card.style.setProperty('--c', L.color); card.style.animationDelay = (i * 40) + 'ms';
    card.dataset.l = L.id;
    card.innerHTML = '<div class="ly-head"><b></b><span class="ly-name"></span></div>' +
      '<div class="ly-time"><span class="pos">0:00</span><span class="bar"><i></i></span><span class="rem"></span></div>' +
      '<div class="strip"></div><div class="sls"></div>' +
      '<div class="ly-btns">' +
      '<button data-a="playall">▶<small></small></button><button data-a="next">⏭<small></small></button>' +
      '<button data-a="restart">↺<small></small></button><button data-a="stop">■<small></small></button>' +
      '<button data-a="mute">🔇<small></small></button><button data-a="fx">✨<small></small></button></div>';
    $('.ly-head b', card).textContent = t('layer') + ' ' + L.n;
    const lbl = { playall: 'playAll', next: 'next', restart: 'restart', stop: 'stop', mute: 'mute', fx: 'fx' };
    for (const b of $$('.ly-btns button', card)) {
      $('small', b).textContent = t(lbl[b.dataset.a]);
      b.addEventListener('click', () => {
        vib();
        const a = b.dataset.a, cur = layerSt(L.id);
        if (a === 'fx') { openSheet(L.id); return; }
        if (a === 'mute') send('layer.param', { l: L.id, k: 'mute', v: !(cur && cur.mute) });
        else send(LAYER_CMD[a], { l: L.id });
      });
    }
    const strip = $('.strip', card);
    if (!L.clips.length) strip.innerHTML = '<div class="empty"></div>', $('.empty', strip).textContent = t('noClips');
    for (const c of L.clips) {
      const b = document.createElement('button');
      b.className = 'clip' + (c.ty === 'audio' ? ' audio' : '') + (c.err ? ' err' : '');
      b.dataset.u = c.u;
      if (c.th && S.thumbs[c.u]) b.style.backgroundImage = 'url("' + S.thumbs[c.u] + '")';
      b.innerHTML = '<span class="cc"></span><span class="cd"></span><span class="cn"></span>';
      $('.cc', b).textContent = String(c.c + 1);
      $('.cd', b).textContent = c.ty === 'image' ? '∞' : fmt(c.len);
      $('.cn', b).textContent = c.n;
      b.addEventListener('click', () => { vib(); send('clip.trigger', { l: L.id, c: c.c }); });
      strip.appendChild(b);
    }
    const sls = $('.sls', card);
    const op = (v) => sendThrottled('op' + L.id, 'layer.param', { l: L.id, k: 'opacity', v });
    const vo = (v) => sendThrottled('vo' + L.id, 'layer.param', { l: L.id, k: 'volume', v });
    sls.appendChild(slider('opacity', t('opacity'), L.opacity, op, L.color));
    sls.appendChild(slider('volume', t('volume'), L.volume, vo, L.color));
    box.appendChild(card);
  });
  // الأعمدة
  const cols = $('#cols'); cols.innerHTML = '';
  const used = new Set(); for (const L of st.layers) for (const c of L.clips) used.add(c.c);
  const list = Array.from(used).sort((a, b) => a - b);
  if (!list.length) { const s = document.createElement('span'); s.className = 'none'; s.textContent = t('noCols'); cols.appendChild(s); }
  for (const c of list) {
    const b = document.createElement('button'); b.textContent = String(c + 1);
    b.addEventListener('click', () => { vib(); send('column.trigger', { c }); });
    cols.appendChild(b);
  }
}
function layerSt(id) { return S.st ? S.st.layers.find((L) => L.id === id) : null; }
function render() {
  const st = S.st;
  if (!st) return;
  const sig = structSig(st);
  if (sig !== S.sig) { S.sig = sig; buildLayers(); applyRole(); }
  // الأزرار العامة
  $('#bLive').classList.toggle('on', !!st.live);
  $('#bLiveTxt').textContent = st.live ? t('liveOn') : t('live');
  $('#bBlack').classList.toggle('on', !!st.blackout);
  $('#bMuteAll').classList.toggle('on', !!st.muteAll);
  setSlider($('#mMaster').parentNode, st.master, 'master');
  setSlider($('#mVol').parentNode, st.masterVol, 'masterVol');
  for (const L of st.layers) {
    const card = $('.layer[data-l="' + L.id + '"]');
    if (!card) continue;
    $('.ly-name', card).textContent = layerName(L);
    const has = L.cur != null && L.len > 0;
    $('.pos', card).textContent = has ? fmt(L.pos) : '';
    $('.rem', card).textContent = has ? '-' + fmt(Math.max(0, L.len - L.pos)) : (L.cur != null ? '∞' : '');
    $('.bar i', card).style.width = has ? Math.min(100, L.pos / L.len * 100) + '%' : (L.cur != null ? '100%' : '0');
    for (const b of $$('.clip', card)) {
      const u = Number(b.dataset.u);
      b.classList.toggle('on', u === L.cur); b.classList.toggle('pend', u === L.pend);
    }
    $('[data-a="mute"]', card).classList.toggle('on', !!L.mute);
    const sl = $$('.sls .sl', card);
    if (sl[0]) setSlider(sl[0], L.opacity, 'opacity');
    if (sl[1]) setSlider(sl[1], L.volume, 'volume');
  }
  if (S.sheetL) paintSheet();
  renderHome(); renderLock();
  if (S.tab === 'scenes') renderScenes();
  if (S.tab === 'media') renderMedia();
  if (S.tab === 'screens') renderOuts();
  if (S.tab === 'monitor') renderMonitor();
  if (S.tab === 'devices') renderDevices();
  renderBadges();
}

/* ===================== لوحة المؤثرات ===================== */
function seg(key, opts, cur, onPick) {
  const w = document.createElement('div'); w.className = 'seg'; w.dataset.k = key;
  for (const [v, label] of opts) {
    const b = document.createElement('button'); b.textContent = t(label); b.dataset.v = String(v);
    b.classList.toggle('on', String(cur) === String(v));
    b.addEventListener('click', () => { vib(); onPick(v); for (const x of $$('button', w)) x.classList.toggle('on', x === b); });
    w.appendChild(b);
  }
  return w;
}
function h(txt) { const d = document.createElement('div'); d.className = 'sh-h'; d.textContent = txt; return d; }
function openSheet(id) {
  const L = layerSt(id); if (!L) return;
  S.sheetL = id;
  send('layer.select', { l: id }, { quiet: true });
  const body = $('#shBody'); body.innerHTML = '';
  $('#shTitle').textContent = t('layer') + ' ' + L.n + ' · ' + t('fx');
  $('#sheet').style.setProperty('--acc', L.color);
  const P = (k, v) => send('layer.param', { l: id, k, v });
  const PT = (k) => (v) => sendThrottled(k + id, 'layer.param', { l: id, k, v });
  body.appendChild(h(t('transition')));
  body.appendChild(seg('transMode', [[0, 'trCut'], [1, 'trFade'], [2, 'trWipe'], [3, 'trBlack'], [4, 'trZoom']], L.transMode, (v) => P('transMode', v)));
  body.appendChild(slider('transDur', t('transDur'), L.transDur, PT('transDur')));
  body.appendChild(h(t('playMode')));
  body.appendChild(seg('playMode', [['loop', 'pmLoop'], ['next', 'pmNext'], ['random', 'pmRandom']], L.playMode, (v) => P('playMode', v)));
  body.appendChild(h(t('blendMode')));
  body.appendChild(seg('blend', [[0, 'bmNormal'], [1, 'bmAdd'], [2, 'bmScreen'], [3, 'bmMultiply']], L.blend, (v) => P('blend', v)));
  body.appendChild(h(t('colors')));
  for (const k of ['bright', 'contrast', 'sat', 'hue', 'tint']) body.appendChild(slider(k, t(k), L[k], PT(k)));
  const sw = document.createElement('div'); sw.className = 'sw';
  for (const c of TINTS) {
    const b = document.createElement('button'); b.style.background = c; b.dataset.c = c;
    b.addEventListener('click', () => { vib(); P('tintColor', c); });
    sw.appendChild(b);
  }
  body.appendChild(sw);
  body.appendChild(h(t('effects')));
  for (const k of ['blur', 'pixel', 'strobe', 'speed']) body.appendChild(slider(k, t(k), L[k], PT(k)));
  const tg = document.createElement('div'); tg.className = 'tg';
  for (const k of ['mirror', 'invert', 'audioFade']) {
    const b = document.createElement('button'); b.className = 'pill'; b.dataset.k = k; b.textContent = t(k);
    b.addEventListener('click', () => { vib(); const cur = layerSt(id); P(k, !(cur && cur[k])); });
    tg.appendChild(b);
  }
  body.appendChild(tg);
  $('#sheet').hidden = false; $('#sheetBg').hidden = false;
  paintSheet();
}
function paintSheet() {
  const L = layerSt(S.sheetL);
  if (!L) { closeSheet(); return; }
  for (const w of $$('#shBody .sl')) { const k = $('input', w).dataset.k; if (k in L) setSlider(w, L[k], k); }
  for (const s of $$('#shBody .seg')) for (const b of $$('button', s)) b.classList.toggle('on', String(L[s.dataset.k]) === b.dataset.v);
  for (const b of $$('#shBody .sw button')) b.classList.toggle('on', L.tint > 0.04 && L.tintColor.toLowerCase() === b.dataset.c);
  for (const b of $$('#shBody .tg .pill')) b.classList.toggle('on', !!L[b.dataset.k]);
}
function closeSheet() { S.sheetL = null; $('#sheet').hidden = true; $('#sheetBg').hidden = true; }



/* ===================== vj_v6: التبويبات والشاشات الجديدة ===================== */
function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function sceneName(c) { return c >= 0 ? t('scene') + ' ' + (c + 1) : c === -2 ? t('mixed') : t('none'); }
function bytes(n) { if (n == null) return '—'; return n >= 1024 ** 3 ? (n / 1024 ** 3).toFixed(1) + ' ' + t('gb') : Math.round(n / 1024 ** 2) + ' ' + t('mb'); }
function showTab(name) {
  if (!$('.tab[data-tab="' + name + '"]')) name = 'home';
  S.tab = name; localStorage.setItem('vjv6_tab', name);
  for (const el of $$('.tab')) el.hidden = el.dataset.tab !== name;
  for (const b of $$('#tabs button')) b.classList.toggle('on', b.dataset.go === name);
  S.sigs = {};
  if (S.st) render();
  window.scrollTo(0, 0);
}
function myLock() { return S.srv.lock && S.dev && S.srv.lock.id === S.dev.id; }
function lockedOut() { return !!(S.srv.lock && !myLock() && S.role !== 'owner'); }
function renderLock() {
  const L = S.srv.lock, bar = $('#lockBar');
  bar.hidden = !L;
  bar.classList.toggle('mine', !!myLock());
  if (L) {
    $('#lockTxt').textContent = myLock() ? t('lockedMe') : t('lockedOther', { n: L.name });
    const b = $('#lockBarBtn');
    b.hidden = !(myLock() || S.role === 'owner');
    b.textContent = t('unlock');
  }
  const bl = $('#bLock');
  bl.textContent = myLock() ? '🔓 ' + t('unlock') : '🔒 ' + t('lockMe');
  bl.classList.toggle('on', !!myLock());
  bl.disabled = lockedOut();
  document.body.classList.toggle('locked-out', lockedOut());
}
function renderHome() {
  const st = S.st;
  $('#hPc').textContent = (S.server && S.server.name) || '';
  const lb = $('#hLive'); lb.textContent = st.live ? 'LIVE' : 'OFF'; lb.classList.toggle('on', !!st.live);
  $('#hProg').textContent = st.program === -1 ? t('none') : sceneName(st.program);
  $('#hNext').textContent = st.next >= 0 ? sceneName(st.next) + (st.cue >= 0 ? ' · ' + t('cue') : '') : t('none');
  $('#hAct').textContent = String(st.active || 0) + ' / ' + st.layers.length;
  const al = st.alerts || [];
  const bad = al.filter((a) => a.lv !== 'info');
  const h = $('#hAlerts');
  h.hidden = !bad.length;
  if (bad.length) { h.textContent = '⚠ ' + alertText(bad[0]) + (bad.length > 1 ? '  (+' + (bad.length - 1) + ')' : ''); h.classList.toggle('bad', bad.some((a) => a.lv === 'bad')); }
  $('#bTake').disabled = !st.scenes || !st.scenes.length;
  $('#bGo').disabled = !st.scenes || !st.scenes.length;
  $('#bBlack').classList.toggle('on', !!st.blackout);
}
function renderBadges() {
  const n = ((S.st && S.st.alerts) || []).filter((a) => a.lv !== 'info').length;
  const nb = $('#nbAlerts'); nb.textContent = n ? String(n) : ''; nb.hidden = !n;
}
/* ----- المشاهد ----- */
function renderScenes() {
  const st = S.st, box = $('#scenes');
  const sig = lang() + JSON.stringify(st.scenes) + st.program + '|' + st.cue + '|' + Object.keys(S.thumbs).length;
  if (S.sigs.sc === sig) return; S.sigs.sc = sig;
  box.innerHTML = '';
  if (!st.scenes.length) { box.innerHTML = '<div class="empty"></div>'; $('.empty', box).textContent = t('noScenes'); return; }
  for (const sc of st.scenes) {
    const card = document.createElement('div');
    card.className = 'card scene' + (sc.c === st.program ? ' pgm' : '') + (sc.c === st.cue ? ' cue' : '');
    card.dataset.c = sc.c;
    const ths = [];
    for (const L of st.layers) { const cl = L.clips.find((x) => x.c === sc.c); if (cl && cl.th && S.thumbs[cl.u]) ths.push(S.thumbs[cl.u]); }
    card.innerHTML = '<div class="sc-head"><b></b><span class="tags"></span></div><div class="sc-th"></div><small class="sc-sub"></small>' +
      '<div class="sc-btns"><button class="pill" data-a="play"></button><button class="pill" data-a="cue"></button><button class="pill" data-a="stop"></button></div>';
    $('b', card).textContent = sceneName(sc.c);
    const tags = $('.tags', card);
    if (sc.c === st.program) tags.innerHTML += '<i class="tg-pgm"></i>';
    if (sc.c === st.cue) tags.innerHTML += '<i class="tg-cue"></i>';
    const p = $('.tg-pgm', tags); if (p) p.textContent = t('pgm');
    const q = $('.tg-cue', tags); if (q) q.textContent = t('cue');
    const th = $('.sc-th', card);
    for (const src of ths.slice(0, 4)) { const i = document.createElement('i'); i.style.backgroundImage = 'url("' + src + '")'; th.appendChild(i); }
    if (!ths.length) th.hidden = true;
    $('.sc-sub', card).textContent = t('clipsN', { n: sc.n }) + (sc.on ? ' · ' + t('playingN', { n: sc.on }) : '');
    const bp = $('[data-a="play"]', card), bc = $('[data-a="cue"]', card), bs = $('[data-a="stop"]', card);
    bp.textContent = '▶ ' + t('play'); bc.textContent = t('setCue'); bs.textContent = '■ ' + t('stop');
    bp.hidden = !S.allowed.has('column.trigger'); bc.hidden = !S.allowed.has('scene.cue'); bs.hidden = !S.allowed.has('scene.stop');
    bs.disabled = !sc.on;
    bp.addEventListener('click', () => { vib(); send('column.trigger', { c: sc.c }); });
    bc.addEventListener('click', () => { vib(); send('scene.cue', { c: sc.c }); });
    bs.addEventListener('click', () => { vib(); send('scene.stop', { c: sc.c }); });
    box.appendChild(card);
  }
}
/* ----- الوسائط ----- */
function layerN(id) { const L = layerSt(id); return L ? L.n : '?'; }
function renderMedia() {
  const st = S.st;
  if (!S.mLayer || !layerSt(S.mLayer)) S.mLayer = st.sel || (st.layers[0] && st.layers[0].id) || '';
  const seg = $('#mLayer');
  const lsig = lang() + st.layers.map((L) => L.id + L.color).join() + S.mLayer;
  if (S.sigs.ml !== lsig) {
    S.sigs.ml = lsig; seg.innerHTML = '';
    for (const L of st.layers) {
      const b = document.createElement('button'); b.textContent = String(L.n); b.style.setProperty('--c', L.color);
      b.classList.toggle('on', L.id === S.mLayer);
      b.addEventListener('click', () => { vib(); S.mLayer = L.id; S.sigs = {}; renderMedia(); });
      seg.appendChild(b);
    }
  }
  const q = S.q.trim().toLowerCase();
  const items = (st.media || []).filter((m) => !q || m.n.toLowerCase().includes(q));
  const sig = lang() + q + JSON.stringify(items) + S.mLayer + Object.keys(S.thumbs).length;
  if (S.sigs.md === sig) return; S.sigs.md = sig;
  const box = $('#mList'); box.innerHTML = '';
  if (!(st.media || []).length || !items.length) {
    const e = document.createElement('div'); e.className = 'empty'; e.textContent = (st.media || []).length ? t('noMatch') : t('noMedia'); box.appendChild(e); return;
  }
  const canPlay = S.allowed.has('media.play'), canAdd = S.allowed.has('media.add'), canRm = S.allowed.has('clip.remove');
  for (const m of items.slice().reverse()) {
    const row = document.createElement('div'); row.className = 'card media-row'; row.dataset.id = m.id;
    row.innerHTML = '<span class="m-th"></span><div class="m-txt"><b></b><small></small><div class="m-at"></div></div>' +
      '<div class="m-btns"><button class="pill" data-a="play">▶</button><button class="pill" data-a="add">＋</button></div>';
    if (m.th && S.thumbs[m.id]) $('.m-th', row).style.backgroundImage = 'url("' + S.thumbs[m.id] + '")';
    else $('.m-th', row).classList.add(m.ty || 'video');
    $('b', row).textContent = m.n;
    $('small', row).textContent = t(m.ty === 'image' ? 'tyImage' : m.ty === 'audio' ? 'tyAudio' : 'tyVideo') + (m.len ? ' · ' + fmt(m.len) : '');
    const at = $('.m-at', row);
    for (const [l, c] of m.at) {
      const chip = document.createElement('span'); chip.className = 'chip';
      chip.textContent = t('layer') + ' ' + layerN(l) + ' · ' + (c + 1);
      if (canRm) {
        const x = document.createElement('button'); x.textContent = '✕'; x.setAttribute('aria-label', 'remove');
        x.addEventListener('click', () => { vib(); send('clip.remove', { l, c }); });
        chip.appendChild(x);
      }
      at.appendChild(chip);
    }
    const bp = $('[data-a="play"]', row), ba = $('[data-a="add"]', row);
    bp.hidden = !canPlay; ba.hidden = !canAdd;
    bp.addEventListener('click', async () => { vib(); await send('media.play', { id: m.id, l: S.mLayer }); });
    ba.addEventListener('click', async () => {
      vib();
      const a = await send('media.add', { id: m.id, l: S.mLayer });
      if (a && a.ok && a.data) toast(t('added2', { l: layerN(a.data.l), c: a.data.c + 1 }));
    });
    box.appendChild(row);
  }
}
/* ----- الشاشات ----- */
function renderOuts() {
  const outs = S.st.outputs || [];
  const sig = lang() + JSON.stringify(outs);
  if (S.sigs.out === sig) return; S.sigs.out = sig;
  const box = $('#outs'); box.innerHTML = '';
  if (!outs.length) { box.innerHTML = '<div class="empty"></div>'; $('.empty', box).textContent = t('noOuts'); return; }
  for (const o of outs) {
    const card = document.createElement('div'); card.className = 'card out' + (o.live ? ' live' : ''); card.dataset.id = o.id;
    card.innerHTML = '<div class="o-head"><span class="o-dot"></span><b></b><span class="o-st"></span></div><small class="o-sub"></small>' +
      '<div class="seg o-mode"></div><button class="pill wide o-btn"></button>';
    $('b', card).textContent = o.name;
    $('.o-st', card).textContent = o.live ? t('outLive') : t('outOff');
    $('.o-sub', card).textContent = o.w + '×' + o.h + ' · ' + (o.missing ? t('dispMissing') : o.display ? o.display : t('testWin'));
    const seg = $('.o-mode', card);
    for (const [v, k] of [['normal', 'vNormal'], ['test', 'vTest'], ['black', 'vBlack']]) {
      const b = document.createElement('button'); b.textContent = t(k); b.dataset.v = v; b.classList.toggle('on', o.view === v);
      b.addEventListener('click', () => { if (o.view === v) return; vib(); send('output.mode', { id: o.id, mode: v }, { label: o.name }); });
      seg.appendChild(b);
    }
    seg.hidden = !S.allowed.has('output.mode');
    const btn = $('.o-btn', card);
    btn.textContent = o.live ? '■ ' + t('stop') : '▶ ' + t('start');
    btn.classList.toggle('danger-o', o.live);
    btn.hidden = !S.allowed.has(o.live ? 'output.stop' : 'output.start');
    btn.addEventListener('click', () => { vib(); send(o.live ? 'output.stop' : 'output.start', { id: o.id }, { label: o.name }); });
    box.appendChild(card);
  }
}
/* ----- المراقبة ----- */
function alertText(a) {
  const k = 'a' + a.k.charAt(0).toUpperCase() + a.k.slice(1);
  return t(k, { v: a.v, n: a.n });
}
function tile(label, val, sub, lv) {
  return '<div class="tile' + (lv ? ' ' + lv : '') + '"><small>' + esc(label) + '</small><b>' + esc(val) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</div>';
}
function renderMonitor() {
  const st = S.st, m = st.mon || {};
  const al = st.alerts || [];
  const box = $('#alertList');
  box.innerHTML = al.length ? al.map((a) => '<div class="alert ' + a.lv + '">' + esc(alertText(a)) + '</div>').join('') : '<div class="alert ok">' + esc(t('noAlerts')) + '</div>';
  const ramUsed = m.ramT ? m.ramT - m.ramF : null;
  const pct = (a, b) => (a != null && b ? Math.round(100 * a / b) + '%' : '—');
  $('#monGrid').innerHTML =
    tile(t('fps'), m.fps || 0, m.comp, m.fps && m.fps < 25 ? 'warn' : '') +
    tile(t('dropped'), m.drop10 || 0, t('last10') + ' · ' + t('total') + ' ' + (m.dropped || 0), m.drop10 >= 20 ? 'warn' : '') +
    tile(t('cpu'), m.cpu == null ? '…' : m.cpu + '%', (m.cores || '') + (m.cores ? '× ' : '') + (m.cpuName || ''), m.cpu > 90 ? 'warn' : '') +
    tile(t('ram'), pct(ramUsed, m.ramT), t('ofT', {a: bytes(ramUsed), b: bytes(m.ramT)}), m.ramT && ramUsed / m.ramT > 0.9 ? 'warn' : '') +
    tile(t('appMem'), bytes(m.appMem), '') +
    tile(t('disk'), bytes(m.diskF), m.diskT ? t('ofTotal', {b: bytes(m.diskT)}) : '', m.diskF != null && m.diskF < 2 * 1024 ** 3 ? 'bad' : '') +
    tile(t('gpu'), m.sw ? 'CPU' : 'GPU', m.gpu, m.sw ? 'warn' : '') +
    tile(t('quality'), m.quality || '—', '') +
    tile(t('vDrop'), m.vDrop || 0, '') +
    tile(t('temp'), t('notAvail'), '') +
    tile(t('rec'), t('notInAppS'), t('notInApp')) +
    tile(t('ping'), S.rtt ? S.rtt + ' ms' : '…', t('phonesN') + ': ' + (m.phones || 0), S.rtt > 300 ? 'warn' : '');
}
/* ----- الأجهزة ----- */
function renderDevices() {
  $('#meName').textContent = S.dev ? S.dev.name : '';
  $('#meRole').textContent = S.role ? t({ owner: 'rOwner', operator: 'rOperator', lighting: 'rLighting', viewer: 'rViewer' }[S.role]) : '';
  if (!S.allowed.has('devices.list')) return;
  const sig = lang() + JSON.stringify(S.devices);
  if (S.sigs.dev === sig) return; S.sigs.dev = sig;
  const box = $('#devList'); box.innerHTML = '';
  for (const d of S.devices) {
    const row = document.createElement('div'); row.className = 'card dev' + (d.online ? ' online' : '') + (d.revoked ? ' revoked' : '');
    row.innerHTML = '<span class="o-dot"></span><div class="d-txt"><b></b><small></small></div><select></select><button class="pill danger-o"></button>';
    $('b', row).textContent = d.name + (S.dev && d.id === S.dev.id ? ' ★' : '');
    $('small', row).textContent = d.revoked ? t('revokedD') : d.online ? t('online') : t('offlineD');
    const sel = $('select', row);
    for (const r of ['owner', 'operator', 'lighting', 'viewer']) { const o = document.createElement('option'); o.value = r; o.textContent = t({ owner: 'rOwner', operator: 'rOperator', lighting: 'rLighting', viewer: 'rViewer' }[r]); sel.appendChild(o); }
    sel.value = d.role;
    const self = S.dev && d.id === S.dev.id;
    sel.disabled = d.revoked || self;
    sel.addEventListener('change', () => send('devices.role', { id: d.id, role: sel.value }));
    const b = $('button', row); b.textContent = t('revoke'); b.hidden = d.revoked || self;
    b.addEventListener('click', () => send('devices.revoke', { id: d.id }, { label: d.name }));
    box.appendChild(row);
  }
}
function bindV5() {
  for (const b of $$('#tabs button')) b.addEventListener('click', () => { vib(6); showTab(b.dataset.go); });
  $('#bTake').addEventListener('click', () => { vib(20); send('scene.take', {}); });
  $('#bGo').addEventListener('click', () => { vib(20); send('scene.go', {}); });
  $('#bLock').addEventListener('click', () => { vib(); send('control.lock', { on: !myLock() }); });
  $('#lockBarBtn').addEventListener('click', () => { vib(); send('control.lock', { on: false }); });
  $('#hAlerts').addEventListener('click', () => showTab('monitor'));
  $('#mSearch').addEventListener('input', (e) => { S.q = e.target.value; renderMedia(); });
  $('#bDiscAll').addEventListener('click', () => { vib(); send('devices.disconnectAll', {}); });
}

/* ===================== البدء ===================== */
function bindTop() {
  $('#bLang').addEventListener('click', toggleLang);
  $('#bPv').addEventListener('click', () => {
    S.pv = !S.pv;
    $('#bPv').classList.toggle('on', S.pv); $('#pvWrap').hidden = !S.pv;
    wsSend({ type: 'sub', preview: S.pv });
  });
  $('#bLive').addEventListener('click', () => { vib(20); send('output.live', { on: !(S.st && S.st.live) }); });
  $('#bBlack').addEventListener('click', () => { vib(20); send('video.blackout', { on: !(S.st && S.st.blackout) }); });
  $('#bMuteAll').addEventListener('click', () => { vib(); send('audio.muteAll', { on: !(S.st && S.st.muteAll) }); });
  $('#bStopAll').addEventListener('click', () => { vib(); send('show.stopAll', {}); });
  const m = $('#mMaster'), v = $('#mVol');
  m.dataset.k = 'master'; v.dataset.k = 'masterVol';
  for (const [inp, c] of [[m, 'video.master'], [v, 'audio.master']]) {
    paintRange(inp);
    inp.addEventListener('pointerdown', () => S.dragging.add(inp));
    const end = () => setTimeout(() => S.dragging.delete(inp), 400);
    inp.addEventListener('pointerup', end); inp.addEventListener('pointercancel', end); inp.addEventListener('change', end);
    inp.addEventListener('input', () => { const x = parseFloat(inp.value); paintRange(inp); inp.nextElementSibling.textContent = Math.round(x * 100) + '%'; sendThrottled(c, c, { v: x }); });
    phEnhance(inp.parentNode, inp.dataset.k);  // v9
  }
  $('#shClose').addEventListener('click', closeSheet);
  $('#sheetBg').addEventListener('click', closeSheet);
  $('#bOut').addEventListener('click', async () => {
    if (!(await confirmBox(t('cfLogout')))) return;
    localStorage.removeItem('vjv6_token'); S.token = '';
    showLogin('');
  });
  bindV5();
  $('#kicked').addEventListener('click', () => { $('#kicked').hidden = true; S.stopped = false; S.retry = 0; connect(); });
  const wake = () => { if (!document.hidden && S.token && !S.stopped && (!S.ws || S.ws.readyState > 1)) { S.retry = 0; connect(); } };
  document.addEventListener('visibilitychange', wake);
  window.addEventListener('online', wake);
}

/* ===================== vj_v10: إشعار التحديث (برنامج الكمبيوتر وتطبيق الهاتف) ===================== */
Object.assign(I18N.ar, {
  updPc: 'يوجد تحديث لبرنامج الكمبيوتر: {v}', updPcDl: 'الكمبيوتر يتنزّل تحديث {v}… {pct}%', updPcBtn: 'حدّث الكمبيوتر',
  cfUpdate: 'تثبيت التحديث {v} الآن؟ سيُعاد تشغيل البرنامج على الكمبيوتر ويتوقف العرض لثوانٍ، ثم يعود المشروع كما كان.',
  updApk: 'نسخة أحدث من تطبيق الهاتف: {v}', updApkBtn: 'تحديث التطبيق',
  updApkOld: 'لتحديث التطبيق هذه المرة: حمّل vj_remote.apk من صفحة تحميل vj وثبّته. بعدها يتحدث التطبيق من هذا الزر.', updSent: 'أُرسل أمر التحديث. سيعود الاتصال بعد إعادة التشغيل.'
});
Object.assign(I18N.en, {
  updPc: 'A computer update is available: {v}', updPcDl: 'The computer is downloading update {v}… {pct}%', updPcBtn: 'Update computer',
  cfUpdate: 'Install update {v} now? The app restarts on the computer and the show stops for a few seconds, then the project comes back as it was.',
  updApk: 'A newer phone app is available: {v}', updApkBtn: 'Update app',
  updApkOld: 'To update the app this time, download vj_remote.apk from the vj download page and install it. After that the app updates from this button.', updSent: 'Update sent. The connection returns after the restart.'
});
const V10P = { apk: null, apkChecked: false };
function v10VerNewer(a, b) {
  const x = String(a || '').replace(/^v/, '').split('.').map(Number), y = String(b || '').replace(/^v/, '').split('.').map(Number);
  for (let i = 0; i < 3; i++) { if ((x[i] || 0) > (y[i] || 0)) return true; if ((x[i] || 0) < (y[i] || 0)) return false; }
  return false;
}
function v10ApkCheck() {
  if (V10P.apkChecked || !window.VJ || typeof window.VJ.version !== 'function') return;
  V10P.apkChecked = true;
  let mine = ''; try { mine = window.VJ.version(); } catch (e) { mine = ''; }
  if (!mine) return;
  fetch('https://api.github.com/repos/sobhielazoon6-coder/Vi/releases/latest', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => { if (j && j.tag_name && v10VerNewer(j.tag_name, mine)) { V10P.apk = String(j.tag_name).replace(/^v/, ''); v10PaintUpd(); } })
    .catch(() => { /* بلا إنترنت: لا شيء */ });
}
function v10PaintUpd() {
  let b = $('#v10Upd');
  if (!b) {
    b = document.createElement('div'); b.id = 'v10Upd'; b.hidden = true;
    b.innerHTML = '<div class="v10u-row" id="v10UpdPc" hidden><span class="v10u-dot"></span><span class="v10u-t"></span><button class="pill" id="v10UpdPcBtn"></button></div>' +
      '<div class="v10u-row" id="v10UpdApk" hidden><span class="v10u-dot apk"></span><span class="v10u-t"></span><button class="pill" id="v10UpdApkBtn"></button></div>';
    const lb = $('#lockBar'); lb.parentNode.insertBefore(b, lb.nextSibling);
    $('#v10UpdPcBtn').addEventListener('click', async () => {
      const u = (S.st && S.st.upd) || {};
      const r = await send('app.update', {}, { label: u.v });
      if (r !== undefined) toast(t('updSent'));
    });
    $('#v10UpdApkBtn').addEventListener('click', () => {
      if (window.VJ && typeof window.VJ.updateApk === 'function') { try { window.VJ.updateApk(); } catch (e) { toast(t('updApkOld')); } }
      else toast(t('updApkOld'));
    });
  }
  const u = (S.st && S.st.upd) || {};
  const pcShow = (u.state === 'ready' && S.allowed.has('app.update')) || u.state === 'downloading';
  const pc = $('#v10UpdPc');
  pc.hidden = !pcShow;
  if (pcShow) {
    $('.v10u-t', pc).textContent = u.state === 'ready' ? t('updPc', { v: u.v }) : t('updPcDl', { v: u.v, pct: u.pct | 0 });
    const bt = $('#v10UpdPcBtn'); bt.hidden = u.state !== 'ready'; bt.textContent = t('updPcBtn');
  }
  const ap = $('#v10UpdApk');
  ap.hidden = !V10P.apk;
  if (V10P.apk) { $('.v10u-t', ap).textContent = t('updApk', { v: V10P.apk }); $('#v10UpdApkBtn').textContent = t('updApkBtn'); }
  b.hidden = pc.hidden && ap.hidden;
}
(function v10PhoneHooks() {
  const baseRender = render;
  render = function () { baseRender(); v10PaintUpd(); v10ApkCheck(); };
  const baseMsg = dangerMsg;
  dangerMsg = function (cmd, p, label) { return cmd === 'app.update' ? t('cfUpdate', { v: label || '' }) : baseMsg(cmd, p, label); };
})();
(function boot() {
  bindKeypad(); bindTop(); applyLang(); showTab(S.tab);
  // رابط رمز QR: http://IP:PORT/#pair=123456 — الرمز بعد # فلا يُرسل في أي طلب شبكة
  const m = /[#&]pair=(\d{6})/.exec(location.hash);
  if (m) { history.replaceState(null, '', location.pathname); $('#login').hidden = false; submitCode(m[1]); return; }
  if (S.token) { $('#app').hidden = false; S.stopped = false; connect(); }
  else showLogin('');
})();
