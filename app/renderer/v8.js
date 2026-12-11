'use strict';
/* vj_v8 — ملاحظات تجربة v7:
   - المحرر المتقدم يعرض مصدر الجزء نفسه (الطبقة المختارة) لا الصورة الكاملة دائمًا.
   - حدود كل الشاشات ظاهرة معًا، ومغناطيس يلصق الأطراف والزوايا ببعضها.
   - الخانات الرقمية تقبل الحساب: 7720/3 أو 3840*2.
   - التوزيع الذكي: أحجام الشاشات وترتيبها، والبرنامج يحسب الدقة الكلية وأجزاء كل شاشة.
   - معاينة الشاشة المختارة داخل المحرر.
   - معاينة المقطع والإخراج ظاهرتان دائمًا، وعرض العمود قابل للسحب.
   - أعمدة بلا حد (حتى 200)، ونقل المقاطع بالسحب (Ctrl للنسخ).
   - قائمة «المزيد»: أعمدة، تشغيل تلقائي، صورة اختبار، ملء الشاشة، الاختصارات، فحص البرنامج. */

i18nAdd({
  ar: {
    more: 'المزيد', clipMon: 'معاينة المقطع', outputMon: 'الإخراج', clipMonEmpty: 'اضغط اسم مقطع لمعاينته هنا دون إرساله للعرض',
    sideResize: 'اسحب لتكبير المعاينة أو تصغيرها. نقرتان تعيدان الحجم.',
    smartLayout: 'التوزيع الذكي', aoPrevTitle: 'معاينة الشاشة المختارة',
    smartNote: 'اكتب حجم كل شاشة بالبكسل (يمكنك كتابة 7720/3)، واختر الترتيب. يحسب البرنامج الدقة الكلية وجزء كل شاشة ودمج الحواف. أجزاء الشاشات الحالية تُستبدل، ويمكنك التراجع.',
    arrH: 'أفقي', arrV: 'عمودي', fitMatch: 'توحيد الارتفاع (كل شاشة تأخذ الصورة كاملة الارتفاع)', fitPx: 'بالبكسل كما هي', smartUp: 'تقديم الشاشة', smartDown: 'تأخير الشاشة', smartOrderNote: 'الترتيب من الأعلى إلى الأسفل = من اليسار إلى اليمين في الصورة. غيّره بالأسهم.', arrGrid: 'شبكة', gridCols: 'عدد الأعمدة', overlapPx: 'تداخل للدمج (بكسل)',
    totalRes: 'الدقة الكلية:', apply: 'تطبيق', smartDone: 'وُزّعت {n} شاشات. الدقة الكلية {w}×{h}.', smartBad: 'حجم شاشة غير صالح: {name}',
    undo: 'تراجع', undone: 'تم التراجع.',
    addCol: 'إضافة عمود', add10Cols: 'إضافة 10 أعمدة', trimCols: 'حذف الأعمدة الفارغة من النهاية',
    colsNow: 'عدد الأعمدة الآن {n}.', colsMax: 'وصلت إلى الحد الأعلى ({n} عمودًا).',
    autopilot: 'التشغيل التلقائي للأعمدة', apOff: 'إيقاف', apEvery: 'كل {s} ثانية', apOn: 'التشغيل التلقائي: عمود جديد كل {s} ثانية.', apStopped: 'توقف التشغيل التلقائي.',
    apNone: 'لا توجد أعمدة فيها مقاطع.', apState: 'يعمل كل {s} ث',
    stopAllLayers: 'إيقاف كل الطبقات', testAll: 'صورة اختبار على كل الشاشات', testAllOff: 'إلغاء صورة الاختبار', fullscreen: 'ملء الشاشة',
    resetSide: 'إعادة حجم المعاينة', savedNow: 'حُفظ.', shortcuts: 'اختصارات لوحة المفاتيح', diag: 'فحص البرنامج (تقرير)',
    saveReport: 'حفظ التقرير', reportSaved: 'حُفظ التقرير.',
    clipMoved: 'نُقل المقطع.', clipCopied: 'نُسخ المقطع.', copyOccupied: 'الخانة مشغولة. انسخ إلى خانة فارغة.', copyNoFile: 'لا يمكن نسخ هذا المقطع.',
    keysBody: 'التشغيل\n1 … 0 — تشغيل العمود 1 إلى 10\nShift + رقم — مقطع الطبقة المحددة فقط\n← / → — العمود السابق / التالي الذي فيه مقاطع\nX — إيقاف الطبقة المحددة\nShift + X — إيقاف كل الطبقات\nA — التشغيل التلقائي للأعمدة (كل 10 ث) أو إيقافه\nB — شاشة سوداء أو إلغاؤها\nT — صورة الاختبار على كل الشاشات\n\nالمقاطع والطبقات\nCtrl + O — إضافة فيديو أو صورة\nCtrl + L — إضافة طبقة\nCtrl + ↑ / ↓ — تغيير الطبقة المحددة\nN — إضافة عمود\nCtrl + ضغط — تحديد عدة مقاطع\nDelete — حذف المقاطع المحددة (مع تراجع)\nCtrl + Z — تراجع\nاسحب مقطعًا — نقله، ومع Ctrl — نسخه\n\nالنوافذ\nO — الشاشات المتقدمة\nP — نافذة الهاتف\nM — قائمة المزيد\n[ / ] — تصغير المعاينة / تكبيرها\nF11 — ملء الشاشة\nF1 أو ? — هذه القائمة\nCtrl + Shift + D — فحص البرنامج\nCtrl + S — حفظ الآن\nEsc — إغلاق النوافذ أو إيقاف الشاشات\nShift أثناء السحب في المحرر — بلا مغناطيس',
    dOk: '✓', dBad: '✗', dWarn: '!',
    dGl: 'بطاقة الرسم تعمل', dFps: 'سرعة العرض {f} إطار/ث (الحد {c})', dDrops: 'إطارات ضائعة آخر دقيقة: {n}', dClipsErr: 'مقاطع فيها خطأ: {n}',
    dOuts: 'شاشات تعمل: {n}', dOutFrames: '«{name}» تستقبل الصورة', dOutNo: '«{name}» لا تستقبل صورة', dConv: 'أداة تحويل mov موجودة',
    dConvNo: 'أداة تحويل mov غير موجودة (ثبّت من المثبّت)', dUpd: 'التحديث التلقائي: {s}', dLayers: 'الطبقات {l} · الأعمدة {c} · المقاطع {n}'
  },
  en: {
    more: 'More', clipMon: 'Clip preview', outputMon: 'Output', clipMonEmpty: 'Click a clip name to preview it here without sending it live',
    sideResize: 'Drag to resize the previews. Double-click to reset.',
    smartLayout: 'Smart layout', aoPrevTitle: 'Selected screen preview',
    smartNote: 'Enter each screen size in pixels (you can type 7720/3) and pick an arrangement. The app works out the total resolution, each screen\'s part and edge blending. Current slices are replaced; you can undo.',
    arrH: 'Horizontal', arrV: 'Vertical', fitMatch: 'Match heights (every screen gets the full image height)', fitPx: 'Exact pixels', smartUp: 'Move screen earlier', smartDown: 'Move screen later', smartOrderNote: 'Top to bottom here = left to right in the image. Change it with the arrows.', arrGrid: 'Grid', gridCols: 'Columns', overlapPx: 'Blend overlap (px)',
    totalRes: 'Total resolution:', apply: 'Apply', smartDone: '{n} screens laid out. Total resolution {w}×{h}.', smartBad: 'Invalid screen size: {name}',
    undo: 'Undo', undone: 'Undone.',
    addCol: 'Add a column', add10Cols: 'Add 10 columns', trimCols: 'Remove empty columns at the end',
    colsNow: 'Columns: {n}.', colsMax: 'That\'s the maximum ({n} columns).',
    autopilot: 'Column autopilot', apOff: 'Off', apEvery: 'Every {s} s', apOn: 'Autopilot: a new column every {s} s.', apStopped: 'Autopilot stopped.',
    apNone: 'No columns have clips.', apState: 'every {s} s',
    stopAllLayers: 'Stop all layers', testAll: 'Test pattern on all screens', testAllOff: 'Turn test pattern off', fullscreen: 'Full screen',
    resetSide: 'Reset preview size', savedNow: 'Saved.', shortcuts: 'Keyboard shortcuts', diag: 'Check the app (report)',
    saveReport: 'Save report', reportSaved: 'Report saved.',
    clipMoved: 'Clip moved.', clipCopied: 'Clip copied.', copyOccupied: 'That cell is taken. Copy to an empty cell.', copyNoFile: 'This clip can\'t be copied.',
    keysBody: 'Playback\n1 … 0 — play column 1 to 10\nShift + number — only the selected layer\'s clip\n← / → — previous / next column with clips\nX — stop the selected layer\nShift + X — stop all layers\nA — column autopilot (every 10 s) on or off\nB — blackout on or off\nT — test pattern on all screens\n\nClips and layers\nCtrl + O — add video or image\nCtrl + L — add a layer\nCtrl + ↑ / ↓ — change selected layer\nN — add a column\nCtrl + click — select several clips\nDelete — delete selected clips (undoable)\nCtrl + Z — undo\nDrag a clip — move it; with Ctrl — copy it\n\nWindows\nO — advanced screens\nP — phone window\nM — More menu\n[ / ] — smaller / larger previews\nF11 — full screen\nF1 or ? — this list\nCtrl + Shift + D — check the app\nCtrl + S — save now\nEsc — close windows or stop screens\nShift while dragging in the editor — no magnet',
    dOk: '✓', dBad: '✗', dWarn: '!',
    dGl: 'Graphics card works', dFps: 'Speed {f} fps (cap {c})', dDrops: 'Dropped frames in the last minute: {n}', dClipsErr: 'Clips with errors: {n}',
    dOuts: 'Live screens: {n}', dOutFrames: '"{name}" receives the picture', dOutNo: '"{name}" receives no picture', dConv: 'mov converter present',
    dConvNo: 'mov converter missing (install with the installer)', dUpd: 'Automatic update: {s}', dLayers: 'Layers {l} · columns {c} · clips {n}'
  }
});

const V8 = { sw: 380, guides: { x: [], y: [] }, prevAt: 0, prevStore: {}, srcStore: {} };

/* ===================== 1) الحساب في الخانات ===================== */
function evalExpr(str) {
  let s = String(str == null ? '' : str)
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[×xX]/g, '*').replace(/÷/g, '/').replace(/٫|,/g, '.').replace(/\s+/g, '');
  if (!s || !/^[0-9.+\-*/()]+$/.test(s) || s.length > 80) return NaN;
  let i = 0;
  const num = () => {
    const m = /^\d*\.?\d+|^\d+\.?/.exec(s.slice(i));
    if (!m) throw 0;
    i += m[0].length; return parseFloat(m[0]);
  };
  const factor = () => {
    if (s[i] === '-') { i++; return -factor(); }
    if (s[i] === '+') { i++; return factor(); }
    if (s[i] === '(') { i++; const v = expr(); if (s[i] !== ')') throw 0; i++; return v; }
    return num();
  };
  const term = () => {
    let v = factor();
    while (s[i] === '*' || s[i] === '/') { const op = s[i++]; const r = factor(); v = op === '*' ? v * r : v / r; }
    return v;
  };
  const expr = () => {
    let v = term();
    while (s[i] === '+' || s[i] === '-') { const op = s[i++]; const r = term(); v = op === '+' ? v + r : v - r; }
    return v;
  };
  try { const v = expr(); return i === s.length && Number.isFinite(v) ? v : NaN; } catch (e) { return NaN; }
}
function exprify(inp) {
  if (!inp || inp.dataset.expr === '1' || inp.type !== 'number') return;
  inp.type = 'text'; inp.inputMode = 'decimal'; inp.dataset.expr = '1'; inp.dir = 'ltr';
}
function bindExprInputs() {
  $$('input.num[type="number"]').forEach(exprify);
  new MutationObserver((ms) => {
    for (const m of ms) for (const n of m.addedNodes) {
      if (n.nodeType !== 1) continue;
      if (n.matches && n.matches('input.num[type="number"]')) exprify(n);
      if (n.querySelectorAll) n.querySelectorAll('input.num[type="number"]').forEach(exprify);
    }
  }).observe(document.body, { childList: true, subtree: true });
  // قبل أي معالج آخر: نحوّل «7720/3» إلى رقم، فتعمل المعالجات القديمة كما هي
  window.addEventListener('change', (e) => {
    const el = e.target;
    if (!el || el.tagName !== 'INPUT' || el.dataset.expr !== '1') return;
    const v = evalExpr(el.value);
    if (Number.isFinite(v)) el.value = String(Math.round(v * 1000) / 1000);
  }, true);
}

/* ===================== 2) الأعمدة ===================== */
function setCols(n) {
  n = clamp(Math.round(n) || 10, 1, MAX_COLS);
  if (n === COLS) return;
  for (const L of state.layers) {
    if (n > L.clips.length) for (let c = L.clips.length; c < n; c++) L.clips.push(null);
    else L.clips.length = n;
  }
  COLS = n;
  paintCols();
  buildGrid();
  if (typeof paintColbar === 'function') paintColbar(-1);
  saveSoon();
}
function paintCols() { const g = $('#grid'); if (g) g.style.setProperty('--cols', COLS); }
function addCols(k) {
  if (COLS >= MAX_COLS) { toast(t('colsMax', { n: MAX_COLS })); return; }
  setCols(COLS + k);
  toast(t('colsNow', { n: COLS }));
  const g = $('#grid'); if (g) g.scrollTo({ left: currentLang() === 'ar' ? -g.scrollWidth : g.scrollWidth, behavior: 'smooth' });
}
function lastUsedCol() {
  let last = -1;
  for (const L of state.layers) for (let c = 0; c < L.clips.length; c++) if (L.clips[c]) last = Math.max(last, c);
  return last;
}
function trimCols() { setCols(Math.max(10, lastUsedCol() + 1)); toast(t('colsNow', { n: COLS })); }

/* ===================== 3) نقل المقاطع بالسحب ===================== */
let CDRAG = null;
function cellDragStart(e, L, c) {
  const clip = L.clips[c];
  if (!clip || isLearning()) { e.preventDefault(); return; }
  CDRAG = { L, c, clip };
  e.dataTransfer.effectAllowed = 'copyMove';
  e.dataTransfer.setData('text/x-vj-clip', L.id + ':' + c);
  document.body.classList.add('clip-dragging');
}
function cellDragKind(e) { return CDRAG ? ((e.ctrlKey || e.altKey) ? 'copy' : 'move') : null; }
function cellDragEnd() {
  CDRAG = null;
  document.body.classList.remove('clip-dragging');
  $$('.cell.dragover').forEach((x) => x.classList.remove('dragover'));
}
function cellDropClip(e, L2, c2) {
  if (!CDRAG) return false;
  const d = CDRAG; cellDragEnd();
  if (d.L === L2 && d.c === c2) return true;
  moveClip(d.clip, L2, c2, e.ctrlKey || e.altKey);
  return true;
}
function clipBusy(L, cl) { return !!cl && (L.cur === cl || L.pending === cl || L.prev === cl); }
function moveClip(clip, L2, c2, copy) {
  const L1 = clip.L, c1 = clip.col;
  if (!L1 || L1.clips[c1] !== clip || !L2 || c2 < 0 || c2 >= COLS) return false;
  if (copy) {
    if (L2.clips[c2]) { toast(t('copyOccupied'), true); return false; }
    if (!clip.file) { toast(t('copyNoFile'), true); return false; }
    const nc = createClip(clip.file, L2, c2);
    if (nc && typeof nc === 'object') { nc.tf = Object.assign({}, clip.tf); nc.inT = clip.inT || 0; nc.outT = clip.outT || 0; }
    renderCell(L2, c2); refreshRow(L2);
    toast(t('clipCopied'));
    return true;
  }
  const other = L2.clips[c2] || null;
  if (L1 !== L2) {
    if (clipBusy(L1, clip)) stopLayer(L1);
    if (other && clipBusy(L2, other)) stopLayer(L2);
  }
  L1.clips[c1] = other;
  L2.clips[c2] = clip;
  clip.L = L2; clip.col = c2;
  if (other) { other.L = L1; other.col = c1; }
  renderCell(L1, c1); renderCell(L2, c2);
  refreshRow(L1); if (L2 !== L1) refreshRow(L2);
  saveSoon();
  return true;
}

/* ===================== 4) معاينة المقطع الدائمة ===================== */
function clipMonLoop() {
  const cv = $('#clipMon');
  const wrap = $('#clipMonWrap');
  let last = 0;
  const tick = (now) => {
    requestAnimationFrame(tick);
    if (now - last < 33 || document.hidden) return;
    last = now;
    const clip = typeof CP !== 'undefined' ? CP.clip : null;
    const live = !!(clip && clip.L && clip.L.clips[clip.col] === clip);
    $('#clipMonEmpty').hidden = live;
    $('#clipMonPlay').disabled = !live; $('#clipMonTake').disabled = !live;
    const nm = live ? clip.name : '';
    if ($('#clipMonName').textContent !== nm) $('#clipMonName').textContent = nm;
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(2, Math.round(wrap.clientWidth * dpr)), h = Math.max(2, Math.round(wrap.clientHeight * dpr));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const x = cv.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, w, h);
    if (!live) return;
    const v = $('#cpVideo'), im = $('#cpImg');
    let src = null, sw = 0, sh = 0;
    if (clip.type === 'image' && im.naturalWidth) { src = im; sw = im.naturalWidth; sh = im.naturalHeight; }
    else if (clip.type === 'video' && v.readyState >= 2 && v.videoWidth) { src = v; sw = v.videoWidth; sh = v.videoHeight; }
    else if (clip.thumb) { const ti = V8.thumbImg || (V8.thumbImg = new Image()); if (ti.src !== clip.thumb) ti.src = clip.thumb; if (ti.naturalWidth) { src = ti; sw = ti.naturalWidth; sh = ti.naturalHeight; } }
    if (src && typeof v9DrawClipView === 'function') v9DrawClipView(x, w, h, clip, src, sw, sh); // v9: كما سيظهر على الشاشة (القياس والمؤثرات)
    else if (src) {
      const s = Math.min(w / sw, h / sh), dw = sw * s, dh = sh * s;
      try { x.drawImage(src, (w - dw) / 2, (h - dh) / 2, dw, dh); } catch (e) { /* لا شيء */ }
    }
    $('#clipMonPlay').classList.toggle('on', clip.type === 'video' && !v.paused);
  };
  requestAnimationFrame(tick);
  $('#clipMonPlay').addEventListener('click', () => { if (CP.clip) { if (!cpVisible()) previewLoad(false); $('#cpPlay').click(); } });
  $('#clipMonTake').addEventListener('click', () => $('#cpTake').click());
  $('#clipMonWrap').addEventListener('click', () => { if (CP.clip) { selectClips([CP.clip]); showTab('clip'); } });
}

/* ===================== 5) عرض عمود المعاينة ===================== */
function applySideW() {
  const max = Math.max(300, Math.round(window.innerWidth * 0.6));
  V8.sw = clamp(Math.round(V8.sw) || 380, 280, max);
  $('#main').style.setProperty('--sw', V8.sw + 'px');
  if (typeof sizePreview === 'function') sizePreview();
}
function bindSideSplit() {
  const sp = $('#sideSplit');
  let st = null;
  sp.addEventListener('pointerdown', (e) => { st = { x: e.clientX, w: V8.sw }; sp.setPointerCapture(e.pointerId); document.body.classList.add('resizing'); });
  sp.addEventListener('pointermove', (e) => {
    if (!st) return;
    const rtl = document.documentElement.dir === 'rtl' || getComputedStyle(document.body).direction === 'rtl';
    V8.sw = st.w + (rtl ? e.clientX - st.x : st.x - e.clientX);
    applySideW();
  });
  const end = () => { if (st) { st = null; document.body.classList.remove('resizing'); saveSoon(); } };
  sp.addEventListener('pointerup', end); sp.addEventListener('pointercancel', end);
  sp.addEventListener('dblclick', () => { V8.sw = 380; applySideW(); saveSoon(); });
  window.addEventListener('resize', applySideW);
}

/* ===================== 6) قائمة «المزيد» ===================== */
const AP = { sec: 0, last: 0, col: -1, timer: 0 };
function usedCols() {
  const out = [];
  for (let c = 0; c < COLS; c++) if (state.layers.some((L) => L.clips[c] && !L.clips[c].error)) out.push(c);
  return out;
}
function autopilotSet(sec) {
  AP.sec = sec; AP.last = performance.now();
  clearInterval(AP.timer); AP.timer = 0;
  if (sec > 0) {
    if (!usedCols().length) { AP.sec = 0; toast(t('apNone'), true); paintMore(); return; }
    AP.timer = setInterval(autopilotTick, 200);
    autopilotStep();
    toast(t('apOn', { s: sec }));
  } else toast(t('apStopped'));
  paintMore();
}
function autopilotStep() {
  const cols = usedCols();
  if (!cols.length) { autopilotSet(0); return; }
  const cur = state.layers.find((L) => L.cur);
  const from = AP.col >= 0 ? AP.col : (cur ? cur.cur.col : -1);
  const next = cols.find((c) => c > from);
  AP.col = next == null ? cols[0] : next;
  triggerColumn(AP.col);
  AP.last = performance.now();
}
function autopilotTick() { if (AP.sec > 0 && performance.now() - AP.last >= AP.sec * 1000) autopilotStep(); }
function paintMore() {
  const b = $('#btnMore'); if (!b) return;
  b.classList.toggle('ap-on', AP.sec > 0);
  b.title = AP.sec > 0 ? t('autopilot') + ': ' + t('apState', { s: AP.sec }) : '';
}
function allTestOn() { return OUT.list.length > 0 && OUT.list.every((o) => o.view === 'test'); }
function moreMenu() {
  const b = $('#btnMore').getBoundingClientRect();
  const items = [
    { id: 'addCol', label: t('addCol'), fn: () => addCols(1) },
    { id: 'add10', label: t('add10Cols'), fn: () => addCols(10) },
    { id: 'trim', label: t('trimCols'), fn: trimCols },
    '-',
    { id: 'ap', label: t('autopilot') + (AP.sec > 0 ? ' · ' + t('apState', { s: AP.sec }) : ''), fn: () => {
      const opts = [{ id: 'ap0', label: t('apOff'), fn: () => autopilotSet(0) }].concat([5, 10, 20, 30, 60].map((s) => ({ id: 'ap' + s, label: t('apEvery', { s }) + (AP.sec === s ? '  ✓' : ''), fn: () => autopilotSet(s) })));
      openCtx(b.left, b.bottom + 6, t('autopilot'), opts);
    } },
    { id: 'stopAll', label: t('stopAllLayers'), fn: () => { autopilotSet(0); for (const L of state.layers) stopLayer(L); } },
    { id: 'test', label: allTestOn() ? t('testAllOff') : t('testAll'), fn: () => { const on = !allTestOn(); for (const o of OUT.list) outputSetView(o, on ? 'test' : 'normal'); } },
    '-',
    { id: 'full', label: t('fullscreen'), key: 'F11', fn: toggleFull },
    { id: 'side', label: t('resetSide'), fn: () => { V8.sw = 380; applySideW(); saveSoon(); } },
    { id: 'keys', label: t('shortcuts'), fn: () => showInfo(t('shortcuts'), t('keysBody'), false) },
    { id: 'diag', label: t('diag'), fn: () => showInfo(t('diag'), diagReport(), true) }
  ];
  openCtx(b.left, b.bottom + 6, t('more'), items);
}
function toggleFull() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else document.documentElement.requestFullscreen().catch(() => {});
}
function showInfo(title, body, canSave) {
  $('#infoTitle').textContent = title;
  $('#infoBody').textContent = body;
  $('#infoSave').hidden = !canSave;
  $('#infoDlg').hidden = false;
  $('#infoClose').focus();
}
function diagReport() {
  const L = [];
  const mark = (ok, txt) => L.push((ok === true ? t('dOk') : ok === false ? t('dBad') : t('dWarn')) + '  ' + txt);
  L.push('vj_v10 · ' + (V8.ver || '') + ' · ' + new Date().toLocaleString());
  L.push(state.gpuText || '');
  L.push('');
  const glOk = !!(gl && !gl.isContextLost());
  mark(glOk, t('dGl') + ' (' + ENGINE + ')');
  const cap = state.fpsCap > 0 ? state.fpsCap : '∞';
  const fpsOk = state.fpsCap > 0 ? PERF.fps >= state.fpsCap * 0.85 && PERF.fps <= state.fpsCap * 1.15 : PERF.fps >= 50;
  mark(fpsOk ? true : null, t('dFps', { f: PERF.fps, c: cap }));
  const drops = typeof perfRecentDrops === 'function' ? perfRecentDrops(60000) : 0;
  mark(drops < 10 ? true : null, t('dDrops', { n: drops }));
  let nClips = 0, nErr = 0;
  for (const ly of state.layers) for (const c of ly.clips) if (c) { nClips++; if (c.error) nErr++; }
  mark(nErr === 0 ? true : false, t('dClipsErr', { n: nErr }));
  L.push('   ' + t('dLayers', { l: state.layers.length, c: COLS, n: nClips }));
  const live = OUT.list.filter((o) => o.rt && o.rt.win && !o.rt.win.closed);
  mark(true, t('dOuts', { n: live.length }));
  for (const o of live) {
    const f = o.rt.frames || 0, ok = f > (V8.lastFrames && V8.lastFrames[o.id] || -1);
    mark(ok, (ok ? t('dOutFrames', { name: dispName(o.name) }) : t('dOutNo', { name: dispName(o.name) })) + '  ' + (o.rt.pw || 0) + '×' + (o.rt.ph || 0));
  }
  V8.lastFrames = {}; for (const o of live) V8.lastFrames[o.id] = o.rt.frames || 0;
  mark(CONV.avail === false ? false : true, CONV.avail === false ? t('dConvNo') : t('dConv'));
  const us = V8.upd && V8.upd.state ? V8.upd.state : '-';
  mark(true, t('dUpd', { s: us }));
  L.push('');
  L.push('comp ' + state.comp.w + '×' + state.comp.h + ' · base ' + (state.base ? state.base.w + '×' + state.base.h : '') + ' · quality ' + state.quality + '/' + (typeof currentLevel === 'function' ? currentLevel() : ''));
  for (const o of OUT.list) {
    const p = outPixelSize(o);
    L.push('• ' + dispName(o.name) + ' · ' + p.w + '×' + p.h + ' · ' + o.slices.length + ' parts · ' + o.slices.map((s) => s.mask ? 'mask' : (s.input || 'comp')).join(','));
  }
  if (performance.memory) L.push('memory ' + Math.round(performance.memory.usedJSHeapSize / 1048576) + ' MB');
  return L.join('\n');
}
function saveReport() {
  const blob = new Blob([$('#infoBody').textContent], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'vj_report.txt';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast(t('reportSaved'));
}

/* ===================== 7) المحرر المتقدم: المصدر، الحدود، المغناطيس، المعاينة ===================== */
function texSnapshot(store, tex, maxW, aw, ah, draw) {
  if (!gl || gl.isContextLost()) return store.cv || null;
  const w = Math.max(2, Math.min(Math.round(maxW), 1280));
  const h = Math.max(2, Math.round(w * ah / aw));
  if (!store.fb || !gl.isFramebuffer(store.fb) || store.w !== w || store.h !== h) {
    const r = fboPair(store.tex && gl.isTexture(store.tex) ? store.tex : null, store.fb && gl.isFramebuffer(store.fb) ? store.fb : null, w, h);
    store.tex = r.tex; store.fb = r.fb; store.w = w; store.h = h;
    if (!store.cv) { store.cv = document.createElement('canvas'); store.cx = store.cv.getContext('2d', { alpha: false }); }
    store.cv.width = w; store.cv.height = h;
    store.buf = new Uint8Array(w * h * 4);
    store.img = store.cx.createImageData(w, h);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, store.fb);
  gl.viewport(0, 0, w, h);
  gl.disable(gl.BLEND);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  if (draw) draw(w, h); else drawOutQuad(tex, FULL_SLICE, w, h, false);
  gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, store.buf);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.disable(gl.BLEND);
  bindQuad();
  const row = w * 4, dst = store.img.data, src = store.buf;
  for (let y = 0; y < h; y++) dst.set(src.subarray((h - 1 - y) * row, (h - y) * row), y * row);
  for (let i = 3; i < dst.length; i += 4) dst[i] = 255;
  store.cx.putImageData(store.img, 0, 0);
  store.seq = renderSeq;
  return store.cv;
}
// صورة مصدر الجزء: الصورة الكاملة أو طبقة وحدها
function v8SourceImage(input) {
  if (!input || input === 'comp' || ENGINE !== 'fast') return compImage();
  const f = FEEDS.get(input);
  if (!f || !f.used) return compImage();
  const st = V8.srcStore[input] || (V8.srcStore[input] = {});
  if (st.cv && st.seq === renderSeq) return st.cv;
  return texSnapshot(st, f.tex, 960, state.comp.w, state.comp.h) || compImage();
}
const SCR_COLORS = ['#ffb020', '#7cff6b', '#c38bff', '#ff7a59', '#4dd2ff', '#ff5fa2', '#e6ff4d', '#59ffd0'];
function v8DrawOtherScreens(x, o, dpr) {
  x.save();
  x.setLineDash([6 * dpr, 4 * dpr]);
  OUT.list.forEach((o2, k) => {
    if (o2 === o) return;
    const col = SCR_COLORS[k % SCR_COLORS.length];
    o2.slices.forEach((s) => {
      if (s.mask || !s.on) return;
      const pts = srcCorners(s).map(toView);
      x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath();
      x.fillStyle = col + '14'; x.fill();
      x.strokeStyle = col; x.lineWidth = 1.5 * dpr; x.stroke();
      x.fillStyle = col; x.font = 'bold ' + (12 * dpr) + 'px sans-serif';
      x.fillText(dispName(o2.name) + (o2.slices.filter((q) => !q.mask).length > 1 ? ' · ' + dispName(s.name) : ''), pts[3][0] + 6 * dpr, pts[3][1] - 8 * dpr);
    });
  });
  x.restore();
}
function v8Magnet(o, s) {
  const th = 10 * (aoView.dpr || 1);
  const tx = th / Math.max(1, aoView.w), ty = th / Math.max(1, aoView.h);
  const xs = [0, 0.5, 1], ys = [0, 0.5, 1];
  if (OUT.mode === 'input') {
    for (const o2 of OUT.list) for (const q of o2.slices) {
      if (q === s || q.mask) continue;
      xs.push(q.src.x, q.src.x + q.src.w); ys.push(q.src.y, q.src.y + q.src.h);
    }
  } else {
    for (const q of o.slices) { if (q === s) continue; for (const p of q.dst) { xs.push(p[0]); ys.push(p[1]); } }
  }
  const near = (v, list, t2) => { let best = null, bd = t2; for (const c of list) { const d = Math.abs(c - v); if (d < bd) { bd = d; best = c; } } return best; };
  const G = V8.guides;
  const m = {
    reset() { G.x = []; G.y = []; },
    x(v) { const c = near(v, xs, tx); if (c == null) return v; G.x.push(c); return c; },
    y(v) { const c = near(v, ys, ty); if (c == null) return v; G.y.push(c); return c; },
    moveX(nx, w) {
      const a = near(nx, xs, tx), b = near(nx + w, xs, tx);
      const da = a == null ? Infinity : Math.abs(a - nx), db = b == null ? Infinity : Math.abs(b - nx - w);
      if (da === Infinity && db === Infinity) return nx;
      if (da <= db) { G.x.push(a); return a; }
      G.x.push(b); return b - w;
    },
    moveY(ny, h) {
      const a = near(ny, ys, ty), b = near(ny + h, ys, ty);
      const da = a == null ? Infinity : Math.abs(a - ny), db = b == null ? Infinity : Math.abs(b - ny - h);
      if (da === Infinity && db === Infinity) return ny;
      if (da <= db) { G.y.push(a); return a; }
      G.y.push(b); return b - h;
    },
    moveQuad(dst, dx, dy) {
      let bx = null, bdx = tx, by = null, bdy = ty;
      for (const p of dst) {
        const cx = near(p[0] + dx, xs, tx); if (cx != null && Math.abs(cx - p[0] - dx) < bdx) { bdx = Math.abs(cx - p[0] - dx); bx = cx - p[0]; }
        const cy = near(p[1] + dy, ys, ty); if (cy != null && Math.abs(cy - p[1] - dy) < bdy) { bdy = Math.abs(cy - p[1] - dy); by = cy - p[1]; }
      }
      if (bx != null) { G.x.push(dst[0][0] + bx); dx = bx; }
      if (by != null) { G.y.push(dst[0][1] + by); dy = by; }
      return [dx, dy];
    }
  };
  return m;
}
function v8ClearGuides() { V8.guides.x = []; V8.guides.y = []; }
function v8DrawGuides(x, dpr) {
  const G = V8.guides;
  if (!G.x.length && !G.y.length) return;
  x.save();
  x.strokeStyle = '#ff3df0'; x.lineWidth = 1.5 * dpr; x.setLineDash([4 * dpr, 3 * dpr]);
  for (const gx of G.x) { const p = toView([gx, 0]); x.beginPath(); x.moveTo(p[0], 0); x.lineTo(p[0], aoCanvas.height); x.stroke(); }
  for (const gy of G.y) { const p = toView([0, gy]); x.beginPath(); x.moveTo(0, p[1]); x.lineTo(aoCanvas.width, p[1]); x.stroke(); }
  x.restore();
}
// معاينة الشاشة المختارة كما تخرج فعلًا (الأجزاء، الأقنعة، التشويه)
function v8AfterPresent() {
  const now = performance.now();
  if (now - V8.prevAt < 90) return;
  V8.prevAt = now;
  const o = selOut(); if (!o) return;
  const cv = $('#aoPrev'), wrap = $('#aoPrevWrap');
  const p = outPixelSize(o);
  const dpr = window.devicePixelRatio || 1;
  const ww = Math.max(40, wrap.clientWidth);
  const cw = Math.round(ww * dpr), ch = Math.round(ww * p.h / p.w * dpr);
  wrap.style.height = Math.round(ww * p.h / p.w) + 'px';
  if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
  const img = texSnapshot(V8.prevStore, null, Math.min(cw, 720), p.w, p.h, (w, h) => drawOutputContent(o, w, h));
  if (img) { const x = cv.getContext('2d'); x.drawImage(img, 0, 0, cw, ch); }
}

/* ===================== 8) التوزيع الذكي ===================== */
/* v10: ترتيب الشاشات قابل للتغيير (أسهم)، وتوحيد الارتفاع: شاشة 4K بجانب شاشة HD تأخذ كل منهما
   الارتفاع الكامل للصورة بدل أن تأخذ HD نصفها العلوي فقط. ومعاينة صغيرة لمكان كل شاشة. */
function smartCompute(sizes, sm) {
  const n = sizes.length, ov = Math.max(0, Math.round(sm.overlap || 0));
  const match = sm.fit !== 'px';
  let sz = sizes.map((s) => ({ w: s.w, h: s.h }));
  if (match && n) {
    if (sm.arr === 'v') { const W = Math.max(...sz.map((s) => s.w)); sz = sz.map((s) => ({ w: W, h: Math.round(s.h * W / s.w) })); }
    else { const H = Math.max(...sz.map((s) => s.h)); sz = sz.map((s) => ({ w: Math.round(s.w * H / s.h), h: H })); }
  }
  const pos = [];
  let res;
  if (sm.arr === 'v') {
    let y = 0; const w = Math.max(...sz.map((s) => s.w));
    sz.forEach((s, i) => { pos.push({ x: Math.round((w - s.w) / 2), y, w: s.w, h: s.h, l: false, r: false, t: i > 0, b: i < n - 1 }); y += s.h - ov; });
    res = { w, h: y + ov, pos };
  } else if (sm.arr === 'grid') {
    const cols = clamp(Math.round(sm.cols) || 2, 1, n), rows = Math.ceil(n / cols);
    const cw = [], rh = [];
    sz.forEach((s, i) => { const c = i % cols, r = Math.floor(i / cols); cw[c] = Math.max(cw[c] || 0, s.w); rh[r] = Math.max(rh[r] || 0, s.h); });
    const cx = [0], ry = [0];
    for (let c = 1; c < cols; c++) cx[c] = cx[c - 1] + cw[c - 1] - ov;
    for (let r = 1; r < rows; r++) ry[r] = ry[r - 1] + rh[r - 1] - ov;
    sz.forEach((s, i) => {
      const c = i % cols, r = Math.floor(i / cols);
      pos.push({ x: cx[c] + Math.round((cw[c] - s.w) / 2), y: ry[r] + Math.round((rh[r] - s.h) / 2), w: s.w, h: s.h, l: c > 0, r: c < cols - 1 && i + 1 < n, t: r > 0, b: r < rows - 1 && i + cols < n });
    });
    res = { w: cx[cols - 1] + cw[cols - 1], h: ry[rows - 1] + rh[rows - 1], pos };
  } else {
    let x = 0; const h = Math.max(...sz.map((s) => s.h));
    sz.forEach((s, i) => { pos.push({ x, y: Math.round((h - s.h) / 2), w: s.w, h: s.h, l: i > 0, r: i < n - 1, t: false, b: false }); x += s.w - ov; });
    res = { w: x + ov, h, pos };
  }
  // الدقة الكلية لا تتجاوز 8192 في أي اتجاه (أخف على كرت الشاشة)، مع الحفاظ على النسب
  const k = Math.min(1, 8192 / res.w, 8192 / res.h);
  if (match && k < 1) {
    res.w = Math.round(res.w * k); res.h = Math.round(res.h * k);
    for (const p of res.pos) { p.x = Math.round(p.x * k); p.y = Math.round(p.y * k); p.w = Math.round(p.w * k); p.h = Math.round(p.h * k); }
    res.ov = Math.round(ov * k);
  } else res.ov = ov;
  return res;
}
/* ترتيب الشاشات في التوزيع: قائمة معرّفات، وما ليس فيها يُضاف في آخرها */
function smartOrder(sm) {
  const ids = (sm && Array.isArray(sm.order) ? sm.order : []).filter((id) => OUT.list.some((o) => o.id === id));
  for (const o of OUT.list) if (!ids.includes(o.id)) ids.push(o.id);
  return ids.map((id) => OUT.list.find((o) => o.id === id));
}
function smartTotal() {
  if (!OUT.smart || !OUT.list.length) return null;
  const r = smartCompute(smartOrder(OUT.smart).map(outPixelSize), OUT.smart);
  return { w: r.w, h: r.h };
}
const SMART = { arr: 'h', fit: 'match' };
function smartOpen() {
  const sm = OUT.smart || { arr: 'h', cols: 2, overlap: 0, fit: 'match' };
  SMART.arr = sm.arr; SMART.fit = sm.fit === 'px' ? 'px' : 'match';
  $('#smartCols').value = sm.cols;
  $('#smartOverlap').value = sm.overlap;
  const list = $('#smartList'); list.innerHTML = '';
  smartOrder(sm).forEach((o) => {
    const i = OUT.list.indexOf(o);
    const p = outPixelSize(o);
    const row = document.createElement('div'); row.className = 'smart-row';
    row.dataset.id = o.id;
    row.style.setProperty('--sc', SCR_COLORS[i % SCR_COLORS.length]);
    const nm = document.createElement('b'); nm.textContent = dispName(o.name);
    const d = findDisplay(o);
    const sub = document.createElement('small'); sub.textContent = d ? t('displayN', { n: d.index }) : t('testWindow');
    const mk = (v, k) => { const inp = document.createElement('input'); inp.className = 'num'; inp.type = 'text'; inp.inputMode = 'decimal'; inp.dir = 'ltr'; inp.dataset.expr = '1'; inp.dataset.k = k; inp.value = v; inp.addEventListener('input', smartPaint); return inp; };
    const x = document.createElement('span'); x.textContent = '×';
    const mv = document.createElement('span'); mv.className = 'smart-mv';
    const up = document.createElement('button'); up.type = 'button'; up.className = 'btn tiny'; up.textContent = '▲'; up.title = t('smartUp');
    const dn = document.createElement('button'); dn.type = 'button'; dn.className = 'btn tiny'; dn.textContent = '▼'; dn.title = t('smartDown');
    up.addEventListener('click', () => { const pr = row.previousElementSibling; if (pr) { list.insertBefore(row, pr); smartPaint(); } });
    dn.addEventListener('click', () => { const nx = row.nextElementSibling; if (nx) { list.insertBefore(nx, row); smartPaint(); } });
    mv.append(up, dn);
    row.append(mv, nm, sub, mk(p.w, 'w'), x, mk(p.h, 'h'));
    list.appendChild(row);
  });
  smartPaint();
  $('#smartBox').hidden = false;
}
function smartRead() {
  const sizes = [], outs = [];
  let bad = null;
  $$('#smartList .smart-row').forEach((row) => {
    const o = OUT.list.find((q) => q.id === row.dataset.id);
    const w = Math.round(evalExpr($('[data-k="w"]', row).value)), h = Math.round(evalExpr($('[data-k="h"]', row).value));
    const ok = w >= 16 && w <= 16384 && h >= 16 && h <= 16384;
    row.classList.toggle('bad', !ok);
    if (!ok && !bad) bad = o;
    sizes.push({ w: ok ? w : 1920, h: ok ? h : 1080 });
    outs.push(o);
  });
  const cols = clamp(Math.round(evalExpr($('#smartCols').value)) || 2, 1, 16);
  const overlap = clamp(Math.round(evalExpr($('#smartOverlap').value)) || 0, 0, 4000);
  return { sizes, outs, bad, sm: { arr: SMART.arr, cols, overlap, fit: SMART.fit, order: outs.map((o) => o.id) } };
}
function smartPaint() {
  for (const b of $$('#smartArr button')) b.classList.toggle('on', b.dataset.v === SMART.arr);
  for (const b of $$('#smartFit button')) b.classList.toggle('on', b.dataset.v === SMART.fit);
  $('#smartColsF').hidden = SMART.arr !== 'grid';
  const r = smartRead();
  const c = smartCompute(r.sizes, r.sm);
  $('#smartTotal').textContent = c.w + ' × ' + c.h;
  // معاينة صغيرة: مكان كل شاشة داخل الصورة الكاملة
  const cv = $('#smartPrev');
  if (cv) {
    const dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 560, H = cv.clientHeight || 140;
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
    const k = Math.min((W - 8) / c.w, (H - 8) / c.h), ox = (W - c.w * k) / 2, oy = (H - c.h * k) / 2;
    x.fillStyle = 'rgba(255,255,255,.05)'; x.fillRect(ox, oy, c.w * k, c.h * k);
    x.strokeStyle = 'rgba(255,255,255,.25)'; x.strokeRect(ox + .5, oy + .5, c.w * k - 1, c.h * k - 1);
    c.pos.forEach((p, i) => {
      const o = r.outs[i], col = SCR_COLORS[OUT.list.indexOf(o) % SCR_COLORS.length];
      x.fillStyle = col + '44'; x.strokeStyle = col; x.lineWidth = 2;
      x.fillRect(ox + p.x * k, oy + p.y * k, p.w * k, p.h * k);
      x.strokeRect(ox + p.x * k + 1, oy + p.y * k + 1, p.w * k - 2, p.h * k - 2);
      x.fillStyle = '#fff'; x.font = '600 12px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(dispName(o.name), ox + (p.x + p.w / 2) * k, oy + (p.y + p.h / 2) * k - 7);
      x.font = '11px system-ui,sans-serif'; x.fillStyle = 'rgba(255,255,255,.75)';
      x.fillText('X ' + p.x, ox + (p.x + p.w / 2) * k, oy + (p.y + p.h / 2) * k + 9);
    });
  }
}
function smartApply() {
  const r = smartRead();
  if (r.bad) { toast(t('smartBad', { name: dispName(r.bad.name) }), true); return; }
  const c = smartCompute(r.sizes, r.sm);
  if (c.w > 16384 || c.h > 16384) { toast(t('smartBad', { name: c.w + '×' + c.h }), true); return; }
  const backup = { layout: OUT.layout, smart: OUT.smart, compMode: state.compMode, compCustom: Object.assign({}, state.compCustom),
    outs: OUT.list.map((o) => ({ o, size: o.size || null, slices: JSON.parse(JSON.stringify(o.slices)) })) };
  r.outs.forEach((o, i) => {
    const p = c.pos[i], sz = r.sizes[i];
    o.size = { w: sz.w, h: sz.h };
    const old = o.slices.find((q) => !q.mask);
    const s = newSlice(1);
    if (old) { s.input = old.input || 'comp'; s.gamma = old.gamma; }
    s.src = { x: p.x / c.w, y: p.y / c.h, w: p.w / c.w, h: p.h / c.h };
    const ov = c.ov;
    s.soft = { l: p.l && ov ? ov / p.w : 0, r: p.r && ov ? ov / p.w : 0, t: p.t && ov ? ov / p.h : 0, b: p.b && ov ? ov / p.h : 0 };
    o.slices = [s].concat(keepMasks(o));
  });
  OUT.layout = 'smart'; OUT.smart = r.sm;
  state.compMode = 'custom'; state.compCustom = { w: c.w, h: c.h };
  if (typeof compSelectSync === 'function') compSelectSync();
  applyResolution();
  OUT.selSlice = 0;
  $('#smartBox').hidden = true;
  aoChanged();
  toastAction(t('smartDone', { n: OUT.list.length, w: c.w, h: c.h }), t('undo'), () => {
    OUT.layout = backup.layout; OUT.smart = backup.smart;
    for (const b of backup.outs) { b.o.size = b.size; b.o.slices = b.slices; }
    state.compMode = backup.compMode; state.compCustom = backup.compCustom;
    if (typeof compSelectSync === 'function') compSelectSync();
    applyResolution(); aoChanged(); toast(t('undone'));
  });
}

/* ===================== 9) اختصارات لوحة المفاتيح ===================== */
// نقرأ مكان المفتاح (e.code) فتعمل الحروف مع لوحة المفاتيح العربية أيضًا
function anyModalOpen() {
  return ['#aoModal', '#phModal', '#infoDlg', '#dlg', '#bigPrev', '#ctxMenu'].some((id) => { const el = $(id); return el && !el.hidden; }) || (typeof isLearning === 'function' && isLearning());
}
function stepColumn(dir) {
  const cols = usedCols(); if (!cols.length) return;
  const cur = state.layers.find((L) => L.cur);
  const from = AP.col >= 0 ? AP.col : (cur ? cur.cur.col : (dir > 0 ? -1 : COLS));
  let c = dir > 0 ? cols.find((x) => x > from) : cols.slice().reverse().find((x) => x < from);
  if (c == null) c = dir > 0 ? cols[0] : cols[cols.length - 1];
  AP.col = c; AP.last = performance.now();
  triggerColumn(c);
}
function v8Keys(e) {
  const tag = e.target && e.target.tagName;
  if (tag === 'SELECT' || tag === 'TEXTAREA' || (tag === 'INPUT' && e.target.type !== 'range' && e.target.type !== 'checkbox')) return;
  if (e.repeat && !['BracketLeft', 'BracketRight'].includes(e.code)) return;
  const ctrl = e.ctrlKey || e.metaKey;
  const done = () => { e.preventDefault(); e.stopPropagation(); };
  if (e.key === 'F1' || (e.key === '?' && !ctrl)) { done(); if (!$('#infoDlg').hidden) $('#infoDlg').hidden = true; else showInfo(t('shortcuts'), t('keysBody'), false); return; }
  if (ctrl && e.shiftKey && e.code === 'KeyD') { done(); showInfo(t('diag'), diagReport(), true); return; }
  if (anyModalOpen()) return;
  if (ctrl && !e.shiftKey && !e.altKey) {
    if (e.code === 'KeyS') { done(); saveNow(); toast(t('savedNow')); }
    else if (e.code === 'KeyO') { done(); $('#btnAdd').click(); }
    else if (e.code === 'KeyL') { done(); $('#btnAddLayer').click(); }
    return;
  }
  if (e.altKey || ctrl) return;
  switch (e.code) {
    case 'ArrowRight': done(); stepColumn(currentLang() === 'ar' ? -1 : 1); break;
    case 'ArrowLeft': done(); stepColumn(currentLang() === 'ar' ? 1 : -1); break;
    case 'KeyX': done(); if (e.shiftKey) { autopilotSet(0); for (const L of state.layers) stopLayer(L); } else stopLayer(selL()); break;
    case 'KeyA': if (e.shiftKey) return; done(); autopilotSet(AP.sec > 0 ? 0 : 10); break;
    case 'KeyB': if (e.shiftKey) return; done(); toggleBlackout(); break;
    case 'KeyT': if (e.shiftKey) return; done(); { const on = !allTestOn(); for (const o of OUT.list) outputSetView(o, on ? 'test' : 'normal'); } break;
    case 'KeyN': if (e.shiftKey) return; done(); addCols(1); break;
    case 'KeyO': if (e.shiftKey) return; done(); aoOpen(); break;
    case 'KeyP': if (e.shiftKey) return; { const b = $('#btnPhone'); if (b && !b.hidden) { done(); b.click(); } } break;
    case 'KeyM': if (e.shiftKey) return; done(); moreMenu(); break;
    case 'BracketLeft': done(); V8.sw -= 40; applySideW(); saveSoon(); break;
    case 'BracketRight': done(); V8.sw += 40; applySideW(); saveSoon(); break;
    default: break;
  }
}

/* ===================== التهيئة ===================== */
function v8Serialize() { return { sw: V8.sw }; }
function v8Init(saved) {
  const s8 = saved && saved.v8 && typeof saved.v8 === 'object' ? saved.v8 : {};
  if (Number(s8.sw) > 0) V8.sw = Number(s8.sw);
  bindExprInputs();
  paintCols();
  applySideW();
  bindSideSplit();
  clipMonLoop();
  $('#btnMore').addEventListener('click', (e) => { e.stopPropagation(); if (isLearning()) return; moreMenu(); });
  $('#infoClose').addEventListener('click', () => { $('#infoDlg').hidden = true; });
  $('#infoSave').addEventListener('click', saveReport);
  $('#infoDlg').addEventListener('click', (e) => { if (e.target.id === 'infoDlg') $('#infoDlg').hidden = true; });
  $('#aoSmart').addEventListener('click', smartOpen);
  $('#smartCancel').addEventListener('click', () => { $('#smartBox').hidden = true; });
  $('#smartApply').addEventListener('click', smartApply);
  for (const b of $$('#smartArr button')) b.addEventListener('click', () => { SMART.arr = b.dataset.v; smartPaint(); });
  for (const b of $$('#smartFit button')) b.addEventListener('click', () => { SMART.fit = b.dataset.v; smartPaint(); });
  $('#smartCols').addEventListener('input', smartPaint);
  $('#smartOverlap').addEventListener('input', smartPaint);
  window.addEventListener('keydown', v8Keys);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'F11') { e.preventDefault(); toggleFull(); return; }
    if (e.key !== 'Escape') return;
    if (!$('#infoDlg').hidden) { e.preventDefault(); e.stopImmediatePropagation(); $('#infoDlg').hidden = true; return; }
    if (!$('#smartBox').hidden) { e.preventDefault(); e.stopImmediatePropagation(); $('#smartBox').hidden = true; }
  }, true);
  if (window.vjAPI && window.vjAPI.appVersion) window.vjAPI.appVersion().then((v) => { V8.ver = v; }).catch(() => {});
  if (window.vjAPI && window.vjAPI.onUpdate) window.vjAPI.onUpdate((s) => { V8.upd = s; });
  if (window.vjAPI && window.vjAPI.updateStatus) window.vjAPI.updateStatus().then((s) => { V8.upd = s; }).catch(() => {});
  paintMore();
}
function v8Relabel() { paintMore(); }
