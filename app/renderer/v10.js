'use strict';
/* vj_v10 — بعد تجربة الشاشات الثلاث على ويندوز:
   1) الشاشات لا تتجمد: المحرك المتوافق صار يرسم كل شاشة بحجمها ثم ينسخها (outputs.js)،
      والرسم يكمل بمؤقت إن توقفت نافذة التوقيت عن إرسال الإطارات (app.js).
   2) التوزيع الذكي: ترتيب الشاشات بالأسهم، وتوحيد الارتفاع، ومعاينة لمكان كل شاشة (v8.js).
   3) زر ✕ لإيقاف شاشة واحدة، والضغط على شاشة داخل المحرر يختارها.
   4) إشعار التحديث بزر واحد على الكمبيوتر والهاتف.
   5) جذب فيديو وصوت من نافذة متصفح أو أي برنامج، أو من موقع يُفتح داخل vj. */

i18nAdd({
  ar: {
    aoPicked: 'اخترت {name}.',
    capBtn: 'جذب من متصفح', capTitle: 'جذب فيديو وصوت من متصفح أو نافذة',
    capNote: 'اختر نافذة المتصفح (أو أي برنامج أو شاشة كاملة)، فتظهر صورتها في الخلية وتعمل على الشاشات مباشرة مثل أي مقطع.',
    capWebTitle: 'أو افتح موقعًا داخل البرنامج (صورته وصوته فقط، بلا أصوات أخرى):',
    capOpen: 'فتح الموقع', capUrlBad: 'اكتب عنوان موقع صحيحًا يبدأ بـ https://',
    capPickTitle: 'اختر النافذة:', capRefresh: 'تحديث القائمة', capNone: 'لا توجد نوافذ مفتوحة. افتح المتصفح ثم اضغط «تحديث القائمة».',
    capAudio: 'مع الصوت', capAudWin: 'صوت الكمبيوتر يُنقل إلى البرنامج ويُتحكم به من صوت الطبقة، ويُكتم من السماعات حتى لا يتكرر.',
    capAudWeb: 'صوت هذا الموقع وحده يُنقل إلى البرنامج.', capAudNo: 'نقل الصوت من النوافذ يعمل على ويندوز فقط.',
    capDrm: 'تنبيه: المواقع المحمية مثل Disney+ وNetflix تمنع التقاط صورتها، فقد تظهر سوداء. إن حدث ذلك: من إعدادات Chrome أو Edge أطفئ «استخدام تسريع الأجهزة» ثم أعد فتح المتصفح وجرّب مرة أخرى. المواقع غير المحمية (YouTube وغيره) تعمل عادة.',
    capGo: 'جذب إلى الخلية', capWhere: 'الوجهة: طبقة {l} · عمود {c}', capNoCell: 'لا توجد خلية فارغة في هذه الطبقة.',
    capFail: 'لم يبدأ الجذب. تأكد أن النافذة ما زالت مفتوحة وغير مصغّرة، ثم جرّب مرة أخرى.',
    capStarted: 'بدأ جذب «{name}».', capEnded: 'توقف جذب «{name}» (أُغلقت النافذة).', capScreen: 'الشاشة كاملة', capWeb: 'داخل vj',
    cmCapture: 'جذب من متصفح أو نافذة…', liveTag: 'مباشر',
    updBar: 'يوجد تحديث جديد للبرنامج: {v}', updBarDl: 'يتنزّل تحديث {v}… {pct}%', updNow: 'تحديث الآن', updSaving: 'يُحفظ المشروع ثم يُعاد تشغيل البرنامج…',
    legacyWarn: 'تعمل الآن بالمحرك المتوافق، وهو أبطأ مع عدة شاشات. المحرك السريع أفضل لجهازك.', legacyFix: 'استخدم السريع',
    dEngine: 'المحرك: {e}'
  },
  en: {
    aoPicked: '{name} selected.',
    capBtn: 'From browser', capTitle: 'Capture video and sound from a browser or window',
    capNote: 'Pick the browser window (or any app, or a whole screen). Its picture appears in the cell and plays on the screens like any clip.',
    capWebTitle: 'Or open a site inside the app (its picture and sound only, no other sounds):',
    capOpen: 'Open site', capUrlBad: 'Type a valid address starting with https://',
    capPickTitle: 'Pick the window:', capRefresh: 'Refresh list', capNone: 'No open windows. Open the browser, then press Refresh list.',
    capAudio: 'With sound', capAudWin: 'The computer sound goes into the app, follows the layer volume, and is muted on the speakers so it is not heard twice.',
    capAudWeb: 'Only this site\'s sound goes into the app.', capAudNo: 'Window sound capture works on Windows only.',
    capDrm: 'Note: protected sites such as Disney+ and Netflix block capture, so the picture may be black. If so, turn off "Use hardware acceleration" in Chrome or Edge settings, restart the browser and try again. Unprotected sites (YouTube and others) usually work.',
    capGo: 'Capture into cell', capWhere: 'Target: layer {l} · column {c}', capNoCell: 'No empty cell in this layer.',
    capFail: 'Capture did not start. Make sure the window is still open and not minimised, then try again.',
    capStarted: 'Capturing "{name}".', capEnded: 'Capture of "{name}" stopped (the window was closed).', capScreen: 'Whole screen', capWeb: 'inside vj',
    cmCapture: 'Capture from browser or window…', liveTag: 'LIVE',
    updBar: 'A new version is available: {v}', updBarDl: 'Downloading update {v}… {pct}%', updNow: 'Update now', updSaving: 'Saving the project, then restarting…',
    legacyWarn: 'You are on the compatible engine, which is slower with several screens. The fast engine suits your computer better.', legacyFix: 'Use fast',
    dEngine: 'Engine: {e}'
  }
});

const V10 = { cap: { L: null, col: -1, sel: null, srcs: [] }, legacyTold: false };

/* ===================== جذب فيديو وصوت ===================== */
function v10FreeCell(L) {
  if (!L) return -1;
  for (let c = 0; c < COLS; c++) if (!L.clips[c]) return c;
  return -1;
}
function v10CapDlg() {
  let d = $('#capDlg');
  if (d) return d;
  d = document.createElement('div');
  d.id = 'capDlg'; d.hidden = true;
  d.innerHTML = '<div class="cap-card"><h3 data-k="capTitle"></h3><p class="note" data-k="capNote"></p>' +
    '<p class="cap-where" id="capWhere"></p>' +
    '<div class="cap-bar"><b data-k="capPickTitle"></b><button class="btn" id="capRefresh" data-k="capRefresh"></button></div>' +
    '<div id="capGrid"></div>' +
    '<p class="note" data-k="capWebTitle"></p>' +
    '<div class="cap-web"><input id="capUrl" type="url" dir="ltr" placeholder="https://www.youtube.com"><button class="btn" id="capOpen" data-k="capOpen"></button></div>' +
    '<label class="cap-aud"><input type="checkbox" id="capAudio" checked><span data-k="capAudio"></span></label>' +
    '<p class="note" id="capAudNote"></p><p class="note cap-drm" data-k="capDrm"></p>' +
    '<div class="dlg-btns"><button class="btn" id="capCancel" data-k="cancel"></button><button class="btn primary" id="capGo" data-k="capGo" disabled></button></div></div>';
  document.body.appendChild(d);
  $('#capCancel').addEventListener('click', () => { d.hidden = true; });
  $('#capRefresh').addEventListener('click', v10CapList);
  $('#capGo').addEventListener('click', v10CapGo);
  $('#capAudio').addEventListener('change', v10CapNote);
  $('#capOpen').addEventListener('click', v10CapOpenWeb);
  $('#capUrl').addEventListener('keydown', (e) => { if (e.key === 'Enter') v10CapOpenWeb(); });
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); d.hidden = true; } });
  return d;
}
function v10CapLabels() {
  for (const el of $$('#capDlg [data-k]')) el.textContent = t(el.dataset.k);
  const L = V10.cap.L;
  $('#capWhere').textContent = L ? t('capWhere', { l: layerIndex(L) + 1, c: V10.cap.col + 1 }) : '';
  v10CapNote();
}
function v10CapNote() {
  const s = V10.cap.sel, on = $('#capAudio').checked;
  const win = /Windows/i.test(navigator.userAgent);
  $('#capAudNote').textContent = !on ? '' : s && s.web ? t('capAudWeb') : win ? t('capAudWin') : t('capAudNo');
}
async function v10CaptureOpen(L, col) {
  if (!window.vjAPI || !window.vjAPI.capSources) return;
  L = L || selL();
  if (col == null || col < 0 || L.clips[col]) col = v10FreeCell(L);
  if (col < 0) { toast(t('capNoCell'), true); return; }
  V10.cap.L = L; V10.cap.col = col; V10.cap.sel = null;
  const d = v10CapDlg();
  v10CapLabels();
  $('#capGo').disabled = true;
  d.hidden = false;
  await v10CapList();
}
async function v10CapList() {
  const g = $('#capGrid');
  let list = [];
  try { list = await window.vjAPI.capSources(); } catch (e) { list = []; }
  V10.cap.srcs = list;
  g.innerHTML = '';
  if (!list.length) { const p = document.createElement('p'); p.className = 'note'; p.textContent = t('capNone'); g.appendChild(p); }
  for (const s of list) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'cap-src' + (V10.cap.sel && V10.cap.sel.id === s.id ? ' on' : '');
    b.dataset.id = s.id;
    const im = document.createElement('div'); im.className = 'cap-th';
    if (s.thumb) im.style.backgroundImage = 'url("' + s.thumb + '")';
    else im.textContent = s.web ? '🌐' : '▭';
    const nm = document.createElement('span'); nm.dir = 'auto';
    nm.textContent = s.screen ? t('capScreen') + (s.name ? ' · ' + s.name : '') : s.name + (s.web ? ' · ' + t('capWeb') : '');
    b.append(im, nm);
    b.addEventListener('click', () => { V10.cap.sel = s; for (const x of $$('#capGrid .cap-src')) x.classList.toggle('on', x === b); $('#capGo').disabled = false; v10CapNote(); });
    b.addEventListener('dblclick', () => { V10.cap.sel = s; v10CapGo(); });
    g.appendChild(b);
  }
}
async function v10CapOpenWeb() {
  let u = $('#capUrl').value.trim();
  if (u && !/^https?:\/\//i.test(u)) u = 'https://' + u;
  let ok = false;
  try { const x = new URL(u); ok = x.protocol === 'https:' || x.protocol === 'http:'; } catch (e) { ok = false; }
  if (!ok) { toast(t('capUrlBad'), true); return; }
  const r = await window.vjAPI.webOpen(u);
  if (!r || !r.ok) { toast(t('capUrlBad'), true); return; }
  await new Promise((res) => setTimeout(res, 400));
  await v10CapList();
  const s = V10.cap.srcs.find((x) => x.id === 'web:' + r.id);
  if (s) { V10.cap.sel = s; for (const x of $$('#capGrid .cap-src')) x.classList.toggle('on', x.dataset.id === s.id); $('#capGo').disabled = false; v10CapNote(); }
}
async function v10CapGo() {
  const s = V10.cap.sel, L = V10.cap.L;
  if (!s || !L || !state.layers.includes(L)) return;
  let col = V10.cap.col;
  if (col < 0 || L.clips[col]) col = v10FreeCell(L);
  if (col < 0) { toast(t('capNoCell'), true); return; }
  const audio = $('#capAudio').checked && (s.web || /Windows/i.test(navigator.userAgent));
  $('#capGo').disabled = true;
  let stream = null;
  try {
    await window.vjAPI.capPick(s.id, audio);
    stream = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 60, max: 60 } }, audio });
  } catch (e) { stream = null; }
  $('#capGo').disabled = false;
  if (!stream || !stream.getVideoTracks().length) { toast(t('capFail'), true); return; }
  $('#capDlg').hidden = true;
  const name = s.screen ? t('capScreen') : String(s.name || 'live').slice(0, 80);
  v10MakeLive(stream, { id: s.id, name, web: !!s.web }, L, col);
  toast(t('capStarted', { name }));
}
function v10MakeLive(stream, src, L, col) {
  if (L.clips[col]) removeClip(L, col, true);
  const v = document.createElement('video');
  v.muted = false; v.defaultMuted = false; v.volume = 0; v.playsInline = true; v.disablePictureInPicture = true;
  v.srcObject = stream;
  const clip = { uid: state.clipUid++, type: 'video', live: true, liveSrc: src, stream, name: src.name, url: '', video: v, audio: null, img: null, thumb: null,
    error: false, L, col, tf: Object.assign({}, TF_DEFAULT), inT: 0, outT: 0, dur: 0, file: null, lib: null };
  v.addEventListener('loadeddata', () => setTimeout(() => v10LiveThumb(clip), 300));
  for (const tr of stream.getTracks()) tr.addEventListener('ended', () => v10LiveEnded(clip));
  L.clips[col] = clip;
  renderCell(L, col);
  selectClips([clip]);
  trigger(L, clip);
  saveSoon();
  return clip;
}
function v10LiveThumb(clip) {
  const v = clip.video;
  if (!v || !v.videoWidth) return;
  try {
    const c = document.createElement('canvas'); c.width = 224; c.height = 140;
    const x = c.getContext('2d');
    const k = Math.min(224 / v.videoWidth, 140 / v.videoHeight), w = v.videoWidth * k, h = v.videoHeight * k;
    x.fillStyle = '#000'; x.fillRect(0, 0, 224, 140);
    x.drawImage(v, (224 - w) / 2, (140 - h) / 2, w, h);
    clip.thumb = c.toDataURL('image/jpeg', 0.8);
  } catch (e) { return; }
  if (clip.L.clips[clip.col] === clip) renderCell(clip.L, clip.col);
}
function v10LiveEnded(clip) {
  if (clip._endedTold) return;
  clip._endedTold = true;
  if (clip.L.clips[clip.col] !== clip) return;
  toast(t('capEnded', { name: clip.name }), true);
  clip.error = true;
  const L = clip.L;
  if (L.pending === clip) L.pending = null;
  if (L.cur === clip) activate(L, null, true);
  renderCell(L, clip.col);
}
function v10StopStream(c) {
  if (!c || !c.live || !c.stream) return;
  c._endedTold = true;
  for (const tr of c.stream.getTracks()) { try { tr.stop(); } catch (e) { /* لا شيء */ } }
  try { c.video.srcObject = null; } catch (e) { /* لا شيء */ }
}

/* ===================== إشعار التحديث ===================== */
function v10UpdBar() {
  let b = $('#v10Upd');
  if (!b) {
    b = document.createElement('div'); b.id = 'v10Upd'; b.hidden = true;
    b.innerHTML = '<span class="v10u-dot"></span><span id="v10UpdTxt"></span><button class="btn primary" id="v10UpdGo"></button>';
    const top = $('#topbar'); top.parentNode.insertBefore(b, top.nextSibling);
    $('#v10UpdGo').addEventListener('click', v10UpdateNow);
  }
  const s = (typeof UPDV !== 'undefined' && UPDV.st) || {};
  const show = s.state === 'ready' || s.state === 'downloading';
  b.hidden = !show;
  if (!show) return;
  b.classList.toggle('ready', s.state === 'ready');
  $('#v10UpdTxt').textContent = s.state === 'ready' ? t('updBar', { v: s.version }) : t('updBarDl', { v: s.version, pct: s.pct | 0 });
  const go = $('#v10UpdGo'); go.hidden = s.state !== 'ready'; go.textContent = t('updNow');
}
function v10UpdateNow() {
  const s = (typeof UPDV !== 'undefined' && UPDV.st) || {};
  if (s.state !== 'ready') return false;
  toast(t('updSaving'));
  try { V9.sync = true; saveNow(); } catch (e) { /* لا شيء */ } finally { V9.sync = false; }
  setTimeout(() => window.vjAPI.updateInstall(), 300);
  return true;
}

/* ===================== المحرك المتوافق: تنبيه مرة واحدة ===================== */
function v10LegacyHint() {
  if (ENGINE === 'fast' || V10.legacyTold || !outputsAnyLive()) return;
  if (typeof OffscreenCanvas !== 'function') return; // الجهاز لا يدعم السريع أصلًا
  V10.legacyTold = true;
  toastAction(t('legacyWarn'), t('legacyFix'), () => { state.engine = 'fast'; saveNow(); if (typeof paintCompPane === 'function') paintCompPane(); toast(t('engRestart')); });
}

/* ===================== الربط ===================== */
function v10Hooks() {
  // إزالة مقطع مباشر توقف الجذب
  const baseRemove = removeClip;
  removeClip = function (L, col, silent) { const c = L.clips[col]; const r = baseRemove(L, col, silent); if (c && c.live && L.clips[col] !== c) v10StopStream(c); return r; };
  // علامة «مباشر» على الخلية
  const baseCell = renderCell;
  renderCell = function (L, col) {
    baseCell(L, col);
    const c = L.clips[col], cell = L.el && L.el.cells[col];
    if (!c || !cell || !c.live) return;
    cell.classList.add('live-cap');
    const s = document.createElement('span'); s.className = 'liveb'; s.textContent = t('liveTag');
    cell.appendChild(s);
  };
  // معاينة المقطع المباشر: نفس البث
  const baseLoad = previewLoad;
  previewLoad = function (autoplay) {
    const v = cpVideo(), clip = CP.clip;
    if (clip && clip.live && cpVisible()) {
      if (CP.loadedUrl !== 'live:' + clip.uid) {
        v.removeAttribute('src'); v.srcObject = clip.stream; v.muted = true; CP.loadedUrl = 'live:' + clip.uid;
        $('#cpImg').hidden = true; v.hidden = false;
      }
      v.play().catch(() => {});
      return;
    }
    if (v.srcObject) { v.srcObject = null; if (String(CP.loadedUrl).startsWith('live:')) CP.loadedUrl = ''; }
    return baseLoad(autoplay);
  };
  // قائمة الخلية الفارغة و«المزيد»
  const baseCtx = openCtx;
  openCtx = function (x, y, title, items) {
    if (Array.isArray(items) && V10.menuCell) {
      const mc = V10.menuCell; V10.menuCell = null;
      const i = items.findIndex((it) => it && it.id === 'add');
      if (i >= 0) items.splice(i + 1, 0, { id: 'capture', label: t('cmCapture'), fn: () => v10CaptureOpen(mc.L, mc.c) });
    }
    if (Array.isArray(items) && V10.inMore) {
      V10.inMore = false;
      const i = items.findIndex((it) => it && it.id === 'trim');
      items.splice(i < 0 ? 0 : i + 1, 0, { id: 'capture', label: t('cmCapture'), fn: () => v10CaptureOpen(selL(), -1) });
    }
    return baseCtx(x, y, title, items);
  };
  const baseMenu = cellMenu;
  cellMenu = function (e, L, c) { V10.menuCell = L.clips[c] ? null : { L, c }; try { baseMenu(e, L, c); } finally { V10.menuCell = null; } };
  const baseMore = moreMenu;
  moreMenu = function () { V10.inMore = true; try { baseMore(); } finally { V10.inMore = false; } };
  // التحديث
  const basePaintUpd = paintUpdate;
  paintUpdate = function () { basePaintUpd(); v10UpdBar(); };
  // تنبيه المحرك المتوافق عند تشغيل الشاشات
  const basePaintLive = paintLive;
  paintLive = function () { basePaintLive(); setTimeout(v10LegacyHint, 1500); };
  // تقرير التشخيص
  const baseDiag = diagReport;
  diagReport = function () { return baseDiag().replace(/^vj_v9 /, 'vj_v10 '); };
  // الهاتف: حالة التحديث، وأمر التحديث (للمالك وبعد تأكيد)
  if (typeof remoteBuildState === 'function') {
    const baseState = remoteBuildState;
    remoteBuildState = function () {
      const st = baseState();
      st.app = 'vj_v10';
      const u = (typeof UPDV !== 'undefined' && UPDV.st) || {};
      st.upd = { state: u.state || 'off', v: u.version || '', pct: u.pct | 0, cur: u.current || '' };
      return st;
    };
  }
  if (typeof remoteExec === 'function') {
    const baseExec = remoteExec;
    remoteExec = function (name, p) {
      if (name === 'app.update') { if (!v10UpdateNow()) throw new Error('no_update'); return; }
      return baseExec(name, p);
    };
  }
  if (window.vjAPI && window.vjAPI.onWebClosed) window.vjAPI.onWebClosed(() => { if (!$('#capDlg') || $('#capDlg').hidden) return; v10CapList(); });
}
function v10Init() {
  v10Hooks();
  // زر الجذب في الشريط العلوي
  const add = $('#btnAdd');
  if (add && !$('#btnCapture')) {
    const b = document.createElement('button');
    b.id = 'btnCapture'; b.className = 'btn'; b.innerHTML = '<span class="cap-ic">🌐</span><span data-i18n="capBtn"></span>';
    $('span[data-i18n]', b).textContent = t('capBtn');
    b.addEventListener('click', () => { if (typeof isLearning === 'function' && isLearning()) return; v10CaptureOpen(selL(), -1); });
    add.parentNode.insertBefore(b, add.nextSibling);
  }
  v10UpdBar();
}
function v10Relabel() {
  if ($('#capDlg')) v10CapLabels();
  v10UpdBar();
}
