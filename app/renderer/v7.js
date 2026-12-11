'use strict';
/* vj_v7 — الإضافات الجديدة:
   - تحويل الفيديو غير المدعوم (mov بترميز ProRes/HAP...) تلقائيًا، مع نسبة التقدم في الخلية، والأصل لا يُلمس.
   - إعدادات الأعمدة: تشغيل عمود يوقف الطبقات الفارغة فيه (مثل Resolume)، ومفاتيح الأرقام تشغل العمود.
   - التحديث التلقائي: إشعار لطيف «نسخة جديدة جاهزة» وزر «أعد التشغيل الآن»، دون قطع العرض. */

i18nAdd({
  ar: {
    converting: 'تحويل {pct}%', convQueued: 'بانتظار التحويل',
    convStart: '«{name}» بصيغة لا يقرؤها المحرك مباشرة. أحوّله الآن إلى صيغة مناسبة، والملف الأصلي لا يُمس.',
    convDone: 'جاهز: «{name}» يعمل الآن.', convFail: 'تعذّر تحويل «{name}».',
    convNoTool: 'أداة التحويل غير موجودة في هذه النسخة. ثبّت البرنامج من المثبّت الجديد لتشغيل ملفات mov.',
    convNoPath: 'لا أستطيع الوصول إلى مسار «{name}» لتحويله. اسحبه من مجلده مباشرة.',
    colsTitle: 'الأعمدة ومفاتيح الأرقام',
    colClearsOn: 'العمود يوقف الطبقات الفارغة', colClearsOff: 'العمود لا يوقف شيئًا',
    colClearsNote: 'مثل Resolume: عند تشغيل عمود، كل طبقة ليس فيها مقطع في هذا العمود تتوقف.',
    numKeysCol: 'الأرقام: العمود كاملاً', numKeysLayer: 'الأرقام: الطبقة المحددة',
    numKeysNote: 'مفاتيح 1 إلى 0 في لوحة المفاتيح. مع Shift تشغّل مقطع الطبقة المحددة فقط.',
    updTitle: 'التحديث', updVersion: 'الإصدار {v}',
    updOff: 'التحديث التلقائي يعمل في النسخة المثبّتة بالمثبّت فقط.',
    updPortable: 'هذه نسخة zip بلا تثبيت، فلا تحدّث نفسها. ثبّت vj-setup.exe مرة واحدة لتحصل على التحديث التلقائي.',
    updChecking: 'أبحث عن نسخة أحدث…', updLatest: 'لديك أحدث نسخة.',
    updDownloading: 'أنزّل النسخة {v} في الخلفية… {pct}%', updReady: 'النسخة {v} جاهزة. تُثبّت عند إعادة التشغيل.',
    updError: 'تعذّر البحث عن تحديث الآن (لا إنترنت؟). البرنامج يعمل كالمعتاد.',
    updCheck: 'ابحث عن تحديث', updRestart: 'أعد التشغيل الآن', updLater: 'لاحقًا',
    updToast: 'نسخة جديدة {v} جاهزة.', updConfirm: 'سيُغلق البرنامج ويُثبّت النسخة {v} ثم يفتح من جديد. الشاشات ستتوقف لحظات. المتابعة؟'
  },
  en: {
    converting: 'Converting {pct}%', convQueued: 'Waiting to convert',
    convStart: '"{name}" is in a format the engine can\'t read directly. Converting it now; the original file is untouched.',
    convDone: 'Ready: "{name}" plays now.', convFail: 'Couldn\'t convert "{name}".',
    convNoTool: 'The converter isn\'t included in this copy. Install from the new installer to play mov files.',
    convNoPath: 'Can\'t reach the path of "{name}" to convert it. Drag it straight from its folder.',
    colsTitle: 'Columns and number keys',
    colClearsOn: 'Column stops empty layers', colClearsOff: 'Column stops nothing',
    colClearsNote: 'Like Resolume: when a column plays, every layer without a clip in that column stops.',
    numKeysCol: 'Numbers: whole column', numKeysLayer: 'Numbers: selected layer',
    numKeysNote: 'Keys 1 to 0. Hold Shift to play only the selected layer\'s clip.',
    updTitle: 'Updates', updVersion: 'Version {v}',
    updOff: 'Automatic updates work in the installed copy only.',
    updPortable: 'This is the zip copy, which doesn\'t update itself. Install vj-setup.exe once to get automatic updates.',
    updChecking: 'Checking for a newer version…', updLatest: 'You have the latest version.',
    updDownloading: 'Downloading {v} in the background… {pct}%', updReady: 'Version {v} is ready. It installs on restart.',
    updError: 'Couldn\'t check for updates right now (no internet?). The app works as usual.',
    updCheck: 'Check for updates', updRestart: 'Restart now', updLater: 'Later',
    updToast: 'New version {v} is ready.', updConfirm: 'The app will close, install {v} and open again. Screens stop for a moment. Continue?'
  }
});

/* ===================== تحويل الفيديو ===================== */
const CONV = { byLib: new Map(), byId: new Map(), seq: 0, avail: null };
// ملف سبق تحويله: نستعمل النسخة المحوّلة مباشرة
function convUrlFor(file) {
  const e = file && LIB.list.find((x) => x.file === file);
  return e && CONV.byLib.get(e.id) || '';
}
function convBadge(clip, txt) {
  clip.convTxt = txt || '';
  const L = clip.L;
  if (!L || !L.el || L.clips[clip.col] !== clip) return;
  const cell = L.el.cells[clip.col];
  let b = cell.querySelector('.conv');
  if (!txt) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('span'); b.className = 'conv'; cell.appendChild(b); }
  b.textContent = txt;
}
function convGiveUp(clip, msg) {
  clip.converting = false; clip.convTxt = '';
  onClipError(clip);              // convTried = true، فيُعلن الخطأ كالمعتاد
  if (msg) toast(msg, true);
  return false;
}
async function convertClip(clip) {
  if (clip.converting) return false;
  if (clip.type !== 'video' || !clip.file) return convGiveUp(clip);
  if (!window.vjAPI || !window.vjAPI.convert) return convGiveUp(clip);
  const src = (clip.file && clip.file.__path) || (window.vjAPI.pathOf ? window.vjAPI.pathOf(clip.file) : ''); // v9: مقطع من مشروع محفوظ
  if (!src) return convGiveUp(clip, t('convNoPath', { name: clip.name }));
  if (CONV.avail === null) { try { CONV.avail = await window.vjAPI.convertAvailable(); } catch (e) { CONV.avail = false; } }
  if (!CONV.avail) return convGiveUp(clip, t('convNoTool'));
  clip.converting = true;
  const id = 'c' + (++CONV.seq);
  CONV.byId.set(id, clip);
  convBadge(clip, t('convQueued'));
  toast(t('convStart', { name: clip.name }));
  let r;
  try { r = await window.vjAPI.convert(id, src); } catch (e) { r = { ok: false }; }
  CONV.byId.delete(id);
  clip.converting = false;
  if (!r || !r.ok) { convBadge(clip, ''); return convGiveUp(clip, t('convFail', { name: clip.name })); }
  const url = 'vj://app/__media/' + r.name;
  if (clip.lib) CONV.byLib.set(clip.lib, url);
  // نفس المقطع (إن لم يُحذف) يأخذ الملف الجديد
  const live = clip.L && clip.L.clips[clip.col] === clip;
  clip.url = url; clip.error = false; clip.convTxt = '';
  if (clip.video) {
    clip.video.src = url;
    try { clip.video.load(); } catch (e) { /* لا شيء */ }
  }
  makeThumb(url).then((data) => { if (clip.L.clips[clip.col] !== clip) return; clip.thumb = data; renderCell(clip.L, clip.col); });
  if (live) { renderCell(clip.L, clip.col); refreshRow(clip.L); }
  toast(t('convDone', { name: clip.name }));
  return true;
}
function bindConvert() {
  if (!window.vjAPI || !window.vjAPI.onConvert) return;
  window.vjAPI.onConvert((d) => {
    const clip = d && CONV.byId.get(d.id);
    if (!clip) return;
    if (d.state === 'queued') convBadge(clip, t('convQueued'));
    else if (d.state === 'run') convBadge(clip, t('converting', { pct: d.pct | 0 }));
  });
}

/* ===================== التحديث التلقائي ===================== */
const UPDV = { st: { state: 'off', version: '', pct: 0, current: '' }, toasted: '' };
function paintUpdate() {
  const box = $('#updBox');
  if (!box) return;
  const s = UPDV.st;
  $('#updVer').textContent = t('updVersion', { v: s.current || '7' });
  const msg = {
    off: t('updOff'), portable: t('updPortable'), idle: t('updLatest'), latest: t('updLatest'), checking: t('updChecking'),
    downloading: t('updDownloading', { v: s.version, pct: s.pct | 0 }), ready: t('updReady', { v: s.version }), error: t('updError')
  }[s.state] || '';
  $('#updMsg').textContent = msg;
  $('#updCheck').hidden = s.state === 'off' || s.state === 'portable' || s.state === 'ready';
  $('#updRestart').hidden = s.state !== 'ready';
}
async function updRestart() {
  if (UPDV.st.state !== 'ready') return;
  if (!(await askConfirm(t('updConfirm', { v: UPDV.st.version }), t('updRestart')))) return;
  window.vjAPI.updateInstall();
}
function bindUpdate() {
  if (!window.vjAPI || !window.vjAPI.updateStatus) return;
  $('#updCheck').addEventListener('click', () => { window.vjAPI.updateCheck().then((s) => { if (s) { UPDV.st = s; paintUpdate(); } }); });
  $('#updRestart').addEventListener('click', updRestart);
  window.vjAPI.updateStatus().then((s) => { if (s) { UPDV.st = s; paintUpdate(); } }).catch(() => {});
  window.vjAPI.onUpdate((s) => {
    UPDV.st = s; paintUpdate();
    if (s.state === 'ready' && UPDV.toasted !== s.version) {
      UPDV.toasted = s.version;
      toastAction(t('updToast', { v: s.version }), t('updRestart'), updRestart);
    }
  });
}

/* ===================== إعدادات الأعمدة ===================== */
function paintColsPane() {
  for (const b of $$('#colClearSeg button')) b.classList.toggle('on', (b.dataset.v === 'on') === (state.colClears !== false));
  for (const b of $$('#numKeySeg button')) b.classList.toggle('on', b.dataset.v === (state.numKeys === 'layer' ? 'layer' : 'column'));
}
function bindColsPane() {
  for (const b of $$('#colClearSeg button')) b.addEventListener('click', () => { state.colClears = b.dataset.v === 'on'; paintColsPane(); saveSoon(); });
  for (const b of $$('#numKeySeg button')) b.addEventListener('click', () => { state.numKeys = b.dataset.v === 'layer' ? 'layer' : 'column'; paintColsPane(); saveSoon(); });
  paintColsPane();
}

function v7Init(saved) {
  saved = saved || {};
  if (typeof saved.colClears === 'boolean') state.colClears = saved.colClears;
  if (saved.numKeys === 'layer' || saved.numKeys === 'column') state.numKeys = saved.numKeys;
  bindConvert();
  bindColsPane();
  bindUpdate();
  paintUpdate();
}
function v7Relabel() { paintColsPane(); paintUpdate(); }
