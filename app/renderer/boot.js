'use strict';
/* vj_v7 — بدء التشغيل */
async function boot() {
  const saved = loadSaved() || {};
  setLang(saved.lang === 'en' ? 'en' : 'ar');
  applyI18n();
  $('#btnLang').textContent = currentLang() === 'ar' ? 'EN' : 'ع';
  if (['high', 'auto', 'balanced', 'light'].includes(saved.quality)) state.quality = saved.quality;
  if (typeof saved.compMode === 'string' && /^(auto|custom|\d+x\d+)$/.test(saved.compMode)) state.compMode = saved.compMode;
  if (saved.compCustom && saved.compCustom.w && saved.compCustom.h) state.compCustom = { w: clamp(Number(saved.compCustom.w) || 1920, 64, 16384), h: clamp(Number(saved.compCustom.h) || 1080, 64, 16384) };
  if (typeof saved.master === 'number') state.master = clamp(saved.master, 0, 1);
  if (typeof saved.masterVol === 'number') state.masterVol = clamp(saved.masterVol, 0, 1);
  if (typeof saved.audioSink === 'string') state.audioSink = saved.audioSink;
  if (saved.engine === 'legacy') state.engine = 'legacy';
  if (FPS_CAPS.includes(saved.fpsCap)) state.fpsCap = saved.fpsCap;
  if (Number.isInteger(saved.nextLayerId) && saved.nextLayerId > 0) state.nextLayerId = saved.nextLayerId;
  // v4: المظهر الجديد «استوديو» هو الافتراضي؛ نحترم اختيار المستخدم فقط إن اختاره داخل v4
  if (saved.themeV4 && THEMES.includes(saved.theme)) state.theme = saved.theme;
  document.body.dataset.theme = state.theme;

  if (!initGL()) { fatal(t('noWebgl')); return; }
  const gname = gpuName();
  state.software = /swiftshader|llvmpipe|software|microsoft basic render/i.test(gname);
  if (state.quality === 'auto') state.autoLevel = state.software ? 'light' : 'high';
  state.gpuText = 'WebGL ' + glVersion + ' · ' + gname;
  $('#gpuInfo').textContent = state.gpuText;

  if (Number.isInteger(saved.cols)) COLS = clamp(saved.cols, 10, MAX_COLS); // v8
  const savedLayers = Array.isArray(saved.layers) ? saved.layers.slice(0, MAX_LAYERS) : [];
  if (savedLayers.length) {
    for (const sl of savedLayers) {
      const params = {};
      if (sl && sl.params && typeof sl.params === 'object') {
        for (const k of Object.keys(DEFAULTS)) {
          const v = sl.params[k];
          if (typeof v === typeof DEFAULTS[k]) params[k] = v;
        }
        if (!['loop', 'next', 'random'].includes(params.playMode)) delete params.playMode;
        if (typeof params.tintColor === 'string' && !/^#[0-9a-f]{6}$/i.test(params.tintColor)) delete params.tintColor;
      }
      const id = sl && typeof sl.id === 'string' && /^L\d+$/.test(sl.id) ? sl.id : null;
      state.layers.push(createLayer(id, params));
    }
  } else {
    for (let i = 0; i < 3; i++) state.layers.push(createLayer());
  }
  for (const L of state.layers) { const n = Number(L.id.slice(1)); if (n >= state.nextLayerId) state.nextLayerId = n + 1; }
  recolorLayers();

  await outputsInit(saved.outputs);
  $('#qualitySel').value = state.quality;
  compSelectSync();
  applyResolution();
  bindGlobal();
  bindTheme();
  applyTheme(state.theme);
  buildInspector();
  buildGrid();
  selectLayer(0);
  v6Init(saved);
  v7Init(saved);
  if (typeof v8Init === 'function') v8Init(saved);
  if (typeof v9Init === 'function') await v9Init(saved);  // v9: يعيد المشروع كما كان
  if (typeof v10Init === 'function') v10Init(saved);       // v10: الجذب من المتصفح وإشعار التحديث
  setMaster(state.master);
  setMasterVol(state.masterVol);
  paintBlackout();
  paintMuteAll();
  fillAudioOutputs();
  controlInit(saved.control);
  await remoteInit(saved.remote);
  sizePreview();
  schedule();
}
boot().catch((e) => { console.error(e); fatal(String(e && e.message || e)); });
