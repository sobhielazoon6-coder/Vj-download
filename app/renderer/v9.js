'use strict';
/* vj_v9 — بعد تجربة v8 على ويندوز:
   1) حفظ المشروع كاملًا (المقاطع وأماكنها وقصها وقياسها وما كان يعمل) في ملف داخل مجلد البرنامج،
      فيعود كما كان بعد التحديث أو الإغلاق أو انقطاع الكهرباء.
   2) كل منزلق: رقم يُكتب باليد (ويقبل الحساب)، وزر − و + للضبط الدقيق، وزر ↺ لإعادة القيمة الأصلية.
   3) مدة خاصة لكل صورة، واستثناء أي مقطع من قائمة التشغيل (يبقى يعمل باليد).
   4) أرقام الأعمدة بحجم الخلايا وفوقها تمامًا، والإضافة بعد آخر مقطع في الطبقة، والتمرير أثناء السحب.
   5) معاينة المقطع لا تتوقف عند النهاية، وتعرض القياس والمؤثرات كما ستظهر على الشاشة. */

i18nAdd({
  ar: {
    v9Reset: 'إعادة القيمة الأصلية', v9Minus: 'أقل', v9Plus: 'أكثر', v9Type: 'اضغط لكتابة رقم (يقبل الحساب مثل 200/3)',
    plTitle: 'في قائمة التشغيل', plIn: 'يدخل القائمة', plSkip: 'مستثنى من القائمة',
    plSkipNote: 'المستثنى لا يعمل وحده في القائمة المتتالية أو العشوائية أو التشغيل التلقائي، ويعمل عندما تضغطه بنفسك.',
    plHold: 'مدة هذه الصورة (ثانية)', plHoldLayer: 'مثل الطبقة ({d} ث)', plHoldUse: 'مدة الطبقة',
    plVideoNote: 'الفيديو يعمل كاملًا حتى نهايته. لتقصيره استعمل القص في الأعلى.',
    plMixed: 'المحدد فيه صور وفيديو: المدة تُطبَّق على الصور فقط، والفيديو يعمل كاملًا.',
    cmSkip: 'استثناء من قائمة التشغيل', cmUnskip: 'إدخال في قائمة التشغيل',
    skipped: 'استُثني «{name}» من القائمة. يعمل عندما تضغطه.', unskipped: 'عاد «{name}» إلى القائمة.',
    holdSet: 'مدة «{name}»: {d} ثانية.',
    restored: 'عاد المشروع كما كان: {n} مقطع.', restoredPlay: 'وعاد العرض كما كان.',
    missing: 'لم أجد {n} ملف في مكانه (نُقل أو حُذف): {names}',
    restoreRun: 'استعادة العرض عند الفتح', restoreRunOn: 'استعادة العرض عند الفتح: تعمل', restoreRunOff: 'استعادة العرض عند الفتح: متوقفة',
    dSaved: 'الحفظ التلقائي يعمل · آخر حفظ قبل {s} ث', dSavedNo: 'لم يُحفظ المشروع بعد',
    cellsBigger: 'تكبير الخلايا', cellsSmaller: 'تصغير الخلايا'
  },
  en: {
    v9Reset: 'Back to the original value', v9Minus: 'Less', v9Plus: 'More', v9Type: 'Click to type a number (maths works, like 200/3)',
    plTitle: 'In the playlist', plIn: 'In the playlist', plSkip: 'Left out of the playlist',
    plSkipNote: 'A left-out clip never plays by itself in Playlist, Random or Autopilot. It plays when you click it.',
    plHold: 'This image\'s time (sec)', plHoldLayer: 'Same as layer ({d} s)', plHoldUse: 'Layer time',
    plVideoNote: 'A video plays to its end. To shorten it, use the trim above.',
    plMixed: 'The selection has images and videos: the time applies to images only; videos play in full.',
    cmSkip: 'Leave out of playlist', cmUnskip: 'Put back in playlist',
    skipped: '"{name}" is left out of the playlist. It plays when you click it.', unskipped: '"{name}" is back in the playlist.',
    holdSet: '"{name}" shows for {d} seconds.',
    restored: 'Your project is back as it was: {n} clips.', restoredPlay: 'Playback is back as it was.',
    missing: '{n} file(s) not found where they were (moved or deleted): {names}',
    restoreRun: 'Resume playback on open', restoreRunOn: 'Resume playback on open: on', restoreRunOff: 'Resume playback on open: off',
    dSaved: 'Autosave works · last saved {s} s ago', dSavedNo: 'Project not saved yet',
    cellsBigger: 'Bigger cells', cellsSmaller: 'Smaller cells'
  }
});

const V9 = { ready: false, sync: false, lastSave: 0, missing: [], playSig: '', liveOuts: [], resume: true, cz: 1, saved: null };

/* ===================== 1) حفظ المشروع ===================== */
function v9Ready() { return V9.ready; }
function v9WriteProject(text) {
  if (!window.vjAPI || !window.vjAPI.projectSave) return;
  if (V9.sync && window.vjAPI.projectSaveSync) window.vjAPI.projectSaveSync(text); else window.vjAPI.projectSave(text);
  V9.lastSave = Date.now();
}
function clipPath(c) {
  if (!c) return '';
  if (c.path) return c.path;
  const f = c.file;
  if (f && f.__path) return (c.path = f.__path);
  try { c.path = (window.vjAPI && window.vjAPI.pathOf && f && !f.__path) ? (window.vjAPI.pathOf(f) || '') : ''; } catch (e) { c.path = ''; }
  return c.path;
}
function v9SerializeClips() {
  const out = [];
  const taken = new Set();
  for (const L of state.layers) {
    L.clips.forEach((c, col) => {
      if (!c) return;
      const p = clipPath(c);
      if (!p) return;  // ملف بلا مسار (لا يمكن فتحه من جديد)
      const e = { l: L.id, col, name: c.name, type: c.type, path: p, tf: c.tf, inT: c.inT || 0, outT: c.outT || 0 };
      if (c.hold > 0) e.hold = c.hold;
      if (c.skip) e.skip = true;
      if (c.dur > 0) e.dur = c.dur;
      if (typeof c.url === 'string' && c.url.startsWith('vj://app/__media/')) e.conv = c.url.slice(17);
      out.push(e);
      taken.add(L.id + ':' + col);
    });
  }
  // ملفات لم نجدها عند الفتح: تبقى في المشروع حتى يُوضع شيء مكانها
  for (const m of V9.missing) if (!taken.has(m.l + ':' + m.col) && state.layers.some((L) => L.id === m.l)) out.push(m);
  return out;
}
function v9LiveOutIds() { return (typeof OUT !== 'undefined' ? OUT.list : []).filter((o) => o.rt && o.rt.win && !o.rt.win.closed).map((o) => o.id); }
function v9SerializePlay() {
  const layers = {};
  for (const L of state.layers) if (L.cur && !L.cur.live && L.clips[L.cur.col] === L.cur) layers[L.id] = L.cur.col; // v10: البث المباشر لا يُستعاد
  const outs = V9.unloading ? V9.liveOuts : v9LiveOutIds();
  return { layers, outs, resume: V9.resume, cz: V9.cz };
}
function v9PlaySig() { const p = v9SerializePlay(); return JSON.stringify(p); }

function fakeFile(e) {
  return { name: String(e.name || e.path.split(/[\\/]/).pop() || 'clip'), size: 0, lastModified: 0, type: '', __path: e.path, __url: '' };
}
async function v9RestoreClips(saved) {
  const list = Array.isArray(saved.clips) ? saved.clips : [];
  if (!list.length) return 0;
  let n = 0;
  const miss = [];
  let maxCol = -1;
  for (const e of list) if (e && Number.isInteger(e.col)) maxCol = Math.max(maxCol, e.col);
  if (maxCol + 1 > COLS) setCols(Math.min(MAX_COLS, maxCol + 1));
  for (const e of list) {
    if (!e || typeof e.path !== 'string' || !Number.isInteger(e.col) || e.col < 0 || e.col >= MAX_COLS) continue;
    const L = state.layers.find((x) => x.id === e.l);
    if (!L || L.clips[e.col]) continue;
    const f = fakeFile(e);
    let url = '';
    if (typeof e.conv === 'string' && /^[a-f0-9]{40}\.(mp4|webm)$/.test(e.conv)) {
      let ok = false; try { ok = await window.vjAPI.convertedExists(e.conv); } catch (x) { ok = false; }
      if (ok) url = 'vj://app/__media/' + e.conv;
    }
    if (!url) {
      const mid = e.mid || (window.vjAPI && window.vjAPI.mediaAllow ? window.vjAPI.mediaAllow(e.path) : '');
      if (!mid || e.missing) { miss.push(e); continue; }
      url = 'vj://app/__file/' + mid + '/' + encodeURIComponent(f.name);
    }
    f.__url = url;
    if (!mediaType(f)) continue;
    createClip(f, L, e.col);
    const c = L.clips[e.col];
    if (!c) continue;
    c.path = e.path;
    if (url.startsWith('vj://app/__media/')) { c.convTried = true; if (c.lib) CONV.byLib.set(c.lib, url); }
    if (e.tf && typeof e.tf === 'object') {
      const tf = Object.assign({}, TF_DEFAULT);
      if (['fit', 'fill', 'stretch', 'native'].includes(e.tf.fit)) tf.fit = e.tf.fit;
      for (const k of ['scale', 'x', 'y', 'rot']) if (typeof e.tf[k] === 'number' && isFinite(e.tf[k])) tf[k] = e.tf[k];
      c.tf = tf;
    }
    c.inT = Math.max(0, Number(e.inT) || 0); c.outT = Math.max(0, Number(e.outT) || 0);
    if (Number(e.hold) > 0) c.hold = clamp(Number(e.hold), 0.5, 3600);
    if (e.skip) c.skip = true;
    if (Number(e.dur) > 0 && !c.dur) c.dur = Number(e.dur);
    renderCell(L, e.col);
    n++;
  }
  V9.missing = miss.map((m) => ({ l: m.l, col: m.col, name: m.name, type: m.type, path: m.path, tf: m.tf, inT: m.inT, outT: m.outT, hold: m.hold, skip: m.skip }));
  if (miss.length) toast(t('missing', { n: miss.length, names: miss.slice(0, 3).map((m) => m.name).join('، ') + (miss.length > 3 ? '…' : '') }), true);
  return n;
}
async function v9RestorePlay(saved) {
  const p = saved.play;
  if (!p || typeof p !== 'object') return false;
  if (p.resume === false) { V9.resume = false; return false; }
  let any = false;
  const layers = p.layers && typeof p.layers === 'object' ? p.layers : {};
  for (const L of state.layers) {
    const col = layers[L.id];
    if (!Number.isInteger(col)) continue;
    const c = L.clips[col];
    if (c && !c.error) { trigger(L, c); any = true; }
  }
  const outs = Array.isArray(p.outs) ? p.outs : [];
  for (const id of outs) {
    const o = OUT.list.find((x) => x.id === id);
    if (o && !(o.rt && o.rt.win && !o.rt.win.closed)) { try { if (await openOutputWin(o)) { OUT.live = true; any = true; } } catch (e) { /* الشاشة غير موجودة الآن */ } }
  }
  if (outs.length) { window.focus(); paintLive(); schedule(); }
  return any;
}
window.addEventListener('beforeunload', () => {
  // قبل أن تُغلق نوافذ الشاشات نسجّل أيها كان يعمل، ثم نحفظ فورًا
  V9.liveOuts = v9LiveOutIds();
  V9.unloading = true; V9.sync = true;
  try { if (V9.ready) saveNow(); } catch (e) { /* لا شيء */ }
});

/* ===================== 2) الأرقام: كتابة يدوية، − و +، وإعادة الضبط ===================== */
function v9SlDefault(wrap, inp) {
  if (wrap.dataset.def !== undefined && wrap.dataset.def !== '') return parseFloat(wrap.dataset.def);
  if (wrap.dataset.k && typeof DEFAULTS[wrap.dataset.k] === 'number') return DEFAULTS[wrap.dataset.k];
  if (wrap.dataset.t && typeof TF_DEFAULT[wrap.dataset.t] === 'number') return TF_DEFAULT[wrap.dataset.t];
  const mn = parseFloat(inp.min), mx = parseFloat(inp.max);
  return mn <= 0 && mx >= 0 ? 0 : mn;
}
function v9Unit(b) {
  const txt = (b.textContent || '').trim();
  if (/%$/.test(txt)) return { f: 100, step: 1, dec: 0 };
  if (/°$/.test(txt)) return { f: 1, step: 1, dec: 1 };
  if (/×$/.test(txt)) return { f: 1, step: 0.05, dec: 2 };
  if (/s$/.test(txt)) return { f: 1, step: 0.5, dec: 1 };
  return { f: 1, step: 0.05, dec: 2 };
}
function v9SetSl(inp, raw) {
  const mn = parseFloat(inp.min), mx = parseFloat(inp.max);
  if (!isFinite(raw)) return;
  inp.value = clamp(raw, mn, mx);
  inp.dispatchEvent(new Event('input', { bubbles: true }));
  inp.dispatchEvent(new Event('change', { bubbles: true }));
}
function v9Nudge(wrap, dir, big) {
  const inp = $('input[type="range"]', wrap), b = $('b', wrap);
  const u = v9Unit(b);
  const cur = parseFloat(inp.value) * u.f;
  const st = u.step * (big ? 10 : 1);
  const next = Math.round((cur + dir * st) / st) * st;   // يقف على أرقام مستديرة
  v9SetSl(inp, next / u.f);
}
function v9Edit(wrap) {
  const inp = $('input[type="range"]', wrap), b = $('b', wrap);
  if (wrap.querySelector('.v9edit')) return;
  const u = v9Unit(b);
  const ed = document.createElement('input');
  ed.type = 'text'; ed.className = 'v9edit'; ed.inputMode = 'decimal'; ed.dir = 'ltr';
  ed.value = String(Math.round(parseFloat(inp.value) * u.f * Math.pow(10, u.dec)) / Math.pow(10, u.dec));
  b.after(ed); b.hidden = true;
  ed.focus(); ed.select();
  let done = false;
  const finish = (ok) => {
    if (done) return; done = true;
    if (ok) {
      const v = typeof evalExpr === 'function' ? evalExpr(ed.value) : parseFloat(ed.value);
      if (v !== null && isFinite(v)) v9SetSl(inp, v / u.f);
    }
    ed.remove(); b.hidden = false;
  };
  ed.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') finish(true);
    else if (e.key === 'Escape') finish(false);
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); finish(true); v9Nudge(wrap, e.key === 'ArrowUp' ? 1 : -1, e.shiftKey); v9Edit(wrap); }
  });
  ed.addEventListener('blur', () => finish(true));
}
function v9Repeat(btn, fn) {
  let tm = 0, iv = 0;
  const stop = () => { clearTimeout(tm); clearInterval(iv); tm = iv = 0; };
  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault(); e.stopPropagation();
    fn(e.shiftKey);
    stop();
    tm = setTimeout(() => { iv = setInterval(() => fn(e.shiftKey), 70); }, 380);
  });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel', 'blur']) btn.addEventListener(ev, stop);
  btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e.shiftKey); } });
}
function v9EnhanceSl(wrap) {
  if (wrap.dataset.v9 === '1') return;
  const inp = wrap.querySelector(':scope > input[type="range"]');
  const b = wrap.querySelector(':scope > b');
  if (!inp || !b) return;
  wrap.dataset.v9 = '1';
  wrap.classList.add('v9sl');
  const box = document.createElement('div'); box.className = 'v9n';
  const mk = (cls, txt, title) => { const x = document.createElement('button'); x.type = 'button'; x.className = cls; x.textContent = txt; x.dataset.i18nTitle = title; x.title = t(title); x.tabIndex = -1; return x; };
  const minus = mk('v9m', '−', 'v9Minus'), plus = mk('v9p', '+', 'v9Plus'), rst = mk('v9r', '↺', 'v9Reset');
  b.replaceWith(box);
  box.append(minus, b, plus, rst);
  b.classList.add('v9val'); b.tabIndex = 0; b.dataset.i18nTitle = 'v9Type'; b.title = t('v9Type');
  v9Repeat(minus, (big) => v9Nudge(wrap, -1, big));
  v9Repeat(plus, (big) => v9Nudge(wrap, 1, big));
  rst.addEventListener('click', (e) => { e.stopPropagation(); v9SetSl(inp, v9SlDefault(wrap, inp)); });
  b.addEventListener('click', (e) => { e.stopPropagation(); v9Edit(wrap); });
  b.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); v9Edit(wrap); } });
  box.addEventListener('wheel', (e) => { e.preventDefault(); v9Nudge(wrap, e.deltaY < 0 ? 1 : -1, e.shiftKey); }, { passive: false });
  // القيمة المختلفة عن الأصل تُعلَّم حتى تعرف ما تغيّر
  const mark = () => { const d = v9SlDefault(wrap, inp); wrap.classList.toggle('v9chg', Math.abs(parseFloat(inp.value) - d) > 1e-4); };
  inp.addEventListener('input', mark);
  new MutationObserver(mark).observe(b, { childList: true, characterData: true, subtree: true });
  mark();
}
function v9EnhanceAll(root) { for (const w of (root || document).querySelectorAll('.sl')) v9EnhanceSl(w); }

/* ===================== 3) مدة كل صورة واستثناء من القائمة ===================== */
function v9BuildPlaylistGrp() {
  const body = $('#clipBody');
  if (!body || $('#plGrp')) return;
  const g = document.createElement('div'); g.className = 'grp'; g.id = 'plGrp';
  g.innerHTML = '<h3 data-i18n="plTitle"></h3>' +
    '<div class="seg" id="plSeg"><button data-v="in" data-i18n="plIn"></button><button data-v="skip" data-i18n="plSkip"></button></div>' +
    '<p class="note" data-i18n="plSkipNote"></p>' +
    '<div id="plHoldRow"><label class="field"><span data-i18n="plHold"></span><input id="plHold" class="num" type="text" inputmode="decimal" data-expr="1"></label>' +
    '<button class="btn sm" id="plHoldLayer"></button>' +
    '<div class="pl-quick" id="plQuick"></div></div>' +
    '<p class="note" id="plNote"></p>';
  const after = $('#cpGrp');
  if (after && after.nextSibling) body.insertBefore(g, after.nextSibling); else body.appendChild(g);
  applyI18n();
  for (const b of $$('#plSeg button')) b.addEventListener('click', () => v9SetSkip(b.dataset.v === 'skip'));
  const q = $('#plQuick');
  for (const s of [3, 5, 7, 10, 15, 30]) {
    const b = document.createElement('button'); b.className = 'btn sm'; b.textContent = s + (currentLang() === 'ar' ? ' ث' : ' s'); b.dataset.s = s;
    b.addEventListener('click', () => v9SetHold(s));
    q.appendChild(b);
  }
  $('#plHold').addEventListener('change', () => {
    const v = typeof evalExpr === 'function' ? evalExpr($('#plHold').value) : parseFloat($('#plHold').value);
    if (v !== null && isFinite(v) && v > 0) v9SetHold(v); else v9PaintPl();
  });
  $('#plHold').addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') e.target.blur(); });
  $('#plHoldLayer').addEventListener('click', () => v9SetHold(0));
}
function v9SetSkip(on, clips, quiet) {
  clips = clips || state.selClips;
  for (const c of clips) { c.skip = !!on; renderCell(c.L, c.col); }
  if (!quiet && clips.length === 1) toast(t(on ? 'skipped' : 'unskipped', { name: clips[0].name }));
  v9PaintPl(); saveSoon();
}
function v9SetHold(sec) {
  const imgs = state.selClips.filter((c) => c.type === 'image');
  for (const c of imgs) { c.hold = sec > 0 ? clamp(Math.round(sec * 10) / 10, 0.5, 3600) : 0; renderCell(c.L, c.col); }
  if (imgs.length === 1 && sec > 0) toast(t('holdSet', { name: imgs[0].name, d: imgs[0].hold }));
  v9PaintPl(); saveSoon();
  if (typeof paintPreviewPanel === 'function') paintPreviewPanel();
}
function v9PaintPl() {
  if (!$('#plGrp')) return;
  const sel = state.selClips;
  $('#plGrp').hidden = !sel.length;
  if (!sel.length) return;
  const allSkip = sel.every((c) => c.skip), noneSkip = sel.every((c) => !c.skip);
  for (const b of $$('#plSeg button')) b.classList.toggle('on', (b.dataset.v === 'skip' && allSkip) || (b.dataset.v === 'in' && noneSkip));
  const imgs = sel.filter((c) => c.type === 'image');
  const vids = sel.filter((c) => c.type !== 'image');
  $('#plHoldRow').hidden = !imgs.length;
  const L = sel[0].L;
  $('#plHoldLayer').textContent = t('plHoldLayer', { d: L.params.imgDur });
  if (imgs.length) {
    const h = imgs[0].hold > 0 ? imgs[0].hold : 0;
    const same = imgs.every((c) => (c.hold || 0) === (imgs[0].hold || 0));
    if (document.activeElement !== $('#plHold')) $('#plHold').value = same ? (h || imgs[0].L.params.imgDur) : '';
    $('#plHoldLayer').classList.toggle('on', same && !h);
    for (const b of $$('#plQuick button')) b.classList.toggle('on', same && h === Number(b.dataset.s));
  }
  $('#plNote').textContent = imgs.length && vids.length ? t('plMixed') : vids.length ? t('plVideoNote') : '';
}

/* ===================== 4) الشبكة: أرقام الأعمدة والإضافة والتمرير ===================== */
function v9SizeCells() {
  const g = $('#grid');
  if (!g) return;
  const head = g.querySelector('.lhead');
  const hw = head ? head.getBoundingClientRect().width : 205;
  const avail = g.clientWidth - hw - 12 - 10;
  const base = Math.max(118, Math.floor((avail - 7 * 9) / 10));
  const cw = Math.round(clamp(base * V9.cz, 90, 420));
  g.style.setProperty('--cw', cw + 'px');
}
function v9Zoom(dir) { V9.cz = clamp(Math.round((V9.cz + dir * 0.15) * 100) / 100, 0.6, 2.5); v9SizeCells(); saveSoon(); }
function v9LastCol(L) { let last = -1; L.clips.forEach((c, i) => { if (c) last = i; }); return last; }
function v9BindGrid() {
  const g = $('#grid');
  if (!g) return;
  // الإسقاط على رأس الطبقة أو على فراغ صفها: يُضاف بعد آخر مقطع فيها
  g.addEventListener('drop', (e) => {
    if (!e.dataTransfer || !e.dataTransfer.files || !e.dataTransfer.files.length) return;
    if (e.target.closest('.cell')) return;
    const row = e.target.closest('.row');
    const L = row && state.layers.find((x) => x.el && x.el.row === row) || state.layers.find((x) => x.el && row && row.contains(x.el.head));
    if (!L) return;
    e.preventDefault(); e.stopPropagation();
    addFiles(e.dataTransfer.files, layerIndex(L), v9LastCol(L) + 1);
  }, true);
  // تمرير الشبكة تلقائيًا أثناء السحب قرب الحافة، لتصل إلى أي عمود
  let vx = 0, vy = 0, raf = 0;
  const step = () => { raf = 0; if (!vx && !vy) return; g.scrollLeft += vx; g.scrollTop += vy; raf = requestAnimationFrame(step); };
  const onOver = (e) => {
    const r = g.getBoundingClientRect();
    if (e.clientY < r.top - 40 || e.clientY > r.bottom + 40) { vx = vy = 0; return; }
    const edge = 70;
    const sp = (d) => Math.round(((edge - d) / edge) * 26);
    vx = e.clientX < r.left + edge ? -sp(e.clientX - r.left) : e.clientX > r.right - edge ? sp(r.right - e.clientX) : 0;
    vy = e.clientY < r.top + 40 ? -sp((e.clientY - r.top) * 1.75) : e.clientY > r.bottom - 40 ? sp((r.bottom - e.clientY) * 1.75) : 0;
    if ((vx || vy) && !raf) raf = requestAnimationFrame(step);
  };
  document.addEventListener('dragover', onOver);
  const stop = () => { vx = vy = 0; };
  document.addEventListener('drop', stop); document.addEventListener('dragend', stop); document.addEventListener('dragleave', (e) => { if (!e.relatedTarget) stop(); });
  window.addEventListener('resize', v9SizeCells);
  new ResizeObserver(v9SizeCells).observe(g);
  g.addEventListener('wheel', (e) => { if (e.ctrlKey) { e.preventDefault(); v9Zoom(e.deltaY < 0 ? 1 : -1); } }, { passive: false });
}

/* ===================== 5) معاينة المقطع كما ستظهر ===================== */
function v9Filter(P) {
  const f = [];
  if (Math.abs(P.bright - 1) > 0.004) f.push('brightness(' + P.bright + ')');
  if (Math.abs(P.contrast - 1) > 0.004) f.push('contrast(' + P.contrast + ')');
  if (Math.abs(P.sat - 1) > 0.004) f.push('saturate(' + P.sat + ')');
  if (Math.abs(P.hue) > 0.5) f.push('hue-rotate(' + P.hue + 'deg)');
  if (P.invert) f.push('invert(1)');
  return f.join(' ');
}
const V9C = { tmp: null };
/* يرسم المقطع داخل إطار بنسبة الصورة الكاملة، بالقياس (ملء/ملاءمة/تكبير/مكان/دوران) ومؤثرات الطبقة */
function v9DrawClipView(x, w, h, clip, src, sw, sh) {
  const W = state.comp.w || 1920, H = state.comp.h || 1080;
  const k = Math.min(w / W, h / H);
  const fw = W * k, fh = H * k, fx = (w - fw) / 2, fy = (h - fh) / 2;
  x.save();
  x.fillStyle = '#000'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#060608'; x.fillRect(fx, fy, fw, fh);
  x.beginPath(); x.rect(fx, fy, fw, fh); x.clip();
  const tf = clip.tf || TF_DEFAULT;
  const P = clip.L ? clip.L.params : DEFAULTS;
  let dw, dh;
  if (tf.fit === 'stretch') { dw = W; dh = H; }
  else if (tf.fit === 'native') { dw = sw; dh = sh; }
  else { const s = tf.fit === 'fill' ? Math.max(W / sw, H / sh) : Math.min(W / sw, H / sh); dw = sw * s; dh = sh * s; }
  const sc = Math.max(0.001, tf.scale);
  dw *= sc * k; dh *= sc * k;
  const cx = fx + fw / 2 + tf.x * fw / 2, cy = fy + fh / 2 - tf.y * fh / 2;
  x.translate(cx, cy);
  x.rotate(-tf.rot * Math.PI / 180);
  if (P.mirror) x.scale(-1, 1);
  x.globalAlpha = clamp(P.opacity, 0, 1);
  const flt = v9Filter(P);
  const blurPx = P.blur > 0.004 ? P.blur * 24 * k * (W / 1920) : 0;
  x.filter = (flt + (blurPx ? ' blur(' + blurPx.toFixed(1) + 'px)' : '')).trim() || 'none';
  try {
    if (P.pixel > 0.004) {
      const cell = Math.max(2, P.pixel * 64 * k);
      const tw = Math.max(1, Math.round(dw / cell)), th = Math.max(1, Math.round(dh / cell));
      const tmp = V9C.tmp || (V9C.tmp = document.createElement('canvas'));
      tmp.width = tw; tmp.height = th;
      tmp.getContext('2d').drawImage(src, 0, 0, tw, th);
      x.imageSmoothingEnabled = false;
      x.drawImage(tmp, -dw / 2, -dh / 2, dw, dh);
      x.imageSmoothingEnabled = true;
    } else x.drawImage(src, -dw / 2, -dh / 2, dw, dh);
    if (P.tint > 0.004) {
      x.filter = 'none';
      x.globalCompositeOperation = 'source-atop';
      x.globalAlpha = clamp(P.tint, 0, 1) * 0.55 * clamp(P.opacity, 0, 1);
      x.fillStyle = P.tintColor || '#ff3d7f';
      x.fillRect(-dw / 2, -dh / 2, dw, dh);
    }
  } catch (e) { /* الإطار لم يجهز */ }
  x.restore();
}
function v9ClipViewLoop() {
  const wrap = $('#cpWrap');
  if (!wrap) return;
  const cv = document.createElement('canvas'); cv.id = 'cpCanvas';
  wrap.insertBefore(cv, wrap.firstChild);
  wrap.classList.add('v9view');
  const v = $('#cpVideo');
  v.loop = true;   // المعاينة لا تتوقف عند النهاية (القص يُراعى في كل إطار)
  let last = 0;
  const tick = (now) => {
    requestAnimationFrame(tick);
    if (now - last < 33 || document.hidden) return;
    const pane = document.querySelector('.tabpane[data-pane="clip"]');
    if (!pane || pane.hidden) return;
    last = now;
    const clip = CP.clip;
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(2, Math.round(wrap.clientWidth * dpr)), h = Math.max(2, Math.round(wrap.clientHeight * dpr));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const x = cv.getContext('2d');
    if (!clip) { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); return; }
    if (!v.loop) v.loop = true;
    // انتهى الفيديو لأي سبب: يعود من البداية ويستمر
    if (clip.type === 'video' && v.ended && !CP.drag) { try { v.currentTime = clipIn(clip); } catch (e) { /* لا شيء */ } v.play().catch(() => {}); }
    const im = $('#cpImg');
    let src = null, sw = 0, sh = 0;
    if (clip.type === 'image' && im.naturalWidth) { src = im; sw = im.naturalWidth; sh = im.naturalHeight; }
    else if (clip.type === 'video' && v.readyState >= 2 && v.videoWidth) { src = v; sw = v.videoWidth; sh = v.videoHeight; }
    else if (clip.thumb) { const ti = V9C.thumb || (V9C.thumb = new Image()); if (ti.src !== clip.thumb) ti.src = clip.thumb; if (ti.naturalWidth) { src = ti; sw = ti.naturalWidth; sh = ti.naturalHeight; } }
    if (src) v9DrawClipView(x, w, h, clip, src, sw, sh);
    else { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); }
  };
  requestAnimationFrame(tick);
  // معاينة الجانب أيضًا تستمر بلا توقف
  v.addEventListener('ended', () => { if (CP.clip && CP.clip.type === 'video') { try { v.currentTime = clipIn(CP.clip); } catch (e) { /* لا شيء */ } v.play().catch(() => {}); } });
}

/* ===================== ربط كل شيء ===================== */
function v9Hooks() {
  // مسار كل ملف يُضاف: يُسجَّل حتى يُفتح من جديد بعد إعادة التشغيل
  const baseCreate = createClip;
  createClip = function (file, L, col) {
    baseCreate(file, L, col);
    const c = L.clips[col];
    if (c && file && !file.__path) {
      const p = clipPath(c);
      if (p && window.vjAPI && window.vjAPI.mediaAllow) window.vjAPI.mediaAllow(p);
    }
    if (V9.ready) saveSoon();
  };
  const baseRender = renderCell;
  renderCell = function (L, c) {
    baseRender(L, c);
    const clip = L.clips[c];
    const cell = L.el && L.el.cells[c];
    if (!cell || !clip) return;
    if (clip.skip) {
      cell.classList.add('skip');
      const s = document.createElement('span'); s.className = 'skipb'; s.textContent = '⊘'; s.title = t('plSkip');
      cell.appendChild(s);
    }
    if (clip.type === 'image' && clip.hold > 0) cell.classList.add('hold');
  };
  const baseMenu = cellMenu;
  cellMenu = function (e, L, c) { V9.menuClip = L.clips[c] || null; try { baseMenu(e, L, c); } finally { V9.menuClip = null; } };
  const baseCtx = openCtx;
  openCtx = function (x, y, title, items) {
    const clip = V9.menuClip;
    if (clip && Array.isArray(items)) {
      const sel = state.selClips.includes(clip) && state.selClips.length > 1 ? state.selClips.slice() : [clip];
      const on = !clip.skip;
      const idx = Math.min(items.length, 4);
      items.splice(idx, 0, { id: 'skip', label: t(on ? 'cmSkip' : 'cmUnskip'), fn: () => v9SetSkip(on, sel) });
      V9.menuClip = null;
    }
    return baseCtx(x, y, title, items);
  };
  const basePaintClip = paintClipTab;
  paintClipTab = function () { basePaintClip(); v9PaintPl(); };
  const basePaintCols = paintCols;
  paintCols = function () { basePaintCols(); v9SizeCells(); };
  const baseBuild = buildGrid;
  buildGrid = function () { baseBuild(); v9SizeCells(); };
  // قائمة «المزيد»: تكبير الخلايا واستعادة العرض
  const baseMore = moreMenu;
  moreMenu = function () {
    const realCtx = openCtx;
    openCtx = function (x, y, title, items) {
      openCtx = realCtx;
      if (Array.isArray(items)) {
        items.splice(3, 0,
          { id: 'cz+', label: t('cellsBigger'), key: 'Ctrl + عجلة', fn: () => v9Zoom(1) },
          { id: 'cz-', label: t('cellsSmaller'), fn: () => v9Zoom(-1) });
        const di = items.findIndex((it) => it && it.id === 'diag');
        items.splice(di < 0 ? items.length : di, 0, { id: 'resume', label: t(V9.resume ? 'restoreRunOn' : 'restoreRunOff'), fn: () => { V9.resume = !V9.resume; saveSoon(); toast(t(V9.resume ? 'restoreRunOn' : 'restoreRunOff')); } });
      }
      return realCtx(x, y, title, items);
    };
    try { baseMore(); } finally { openCtx = realCtx; }
  };
  const baseDiag = diagReport;
  diagReport = function () {
    const txt = baseDiag().replace(/^vj_v8 /, 'vj_v9 ');
    const s = V9.lastSave ? Math.round((Date.now() - V9.lastSave) / 1000) : -1;
    const line = (s >= 0 ? t('dOk') + '  ' + t('dSaved', { s }) : t('dWarn') + '  ' + t('dSavedNo'));
    const parts = txt.split('\n');
    const at = parts.findIndex((l) => l.trim() === '' && parts.indexOf(l) > 2);
    if (at > 0) parts.splice(at, 0, line); else parts.push(line);
    return parts.join('\n');
  };
}
async function v9Init(saved) {
  v9Hooks();
  if (saved && saved.play && typeof saved.play === 'object') {
    if (saved.play.resume === false) V9.resume = false;
    if (Number(saved.play.cz) > 0) V9.cz = clamp(Number(saved.play.cz), 0.6, 2.5);
  }
  v9BuildPlaylistGrp();
  v9EnhanceAll(document);
  for (const id of ['masterSl', 'masterVolSl']) { const el = document.getElementById(id); if (el && el.parentElement) el.parentElement.dataset.def = '1'; }
  new MutationObserver((muts) => { for (const m of muts) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.classList.contains('sl')) v9EnhanceSl(n); else if (n.querySelector && n.querySelector('.sl')) v9EnhanceAll(n); } })
    .observe(document.body, { childList: true, subtree: true });
  v9BindGrid();
  v9ClipViewLoop();
  v9SizeCells();
  let n = 0;
  try { n = await v9RestoreClips(saved || {}); } catch (e) { console.warn('restore failed', e); }
  V9.ready = true;
  let played = false;
  if (n) {
    await new Promise((r) => setTimeout(r, 600));
    try { played = await v9RestorePlay(saved || {}); } catch (e) { console.warn('resume failed', e); }
    toast(t('restored', { n }) + (played ? ' ' + t('restoredPlay') : ''));
  }
  V9.playSig = v9PlaySig();
  saveNow();
  // ما يعمل الآن يُحفظ كلما تغيّر (حتى يعود بعد انقطاع مفاجئ)
  setInterval(() => { const s = v9PlaySig(); if (s !== V9.playSig) { V9.playSig = s; saveNow(); } }, 1500);
  // حفظ دوري للاحتياط
  setInterval(() => { if (Date.now() - V9.lastSave > 30000) saveNow(); }, 10000);
  v9PaintPl();
}
function v9Relabel() {
  for (const el of document.querySelectorAll('[data-i18n-title]')) el.title = t(el.dataset.i18nTitle);
  for (const b of $$('#plQuick button')) b.textContent = b.dataset.s + (currentLang() === 'ar' ? ' ث' : ' s');
  v9PaintPl();
}
