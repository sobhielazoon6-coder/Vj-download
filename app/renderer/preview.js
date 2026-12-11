'use strict';
/* vj_v6 — معاينة المقطع قبل العرض، وقص البداية والنهاية بالثواني */

i18nAdd({
  ar: {
    clipPreview: 'معاينة المقطع والقص', setIn: 'البداية هنا', setOut: 'النهاية هنا', cpListen: 'سماع المعاينة',
    trimIn: 'البداية (ثانية)', trimOut: 'النهاية (ثانية)', clearTrim: 'إلغاء القص', takeLive: 'إرسال للعرض',
    cpInfo: 'المدة الكاملة {full} · بعد القص {len}', cpInfoImg: 'صورة ثابتة · تبقى {d} ثانية في قائمة التشغيل',
    cpInfoLoop: 'صورة ثابتة · تبقى معروضة حتى تختار غيرها',
    peekHint: 'اضغط على الاسم للمعاينة دون العرض', trimSet: 'قُص المقطع: من {a} إلى {b}', trimCleared: 'أُلغي القص.',
    taken: 'أُرسل {name} إلى العرض.',
    theme: 'المظهر والألوان', thStudio: 'استوديو', thNeon: 'نيون', thSunset: 'غروب', thClassic: 'كلاسيكي'
  },
  en: {
    clipPreview: 'Clip preview & trim', setIn: 'Start here', setOut: 'End here', cpListen: 'Hear preview',
    trimIn: 'Start (sec)', trimOut: 'End (sec)', clearTrim: 'Clear trim', takeLive: 'Send to output',
    cpInfo: 'Full length {full} · trimmed {len}', cpInfoImg: 'Still image · shows {d} s in a playlist',
    cpInfoLoop: 'Still image · stays on until you pick another',
    peekHint: 'Click the name to preview without going live', trimSet: 'Clip trimmed: {a} to {b}', trimCleared: 'Trim cleared.',
    taken: '{name} sent to output.',
    theme: 'Look & colours', thStudio: 'Studio', thNeon: 'Neon', thSunset: 'Sunset', thClassic: 'Classic'
  }
});

const CP = { clip: null, loadedUrl: '', listen: false, drag: null, wasPlaying: false };

function cpVideo() { return $('#cpVideo'); }
// v8: معاينة المقطع ظاهرة دائمًا في الجانب، فنحمّل المقطع حتى لو كانت لوحة المقطع مخفية
function cpVisible() { if (document.getElementById('clipMon')) return true; const pane = document.querySelector('.tabpane[data-pane="clip"]'); return pane && !pane.hidden; }

/* يختار المقطع الظاهر في شاشة المعاينة. لا يُحمَّل الفيديو إلا عندما تكون لوحة المقطع ظاهرة، لتخفيف الحمل */
function previewClip(clip, autoplay) {
  CP.clip = clip || null;
  state.preview.clip = CP.clip;
  previewLoad(autoplay !== false);
  paintClipTab();
}
function previewLoad(autoplay) {
  const v = cpVideo(), im = $('#cpImg');
  const clip = CP.clip;
  if (!clip || !cpVisible()) {
    if (!clip && CP.loadedUrl) { v.pause(); v.removeAttribute('src'); try { v.load(); } catch (e) { /* لا شيء */ } CP.loadedUrl = ''; }
    return;
  }
  if (clip.type === 'image') {
    v.pause(); v.hidden = true; im.hidden = false; im.src = clip.url; CP.loadedUrl = '';
    return;
  }
  im.hidden = clip.type !== 'audio';
  if (clip.type === 'audio') im.src = clip.thumb || '';
  v.hidden = clip.type === 'audio';
  if (CP.loadedUrl !== clip.url) {
    CP.loadedUrl = clip.url;
    v.src = clip.url;
    v.muted = !CP.listen;
    v.addEventListener('loadedmetadata', function once() {
      v.removeEventListener('loadedmetadata', once);
      if (CP.clip === clip) { try { v.currentTime = clipIn(clip); } catch (e) { /* لا شيء */ } paintClipTab(); if (autoplay) v.play().catch(() => {}); }
    });
  } else if (autoplay) {
    try { v.currentTime = clipIn(clip); } catch (e) { /* لا شيء */ }
    v.play().catch(() => {});
  }
}

/* المدة كما تعرفها شاشة المعاينة إن لم تُعرف بعد من مشغل العرض */
function cpDur(clip) {
  const d = clipDur(clip);
  if (d > 0) return d;
  const v = cpVideo();
  return CP.loadedUrl === clip.url && isFinite(v.duration) ? v.duration : 0;
}

function paintPreviewPanel() {
  const clip = CP.clip;
  const grp = $('#cpGrp');
  if (!grp) return;
  grp.hidden = !clip;
  if (!clip) return;
  const isImg = clip.type === 'image';
  for (const id of ['#cpBar', '.cp-ctrl', '.cp-nums', '#cpClear']) { const el = $(id, grp); if (el) el.hidden = isImg; }
  $('#cpAudio').classList.toggle('on', CP.listen);
  const d = cpDur(clip);
  const inp1 = $('#cpIn'), inp2 = $('#cpOut');
  if (document.activeElement !== inp1) inp1.value = (clip.inT || 0).toFixed(1);
  if (document.activeElement !== inp2) inp2.value = (clip.outT > 0 ? clip.outT : d).toFixed(1);
  inp1.max = d ? d.toFixed(1) : ''; inp2.max = d ? d.toFixed(1) : '';
  if (isImg) {
    $('#cpInfo').textContent = clip.L.params.playMode !== 'loop' ? t('cpInfoImg', { d: clip.L.params.imgDur }) : t('cpInfoLoop');
    $('#cpDur').textContent = '';
    $('#cpCur').textContent = '';
  } else {
    $('#cpInfo').textContent = t('cpInfo', { full: fmtTime(d), len: fmtTime(clipLen(clip) || d) });
    $('#cpDur').textContent = ' / ' + fmtTime(d);
  }
  paintPreviewBar();
}
function paintPreviewBar() {
  const clip = CP.clip;
  if (!clip || clip.type === 'image') return;
  const d = cpDur(clip);
  const bar = $('#cpBar');
  const a = d > 0 ? (clip.inT || 0) / d : 0;
  const b = d > 0 ? (clip.outT > 0 ? clip.outT : d) / d : 1;
  bar.style.setProperty('--a', (clamp(a, 0, 1) * 100) + '%');
  bar.style.setProperty('--b', (clamp(b, 0, 1) * 100) + '%');
}
/* تُستدعى مع كل إطار من حلقة العرض */
function previewTick() {
  const clip = CP.clip;
  if (!clip || clip.type === 'image' || !cpVisible()) return;
  const v = cpVideo();
  if (CP.loadedUrl !== clip.url) return;
  const d = cpDur(clip);
  // تبقى المعاينة ضمن حدود القص
  if (!v.paused && !CP.drag && hasTrim(clip) && d > 0) {
    if (v.currentTime >= clipOut(clip) - 0.04 || v.currentTime < clipIn(clip) - 0.3) { try { v.currentTime = clipIn(clip); } catch (e) { /* لا شيء */ } }
  }
  const tx = fmtTime(v.currentTime || 0);
  const cur = $('#cpCur');
  if (cur.textContent !== tx) cur.textContent = tx;
  $('#cpBar').style.setProperty('--h', (d > 0 ? clamp(v.currentTime / d, 0, 1) * 100 : 0) + '%');
  $('#cpPlay').classList.toggle('on', !v.paused);
}

function setTrim(clip, inT, outT, quiet) {
  const d = cpDur(clip);
  inT = Math.max(0, Number(inT) || 0);
  outT = Math.max(0, Number(outT) || 0);
  if (d > 0) { inT = Math.min(inT, Math.max(0, d - 0.1)); if (outT >= d - 0.05) outT = 0; }
  if (outT > 0 && outT < inT + 0.1) outT = inT + 0.1;
  clip.inT = Math.round(inT * 100) / 100;
  clip.outT = Math.round(outT * 100) / 100;
  if (clip.dur <= 0 && d > 0) clip.dur = d;
  applyLoopFlag(clip.L, clip);
  if (clip.L.clips[clip.col] === clip) renderCell(clip.L, clip.col);
  paintPreviewPanel();
  if (!quiet) toast(hasTrim(clip) ? t('trimSet', { a: fmtTime(clipIn(clip)), b: fmtTime(clipOut(clip)) }) : t('trimCleared'));
}

function previewInit() {
  const v = cpVideo();
  v.addEventListener('error', () => { /* المقطع نفسه سيظهر خطأه في الشبكة */ });
  $('#cpPlay').addEventListener('click', () => {
    if (!CP.clip || CP.clip.type === 'image') return;
    if (!CP.loadedUrl) { previewLoad(true); return; }
    if (v.paused) { if (hasTrim(CP.clip) && (v.currentTime >= clipOut(CP.clip) - 0.05 || v.currentTime < clipIn(CP.clip))) v.currentTime = clipIn(CP.clip); v.play().catch(() => {}); } else v.pause();
  });
  $('#cpAudio').addEventListener('click', () => { CP.listen = !CP.listen; v.muted = !CP.listen; paintPreviewPanel(); });
  $('#cpSetIn').addEventListener('click', () => { if (CP.clip) setTrim(CP.clip, v.currentTime, CP.clip.outT); });
  $('#cpSetOut').addEventListener('click', () => { if (CP.clip) setTrim(CP.clip, CP.clip.inT, v.currentTime); });
  $('#cpClear').addEventListener('click', () => { if (CP.clip) setTrim(CP.clip, 0, 0); });
  $('#cpIn').addEventListener('change', (e) => { if (CP.clip) setTrim(CP.clip, parseFloat(e.target.value), CP.clip.outT); });
  $('#cpOut').addEventListener('change', (e) => { if (CP.clip) setTrim(CP.clip, CP.clip.inT, parseFloat(e.target.value)); });
  $('#cpTake').addEventListener('click', () => {
    const c = CP.clip;
    if (!c || c.L.clips[c.col] !== c) return;
    trigger(c.L, c);
    toast(t('taken', { name: c.name }));
  });
  $('#cpWrap').addEventListener('click', () => $('#cpPlay').click());

  // شريط الوقت: اسحب المقبضين للقص، أو اضغط في أي مكان للتنقل
  const bar = $('#cpBar');
  const posAt = (e) => { const r = bar.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width, 0, 1); };
  bar.addEventListener('pointerdown', (e) => {
    const clip = CP.clip;
    if (!clip || clip.type === 'image') return;
    const d = cpDur(clip); if (!d) return;
    const r = bar.getBoundingClientRect();
    const xIn = r.left + r.width * (clip.inT || 0) / d;
    const xOut = r.left + r.width * (clip.outT > 0 ? clip.outT : d) / d;
    let mode = 'seek';
    if (Math.abs(e.clientX - xIn) < 10) mode = 'in';
    else if (Math.abs(e.clientX - xOut) < 10) mode = 'out';
    CP.drag = mode; CP.wasPlaying = !v.paused;
    if (mode !== 'seek') v.pause();
    bar.setPointerCapture(e.pointerId);
    const move = (ev) => {
      const tm = posAt(ev) * d;
      if (CP.drag === 'in') { setTrim(clip, Math.min(tm, (clip.outT > 0 ? clip.outT : d) - 0.1), clip.outT, true); try { v.currentTime = clip.inT; } catch (er) { /* لا شيء */ } }
      else if (CP.drag === 'out') { setTrim(clip, clip.inT, Math.max(tm, (clip.inT || 0) + 0.1), true); try { v.currentTime = clipOut(clip); } catch (er) { /* لا شيء */ } }
      else { try { v.currentTime = tm; } catch (er) { /* لا شيء */ } }
    };
    move(e);
    const up = () => {
      bar.removeEventListener('pointermove', move);
      bar.removeEventListener('pointerup', up);
      bar.removeEventListener('pointercancel', up);
      const was = CP.drag; CP.drag = null;
      if (was !== 'seek') { setTrim(clip, clip.inT, clip.outT); if (CP.wasPlaying) { try { v.currentTime = clipIn(clip); } catch (er) { /* لا شيء */ } v.play().catch(() => {}); } }
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', up);
    bar.addEventListener('pointercancel', up);
  });
}

/* تُستدعى من لوحة المقطع: المعاينة تتبع المقطع المحدد الأول */
function previewSync() {
  const sel = state.selClips;
  const want = sel.length ? (sel.includes(CP.clip) ? CP.clip : sel[0]) : null;
  if (want !== CP.clip) { CP.clip = want; state.preview.clip = want; previewLoad(false); }
  else if (want && !CP.loadedUrl && want.type !== 'image') previewLoad(false);
  paintPreviewPanel();
}
function previewForget(clip) {
  if (CP.clip !== clip) return;
  CP.clip = null; state.preview.clip = null;
  const v = cpVideo(); v.pause(); v.removeAttribute('src'); try { v.load(); } catch (e) { /* لا شيء */ }
  CP.loadedUrl = '';
}
