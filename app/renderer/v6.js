'use strict';
/* vj_v6 — أدوات الواجهة الجديدة:
   قائمة الزر الأيمن، نافذة تأكيد داخلية، تراجع عن الحذف، قائمة الشاشات في الجانب (مع مصدر كل شاشة)،
   لوحة «التكوين»، أزرار الأعمدة، معاينة كبيرة، وفاصل قابل للسحب بين الشبكة والخصائص. */

i18nAdd({
  ar: {
    tabComp: 'التكوين', bigger: 'تكبير', screens: 'الشاشات', cancel: 'إلغاء', undo: 'تراجع', delete: 'حذف',
    gridHint: 'اضغط خلية لتشغيلها · اضغط اسم المقطع لمعاينته · الزر الأيمن يفتح قائمة · أرقام الأعمدة تشغّل العمود كاملًا · اسحب الملفات إلى الخلايا',
    compNote: 'التلقائي يأخذ دقة الشاشات الموصولة. «الشاشات المتقدمة» توزّع الصورة على أكثر من شاشة.',
    fpsCap: 'حد الإطارات في الثانية', fpsNote: 'الحد يمنع الرسم 240 مرة في الثانية على الشاشات السريعة دون فائدة. 60 مناسب لمعظم العروض.',
    engine: 'محرك الرسم', engFast: 'سريع (مستحسن)', engLegacy: 'متوافق',
    engFastNote: 'يعمل الآن: المحرك السريع. ترسم الصورة مرة واحدة، وكل شاشة بحجمها هي، ثم تُنقل إلى نافذتها دون نسخ.',
    engLegacyNote: 'يعمل الآن: المحرك المتوافق (طريقة v5). استعمله فقط إن ظهرت مشكلة في بطاقة رسومية قديمة.',
    engRestart: 'سيُطبّق المحرك الجديد بعد إغلاق البرنامج وفتحه.',
    howToTitle: 'لتشغيل أكثر من فيديو معًا',
    howTo1: '1. ضع كل فيديو في طبقة مختلفة، ثم اضغط رقم العمود في الأعلى لتشغيلها كلها معًا.',
    howTo2: '2. في الجانب، اختر لكل شاشة مصدرها: الصورة الكاملة أو طبقة واحدة. هكذا تعرض كل شاشة فيديو مختلفًا.',
    howTo3: '3. أو خفّض شفافية الطبقة العليا، أو غيّر طريقة الدمج إلى «إضافة»، ليظهر الفيديوهان فوق بعضهما.',
    colN: 'العمود {n}', colTrigger: 'تشغيل العمود {n} (كل الطبقات)', colEmpty: 'العمود {n} فارغ.', columns: 'الأعمدة',
    cmPlay: 'تشغيل', cmPreview: 'معاينة دون عرض', cmSelect: 'تحديد', cmStopLayer: 'إيقاف الطبقة', cmReplace: 'استبدال الملف…',
    cmDelete: 'حذف المقطع…', cmDeleteSel: 'حذف المقاطع المحددة ({n})…', cmAddHere: 'إضافة ملف هنا…', cmPlayCol: 'تشغيل هذا العمود',
    cmPlayAll: 'تشغيل الكل من البداية', cmRemoveLayer: 'حذف الطبقة…', cmSendTo: 'إرسال الطبقة إلى شاشة', cmUndo: 'تراجع عن آخر حذف',
    confirmDelClip: 'حذف المقطع «{name}» من الشبكة؟ الملف نفسه لا يُحذف من الحاسوب، ويمكن التراجع.',
    confirmDelClips: 'حذف {n} مقاطع من الشبكة؟ الملفات نفسها لا تُحذف من الحاسوب، ويمكن التراجع.',
    confirmRemoveLayer2: 'حذف الطبقة {n} مع مقاطعها؟ يمكن التراجع.',
    clipDeleted: 'حُذف المقطع «{name}».', clipsDeleted: 'حُذفت {n} مقاطع.', layerDeleted: 'حُذفت الطبقة {n}.',
    replaced: 'استُبدل ملف «{name}».', undone: 'تم التراجع.', nothingUndo: 'لا شيء للتراجع عنه.', undoFull: 'لا يوجد مكان فارغ لإرجاع المقطع.',
    scrStart: 'تشغيل هذه الشاشة', scrStop: 'إيقاف هذه الشاشة', scrTest: 'صورة اختبار', scrBlack: 'أسود',
    scrSrc: 'مصدر {name}', scrSet: '{name}: المصدر الآن {src}.', notLive: 'متوقفة', sentTo: 'الطبقة {n} تظهر الآن وحدها على {name}.',
    confirmClearMaps2: 'حذف كل روابط MIDI وDMX؟'
  },
  en: {
    tabComp: 'Composition', bigger: 'Enlarge', screens: 'Screens', cancel: 'Cancel', undo: 'Undo', delete: 'Delete',
    gridHint: 'Click a cell to play · Click a clip name to preview · Right-click opens a menu · Column numbers play a whole column · Drag files onto cells',
    compNote: 'Auto uses the resolution of the connected screens. Advanced Output spreads the image across several screens.',
    fpsCap: 'Frame rate limit', fpsNote: 'The limit stops pointless rendering 240 times per second on fast monitors. 60 suits most shows.',
    engine: 'Render engine', engFast: 'Fast (recommended)', engLegacy: 'Compatible',
    engFastNote: 'Running now: fast engine. The image is drawn once, each screen at its own size, then handed to its window without copying.',
    engLegacyNote: 'Running now: compatible engine (the v5 method). Use it only if an old graphics card has problems.',
    engRestart: 'The new engine applies after you close and reopen the program.',
    howToTitle: 'Playing several videos at once',
    howTo1: '1. Put each video in a different layer, then click a column number at the top to play them all together.',
    howTo2: '2. In the side panel, pick each screen\'s source: the whole composition or one layer. That way each screen shows a different video.',
    howTo3: '3. Or lower the top layer\'s opacity, or set its blend mode to Add, so both videos show on top of each other.',
    colN: 'Column {n}', colTrigger: 'Play column {n} (all layers)', colEmpty: 'Column {n} is empty.', columns: 'Columns',
    cmPlay: 'Play', cmPreview: 'Preview without showing', cmSelect: 'Select', cmStopLayer: 'Stop layer', cmReplace: 'Replace file…',
    cmDelete: 'Delete clip…', cmDeleteSel: 'Delete selected clips ({n})…', cmAddHere: 'Add a file here…', cmPlayCol: 'Play this column',
    cmPlayAll: 'Play all from start', cmRemoveLayer: 'Remove layer…', cmSendTo: 'Send layer to a screen', cmUndo: 'Undo last delete',
    confirmDelClip: 'Remove the clip "{name}" from the grid? The file itself stays on the computer, and you can undo.',
    confirmDelClips: 'Remove {n} clips from the grid? The files themselves stay on the computer, and you can undo.',
    confirmRemoveLayer2: 'Remove layer {n} with its clips? You can undo.',
    clipDeleted: 'Clip "{name}" removed.', clipsDeleted: '{n} clips removed.', layerDeleted: 'Layer {n} removed.',
    replaced: 'Replaced the file of "{name}".', undone: 'Undone.', nothingUndo: 'Nothing to undo.', undoFull: 'No free cell to put the clip back.',
    scrStart: 'Start this screen', scrStop: 'Stop this screen', scrTest: 'Test pattern', scrBlack: 'Black',
    scrSrc: '{name} source', scrSet: '{name}: source is now {src}.', notLive: 'off', sentTo: 'Layer {n} now shows alone on {name}.',
    confirmClearMaps2: 'Remove all MIDI and DMX mappings?'
  }
});

/* ===================== نافذة تأكيد داخلية (بدل نافذة النظام) ===================== */
let dlgResolve = null;
function askConfirm(msg, okLabel) {
  return new Promise((resolve) => {
    if (dlgResolve) dlgResolve(false);
    dlgResolve = resolve;
    $('#dlgMsg').textContent = msg;
    $('#dlgOk').textContent = okLabel || t('delete');
    $('#dlg').hidden = false;
    setTimeout(() => $('#dlgCancel').focus(), 30);
  });
}
function closeDlg(v) {
  $('#dlg').hidden = true;
  const r = dlgResolve; dlgResolve = null;
  if (r) r(v);
}

/* ===================== التراجع ===================== */
const UNDO = [];
function snapClip(c) {
  return { file: c.file, tf: Object.assign({}, c.tf), inT: c.inT || 0, outT: c.outT || 0, layerId: c.L.id, col: c.col, name: c.name };
}
function restoreClip(sn) {
  const L = layerById(sn.layerId);
  if (!L || !sn.file) return false;
  let col = sn.col;
  if (L.clips[col]) { col = L.clips.findIndex((x) => !x); if (col < 0) return false; }
  createClip(sn.file, L, col);
  const c = L.clips[col];
  if (!c) return false;
  c.tf = Object.assign({}, sn.tf); c.inT = sn.inT; c.outT = sn.outT;
  renderCell(L, col);
  refreshRow(L);
  return true;
}
function pushUndo(entry, msg) {
  UNDO.push(entry);
  while (UNDO.length > 30) UNDO.shift();
  toastAction(msg, t('undo'), undoLast);
}
function undoLast() {
  const e = UNDO.pop();
  if (!e) { toast(t('nothingUndo')); return; }
  let ok = true;
  if (e.kind === 'clips' && e.replaceAt) {
    const RL = layerById(e.replaceAt.layerId);
    if (RL && RL.clips[e.replaceAt.col]) removeClip(RL, e.replaceAt.col);
  }
  if (e.kind === 'clips') { for (const sn of e.snaps) ok = restoreClip(sn) && ok; }
  else if (e.kind === 'layer') {
    if (state.layers.length >= MAX_LAYERS) { toast(t('maxLayers', { n: MAX_LAYERS }), true); UNDO.push(e); return; }
    const L = createLayer(layerById(e.id) ? null : e.id, e.params);
    state.layers.splice(clamp(e.index, 0, state.layers.length), 0, L);
    recolorLayers();
    buildGrid();
    for (const sn of e.snaps) { sn.layerId = L.id; ok = restoreClip(sn) && ok; }
    selectLayer(layerIndex(L));
    paintScreens();
  }
  saveSoon();
  toast(ok ? t('undone') : t('undoFull'), !ok);
}
/* حذف مقاطع بعد التأكيد، مع إمكانية التراجع */
async function deleteClips(list, noAsk) {
  list = list.filter((c) => c && c.L && c.L.clips[c.col] === c);
  if (!list.length) return false;
  if (!noAsk) {
    const msg = list.length === 1 ? t('confirmDelClip', { name: list[0].name }) : t('confirmDelClips', { n: list.length });
    if (!(await askConfirm(msg, t('delete')))) return false;
  }
  const snaps = list.map(snapClip);
  for (const c of list) removeClip(c.L, c.col);
  pushUndo({ kind: 'clips', snaps }, list.length === 1 ? t('clipDeleted', { name: snaps[0].name }) : t('clipsDeleted', { n: list.length }));
  return true;
}
/* حذف طبقة بعد التأكيد، مع إمكانية التراجع */
async function deleteLayer(L) {
  if (state.layers.length <= 1) { toast(t('lastLayer'), true); return false; }
  const n = layerIndex(L) + 1;
  if (L.clips.some(Boolean) && !(await askConfirm(t('confirmRemoveLayer2', { n }), t('delete')))) return false;
  const entry = { kind: 'layer', id: L.id, index: layerIndex(L), params: JSON.parse(JSON.stringify(L.params)), snaps: L.clips.filter(Boolean).map(snapClip) };
  removeLayerNow(L);
  pushUndo(entry, t('layerDeleted', { n }));
  paintScreens();
  return true;
}

/* إشعار فيه زر */
function toastAction(msg, label, fn) {
  const box = $('#toasts');
  const el = document.createElement('div');
  el.className = 'toast';
  const sp = document.createElement('span'); sp.textContent = msg;
  const b = document.createElement('button'); b.className = 't-act'; b.textContent = label;
  b.addEventListener('click', () => { el.remove(); fn(); });
  el.append(sp, b);
  box.appendChild(el);
  while (box.children.length > 4) box.removeChild(box.firstChild);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 7000);
}

/* ===================== قائمة الزر الأيمن ===================== */
function closeCtx() { const m = $('#ctxMenu'); m.hidden = true; m.innerHTML = ''; }
function openCtx(x, y, title, items) {
  const m = $('#ctxMenu');
  m.innerHTML = '';
  if (title) { const h = document.createElement('div'); h.className = 'cm-title'; h.textContent = title; m.appendChild(h); }
  for (const it of items) {
    if (it === '-') { m.appendChild(document.createElement('hr')); continue; }
    const b = document.createElement('button');
    if (it.danger) b.className = 'danger';
    if (it.id) b.dataset.cm = it.id;
    const sp = document.createElement('span'); sp.textContent = it.label; b.appendChild(sp);
    if (it.key) { const k = document.createElement('kbd'); k.textContent = it.key; b.appendChild(k); }
    b.addEventListener('click', () => { closeCtx(); it.fn(); });
    m.appendChild(b);
  }
  m.hidden = false;
  const r = m.getBoundingClientRect();
  m.style.left = Math.max(6, Math.min(x, window.innerWidth - r.width - 6)) + 'px';
  m.style.top = Math.max(6, Math.min(y, window.innerHeight - r.height - 6)) + 'px';
  const first = m.querySelector('button'); if (first) first.focus();
}
function cellMenu(e, L, c) {
  const clip = L.clips[c];
  const items = [];
  if (!clip) {
    items.push({ id: 'add', label: t('cmAddHere'), fn: () => pickFiles([layerIndex(L), c]) });
    items.push({ id: 'col', label: t('cmPlayCol'), fn: () => triggerColumn(c) });
    if (UNDO.length) items.push('-', { id: 'undo', label: t('cmUndo'), key: 'Ctrl+Z', fn: undoLast });
    openCtx(e.clientX, e.clientY, t('layerN', { n: layerIndex(L) + 1 }) + ' · ' + t('colN', { n: c + 1 }), items);
    return;
  }
  const sel = state.selClips.includes(clip) && state.selClips.length > 1 ? state.selClips.slice() : null;
  items.push({ id: 'play', label: t('cmPlay'), fn: () => { selectClips([clip]); trigger(L, clip); } });
  items.push({ id: 'preview', label: t('cmPreview'), fn: () => { selectClips([clip]); showTab('clip'); if (typeof previewClip === 'function') previewClip(clip); } });
  items.push({ id: 'select', label: t('cmSelect'), key: 'Ctrl+Click', fn: () => toggleSelClip(clip) });
  items.push({ id: 'col', label: t('cmPlayCol'), fn: () => triggerColumn(c) });
  if (L.cur || L.pending) items.push({ id: 'stop', label: t('cmStopLayer'), fn: () => stopLayer(L) });
  items.push({ id: 'replace', label: t('cmReplace'), fn: () => replaceClip(L, c) });
  items.push('-');
  if (sel) items.push({ id: 'delsel', label: t('cmDeleteSel', { n: sel.length }), danger: true, key: 'Del', fn: () => deleteClips(sel) });
  items.push({ id: 'del', label: t('cmDelete'), danger: true, key: sel ? '' : 'Del', fn: () => deleteClips([clip]) });
  openCtx(e.clientX, e.clientY, clip.name, items);
}
function layerMenu(e, L) {
  const items = [
    { id: 'playall', label: t('cmPlayAll'), fn: () => playAllFromStart(L) },
    { id: 'stop', label: t('cmStopLayer'), fn: () => stopLayer(L) }
  ];
  const outs = OUT.list;
  if (outs.length) {
    items.push('-');
    for (const o of outs) items.push({ id: 'send:' + o.id, label: t('cmSendTo') + ': ' + outName(o), fn: () => setScreenInput(o, L.id, true) });
  }
  items.push('-', { id: 'rmlayer', label: t('cmRemoveLayer'), danger: true, fn: () => deleteLayer(L) });
  openCtx(e.clientX, e.clientY, t('layerN', { n: layerIndex(L) + 1 }), items);
}
/* استبدال ملف المقطع مع الحفاظ على القص والقياس */
function replaceClip(L, c) {
  const old = L.clips[c];
  if (!old) return;
  const keep = { tf: Object.assign({}, old.tf) };
  pickOne((f) => {
    if (!mediaType(f)) { toast(t('notMedia'), true); return; }
    const sn = snapClip(old);
    const wasCur = L.cur === old;
    removeClip(L, c);
    createClip(f, L, c);
    const nc = L.clips[c];
    if (nc) { nc.tf = keep.tf; if (wasCur) trigger(L, nc); }
    pushUndo({ kind: 'clips', snaps: [sn], replaceAt: { layerId: L.id, col: c } }, t('replaced', { name: sn.name }));
  });
}
let pickOneCb = null;
function pickOne(cb) {
  pickOneCb = cb;
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = $('#fileInput').accept;
  inp.addEventListener('change', () => { const f = inp.files && inp.files[0]; const fn = pickOneCb; pickOneCb = null; if (f && fn) fn(f); });
  inp.click();
}

/* ===================== أزرار الأعمدة ===================== */
function triggerColumn(c) {
  let n = 0;
  for (const L of state.layers) if (L.clips[c] && !L.clips[c].error) n++;
  if (!n) { toast(t('colEmpty', { n: c + 1 }), true); return 0; }
  for (const L of state.layers) {
    const cl = L.clips[c];
    if (cl && !cl.error) trigger(L, cl);
    else if (state.colClears !== false) stopLayer(L);   // v7: مثل Resolume، الطبقة الفارغة في هذا العمود تتوقف
  }
  paintColbar(c);
  return n;
}
function buildColbar() {
  const bar = document.createElement('div');
  bar.className = 'colbar';
  const lbl = document.createElement('div'); lbl.className = 'cb-lbl'; lbl.textContent = t('columns');
  const cells = document.createElement('div'); cells.className = 'cb-cells';
  for (let c = 0; c < COLS; c++) {
    const b = document.createElement('button');
    b.textContent = String(c + 1);
    b.title = t('colTrigger', { n: c + 1 });
    b.dataset.map = 'column:' + c;
    b.addEventListener('click', () => { if (isLearning()) return; triggerColumn(c); });
    cells.appendChild(b);
  }
  bar.append(lbl, cells);
  return bar;
}
function paintColbar(active) {
  $$('.colbar button').forEach((b, i) => b.classList.toggle('on', i === active));
}

/* ===================== أسماء الشاشات والأجزاء بلغة الواجهة ===================== */
const DEF_NAME = [
  [/^(?:شاشة|Screen) (\d+)$/, 'screenN'],
  [/^(?:جزء|Slice) (\d+)$/, 'sliceN'],
  [/^(?:قناع|Mask) (\d+)$/, 'maskN']
];
function dispName(name) {
  for (const [re, key] of DEF_NAME) { const m = re.exec(String(name || '')); if (m) return t(key, { n: m[1] }); }
  return name;
}
function outName(o) { return dispName(o.name); }

/* ===================== قائمة الشاشات في الجانب ===================== */
function screenInput(o) {
  const vals = [...new Set(o.slices.filter((s) => !s.mask).map((s) => s.input || 'comp'))];
  return vals.length === 1 ? vals[0] : 'mixed';
}
function srcLabel(v) {
  if (v === 'comp') return t('srcComp');
  const L = layerById(v);
  return L ? t('layerN', { n: layerIndex(L) + 1 }) : t('srcComp');
}
function setScreenInput(o, v, notify) {
  if (v === 'mixed') return;
  for (const s of o.slices) if (!s.mask) s.input = v;
  saveSoon();
  paintScreens();
  if (!$('#aoModal').hidden) aoBuild();
  if (notify) {
    const L = layerById(v);
    toast(L ? t('sentTo', { n: layerIndex(L) + 1, name: outName(o) }) : t('scrSet', { name: outName(o), src: srcLabel(v) }));
    if (ENGINE !== 'fast' && L) toast(t('feedLegacy'), true);
  }
}
function paintScreens() {
  const box = $('#scrList');
  if (!box) return;
  box.innerHTML = '';
  for (const o of OUT.list) {
    const live = !!(o.rt && o.rt.win && !o.rt.win.closed);
    const row = document.createElement('div');
    row.className = 'scr' + (live ? ' live' : '');
    row.dataset.id = o.id;
    const dot = document.createElement('span'); dot.className = 'ao-dot';
    const nm = document.createElement('div'); nm.className = 'scr-name';
    const nt = document.createElement('span'); nt.dir = 'auto'; nt.textContent = outName(o); nm.appendChild(nt);
    const sz = outPixelSize(o);
    const small = document.createElement('small'); small.textContent = live ? sz.w + '×' + sz.h : t('notLive');
    nm.appendChild(small);
    const btns = document.createElement('div'); btns.className = 'scr-btns';
    const mk = (cls, title, html, on, fn) => {
      const b = document.createElement('button'); b.className = 'lh-btn ' + cls + (on ? ' on' : ''); b.title = title; b.innerHTML = html;
      b.addEventListener('click', (e) => { e.stopPropagation(); if (isLearning()) return; fn(); });
      btns.appendChild(b);
      return b;
    };
    if (live) mk('scr-stop scr-x', t('scrStop'), '<b>✕</b>', false, () => outputStopOne(o)); // v10: زر ✕ واضح لإيقاف هذه الشاشة وحدها
    else mk('scr-start', t('scrStart'), '<i class="tri"></i>', false, () => outputStartOne(o));
    mk('scr-test', t('scrTest'), '<b>T</b>', o.view === 'test', () => { outputSetView(o, o.view === 'test' ? 'normal' : 'test'); paintScreens(); });
    mk('scr-black', t('scrBlack'), '<b>B</b>', o.view === 'black', () => { outputSetView(o, o.view === 'black' ? 'normal' : 'black'); paintScreens(); });
    const sel = document.createElement('select'); sel.className = 'scr-src'; sel.title = t('scrSrc', { name: outName(o) });
    fillInputOptions(sel, screenInput(o));
    sel.addEventListener('change', () => setScreenInput(o, sel.value, true));
    row.append(dot, nm, btns, sel);
    box.appendChild(row);
  }
}

/* ===================== لوحة «التكوين» ===================== */
function paintCompPane() {
  for (const b of $$('#fpsSeg button')) b.classList.toggle('on', Number(b.dataset.v) === state.fpsCap);
  for (const b of $$('#engineSeg button')) b.classList.toggle('on', b.dataset.v === state.engine);
  let note = ENGINE === 'fast' ? t('engFastNote') : t('engLegacyNote');
  if ((state.engine === 'legacy') !== (ENGINE === 'legacy')) note += ' ' + t('engRestart');
  $('#engineNote').textContent = note;
}
function bindCompPane() {
  for (const b of $$('#fpsSeg button')) b.addEventListener('click', () => { state.fpsCap = Number(b.dataset.v); paintCompPane(); saveSoon(); });
  for (const b of $$('#engineSeg button')) b.addEventListener('click', () => {
    state.engine = b.dataset.v === 'legacy' ? 'legacy' : 'fast';
    paintCompPane(); saveSoon();
    if ((state.engine === 'legacy') !== (ENGINE === 'legacy')) toast(t('engRestart'));
  });
  paintCompPane();
}

/* ===================== المعاينة الكبيرة ===================== */
function openBigPreview() {
  $('#bigPrev').hidden = false;
  $('#bigWrap').appendChild(prevCanvas);
  requestAnimationFrame(sizePreview);
}
function closeBigPreview() {
  if ($('#bigPrev').hidden) return;
  $('#bigPrev').hidden = true;
  $('#previewWrap').insertBefore(prevCanvas, $('#previewWrap').firstChild);
  requestAnimationFrame(sizePreview);
}

/* ===================== الفاصل بين الشبكة والخصائص ===================== */
function applyBottomH() {
  const h = clamp(Number(state.ui && state.ui.bh) || 330, 170, Math.max(200, window.innerHeight - 300));
  $('#main').style.setProperty('--bh', h + 'px');
}
function bindSplitter() {
  const sp = $('#splitter');
  let start = null;
  sp.addEventListener('pointerdown', (e) => {
    start = { y: e.clientY, h: $('#inspector').getBoundingClientRect().height };
    sp.setPointerCapture(e.pointerId); sp.classList.add('drag');
  });
  sp.addEventListener('pointermove', (e) => {
    if (!start) return;
    state.ui.bh = start.h + (start.y - e.clientY);
    applyBottomH();
  });
  const end = () => { if (!start) return; start = null; sp.classList.remove('drag'); saveSoon(); sizePreview(); };
  sp.addEventListener('pointerup', end);
  sp.addEventListener('pointercancel', end);
  sp.addEventListener('dblclick', () => { state.ui.bh = 330; applyBottomH(); saveSoon(); });
  window.addEventListener('resize', applyBottomH);
}

/* ===================== الربط ===================== */
function v6Init(saved) {
  state.ui = Object.assign({ bh: 330 }, saved && saved.ui && typeof saved.ui === 'object' ? { bh: Number(saved.ui.bh) || 330 } : {});
  applyBottomH();
  bindSplitter();
  bindCompPane();
  $('#dlgOk').addEventListener('click', () => closeDlg(true));
  $('#dlgCancel').addEventListener('click', () => closeDlg(false));
  $('#dlg').addEventListener('pointerdown', (e) => { if (e.target.id === 'dlg') closeDlg(false); });
  window.addEventListener('pointerdown', (e) => { if (!$('#ctxMenu').hidden && !e.target.closest('#ctxMenu')) closeCtx(); }, true);
  window.addEventListener('blur', closeCtx);
  window.addEventListener('resize', closeCtx);
  $('#grid').addEventListener('scroll', closeCtx);
  $('#btnBigPrev').addEventListener('click', openBigPreview);
  $('#previewWrap').addEventListener('dblclick', openBigPreview);
  $('#bpClose').addEventListener('click', closeBigPreview);
  $('#bigPrev').addEventListener('pointerdown', (e) => { if (e.target.id === 'bigPrev') closeBigPreview(); });
  new ResizeObserver(() => sizePreview()).observe($('#bigWrap'));
  // لوحة المفاتيح: Delete للحذف بعد التأكيد، Ctrl+Z للتراجع، Esc لإغلاق القوائم
  window.addEventListener('keydown', (e) => {
    if (!$('#dlg').hidden) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeDlg(false); }
      else if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'dlgOk') { e.preventDefault(); closeDlg(true); }
      if (e.key !== 'Tab' && e.key !== 'Enter' && e.key !== ' ') e.stopImmediatePropagation();
      return;
    }
    if (!$('#ctxMenu').hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeCtx(); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const bs = $$('#ctxMenu button'); const i = bs.indexOf(document.activeElement);
        const n = bs[(i + (e.key === 'ArrowDown' ? 1 : bs.length - 1)) % bs.length]; if (n) n.focus();
      }
      if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Tab') e.stopImmediatePropagation();
      return;
    }
    if (!$('#bigPrev').hidden && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeBigPreview(); return; }
    const tag = e.target && e.target.tagName;
    if (tag === 'SELECT' || tag === 'TEXTAREA' || (tag === 'INPUT' && e.target.type !== 'range')) return;
    if ((e.key === 'Delete' || e.key === 'Backspace') && state.selClips.length && !isLearning()) { e.preventDefault(); deleteClips(state.selClips.slice()); }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'Z') && !e.shiftKey) { e.preventDefault(); undoLast(); }
  }, true);
  paintScreens();
}
function v6Relabel() {
  for (const o of OUT.list) if (o.rt && o.rt.win && !o.rt.win.closed) { try { o.rt.win.document.title = outName(o); } catch (e) { /* */ } }
  paintScreens();
  paintCompPane();
  closeCtx();
}
