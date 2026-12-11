'use strict';
/* vj_v6 — التحكم: MIDI، و DMX عبر Art-Net، ووضع الربط */

i18nAdd({
  ar: {
    midiNone: 'لا يوجد جهاز MIDI موصول', midiDevices: 'موصول: {list}', midiUnsupported: 'MIDI غير متاح على هذا الجهاز',
    artOff: 'الاستقبال متوقف', artListening: 'يستمع على المنفذ 6454 · Universe {u}', artReceiving: 'يصل DMX · Universe {u}',
    artBusy: 'المنفذ 6454 مشغول ببرنامج آخر (مثل Resolume). أغلقه وجرّب مرة أخرى.', artError: 'تعذر تشغيل Art-Net: {e}',
    learnPick: 'اختر زرًا أو منزلقًا…', learnWait: 'حرّك الآن مقبضًا أو اضغط زرًا في جهاز MIDI/DMX…',
    learned: 'رُبط {src} بـ {target}.', unmapped: 'حُذف الربط.', noMaps: 'لا توجد روابط بعد.',
    mapsCleared: 'حُذفت كل الروابط.', confirmClearMaps: 'حذف كل روابط MIDI و DMX؟',
    tMaster: 'الإضاءة العامة', tMasterVol: 'الصوت العام', tBlackout: 'شاشة سوداء', tMuteAll: 'كتم الكل',
    tPlayAll: 'تشغيل الكل', tStop: 'إيقاف', tCell: 'خلية {c}', tUnknown: 'غير موجود'
  },
  en: {
    midiNone: 'No MIDI device connected', midiDevices: 'Connected: {list}', midiUnsupported: 'MIDI is not available on this computer',
    artOff: 'Receiving is off', artListening: 'Listening on port 6454 · Universe {u}', artReceiving: 'DMX arriving · Universe {u}',
    artBusy: 'Port 6454 is used by another program (such as Resolume). Close it and try again.', artError: 'Could not start Art-Net: {e}',
    learnPick: 'Pick a button or slider…', learnWait: 'Now move a knob or press a key on your MIDI/DMX device…',
    learned: '{src} linked to {target}.', unmapped: 'Link removed.', noMaps: 'No links yet.',
    mapsCleared: 'All links removed.', confirmClearMaps: 'Remove all MIDI and DMX links?',
    tMaster: 'Master', tMasterVol: 'Master volume', tBlackout: 'Blackout', tMuteAll: 'Mute all',
    tPlayAll: 'Play all', tStop: 'Stop', tCell: 'Cell {c}', tUnknown: 'missing'
  }
});

const CTRL = { maps: [], learnTarget: null, last: new Map(), midi: null, artOn: false, artUni: 0, artSeen: 0, dmxPrev: new Map() };

function controlSerialize() { return { maps: CTRL.maps, artOn: CTRL.artOn, artUni: CTRL.artUni }; }

/* ===================== تنفيذ الأهداف ===================== */
function rangeOf(layerParam) {
  const inp = document.querySelector('#inspector .sl[data-k="' + layerParam + '"] input');
  if (inp) return [parseFloat(inp.min), parseFloat(inp.max)];
  return [0, 1];
}
function applyTarget(target, v, rising) {
  const parts = target.split(':');
  if (target === 'master') { setMaster(v); return; }
  if (target === 'mastervol') { setMasterVol(v); return; }
  if (target === 'blackout') { if (rising) toggleBlackout(); return; }
  if (target === 'muteall') { if (rising) toggleMuteAll(); return; }
  if (parts[0] === 'cell') {
    const L = layerById(parts[1]); const c = L && L.clips[Number(parts[2])];
    if (c && rising) { trigger(L, c); }
    return;
  }
  if (parts[0] === 'layer') {
    const L = layerById(parts[1]); if (!L) return;
    const k = parts[2];
    if (k === 'stop') { if (rising) stopLayer(L); return; }
    if (k === 'playall') { if (rising) playAllFromStart(L); return; }
    if (k === 'next') { if (rising) advanceLayer(L); return; }
    if (typeof L.params[k] === 'boolean') { if (rising) { L.params[k] = !L.params[k]; paintLayerMute(L); saveSoon(); } return; }
    if (typeof L.params[k] === 'number') {
      const r = k === 'opacity' ? [0, 1] : rangeOf(k);
      setParam(L, k, r[0] + v * (r[1] - r[0]));
      ctrlRepaintSoon();
    }
  }
}
let ctrlPaintPending = false;
function ctrlRepaintSoon() {
  if (ctrlPaintPending) return;
  ctrlPaintPending = true;
  requestAnimationFrame(() => { ctrlPaintPending = false; repaintAll(); });
}
function onControl(src, v) {
  if (CTRL.learnTarget) {
    if (src.startsWith('midi:') && v === 0 && src.split(':')[2] === 'n') return; // انتظر الضغط لا الإفلات
    CTRL.maps = CTRL.maps.filter((m) => m.target !== CTRL.learnTarget && m.src !== src);
    CTRL.maps.push({ src, target: CTRL.learnTarget });
    toast(t('learned', { src: srcLabel(src), target: targetLabel(CTRL.learnTarget) }));
    CTRL.learnTarget = null;
    learnPaint();
    controlRefreshBadges();
    renderMapList();
    saveSoon();
    CTRL.last.set(src, v);
    return;
  }
  const prev = CTRL.last.has(src) ? CTRL.last.get(src) : 0;
  CTRL.last.set(src, v);
  const rising = prev < 0.5 && v >= 0.5;
  for (const m of CTRL.maps) if (m.src === src) applyTarget(m.target, v, rising);
}

/* ===================== MIDI ===================== */
function midiStatus() {
  const dot = $('#midiDot'), st = $('#midiStatus');
  if (!CTRL.midi) { dot.className = 'dot'; st.textContent = navigator.requestMIDIAccess ? t('midiNone') : t('midiUnsupported'); return; }
  const names = [];
  CTRL.midi.inputs.forEach((i) => { if (i.state !== 'disconnected') names.push(i.name || 'MIDI'); });
  dot.className = 'dot' + (names.length ? ' on' : '');
  st.textContent = names.length ? t('midiDevices', { list: names.join('، ') }) : t('midiNone');
}
function onMidiMessage(e) {
  const d = e.data;
  if (!d || d.length < 2) return;
  const st = d[0] & 0xf0, ch = (d[0] & 0x0f) + 1;
  if (st === 0x90) onControl('midi:' + ch + ':n:' + d[1], d.length > 2 && d[2] > 0 ? 1 : 0);
  else if (st === 0x80) onControl('midi:' + ch + ':n:' + d[1], 0);
  else if (st === 0xb0 && d.length > 2) onControl('midi:' + ch + ':cc:' + d[1], d[2] / 127);
}
function midiBind() {
  if (!CTRL.midi) return;
  CTRL.midi.inputs.forEach((i) => { i.onmidimessage = onMidiMessage; });
  midiStatus();
}
async function midiInit() {
  if (!navigator.requestMIDIAccess) { midiStatus(); return; }
  try {
    CTRL.midi = await navigator.requestMIDIAccess({ sysex: false });
    CTRL.midi.onstatechange = midiBind;
    midiBind();
  } catch (e) { CTRL.midi = null; midiStatus(); }
}

/* ===================== DMX / Art-Net ===================== */
function artPaint(kind, extra) {
  const dot = $('#artDot'), st = $('#artStatus');
  dot.className = 'dot' + (kind === 'on' ? ' on' : kind === 'rx' ? ' on rx' : kind === 'err' ? ' err' : '');
  if (kind === 'off') st.textContent = t('artOff');
  else if (kind === 'on') st.textContent = t('artListening', { u: CTRL.artUni });
  else if (kind === 'rx') st.textContent = t('artReceiving', { u: CTRL.artUni });
  else st.textContent = extra || '';
}
async function artSet(on) {
  CTRL.artOn = !!on;
  $('#artOn').checked = CTRL.artOn;
  if (!window.vjAPI || !window.vjAPI.artnet) { artPaint('err', t('artError', { e: 'API' })); return; }
  const r = await window.vjAPI.artnet(CTRL.artOn, 6454);
  if (!CTRL.artOn) { artPaint('off'); saveSoon(); return; }
  if (r && r.ok) artPaint('on');
  else {
    CTRL.artOn = false; $('#artOn').checked = false;
    artPaint('err', r && r.error === 'EADDRINUSE' ? t('artBusy') : t('artError', { e: (r && r.error) || '?' }));
  }
  saveSoon();
}
function onArtnet(uni, data) {
  if (!CTRL.artOn || uni !== CTRL.artUni) return;
  if (performance.now() - CTRL.artSeen > 1000) artPaint('rx');
  CTRL.artSeen = performance.now();
  const prev = CTRL.dmxPrev.get(uni);
  if (CTRL.learnTarget && prev) {
    let best = -1, bestD = 10;
    for (let i = 0; i < data.length; i++) { const dd = Math.abs(data[i] - prev[i]); if (dd > bestD) { bestD = dd; best = i; } }
    if (best >= 0) onControl('dmx:' + uni + ':' + (best + 1), data[best] / 255);
  } else {
    for (const m of CTRL.maps) {
      if (!m.src.startsWith('dmx:' + uni + ':')) continue;
      const chn = Number(m.src.split(':')[2]) - 1;
      if (!prev || data[chn] !== prev[chn]) onControl(m.src, data[chn] / 255);
    }
  }
  CTRL.dmxPrev.set(uni, Uint8Array.from(data));
}
setInterval(() => { if (CTRL.artOn && CTRL.artSeen && performance.now() - CTRL.artSeen > 3000) { CTRL.artSeen = 0; artPaint('on'); } }, 1000);

/* ===================== وضع الربط ===================== */
function learnStart() {
  document.body.classList.add('learning');
  $('#learnBar').hidden = false;
  $('#btnLearn').classList.add('on');
  CTRL.learnTarget = null;
  learnPaint();
}
function learnStop() {
  document.body.classList.remove('learning');
  $('#learnBar').hidden = true;
  $('#btnLearn').classList.remove('on');
  CTRL.learnTarget = null;
  learnPaint();
}
function learnPaint() {
  for (const el of $$('.learn-pick')) el.classList.remove('learn-pick');
  if (CTRL.learnTarget) for (const el of $$('[data-map]')) if (el.dataset.map === CTRL.learnTarget) el.classList.add('learn-pick');
  const span = $('#learnBar span');
  if (isLearning()) span.textContent = CTRL.learnTarget ? t('learnWait') + ' (' + targetLabel(CTRL.learnTarget) + ')' : t('learnHint');
}
function bindLearnCapture() {
  const pick = (e) => {
    if (!isLearning()) return;
    if (e.target.closest('#learnBar') || e.target.closest('#btnLearn')) return;
    const el = e.target.closest('[data-map]');
    e.preventDefault(); e.stopPropagation();
    if (e.type !== 'pointerdown') return;
    if (!el) return;
    if (e.button === 2) {
      CTRL.maps = CTRL.maps.filter((m) => m.target !== el.dataset.map);
      toast(t('unmapped')); controlRefreshBadges(); renderMapList(); saveSoon();
      return;
    }
    CTRL.learnTarget = el.dataset.map;
    learnPaint();
  };
  for (const ev of ['pointerdown', 'click', 'contextmenu', 'input', 'change']) document.addEventListener(ev, pick, true);
}

/* ===================== الأسماء والقائمة ===================== */
function srcLabel(src) {
  const p = src.split(':');
  if (p[0] === 'midi') return 'MIDI ' + (p[2] === 'cc' ? 'CC' : 'Note') + ' ' + p[3] + ' · ch' + p[1];
  if (p[0] === 'dmx') return 'DMX ' + p[1] + '/' + p[2];
  return src;
}
function srcShort(src) {
  const p = src.split(':');
  if (p[0] === 'midi') return (p[2] === 'cc' ? 'CC' : 'N') + p[3];
  if (p[0] === 'dmx') return 'D' + p[2];
  return '?';
}
function targetLabel(target) {
  const p = target.split(':');
  if (target === 'master') return t('tMaster');
  if (target === 'mastervol') return t('tMasterVol');
  if (target === 'blackout') return t('tBlackout');
  if (target === 'muteall') return t('tMuteAll');
  const L = p[1] ? layerById(p[1]) : null;
  const ln = L ? t('layerN', { n: layerIndex(L) + 1 }) : t('tUnknown');
  if (p[0] === 'cell') return ln + ' · ' + t('tCell', { c: Number(p[2]) + 1 });
  if (p[0] === 'layer') {
    const k = p[2];
    const name = k === 'stop' ? t('tStop') : k === 'playall' ? t('tPlayAll') : k === 'next' ? t('nextClip') : k === 'mute' ? t('muteLayer') : t(k);
    return ln + ' · ' + name;
  }
  return target;
}
function renderMapList() {
  const box = $('#mapList');
  box.innerHTML = '';
  if (!CTRL.maps.length) { const p = document.createElement('p'); p.className = 'note'; p.textContent = t('noMaps'); box.appendChild(p); return; }
  for (const m of CTRL.maps) {
    const row = document.createElement('div'); row.className = 'map-row';
    const a = document.createElement('span'); a.className = 'map-src'; a.textContent = srcLabel(m.src);
    const b = document.createElement('span'); b.className = 'map-tg'; b.textContent = targetLabel(m.target);
    const del = document.createElement('button'); del.className = 'lh-btn'; del.innerHTML = '<i class="x"></i>';
    del.addEventListener('click', () => { CTRL.maps = CTRL.maps.filter((x) => x !== m); renderMapList(); controlRefreshBadges(); saveSoon(); });
    row.append(a, b, del); box.appendChild(row);
  }
}
function controlRefreshBadges() {
  for (const b of $$('.map-badge')) b.remove();
  for (const el of $$('[data-map]')) {
    const m = CTRL.maps.find((x) => x.target === el.dataset.map);
    el.classList.toggle('mapped', !!m);
    if (m) { const b = document.createElement('span'); b.className = 'map-badge'; b.textContent = srcShort(m.src); el.appendChild(b); }
  }
  learnPaint();
}
function controlForgetLayer(id) {
  CTRL.maps = CTRL.maps.filter((m) => { const p = m.target.split(':'); return !((p[0] === 'layer' || p[0] === 'cell') && p[1] === id); });
  renderMapList();
}
function controlRelabel() {
  midiStatus();
  if (CTRL.artOn) artPaint(CTRL.artSeen ? 'rx' : 'on'); else artPaint('off');
  renderMapList();
  controlRefreshBadges();
}

function controlInit(saved) {
  if (saved && Array.isArray(saved.maps)) {
    CTRL.maps = saved.maps.filter((m) => m && typeof m.src === 'string' && typeof m.target === 'string' && /^(midi|dmx):/.test(m.src)).slice(0, 2000);
  }
  CTRL.artUni = saved && Number.isInteger(saved.artUni) ? clamp(saved.artUni, 0, 32767) : 0;
  $('#artUni').value = CTRL.artUni;
  $('#artUni').addEventListener('change', () => { CTRL.artUni = clamp(parseInt($('#artUni').value, 10) || 0, 0, 32767); $('#artUni').value = CTRL.artUni; CTRL.dmxPrev.clear(); if (CTRL.artOn) artPaint('on'); saveSoon(); });
  $('#artOn').addEventListener('change', (e) => artSet(e.target.checked));
  $('#btnLearn').addEventListener('click', () => { if (isLearning()) learnStop(); else learnStart(); });
  $('#btnLearnDone').addEventListener('click', learnStop);
  $('#btnClearMaps').addEventListener('click', async () => {
    if (!CTRL.maps.length || !(await askConfirm(t('confirmClearMaps'), t('delete')))) return;
    CTRL.maps = []; renderMapList(); controlRefreshBadges(); saveSoon(); toast(t('mapsCleared'));
  });
  bindLearnCapture();
  if (window.vjAPI && window.vjAPI.onArtnet) window.vjAPI.onArtnet(onArtnet);
  midiInit();
  if (saved && saved.artOn) artSet(true); else artPaint('off');
  renderMapList();
  controlRefreshBadges();
}
