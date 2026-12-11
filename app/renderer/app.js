'use strict';
/* vj_v7 — المحرك والواجهة الرئيسية
   طبقات غير محدودة + فيديو وصور + قياس المقطع + قائمة تشغيل + انتقالات + ألوان ومؤثرات، على البطاقة الرسومية
   الجديد في v3: مدة كل مقطع والوقت المتبقي، قص البداية والنهاية، معاينة المقطع قبل العرض، ومظاهر ألوان */

let COLS = 10;               // v8: عدد الأعمدة قابل للزيادة بلا حد عملي
const MAX_COLS = 200;
const MAX_LAYERS = 24;
const LAYER_PALETTE = ['#3ee0ff', '#b06bff', '#ff5fa2', '#3ddc84', '#ffb020', '#ff6b3d', '#5b8cff', '#e5ff3d'];
const LAYER_PALETTES = {
  studio: ['#e0a43a', '#4fb3bf', '#9b7fd1', '#e07a5f', '#6cbf84', '#d1789c', '#7f9cf5', '#c9b458'],
  neon: ['#00e5ff', '#a259ff', '#ff2e9a', '#1ff28a', '#ffb800', '#ff5a1f', '#3d7bff', '#d6ff2a'],
  sunset: ['#ff8a00', '#ff2e63', '#ffd400', '#ff5ec4', '#00d1ff', '#9d5bff', '#2ee6a6', '#ff4d2e'],
  classic: LAYER_PALETTE
};
const THEMES = ['studio', 'neon', 'sunset', 'classic'];
function layerPalette() { return LAYER_PALETTES[state.theme] || LAYER_PALETTE; }
const DEFAULTS = {
  opacity: 1, transMode: 1, transDur: 0.6, blend: 0, playMode: 'loop', imgDur: 5,
  bright: 1, contrast: 1, sat: 1, hue: 0, tint: 0, tintColor: '#ff3d7f',
  blur: 0, pixel: 0, strobe: 0, speed: 1, mirror: false, invert: false,
  volume: 1, mute: false, audioFade: true
};
const TF_DEFAULT = { fit: 'fit', scale: 1, x: 0, y: 0, rot: 0 };
const TINT_PRESETS = ['#ff3d7f', '#ff7a1a', '#ffd21a', '#3ddc84', '#3ee0ff', '#3b6bff', '#b06bff', '#ffffff'];
const QUALITY_CAP = { high: 0, balanced: 1920 * 1080, light: 1280 * 720 };
const STORE_KEY = 'vj_state';  // v7: مفتاح ثابت حتى تبقى الإعدادات بعد كل تحديث

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const state = {
  layers: [],
  selected: 0,
  selClips: [],          // المقاطع المحددة (لقياس المقطع)
  master: 1,
  masterVol: 1,
  muteAll: false,
  audioSink: '',
  blackout: false,
  blackFade: 1,
  compMode: 'auto',      // auto | WxH | custom
  compCustom: { w: 1920, h: 1080 },
  base: { w: 1920, h: 1080 },
  comp: { w: 1920, h: 1080 },
  quality: 'high',
  autoLevel: 'high',
  software: false,
  maxTex: 8192,
  nextLayerId: 1,
  theme: 'studio',
  clipUid: 1,
  preview: { clip: null },
  prevPx: { w: 640, h: 360 },
  engine: 'fast',        // fast | legacy (يُطبّق بعد إعادة التشغيل)
  fpsCap: 60,            // 0 = بلا حد
  colClears: true,       // v7: تشغيل عمود يوقف الطبقات الفارغة فيه
  numKeys: 'column',     // v7: مفاتيح الأرقام تشغل العمود كاملاً ('layer' = الطبقة المحددة فقط)
  ui: { bh: 330 }        // ارتفاع لوحة الخصائص في الأسفل
};
const FPS_CAPS = [30, 50, 60, 120, 0];

/* ===================== التخزين ===================== */
let saveTimer = null;
function saveSoon() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 400);
}
function saveNow() {
  try {
    const data = {
      lang: currentLang(),
      quality: state.quality,
      compMode: state.compMode,
      compCustom: state.compCustom,
      master: state.master,
      masterVol: state.masterVol,
      audioSink: state.audioSink,
      nextLayerId: state.nextLayerId,
      layers: state.layers.map((L) => ({ id: L.id, params: L.params })),
      outputs: (typeof outputsSerialize === 'function') ? outputsSerialize() : [],
      control: (typeof controlSerialize === 'function') ? controlSerialize() : {},
      theme: state.theme, themeV4: true,
      engine: state.engine, fpsCap: state.fpsCap, ui: state.ui,
      colClears: state.colClears, numKeys: state.numKeys, cols: COLS,
      v8: (typeof v8Serialize === 'function') ? v8Serialize() : {},
      remote: (typeof remoteSerialize === 'function') ? remoteSerialize() : {},
      // v9: المقاطع نفسها وما كان يعمل، حتى يعود المشروع كما كان بعد التحديث أو الإغلاق
      clips: (typeof v9SerializeClips === 'function') ? v9SerializeClips() : undefined,
      play: (typeof v9SerializePlay === 'function') ? v9SerializePlay() : undefined,
      savedAt: Date.now()
    };
    if (typeof v9Ready === 'function' && !v9Ready()) { delete data.clips; delete data.play; }  // لا نكتب فوق المشروع قبل أن يُستعاد
    const text = JSON.stringify(data);
    if (typeof v9WriteProject === 'function') v9WriteProject(text);
    localStorage.setItem(STORE_KEY, text);
  } catch (e) { console.warn('save failed', e); }
}
function loadSaved() {
  // v9: ملف المشروع أولًا (يبقى بعد التحديث)، ثم الإعدادات القديمة كما هي
  try { const p = window.vjAPI && window.vjAPI.projectLoad ? window.vjAPI.projectLoad() : null; if (p && typeof p === 'object') return p; } catch (e) { /* نكمل */ }
  // إن لم توجد إعدادات v3 نأخذ إعدادات v2 كما هي (دون تعديلها)
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || localStorage.getItem('vj_v6_state') || localStorage.getItem('vj_v5_state') || localStorage.getItem('vj_v4_state') || localStorage.getItem('vj_v3_state') || localStorage.getItem('vj_v2_state') || 'null'); } catch (e) { return null; }
}

/* ===================== الطبقات ===================== */
function makeSlot() { return { tex: null, src: null, t: -1, has: false, w: 0, h: 0 }; }
function createLayer(id, params) {
  const L = {
    id: id || ('L' + (state.nextLayerId++)),
    color: layerPalette()[state.layers.length % layerPalette().length],
    clips: new Array(COLS).fill(null),
    cur: null, prev: null, pending: null, pendingSince: 0, curSince: 0,
    transOn: false, transStart: 0, transDur: 0, transMode: 0,
    tA: makeSlot(), tB: makeSlot(),
    params: Object.assign({}, DEFAULTS, params || {}),
    el: null
  };
  if (gl && !gl.isContextLost()) { L.tA.tex = makeTex(); L.tB.tex = makeTex(); }
  return L;
}
function layerIndex(L) { return state.layers.indexOf(L); }
function layerById(id) { return state.layers.find((L) => L.id === id) || null; }
function recolorLayers() {
  const pal = layerPalette();
  state.layers.forEach((L, i) => { L.color = pal[i % pal.length]; });
}
function addLayer() {
  if (state.layers.length >= MAX_LAYERS) { toast(t('maxLayers', { n: MAX_LAYERS }), true); return; }
  const L = createLayer();
  state.layers.push(L);
  recolorLayers();
  buildGrid();
  selectLayer(state.layers.length - 1);
  saveSoon();
  toast(t('layerAdded', { n: state.layers.length }));
}
function removeLayer(L) { return deleteLayer(L); }
function removeLayerNow(L) {
  if (state.layers.length <= 1) return;
  for (let c = 0; c < COLS; c++) if (L.clips[c]) removeClip(L, c, true);
  if (gl && !gl.isContextLost()) { if (L.tA.tex) gl.deleteTexture(L.tA.tex); if (L.tB.tex) gl.deleteTexture(L.tB.tex); }
  const i = layerIndex(L);
  state.layers.splice(i, 1);
  if (typeof controlForgetLayer === 'function') controlForgetLayer(L.id);
  recolorLayers();
  state.selected = clamp(state.selected, 0, state.layers.length - 1);
  buildGrid();
  selectLayer(state.selected);
  saveSoon();
}

/* ===================== WebGL ===================== */
/* v6: محرك جديد. كل الرسم في سياق WebGL واحد على لوحة خارج الشاشة (OffscreenCanvas):
   الصورة الكاملة تُرسم مرة واحدة في compFbo، ثم تُرسم كل شاشة بحجمها هي وتُنقل إلى نافذتها دون نسخ (ImageBitmap).
   إن لم يدعم الجهاز ذلك نعود إلى طريقة v5 (المحرك المتوافق). */
let glCanvas = null;
let ENGINE = 'legacy';           // fast | legacy
let gl = null, glVersion = 0, prog1 = null, prog2 = null, progOut = null, quadBuf = null, outBuf = null, fbo = null, fboTex = null;
let compFbo = null, compTex = null;
const FEEDS = new Map();         // طبقات تُرسل وحدها إلى شاشة: id ← { fbo, tex, w, h, used }
const GEO = new Map();           // هندسة الأجزاء (تشويه شبكي): id ← { key, buf, n }

const VS = `
attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FS1 = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uA;
uniform sampler2D uB;
uniform vec3 uMA0;
uniform vec3 uMA1;
uniform vec3 uMB0;
uniform vec3 uMB1;
uniform float uHasA;
uniform float uHasB;
uniform float uMix;
uniform float uMode;
uniform vec2 uStep;
uniform float uPixel;
uniform vec2 uRes;
uniform float uMirror;

vec4 sampleT(sampler2D t, vec3 m0, vec3 m1, vec2 uv){
  vec3 h = vec3(uv, 1.0);
  vec2 p = vec2(dot(m0, h), dot(m1, h));
  if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) return vec4(0.0);
  return vec4(texture2D(t, p).rgb, 1.0) * texture2D(t, p).a;
}
vec4 getA(vec2 uv){ return uHasA > 0.5 ? sampleT(uA, uMA0, uMA1, uv) : vec4(0.0); }
vec4 getB(vec2 uv){ return uHasB > 0.5 ? sampleT(uB, uMB0, uMB1, uv) : vec4(0.0); }

vec4 frameAt(vec2 uv){
  if (uMode < 0.5) return getA(uv);
  float m = uMix;
  if (uMode < 1.5) return mix(getB(uv), getA(uv), m);
  if (uMode < 2.5) {
    float w = 0.05;
    float k = smoothstep(1.0 - m * (1.0 + w), 1.0 - m * (1.0 + w) + w, uv.x);
    return mix(getB(uv), getA(uv), k);
  }
  if (uMode < 3.5) {
    if (m < 0.5) return getB(uv) * (1.0 - 2.0 * m);
    return getA(uv) * (2.0 * m - 1.0);
  }
  vec2 ub = (uv - 0.5) / mix(1.0, 1.8, m) + 0.5;
  vec2 ua = (uv - 0.5) / mix(0.6, 1.0, m) + 0.5;
  return mix(getB(ub), getA(ua), m);
}

void main(){
  vec2 uv = vUv;
  if (uMirror > 0.5) uv.x = 0.5 - abs(uv.x - 0.5);
  if (uPixel > 0.5) uv = (floor(uv * uRes / uPixel) + 0.5) * uPixel / uRes;
  if (uStep.x <= 0.0) { gl_FragColor = frameAt(uv); return; }
  vec4 acc = vec4(0.0);
  float ws = 0.0;
  for (int i = -5; i <= 5; i++) {
    float fi = float(i);
    float w = exp(-fi * fi / 12.5);
    acc += frameAt(uv + vec2(uStep.x * fi, 0.0)) * w;
    ws += w;
  }
  gl_FragColor = acc / ws;
}`;

const FS2 = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uT;
uniform float uStepY;
uniform float uBright;
uniform float uContrast;
uniform float uSat;
uniform float uHue;
uniform float uTint;
uniform vec3 uTintC;
uniform float uInvert;
uniform float uAlpha;
uniform float uMaster;

vec3 hueRot(vec3 c, float a){
  const vec3 k = vec3(0.57735026919);
  float ca = cos(a);
  return c * ca + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - ca);
}

void main(){
  vec4 c;
  if (uStepY <= 0.0) {
    c = texture2D(uT, vUv);
  } else {
    vec4 acc = vec4(0.0);
    float ws = 0.0;
    for (int i = -5; i <= 5; i++) {
      float fi = float(i);
      float w = exp(-fi * fi / 12.5);
      acc += texture2D(uT, vUv + vec2(0.0, uStepY * fi)) * w;
      ws += w;
    }
    c = acc / ws;
  }
  float a = c.a;
  if (a < 0.002) { gl_FragColor = vec4(0.0); return; }
  vec3 rgb = c.rgb / a;
  rgb = hueRot(rgb, uHue);
  rgb = (rgb - 0.5) * uContrast + 0.5;
  float l = dot(clamp(rgb, 0.0, 1.0), vec3(0.2126, 0.7152, 0.0722));
  rgb = mix(vec3(l), rgb, uSat);
  vec3 lo = 2.0 * l * uTintC;
  vec3 hi = 1.0 - 2.0 * (1.0 - l) * (1.0 - uTintC);
  vec3 tinted = l < 0.5 ? lo : hi;
  rgb = mix(rgb, tinted, uTint);
  rgb *= uBright;
  if (uInvert > 0.5) rgb = 1.0 - clamp(rgb, 0.0, 1.0);
  rgb = clamp(rgb, 0.0, 1.0);
  float oa = clamp(a * uAlpha, 0.0, 1.0);
  gl_FragColor = vec4(rgb * oa * uMaster, oa);
}`;

function compileShader(g, type, src) {
  const s = g.createShader(type);
  g.shaderSource(s, src);
  g.compileShader(s);
  if (!g.getShaderParameter(s, g.COMPILE_STATUS) && !g.isContextLost()) {
    throw new Error('Shader: ' + g.getShaderInfoLog(s));
  }
  return s;
}
function linkProgram(g, vs, fs) {
  const p = g.createProgram();
  g.attachShader(p, compileShader(g, g.VERTEX_SHADER, vs));
  g.attachShader(p, compileShader(g, g.FRAGMENT_SHADER, fs));
  g.bindAttribLocation(p, 0, 'aPos');
  g.linkProgram(p);
  if (!g.getProgramParameter(p, g.LINK_STATUS) && !g.isContextLost()) {
    throw new Error('Program: ' + g.getProgramInfoLog(p));
  }
  const u = {};
  const n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS) || 0;
  for (let i = 0; i < n; i++) {
    const info = g.getActiveUniform(p, i);
    if (info) u[info.name] = g.getUniformLocation(p, info.name);
  }
  return { p, u };
}
function makeTex() {
  const tx = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tx);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
  return tx;
}
function fboPair(tex, fb, w, h) {
  if (!tex) tex = makeTex();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  if (!fb) fb = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { tex, fb };
}
function allocFbo() {
  const W = state.comp.w, H = state.comp.h;
  let r = fboPair(fboTex, fbo, W, H); fboTex = r.tex; fbo = r.fb;
  r = fboPair(compTex, compFbo, W, H); compTex = r.tex; compFbo = r.fb;
  for (const f of FEEDS.values()) { const q = fboPair(f.tex, f.fbo, W, H); f.tex = q.tex; f.fbo = q.fb; f.w = W; f.h = H; }
}
function glOpts() {
  return { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: true,
    preserveDrawingBuffer: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: false };
}
/* اختيار المحرك: السريع إن أمكن، وإلا المتوافق. يمكن فرض المتوافق من لوحة «التكوين» (يُطبّق بعد إعادة التشغيل) */
function initGL() {
  const opts = glOpts();
  if (!gl) {
    if (state.engine !== 'legacy' && typeof OffscreenCanvas === 'function' && typeof ImageBitmapRenderingContext === 'function') {
      try {
        const oc = new OffscreenCanvas(1280, 720);
        const g = oc.getContext('webgl2', opts);
        if (g && typeof oc.transferToImageBitmap === 'function') { glCanvas = oc; gl = g; glVersion = 2; ENGINE = 'fast'; }
      } catch (e) { gl = null; }
    }
    if (!gl) {
      glCanvas = document.createElement('canvas');
      glCanvas.width = 1920; glCanvas.height = 1080;
      gl = glCanvas.getContext('webgl2', opts);
      glVersion = gl ? 2 : 0;
      if (!gl) { gl = glCanvas.getContext('webgl', opts) || glCanvas.getContext('experimental-webgl', opts); glVersion = gl ? 1 : 0; }
      ENGINE = 'legacy';
    }
    if (!gl) return false;
    glCanvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); toast(t('gpuLost'), true); }, false);
    glCanvas.addEventListener('webglcontextrestored', () => { resetGLObjects(); setupGLObjects(); toast(t('gpuBack')); }, false);
  }
  setupGLObjects();
  return true;
}
function resetGLObjects() {
  prog1 = prog2 = progOut = quadBuf = outBuf = fbo = fboTex = compFbo = compTex = null;
  FEEDS.clear(); GEO.clear();
  for (const L of state.layers) for (const s of [L.tA, L.tB]) { s.tex = null; s.has = false; s.t = -1; }
}
function setupGLObjects() {
  prog1 = linkProgram(gl, VS, FS1);
  prog2 = linkProgram(gl, VS, FS2);
  progOut = linkProgram(gl, OVS, OFS);
  progOut.aUv = gl.getAttribLocation(progOut.p, 'aUv');
  quadBuf = gl.createBuffer();
  outBuf = gl.createBuffer();
  bindQuad();
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  state.maxTex = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096, (gl.getParameter(gl.MAX_VIEWPORT_DIMS) || [4096])[0] || 4096);
  for (const L of state.layers) { L.tA.tex = makeTex(); L.tB.tex = makeTex(); }
  allocFbo();
}
/* المربع الكامل للمرحلتين الأولى والثانية */
function bindQuad() {
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  if (!quadBuf._filled) { gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW); quadBuf._filled = true; }
  if (progOut && progOut.aUv >= 0) gl.disableVertexAttribArray(progOut.aUv);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
}
function gpuName() {
  let name = '';
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  } catch (e) { name = ''; }
  return String(name || '?');
}

/* ===================== الدقة والجودة ===================== */
function currentLevel() { return state.quality === 'auto' ? state.autoLevel : state.quality; }
function compTarget() {
  if (state.compMode === 'custom') return { w: state.compCustom.w, h: state.compCustom.h };
  if (state.compMode === 'auto') {
    const a = (typeof outputsAutoComp === 'function') ? outputsAutoComp() : null;
    return a || { w: 1920, h: 1080 };
  }
  const m = /^(\d+)x(\d+)$/.exec(state.compMode);
  return m ? { w: Number(m[1]), h: Number(m[2]) } : { w: 1920, h: 1080 };
}
function applyResolution() {
  const tg = compTarget();
  state.base = { w: clamp(Math.round(tg.w) || 1920, 64, 16384), h: clamp(Math.round(tg.h) || 1080, 64, 16384) };
  let w = state.base.w, h = state.base.h;
  const cap = QUALITY_CAP[currentLevel()];
  if (cap && w * h > cap) {
    const s = Math.sqrt(cap / (w * h));
    w = Math.round(w * s); h = Math.round(h * s);
  }
  const mx = state.maxTex || 8192;
  if (w > mx || h > mx) { const s = Math.min(mx / w, mx / h); w = Math.floor(w * s); h = Math.floor(h * s); }
  w = Math.max(16, w - (w % 2)); h = Math.max(16, h - (h % 2));
  $('#compRes').textContent = w + '×' + h;
  if (w === state.comp.w && h === state.comp.h && (ENGINE === 'fast' || (glCanvas.width === w && glCanvas.height === h))) return;
  state.comp.w = w; state.comp.h = h;
  if (ENGINE === 'legacy') { glCanvas.width = w; glCanvas.height = h; }
  if (gl && !gl.isContextLost()) allocFbo();
  sizePreview();
}

/* ===================== قياس المقطع ===================== */
function clipMatrix(slot, tf) {
  const W = state.comp.w, H = state.comp.h;
  const w = slot.w || W, h = slot.h || H;
  tf = tf || TF_DEFAULT;
  let sw, sh;
  if (tf.fit === 'stretch') { sw = W; sh = H; }
  else if (tf.fit === 'native') { sw = w; sh = h; }
  else {
    const s = tf.fit === 'fill' ? Math.max(W / w, H / h) : Math.min(W / w, H / h);
    sw = w * s; sh = h * s;
  }
  const k = Math.max(0.001, tf.scale);
  sw *= k; sh *= k;
  const cx = W / 2 + tf.x * W / 2, cy = H / 2 + tf.y * H / 2;
  const th = tf.rot * Math.PI / 180, c = Math.cos(th), s = Math.sin(th);
  return [
    [c * W / sw, s * H / sw, -(c * cx + s * cy) / sw + 0.5],
    [s * W / sh, -c * H / sh, (-s * cx + c * cy) / sh + 0.5]
  ];
}

/* ===================== الرسم ===================== */
function uploadSlot(slot) {
  const src = slot.src;
  if (!src || !slot.tex) return;
  if (src.tagName === 'IMG') {
    if (slot.has || !src.complete || !src.naturalWidth) return;
    gl.bindTexture(gl.TEXTURE_2D, slot.tex);
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      slot.has = true; slot.w = src.naturalWidth; slot.h = src.naturalHeight;
    } catch (e) { /* لم تجهز */ }
    return;
  }
  if (src.readyState < 2 || !src.videoWidth) return;
  const tm = src.currentTime;
  if (slot.has && tm === slot.t) return;
  gl.bindTexture(gl.TEXTURE_2D, slot.tex);
  try {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    slot.t = tm; slot.has = true; slot.w = src.videoWidth; slot.h = src.videoHeight;
  } catch (e) { /* إطار غير جاهز بعد */ }
}
function hexToRgb(h) {
  const n = parseInt(String(h).replace('#', ''), 16) || 0;
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}
function setBlend(mode) {
  gl.enable(gl.BLEND);
  if (mode === 1) gl.blendFunc(gl.ONE, gl.ONE);
  else if (mode === 2) gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR);
  else if (mode === 3) gl.blendFunc(gl.DST_COLOR, gl.ONE_MINUS_SRC_ALPHA);
  else gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
}

function drawLayer(L, now) {
  const P = L.params;
  let alpha = P.opacity;
  if (P.strobe > 0.005) {
    const hz = 1 + P.strobe * 14;
    if (((now / 1000) * hz) % 1 >= 0.5) alpha = 0;
  }
  if (alpha <= 0.001) return;

  if (L.cur) uploadSlot(L.tA);
  if (L.transOn && L.prev) uploadSlot(L.tB);
  const hasA = !!(L.cur && L.tA.has);
  const hasB = !!(L.transOn && L.prev && L.tB.has);
  if (!hasA && !hasB) return;

  const W = state.comp.w, H = state.comp.h, k = H / 1080;
  const blurPx = P.blur * P.blur * 26 * k;
  const pixPx = P.pixel > 0.005 ? Math.max(2, 2 + P.pixel * P.pixel * 90 * k) : 0;
  const mix = L.transOn ? clamp((now - L.transStart) / L.transDur, 0, 1) : 1;

  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.viewport(0, 0, W, H);
  gl.disable(gl.BLEND);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(prog1.p);
  const u1 = prog1.u;
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, L.tA.tex); gl.uniform1i(u1.uA, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, L.tB.tex); gl.uniform1i(u1.uB, 1);
  const ma = clipMatrix(L.tA, L.cur ? L.cur.tf : null);
  const mb = clipMatrix(L.tB, L.prev ? L.prev.tf : null);
  gl.uniform3f(u1.uMA0, ma[0][0], ma[0][1], ma[0][2]);
  gl.uniform3f(u1.uMA1, ma[1][0], ma[1][1], ma[1][2]);
  gl.uniform3f(u1.uMB0, mb[0][0], mb[0][1], mb[0][2]);
  gl.uniform3f(u1.uMB1, mb[1][0], mb[1][1], mb[1][2]);
  gl.uniform1f(u1.uHasA, hasA ? 1 : 0);
  gl.uniform1f(u1.uHasB, hasB ? 1 : 0);
  gl.uniform1f(u1.uMix, mix);
  gl.uniform1f(u1.uMode, L.transOn ? L.transMode : 0);
  gl.uniform2f(u1.uStep, blurPx > 0.05 ? blurPx / W : 0, 0);
  gl.uniform1f(u1.uPixel, pixPx);
  gl.uniform2f(u1.uRes, W, H);
  gl.uniform1f(u1.uMirror, P.mirror ? 1 : 0);
  gl.drawArrays(gl.TRIANGLES, 0, 6);

  gl.bindFramebuffer(gl.FRAMEBUFFER, compFbo);
  gl.viewport(0, 0, W, H);
  setBlend(P.blend | 0);
  gl.useProgram(prog2.p);
  const u2 = prog2.u;
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, fboTex); gl.uniform1i(u2.uT, 0);
  gl.uniform1f(u2.uStepY, blurPx > 0.05 ? blurPx / H : 0);
  gl.uniform1f(u2.uBright, P.bright);
  gl.uniform1f(u2.uContrast, P.contrast);
  gl.uniform1f(u2.uSat, P.sat);
  gl.uniform1f(u2.uHue, P.hue * Math.PI / 180);
  gl.uniform1f(u2.uTint, P.tint);
  const tc = hexToRgb(P.tintColor);
  gl.uniform3f(u2.uTintC, tc[0], tc[1], tc[2]);
  gl.uniform1f(u2.uInvert, P.invert ? 1 : 0);
  gl.uniform1f(u2.uAlpha, alpha);
  gl.uniform1f(u2.uMaster, state.master * state.blackFade);
  gl.drawArrays(gl.TRIANGLES, 0, 6);
  // الطبقة وحدها لشاشة اختارتها مصدرًا (v6)
  const feed = FEEDS.get(L.id);
  if (feed && feed.used) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, feed.fbo);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
}

/* الطبقات المطلوبة وحدها: تُحجز لها مساحة فقط إن اختارتها شاشة تعمل */
function syncFeeds(ids) {
  for (const [id, f] of FEEDS) {
    f.used = ids.has(id) && !!layerById(id);
    if (!f.used && performance.now() - (f.lastUse || 0) > 10000) {
      gl.deleteTexture(f.tex); gl.deleteFramebuffer(f.fbo); FEEDS.delete(id);
    }
  }
  for (const id of ids) {
    if (!layerById(id)) continue;
    let f = FEEDS.get(id);
    if (!f) {
      const q = fboPair(null, null, state.comp.w, state.comp.h);
      f = { tex: q.tex, fbo: q.fb, w: state.comp.w, h: state.comp.h, used: true };
      FEEDS.set(id, f);
    }
    f.used = true; f.lastUse = performance.now();
  }
  for (const f of FEEDS.values()) {
    if (!f.used) continue;
    gl.bindFramebuffer(gl.FRAMEBUFFER, f.fbo);
    gl.viewport(0, 0, f.w, f.h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
  }
}
function feedTex(id) { const f = id && id !== 'comp' ? FEEDS.get(id) : null; return f && f.used ? f.tex : compTex; }

let lastNow = 0;
let renderSeq = 0;
function renderFrame(now) {
  renderSeq++;
  const dt = lastNow ? Math.min(0.1, (now - lastNow) / 1000) : 0;
  lastNow = now;
  state.blackFade = clamp(state.blackFade + (state.blackout ? -dt * 3 : dt * 3), 0, 1);

  for (const L of state.layers) {
    if (L.pending) {
      const p = L.pending;
      const pm = mediaOf(p);
      const ready = p.type === 'image' ? (p.img.complete && p.img.naturalWidth > 0) : (pm.readyState >= 2 && !pm.seeking);
      if (ready) activate(L, p, false, now);
      else if (now - L.pendingSince > 10000) {
        toast(t('loadTimeout', { name: p.name }), true);
        if (p !== L.cur && p !== L.prev) pauseClip(p);
        L.pending = null; refreshRow(L);
      }
    }
    if (L.transOn && now - L.transStart >= L.transDur) endTransition(L);
    enforceTrim(L, L.cur);
    // قائمة التشغيل للصور
    if (L.cur && L.cur.type === 'image' && L.params.playMode !== 'loop' && !L.pending && now - L.curSince >= imgHold(L.cur) * 1000) {
      advanceLayer(L);
    }
  }

  applyVolumes(now);
  if (!gl || gl.isContextLost()) return;
  bindQuad();
  gl.disable(gl.BLEND);
  syncFeeds(typeof outputsFeedIds === 'function' ? outputsFeedIds() : new Set());
  gl.bindFramebuffer(gl.FRAMEBUFFER, compFbo);
  gl.viewport(0, 0, state.comp.w, state.comp.h);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  for (const L of state.layers) drawLayer(L, now);

  if (ENGINE === 'fast') {
    outputsPresent();          // المعاينة وكل الشاشات من السياق نفسه
  } else {
    blitComp();
    blitPreview();
    outputsRender();
  }
  updateProgress();
}

/* ===================== الصوت ===================== */
function setVol(m, v) {
  if (!m) return;
  v = clamp(v, 0, 1);
  if (Math.abs(m.volume - v) > 0.002) m.volume = v;
}
function applyVolumes(now) {
  const g = state.muteAll ? 0 : state.masterVol;
  for (const L of state.layers) {
    const P = L.params;
    const lv = P.mute ? 0 : P.volume * g;
    const fade = L.transOn && P.audioFade ? clamp((now - L.transStart) / L.transDur, 0, 1) : 1;
    for (const c of L.clips) {
      const m = mediaOf(c);
      if (!m) continue;
      let v = 0;
      if (c === L.cur) v = lv * fade;
      else if (c === L.prev && L.transOn) v = P.audioFade ? lv * (1 - fade) : 0;
      setVol(m, v);
    }
  }
}
function applySink(m) {
  if (!m || typeof m.setSinkId !== 'function') return;
  const id = state.audioSink || '';
  if (m.sinkId === id) return;
  m.setSinkId(id).catch(() => { /* الجهاز غير متاح */ });
}
async function fillAudioOutputs() {
  const sel = $('#audioOutSel');
  if (!sel) return;
  let outs = [];
  try {
    const devs = await navigator.mediaDevices.enumerateDevices();
    outs = devs.filter((d) => d.kind === 'audiooutput' && d.deviceId !== 'default' && d.deviceId !== 'communications');
  } catch (e) { outs = []; }
  sel.innerHTML = '';
  const o0 = document.createElement('option'); o0.value = ''; o0.textContent = t('audioDefault'); sel.appendChild(o0);
  outs.forEach((d, i) => {
    const o = document.createElement('option');
    o.value = d.deviceId; o.textContent = d.label || (t('audioDevice') + ' ' + (i + 1));
    sel.appendChild(o);
  });
  if (state.audioSink && !outs.some((d) => d.deviceId === state.audioSink)) state.audioSink = '';
  sel.value = state.audioSink;
}
function setAudioSink(id) {
  state.audioSink = id || '';
  for (const L of state.layers) for (const c of L.clips) applySink(mediaOf(c));
  saveSoon();
}
function setMasterVol(v) {
  state.masterVol = clamp(v, 0, 1);
  const ms = $('#masterVolSl');
  ms.value = state.masterVol;
  ms.parentElement.style.setProperty('--p', (state.masterVol * 100) + '%');
  $('#masterVolVal').textContent = Math.round(state.masterVol * 100) + '%';
  saveSoon();
}
function toggleMuteAll() { state.muteAll = !state.muteAll; paintMuteAll(); }
function paintMuteAll() {
  const b = $('#btnMuteAll');
  b.classList.toggle('on', state.muteAll);
  b.textContent = state.muteAll ? t('unmuteAll') : t('muteAll');
}

/* ===================== المعاينة ===================== */
const prevCanvas = $('#preview');
let prevCtx = null;          // 2d (المتوافق) أو bitmaprenderer (السريع)، يُنشأ عند أول استعمال
/* المعاينة: صندوق ثابت، والصورة داخله بنسبة الشاشة الكاملة (حتى 9600×1080 تبقى ظاهرة) */
function sizePreview() {
  const wrap = prevCanvas.parentElement;
  const bw = wrap.clientWidth || 360, bh = wrap.clientHeight || 200;
  const ar = state.comp.w / state.comp.h;
  let cw = bw, ch = bw / ar;
  if (ch > bh) { ch = bh; cw = bh * ar; }
  prevCanvas.style.width = Math.max(2, Math.floor(cw)) + 'px';
  prevCanvas.style.height = Math.max(2, Math.floor(ch)) + 'px';
  const dpr = window.devicePixelRatio || 1;
  const pw = Math.max(2, Math.round(cw * dpr)), ph = Math.max(2, Math.round(ch * dpr));
  state.prevPx = { w: pw, h: ph };
  if (ENGINE !== 'fast') { prevCanvas.width = pw; prevCanvas.height = ph; }
}
function blitPreview() {
  if (!prevCtx) prevCtx = prevCanvas.getContext('2d', { alpha: false });
  prevCtx.drawImage(glCanvas, 0, 0, prevCanvas.width, prevCanvas.height);
}
/* المحرك المتوافق: نسخ الصورة الكاملة إلى اللوحة الظاهرة */
function blitComp() {
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, state.comp.w, state.comp.h);
  gl.disable(gl.BLEND);
  drawOutQuad(compTex, FULL_SLICE, state.comp.w, state.comp.h, false);
  bindQuad();
}
/* صورة الشاشة الكاملة كما تظهر الآن (للمحرّر المتقدم وللهاتف) */
function compImage() { return compSnapshot(960) || (ENGINE === 'fast' ? prevCanvas : glCanvas); }

/* ===================== حلقة العرض ===================== */
let loopToken = 0, lastFrameAt = 0, lastRenderAt = 0, frames = 0, fpsT = 0, lowFps = 0;
/* قياس الأداء للمراقبة: الإطارات في الثانية، والإطارات الضائعة (تأخر الرسم عن موعده) */
const PERF = { fps: 0, dropped: 0, drops: [], prev: 0, frameMs: 1000 / 60 };
const PACE = { vs: 1000 / 60, n: 1, prev: 0, slow: 0 };  // v7: تزامن مع تحديث الشاشة
function noteFrame(now) {
  const dt = PERF.prev ? now - PERF.prev : 0;
  PERF.prev = now;
  if (!dt || dt > 1000 || document.hidden) return; // بعد توقف أو تصغير النافذة: ليس إطارًا ضائعًا
  // v7: الموعد المتوقع = عدد تحديثات الشاشة بين إطارين × مدة التحديث، لا متوسط متقلب
  PERF.frameMs = Math.max(4, PACE.n * PACE.vs);
  const lost = Math.round(dt / PERF.frameMs) - 1;
  if (lost >= 2) { PERF.dropped += lost; PERF.drops.push([now, lost]); }
}
function perfRecentDrops(ms) {
  const t = performance.now();
  while (PERF.drops.length && t - PERF.drops[0][0] > 60000) PERF.drops.shift();
  let n = 0; for (const d of PERF.drops) if (t - d[0] <= ms) n += d[1];
  return n;
}
function schedule() {
  const tok = ++loopToken;
  const w = (typeof outputsTimingWindow === 'function' && outputsTimingWindow()) || window;
  // v10: إن لم تُرسل نافذة التوقيت إطارًا (نافذة مغطاة أو على شاشة نائمة) نكمل بمؤقت، فلا تتجمد الصورة
  let fired = false;
  const run = () => {
    if (fired) return; fired = true;
    if (tok !== loopToken) return;
    const now = performance.now();
    lastFrameAt = now;
    // v7: نقيس مدة تحديث الشاشة، ونرسم كل N تحديثات بالضبط (240Hz وحد 60 = كل 4).
    // الطريقة القديمة (بالوقت) كانت تعطي فواصل غير متساوية = ارتجاف خفيف.
    if (PACE.prev) {
      const d = now - PACE.prev;
      if (d > 2 && d < PACE.vs * 1.45) { PACE.vs = PACE.vs * 0.9 + d * 0.1; PACE.slow = 0; }
      else if (d >= PACE.vs * 1.45 && d < 45 && ++PACE.slow > 40) { PACE.vs = d; PACE.slow = 0; }
    }
    PACE.prev = now;
    PACE.n = state.fpsCap > 0 ? Math.max(1, Math.round((1000 / PACE.vs) / state.fpsCap)) : 1;
    // نرسم حين يحين الموعد (N تحديثات). إن كان الجهاز أبطأ من الحد نرسم فورًا، فلا يخسر إطارات أبدًا
    if (now - lastRenderAt < PACE.n * PACE.vs - PACE.vs * 0.5) { schedule(); return; }
    // v8: حدّ زمني صارم أيضًا، فلا يتجاوز العدد الحدَّ المختار مهما كان تحديث الشاشة
    if (state.fpsCap > 0 && now - lastRenderAt < 1000 / state.fpsCap - 1.5) { schedule(); return; }
    lastRenderAt = now;
    noteFrame(now);
    try { renderFrame(now); } catch (e) { console.error(e); }
    countFps(now);
    schedule();
  };
  try { w.requestAnimationFrame(run); } catch (e) { window.requestAnimationFrame(run); }
  setTimeout(run, 50);
}
function countFps(now) {
  frames++;
  if (!fpsT) fpsT = now;
  if (now - fpsT >= 1000) {
    const fps = Math.round(frames * 1000 / (now - fpsT));
    $('#fps').textContent = fps;
    PERF.fps = fps;
    frames = 0; fpsT = now;
    const busy = state.layers.some((L) => L.cur);
    if (state.quality === 'auto' && state.autoLevel !== 'light' && busy && fps < 40) {
      if (++lowFps >= 3) {
        state.autoLevel = state.autoLevel === 'high' ? 'balanced' : 'light';
        lowFps = 0;
        applyResolution();
        toast(t('autoLowered'));
      }
    } else lowFps = 0;
  }
}
setInterval(() => {
  if (typeof outputsWatch === 'function') outputsWatch();
  if (performance.now() - lastFrameAt > 300) schedule();
}, 250);

/* ===================== تشغيل المقاطع ===================== */
function mediaOf(clip) { return clip ? (clip.video || clip.audio || null) : null; }
function pauseClip(clip) { const m = mediaOf(clip); if (m) m.pause(); }
function playSafe(clip) {
  const m = mediaOf(clip);
  if (!m) return;
  applySink(m);
  const p = m.play();
  if (p && p.catch) p.catch((e) => { if (e && e.name === 'NotSupportedError') onClipError(clip); });
}
function applyLoopFlag(L, clip) {
  const m = mediaOf(clip);
  // مع القص نعيد التشغيل بأنفسنا من نقطة البداية، فلا نستخدم التكرار الداخلي
  if (m) m.loop = L.params.playMode === 'loop' && !hasTrim(clip);
}

/* ===================== التوقيت والقص ===================== */
function clipDur(clip) {
  const m = mediaOf(clip);
  const d = m && isFinite(m.duration) ? m.duration : (clip && clip.dur) || 0;
  return d > 0 ? d : 0;
}
function hasTrim(clip) { return !!clip && clip.type !== 'image' && ((clip.inT || 0) > 0.001 || (clip.outT || 0) > 0.001); }
function clipIn(clip) { const d = clipDur(clip); return clamp(clip.inT || 0, 0, d > 0 ? Math.max(0, d - 0.1) : 1e9); }
function clipOut(clip) {
  const d = clipDur(clip);
  const o = clip.outT || 0;
  if (o > 0.001) return d > 0 ? clamp(o, clipIn(clip) + 0.1, d) : o;
  return d;
}
function clipLen(clip) {
  if (!clip) return 0;
  if (clip.type === 'image') return clip.L && clip.L.params.playMode !== 'loop' ? imgHold(clip) : 0;
  return Math.max(0, clipOut(clip) - clipIn(clip));
}
function clipPos(clip) {
  if (!clip) return 0;
  const L = clip.L;
  if (clip.type === 'image') return L && L.cur === clip ? (performance.now() - L.curSince) / 1000 : 0;
  const m = mediaOf(clip);
  return m ? Math.max(0, m.currentTime - clipIn(clip)) : 0;
}
function fmtTime(sec, signed) {
  if (!isFinite(sec) || sec < 0) sec = 0;
  const s = Math.floor(sec + (signed ? 0.999 : 0));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  const body = (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(r).padStart(2, '0');
  return (signed ? '-' : '') + body;
}
function seekClip(clip, tm) {
  const m = mediaOf(clip);
  if (!m) return;
  try {
    if (typeof m.fastSeek === 'function' && Math.abs(m.currentTime - tm) > 2) m.fastSeek(tm);
    else m.currentTime = tm;
  } catch (e) { /* لم يجهز بعد */ }
}
// تُستدعى في كل إطار: تطبيق نقطة النهاية ونقطة البداية على المقطع المعروض
function enforceTrim(L, clip) {
  if (!clip || clip.type === 'image' || !hasTrim(clip)) return;
  const m = mediaOf(clip);
  if (!m || m.seeking || m.readyState < 1) return;
  const tin = clipIn(clip), tout = clipOut(clip);
  if (tout > 0 && m.currentTime >= tout - 0.04) {
    if (L.cur !== clip) { m.pause(); return; }
    if (L.params.playMode === 'loop') { seekClip(clip, tin); if (m.paused) playSafe(clip); }
    else if (!clip._ending) { clip._ending = true; m.pause(); advanceLayer(L); }
  } else if (m.currentTime < tin - 0.3) {
    seekClip(clip, tin);
  }
}
function trigger(L, clip) {
  if (!clip) return;
  if (clip.error) { toast(t('cantPlay', { name: clip.name }), true); return; }
  if (clip.converting) { toast(clip.convTxt || t('convQueued')); return; }
  const m = mediaOf(clip);
  if (m) {
    m.playbackRate = L.params.speed;
    applyLoopFlag(L, clip);
  }
  if (L.pending && L.pending !== clip && L.pending !== L.cur && L.pending !== L.prev) pauseClip(L.pending);
  clip._ending = false;
  if (m) seekClip(clip, clipIn(clip));
  playSafe(clip);
  if (clip === L.cur) { L.pending = null; L.curSince = performance.now(); flashCell(L, clip.col); refreshRow(L); return; }
  L.pending = clip;
  L.pendingSince = performance.now();
  refreshRow(L);
}
function activate(L, clip, forceCut, now) {
  now = now || performance.now();
  const oldCur = L.cur, oldPrev = L.prev;
  if (clip === oldCur) { L.pending = null; refreshRow(L); return; }
  const tmp = L.tA; L.tA = L.tB; L.tB = tmp;
  L.tA.src = clip ? (clip.video || clip.img || null) : null; L.tA.t = -1; L.tA.has = false;
  L.cur = clip;
  L.curSince = now;
  if (L.pending === clip) L.pending = null;
  const P = L.params;
  const useTrans = !forceCut && P.transMode > 0 && P.transDur > 0.02;
  if (useTrans) {
    L.prev = oldCur; L.transOn = true; L.transStart = now; L.transDur = P.transDur * 1000; L.transMode = P.transMode;
  } else {
    L.prev = null; L.transOn = false;
    if (oldCur && oldCur !== clip) pauseClip(oldCur);
  }
  if (oldPrev && oldPrev !== clip && oldPrev !== L.prev) pauseClip(oldPrev);
  if (clip) flashCell(L, clip.col);
  refreshRow(L);
}
function endTransition(L) {
  if (L.prev && L.prev !== L.cur && L.prev !== L.pending) pauseClip(L.prev);
  L.prev = null; L.transOn = false;
  L.tB.src = null; L.tB.has = false;
  refreshRow(L);
}
function stopLayer(L) {
  if (L.pending && L.pending !== L.cur && L.pending !== L.prev) pauseClip(L.pending);
  L.pending = null;
  if (L.cur) activate(L, null, false);
  refreshRow(L);
}
function playableClips(L) { return L.clips.filter((c) => c && !c.error); }
// v9: مدة الصورة الخاصة بها (إن حُددت) وإلا مدة الطبقة
function imgHold(clip) { return clip && clip.hold > 0 ? clip.hold : (clip && clip.L ? clip.L.params.imgDur : 5); }
// v9: المقاطع التي تدخل القائمة (المستثنى يعمل باليد فقط)
function listClips(L) { return playableClips(L).filter((c) => !c.skip); }
function advanceLayer(L) {
  const list = listClips(L);
  if (!list.length) { if (L.cur && L.cur.type !== 'image') { seekClip(L.cur, clipIn(L.cur)); playSafe(L.cur); L.cur._ending = false; } return; }
  let next;
  if (L.params.playMode === 'random' && list.length > 1) {
    const others = list.filter((c) => c !== L.cur);
    next = others[Math.floor(Math.random() * others.length)];
  } else {
    const curCol = L.cur ? L.cur.col : -1;
    next = list.find((c) => c.col > curCol) || list[0];
  }
  trigger(L, next);
}
function playAllFromStart(L) {
  const list = listClips(L);
  if (!list.length) { toast(t('noClipsInLayer'), true); return; }
  if (L.params.playMode === 'loop') { L.params.playMode = 'next'; for (const c of list) applyLoopFlag(L, c); paintInspectorExtras(); saveSoon(); }
  trigger(L, list[0]);
}
function onClipEnded(clip) {
  const L = clip.L;
  if (L.cur !== clip) return;
  if (L.params.playMode === 'loop') { seekClip(clip, clipIn(clip)); playSafe(clip); return; }
  if (!clip._ending) { clip._ending = true; advanceLayer(L); }
}
function onClipError(clip) {
  if (clip.error || clip.converting) return;
  if (clip.type === 'video' && clip.file && !clip.convTried && typeof convertClip === 'function') {
    clip.convTried = true;
    const L0 = clip.L;
    if (L0.pending === clip) L0.pending = null;
    if (L0.cur === clip) activate(L0, null, true);
    if (L0.prev === clip) { L0.prev = null; L0.transOn = false; L0.tB.src = null; L0.tB.has = false; }
    convertClip(clip);
    return;
  }
  clip.error = true;
  const L = clip.L;
  toast(t('cantPlay', { name: clip.name }), true);
  if (L.pending === clip) L.pending = null;
  if (L.cur === clip) activate(L, null, true);
  if (L.prev === clip) { L.prev = null; L.transOn = false; L.tB.src = null; L.tB.has = false; }
  renderCell(L, clip.col);
  refreshRow(L);
}

/* ===================== إدارة الملفات ===================== */
const VIDEO_EXT = /\.(mp4|m4v|mov|webm|mkv|ogv|avi|wmv|mpg|mpeg)$/i;
const AUDIO_EXT = /\.(mp3|wav|m4a|aac|flac|ogg|oga|opus|wma)$/i;
const IMAGE_EXT = /\.(png|jpe?g|gif|webp|bmp|svg|avif)$/i;
function mediaType(f) {
  if (!f) return null;
  if ((f.type && f.type.startsWith('audio/')) || AUDIO_EXT.test(f.name || '')) return 'audio';
  if ((f.type && f.type.startsWith('video/')) || VIDEO_EXT.test(f.name || '')) return 'video';
  if ((f.type && f.type.startsWith('image/')) || IMAGE_EXT.test(f.name || '')) return 'image';
  return null;
}
function addFiles(fileList, layerIdx, startCol) {
  const all = Array.from(fileList || []);
  const files = all.filter((f) => mediaType(f));
  if (!files.length) { if (all.length) toast(t('notMedia'), true); return 0; }
  const slots = [];
  const push = (li, ci) => { if (!state.layers[li].clips[ci] && !slots.some((s) => s[0] === li && s[1] === ci)) slots.push([li, ci]); };
  if (layerIdx != null && state.layers[layerIdx]) {
    for (let c = startCol || 0; c < COLS; c++) push(layerIdx, c);
    for (let c = 0; c < COLS; c++) push(layerIdx, c);
  }
  // v8: عند الإسقاط على طبقة تبقى المقاطع فيها (تُضاف أعمدة) ولا تنتقل إلى طبقات أخرى
  // v9: زر «إضافة» أو الإسقاط خارج الخلايا: تُضاف بعد آخر مقطع في الطبقة المحددة (ولا تملأ فراغات طبقات أخرى)
  else {
    const li = state.layers[state.selected] ? state.selected : 0;
    let last = -1; state.layers[li].clips.forEach((c, i) => { if (c) last = i; });
    layerIdx = li;
    for (let c = last + 1; c < COLS; c++) push(li, c);
  }
  // v8: لا حدّ لعدد المقاطع: نضيف أعمدة جديدة عند الحاجة
  if (slots.length < files.length && COLS < MAX_COLS) {
    const li = layerIdx != null && state.layers[layerIdx] ? layerIdx : 0;
    const from = COLS;
    setCols(Math.min(MAX_COLS, COLS + files.length - slots.length));
    for (let c = from; c < COLS; c++) push(li, c);
  }
  let added = 0;
  for (const f of files) {
    const s = slots.shift();
    if (!s) break;
    createClip(f, state.layers[s[0]], s[1]);
    added++;
  }
  if (added < files.length) toast(t('gridFull', { n: files.length - added }), true);
  else toast(t('added', { n: added }));
  return added;
}
/* مكتبة الوسائط: كل ملف أُضيف إلى البرنامج في هذه الجلسة (للتشغيل والإضافة من الهاتف).
   لا تتيح تصفح ملفات الحاسوب: الهاتف يرى فقط ما أضافه المستخدم بنفسه. */
const LIB = { list: [], uid: 1 };
function libEntry(file) {
  let e = LIB.list.find((x) => x.file === file || (x.name === file.name && x.size === file.size && x.mod === file.lastModified));
  if (!e) {
    e = { id: 'm' + (LIB.uid++), file, name: file.name || 'clip', size: file.size || 0, mod: file.lastModified || 0, type: mediaType(file), thumb: null, dur: 0, at: Date.now() };
    LIB.list.push(e);
  }
  return e;
}
function libById(id) { return LIB.list.find((x) => x.id === id) || null; }
function createClip(file, L, col) {
  const type = mediaType(file);
  const lib = libEntry(file);
  const url = file.__url || (typeof convUrlFor === 'function' && convUrlFor(file)) || URL.createObjectURL(file); // v9: __url = ملف المشروع المحفوظ
  const clip = { uid: state.clipUid++, type, name: file.name || 'clip', url, video: null, audio: null, img: null, thumb: null, error: false, L, col, tf: Object.assign({}, TF_DEFAULT), inT: 0, outT: 0, dur: 0, file, lib: lib.id };
  const onMeta = (m) => {
    clip.dur = isFinite(m.duration) ? m.duration : 0;
    if (clip.dur) lib.dur = clip.dur;
    if (clip.L.clips[clip.col] === clip) paintCellTime(clip.L, clip.col);
    if (state.preview.clip === clip) paintClipTab();
  };
  if (type === 'image') {
    const im = new Image();
    im.decoding = 'async';
    im.addEventListener('error', () => onClipError(clip));
    im.addEventListener('load', () => {
      if (L.clips[col] !== clip) return;
      clip.thumb = makeImgThumb(im);
      renderCell(L, col);
    });
    im.src = url;
    clip.img = im;
  } else if (type === 'audio') {
    const a = document.createElement('audio');
    a.preload = 'auto';
    a.loop = L.params.playMode === 'loop';
    a.volume = 0;
    a.addEventListener('error', () => onClipError(clip));
    a.addEventListener('ended', () => onClipEnded(clip));
    a.addEventListener('loadedmetadata', () => onMeta(a));
    a.src = url;
    clip.audio = a;
    clip.thumb = makeAudioThumb(clip.name);
  } else {
    const v = document.createElement('video');
    v.muted = false; v.defaultMuted = false; v.volume = 0; v.loop = L.params.playMode === 'loop'; v.playsInline = true; v.preload = 'auto';
    v.disablePictureInPicture = true;
    v.addEventListener('error', () => onClipError(clip));
    v.addEventListener('ended', () => onClipEnded(clip));
    v.addEventListener('loadedmetadata', () => { onMeta(v); if (!v.videoWidth) onClipError(clip); }); // v7: صوت فقط = ترميز صورة غير مدعوم
    v.src = url;
    clip.video = v;
    makeThumb(url).then((data) => {
      if (L.clips[col] !== clip) return;
      clip.thumb = data;
      renderCell(L, col);
    });
  }
  L.clips[col] = clip;
  renderCell(L, col);
}
function makeAudioThumb(name) {
  try {
    const c = document.createElement('canvas'); c.width = 224; c.height = 140;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 224, 140);
    g.addColorStop(0, '#1a2440'); g.addColorStop(1, '#3a1a4a');
    x.fillStyle = g; x.fillRect(0, 0, 224, 140);
    let seed = 0; for (const ch of String(name)) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    x.fillStyle = 'rgba(62,224,255,0.85)';
    for (let i = 0; i < 28; i++) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      const h = 12 + (seed % 70);
      x.fillRect(14 + i * 7, 70 - h / 2, 4, h);
    }
    x.fillStyle = '#ffffff'; x.font = 'bold 34px sans-serif'; x.textAlign = 'center';
    x.fillText('\u266B', 112, 128);
    return c.toDataURL('image/jpeg', 0.82);
  } catch (e) { return null; }
}
function makeImgThumb(im) {
  try {
    const c = document.createElement('canvas'); c.width = 224; c.height = 140;
    const x = c.getContext('2d');
    const vw = im.naturalWidth || 16, vh = im.naturalHeight || 9;
    const s = Math.max(c.width / vw, c.height / vh);
    x.drawImage(im, (c.width - vw * s) / 2, (c.height - vh * s) / 2, vw * s, vh * s);
    return c.toDataURL('image/jpeg', 0.82);
  } catch (e) { return null; }
}
function makeThumb(url) {
  return new Promise((resolve) => {
    const v = document.createElement('video');
    v.muted = true; v.preload = 'auto';
    let done = false;
    const finish = (d) => {
      if (done) return; done = true;
      clearTimeout(timer);
      v.removeAttribute('src'); try { v.load(); } catch (e) { /* لا شيء */ }
      resolve(d);
    };
    const grab = () => {
      try {
        const c = document.createElement('canvas'); c.width = 224; c.height = 140;
        const x = c.getContext('2d');
        const vw = v.videoWidth || 16, vh = v.videoHeight || 9;
        const s = Math.max(c.width / vw, c.height / vh);
        x.drawImage(v, (c.width - vw * s) / 2, (c.height - vh * s) / 2, vw * s, vh * s);
        finish(c.toDataURL('image/jpeg', 0.82));
      } catch (e) { finish(null); }
    };
    const timer = setTimeout(() => finish(null), 10000);
    v.addEventListener('loadeddata', () => {
      const tm = Math.min(1, (v.duration || 0) / 3);
      if (tm > 0.05 && isFinite(tm)) { try { v.currentTime = tm; } catch (e) { grab(); } } else grab();
    });
    v.addEventListener('seeked', grab);
    v.addEventListener('error', () => finish(null));
    v.src = url;
  });
}
function removeClip(L, col, silent) {
  const c = L.clips[col];
  if (!c) return;
  if (L.pending === c) L.pending = null;
  if (L.cur === c) activate(L, null, true);
  if (L.prev === c) { L.prev = null; L.transOn = false; }
  const src = c.video || c.img;
  if (src && L.tA.src === src) { L.tA.src = null; L.tA.has = false; }
  if (src && L.tB.src === src) { L.tB.src = null; L.tB.has = false; }
  const m = mediaOf(c);
  if (m) {
    m.pause();
    m.removeAttribute('src');
    try { m.load(); } catch (e) { /* لا شيء */ }
  }
  if (c.img) c.img.removeAttribute('src');
  if (typeof previewForget === 'function') previewForget(c);
  URL.revokeObjectURL(c.url);
  L.clips[col] = null;
  state.selClips = state.selClips.filter((x) => x !== c);
  if (!silent) { renderCell(L, col); refreshRow(L); paintClipTab(); }
}

/* ===================== الشبكة ===================== */
const fileInput = $('#fileInput');
let pickTarget = null;
fileInput.addEventListener('change', () => {
  const tg = pickTarget; pickTarget = null;
  if (fileInput.files && fileInput.files.length) {
    if (tg) addFiles(fileInput.files, tg[0], tg[1]); else addFiles(fileInput.files, null, 0);
  }
  fileInput.value = '';
});
function pickFiles(target) { pickTarget = target; fileInput.click(); }

function buildGrid() {
  const grid = $('#grid');
  grid.innerHTML = '';
  grid.appendChild(buildColbar());
  for (let li = state.layers.length - 1; li >= 0; li--) {
    const L = state.layers[li];
    const row = document.createElement('div');
    row.className = 'row';
    row.style.setProperty('--c', L.color);
    row.innerHTML =
      '<div class="lhead">' +
        '<div class="lh-top"><span class="lh-name"></span>' +
        '<button class="lh-btn lh-play" data-map="layer:' + L.id + ':playall"><i class="tri"></i></button>' +
        '<button class="lh-btn lh-stop" data-map="layer:' + L.id + ':stop"><i class="sq"></i></button>' +
        '<button class="lh-btn lh-mute" data-map="layer:' + L.id + ':mute"><i class="spk"></i></button>' +
        '<button class="lh-btn lh-del"><i class="x"></i></button></div>' +
        '<div class="lh-state"></div>' +
        '<div class="lh-time"><span class="lt-pos"></span><span class="lt-bar"><i></i></span><span class="lt-rem"></span></div>' +
        '<div class="sl" data-k="opacity" data-map="layer:' + L.id + ':opacity"><span></span><input type="range" min="0" max="1" step="0.001"><b></b></div>' +
      '</div><div class="cells"></div>';
    $('.lh-name', row).textContent = t('layerN', { n: li + 1 });
    $('.sl span', row).textContent = t('opacity');
    $('.lh-play', row).title = t('playAll');
    $('.lh-stop', row).title = t('stopLayer');
    $('.lh-del', row).title = t('removeLayer');
    $('.lh-mute', row).title = t('muteLayer');
    $('.lh-mute', row).classList.toggle('on', !!L.params.mute);
    $('.lh-mute', row).addEventListener('click', (e) => { e.stopPropagation(); if (isLearning()) return; L.params.mute = !L.params.mute; paintLayerMute(L); saveSoon(); });
    const head = $('.lhead', row);
    head.addEventListener('contextmenu', (e) => { e.preventDefault(); if (isLearning()) return; layerMenu(e, L); });
    head.addEventListener('click', (e) => {
      if (document.body.classList.contains('learning')) return;
      if (!e.target.closest('.sl') && !e.target.closest('.lh-btn')) selectLayer(layerIndex(L));
    });
    $('.lh-stop', row).addEventListener('click', (e) => { e.stopPropagation(); if (isLearning()) return; stopLayer(L); });
    $('.lh-play', row).addEventListener('click', (e) => { e.stopPropagation(); if (isLearning()) return; playAllFromStart(L); });
    $('.lh-del', row).addEventListener('click', (e) => { e.stopPropagation(); if (isLearning()) return; removeLayer(L); });
    bindSlider($('.sl', row), () => L, 'opacity');
    const cells = $('.cells', row);
    for (let c = 0; c < COLS; c++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.map = 'cell:' + L.id + ':' + c;
      cell.addEventListener('click', (e) => {
        if (isLearning()) return;
        const clip = L.clips[c];
        if (!clip) { pickFiles([layerIndex(L), c]); return; }
        if (e.ctrlKey || e.metaKey) { toggleSelClip(clip); return; }
        // الضغط على اسم المقطع: معاينة فقط دون إرساله للعرض
        if (e.target.closest('.cname') || e.target.closest('.peek')) { selectClips([clip]); showTab('clip'); previewClip(clip); return; }
        if (e.shiftKey) { selectClips([clip], true); return; }
        selectClips([clip]);
        trigger(L, clip);
      });
      cell.addEventListener('contextmenu', (e) => { e.preventDefault(); if (isLearning()) return; cellMenu(e, L, c); });
      cell.addEventListener('dragenter', (e) => { e.preventDefault(); cell.classList.add('dragover'); });
      cell.addEventListener('dragover', (e) => { e.preventDefault(); e.dataTransfer.dropEffect = (typeof cellDragKind === 'function' && cellDragKind(e)) || 'copy'; });
      cell.draggable = true;
      cell.addEventListener('dragstart', (e) => { if (typeof cellDragStart === 'function') cellDragStart(e, L, c); else e.preventDefault(); });
      cell.addEventListener('dragend', () => { if (typeof cellDragEnd === 'function') cellDragEnd(); });
      cell.addEventListener('dragleave', () => cell.classList.remove('dragover'));
      cell.addEventListener('drop', (e) => {
        e.preventDefault(); e.stopPropagation(); cell.classList.remove('dragover');
        if (typeof cellDropClip === 'function' && cellDropClip(e, L, c)) return;
        if (e.dataTransfer && e.dataTransfer.files.length) addFiles(e.dataTransfer.files, layerIndex(L), c);
      });
      cells.appendChild(cell);
    }
    L.el = { row, head, state: $('.lh-state', row), cells: $$('.cell', row), opacity: $('.sl', row),
      tPos: $('.lt-pos', row), tRem: $('.lt-rem', row), tBar: $('.lt-bar i', row), time: $('.lh-time', row) };
    grid.appendChild(row);
    for (let c = 0; c < COLS; c++) renderCell(L, c);
    refreshRow(L);
  }
  const addRow = document.createElement('button');
  addRow.className = 'add-layer-row';
  addRow.textContent = '+ ' + t('addLayer');
  addRow.addEventListener('click', () => addLayer());
  grid.appendChild(addRow);
  if (typeof controlRefreshBadges === 'function') controlRefreshBadges();
}
function renderCell(L, c) {
  if (!L.el) return;
  const cell = L.el.cells[c];
  const clip = L.clips[c];
  const badge = cell.querySelector('.map-badge');
  cell.className = 'cell';
  cell.innerHTML = '';
  cell.style.backgroundImage = '';
  cell.title = '';
  if (!clip) { cell.innerHTML = '<span class="plus">+</span>'; if (badge) cell.appendChild(badge); return; }
  cell.classList.add('loaded');
  if (clip.thumb) cell.style.backgroundImage = 'url("' + clip.thumb + '")';
  if (clip.error) cell.classList.add('err');
  if (L.cur === clip) cell.classList.add('playing');
  if (L.pending === clip) cell.classList.add('pending');
  if (state.selClips.includes(clip)) cell.classList.add('selected');
  cell.title = clip.name;
  if (clip.type !== 'video') { const ic = document.createElement('span'); ic.className = 'kind' + (clip.type === 'audio' ? ' aud' : ''); ic.textContent = clip.type === 'audio' ? '♫' : 'IMG'; cell.appendChild(ic); }
  const n = document.createElement('div'); n.className = 'cname'; n.textContent = clip.name; n.title = t('peekHint');
  const pk = document.createElement('span'); pk.className = 'peek'; pk.title = t('peekHint');
  const tm = document.createElement('span'); tm.className = 'ctime';
  const p = document.createElement('div'); p.className = 'prog';
  if (hasTrim(clip)) cell.classList.add('trimmed');
  cell.appendChild(n); cell.appendChild(pk); cell.appendChild(tm); cell.appendChild(p);
  if (badge) cell.appendChild(badge);
  if (clip.convTxt) { const cv = document.createElement('span'); cv.className = 'conv'; cv.textContent = clip.convTxt; cell.appendChild(cv); }
  paintCellTime(L, c);
}
// شارة المدة في الخلية: المدة الكاملة، أو الوقت المتبقي أثناء العرض
function paintCellTime(L, c) {
  if (!L.el) return;
  const clip = L.clips[c];
  const tm = L.el.cells[c] && L.el.cells[c].querySelector('.ctime');
  if (!clip || !tm) return;
  const len = clipLen(clip);
  let txt = '';
  if (L.cur === clip && len > 0) txt = fmtTime(Math.max(0, len - clipPos(clip)), true);
  else if (len > 0) txt = fmtTime(len);
  else if (clip.type === 'image') txt = '∞';
  if (tm.textContent !== txt) tm.textContent = txt;
  tm.classList.toggle('live', L.cur === clip);
}
function paintLayerTime(L) {
  if (!L.el || !L.el.time) return;
  const clip = L.cur;
  const len = clipLen(clip);
  if (!clip) { L.el.time.classList.remove('on'); return; }
  L.el.time.classList.add('on');
  const pos = Math.min(clipPos(clip), len || Infinity);
  const pTxt = len > 0 ? fmtTime(pos) + ' / ' + fmtTime(len) : fmtTime(pos);
  const rTxt = len > 0 ? fmtTime(len - pos, true) : '∞';
  if (L.el.tPos.textContent !== pTxt) L.el.tPos.textContent = pTxt;
  if (L.el.tRem.textContent !== rTxt) L.el.tRem.textContent = rTxt;
  L.el.tRem.classList.toggle('soon', len > 0 && len - pos < 5);
  L.el.tBar.style.transform = 'scaleX(' + (len > 0 ? clamp(pos / len, 0, 1) : 1).toFixed(4) + ')';
}
function refreshRow(L) {
  if (!L.el) return;
  for (let c = 0; c < COLS; c++) {
    const cell = L.el.cells[c], clip = L.clips[c];
    if (!clip) continue;
    cell.classList.toggle('playing', L.cur === clip);
    cell.classList.toggle('pending', L.pending === clip);
    cell.classList.toggle('selected', state.selClips.includes(clip));
  }
  L.el.state.textContent = L.cur ? '▶ ' + L.cur.name : (L.pending ? t('loading') : t('stopped'));
  for (let c = 0; c < COLS; c++) if (L.clips[c]) paintCellTime(L, c);
  paintLayerTime(L);
  const any = state.layers.some((x) => x.cur || x.pending);
  $('#previewEmpty').style.opacity = any ? '0' : '1';
}
function paintLayerMute(L) {
  if (L.el) { const b = L.el.row.querySelector('.lh-mute'); if (b) b.classList.toggle('on', !!L.params.mute); }
  if (L === selL()) paintInspectorExtras();
}
function refreshAllRows() { for (const L of state.layers) refreshRow(L); }
function flashCell(L, c) {
  if (!L.el || c == null) return;
  const cell = L.el.cells[c];
  cell.classList.remove('flash'); void cell.offsetWidth; cell.classList.add('flash');
}
let timeTick = 0;
function updateProgress() {
  const now = performance.now();
  const slow = now - timeTick > 200;   // النصوص 5 مرات في الثانية فقط لتخفيف العمل
  if (slow) timeTick = now;
  for (const L of state.layers) {
    if (!L.cur || !L.el) continue;
    const len = clipLen(L.cur);
    const p = len > 0 ? clamp(clipPos(L.cur) / len, 0, 1) : 1;
    const bar = L.el.cells[L.cur.col].querySelector('.prog');
    if (bar) bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (slow) { paintCellTime(L, L.cur.col); paintLayerTime(L); }
  }
  if (typeof previewTick === 'function') previewTick();
}

/* ===================== تحديد المقاطع وقياسها ===================== */
function selectClips(list, add) {
  if (add) { for (const c of list) if (!state.selClips.includes(c)) state.selClips.push(c); }
  else state.selClips = list.slice();
  refreshAllRows();
  paintClipTab();
}
function toggleSelClip(clip) {
  const i = state.selClips.indexOf(clip);
  if (i >= 0) state.selClips.splice(i, 1); else state.selClips.push(clip);
  refreshAllRows();
  paintClipTab();
  showTab('clip');
}
const TF_FMT = { scale: (v) => Math.round(v * 100) + '%', x: (v) => Math.round(v * 100) + '%', y: (v) => Math.round(v * 100) + '%', rot: (v) => (Math.round(v * 10) / 10) + '°' };
function paintClipTab() {
  const sel = state.selClips;
  const has = sel.length > 0;
  $('#clipBody').hidden = !has;
  $('#clipEmpty').hidden = has;
  $('#tabClip').textContent = t('tabClip') + (sel.length > 1 ? ' (' + sel.length + ')' : '');
  if (typeof previewSync === 'function') previewSync();
  if (!has) { $('#clipTitle').textContent = ''; return; }
  const c0 = sel[0];
  $('#clipTitle').textContent = sel.length > 1 ? t('nClipsSelected', { n: sel.length }) : c0.name;
  for (const b of $$('#fitSeg button')) b.classList.toggle('on', b.dataset.v === c0.tf.fit);
  for (const wrap of $$('#clipBody .sl[data-t]')) {
    const k = wrap.dataset.t, inp = $('input', wrap);
    const v = c0.tf[k];
    inp.value = v;
    const min = parseFloat(inp.min), max = parseFloat(inp.max);
    wrap.style.setProperty('--p', ((v - min) / (max - min) * 100) + '%');
    $('b', wrap).textContent = TF_FMT[k](v);
  }
}
function setTf(key, val) {
  for (const c of state.selClips) c.tf[key] = val;
  paintClipTab();
}
function buildClipTab() {
  for (const b of $$('#fitSeg button')) b.addEventListener('click', () => setTf('fit', b.dataset.v));
  for (const wrap of $$('#clipBody .sl[data-t]')) {
    const k = wrap.dataset.t, inp = $('input', wrap);
    inp.addEventListener('input', () => setTf(k, parseFloat(inp.value)));
    inp.addEventListener('dblclick', () => setTf(k, TF_DEFAULT[k]));
  }
  $('#btnTfReset').addEventListener('click', () => { for (const c of state.selClips) c.tf = Object.assign({}, TF_DEFAULT); paintClipTab(); });
  $('#btnSelRow').addEventListener('click', () => {
    const L = selL();
    selectClips(L.clips.filter(Boolean));
  });
}

/* ===================== المنزلقات ولوحة الطبقة ===================== */
const FMT = {
  opacity: (v) => Math.round(v * 100) + '%', tint: (v) => Math.round(v * 100) + '%',
  blur: (v) => Math.round(v * 100) + '%', pixel: (v) => Math.round(v * 100) + '%', strobe: (v) => Math.round(v * 100) + '%',
  bright: (v) => Math.round(v * 100) + '%', contrast: (v) => Math.round(v * 100) + '%', sat: (v) => Math.round(v * 100) + '%',
  hue: (v) => Math.round(v) + '°', transDur: (v) => v.toFixed(2) + 's', speed: (v) => v.toFixed(2) + '×', imgDur: (v) => v.toFixed(1) + 's', volume: (v) => Math.round(v * 100) + '%'
};
let sliderRegistry = [];
function paintSlider(wrap, L, key) {
  if (!L) return;
  const inp = $('input', wrap);
  const v = L.params[key];
  inp.value = v;
  const min = parseFloat(inp.min), max = parseFloat(inp.max);
  wrap.style.setProperty('--p', ((v - min) / (max - min) * 100) + '%');
  $('b', wrap).textContent = FMT[key](v);
}
function setParam(L, key, v) {
  L.params[key] = v;
  if (key === 'speed') for (const c of [L.cur, L.prev, L.pending]) { const m = mediaOf(c); if (m) m.playbackRate = v; }
  saveSoon();
}
function bindSlider(wrap, getL, key) {
  const inp = $('input', wrap);
  const apply = (v) => {
    const L = getL();
    setParam(L, key, v);
    paintSlider(wrap, L, key);
  };
  inp.addEventListener('input', () => apply(parseFloat(inp.value)));
  inp.addEventListener('dblclick', () => apply(DEFAULTS[key]));
  sliderRegistry.push({ wrap, getL, key });
  paintSlider(wrap, getL(), key);
}
function repaintAll() {
  sliderRegistry = sliderRegistry.filter((s) => document.body.contains(s.wrap));
  for (const s of sliderRegistry) paintSlider(s.wrap, s.getL(), s.key);
  paintInspectorExtras();
}

function selL() { return state.layers[state.selected] || state.layers[0]; }
function selectLayer(i) {
  state.selected = clamp(i, 0, state.layers.length - 1);
  const L = selL();
  for (const x of state.layers) if (x.el) x.el.head.classList.toggle('sel', x === L);
  $('#inspector').style.setProperty('--c', L.color);
  $('#inspTitle').textContent = t('layerN', { n: state.selected + 1 });
  $('#tabLayer').textContent = t('layerN', { n: state.selected + 1 });
  for (const wrap of $$('#inspector .tabpane[data-pane="layer"] .sl[data-k], #inspector .tabpane[data-pane="layer"] .tg[data-k]')) wrap.dataset.map = 'layer:' + L.id + ':' + wrap.dataset.k;
  repaintAll();
  if (typeof controlRefreshBadges === 'function') controlRefreshBadges();
}
function paintInspectorExtras() {
  const P = selL().params;
  for (const b of $$('#transSeg button')) b.classList.toggle('on', Number(b.dataset.v) === P.transMode);
  for (const b of $$('#blendSeg button')) b.classList.toggle('on', Number(b.dataset.v) === (P.blend | 0));
  for (const b of $$('#playSeg button')) b.classList.toggle('on', b.dataset.v === P.playMode);
  for (const b of $$('.tg')) b.classList.toggle('on', !!P[b.dataset.k]);
  $('#tintColor').value = P.tintColor;
  $('.swatch span').style.setProperty('--tc', P.tintColor);
}
function showTab(name) {
  for (const b of $$('.tabs .tab')) b.classList.toggle('on', b.dataset.tab === name);
  for (const p of $$('.tabpane')) p.hidden = p.dataset.pane !== name;
  if (name === 'clip' && typeof previewLoad === 'function') previewLoad(false);
}
function buildInspector() {
  for (const wrap of $$('#inspector .tabpane[data-pane="layer"] .sl[data-k]')) bindSlider(wrap, selL, wrap.dataset.k);
  for (const b of $$('#transSeg button')) b.addEventListener('click', () => { selL().params.transMode = Number(b.dataset.v); paintInspectorExtras(); saveSoon(); });
  for (const b of $$('#blendSeg button')) b.addEventListener('click', () => { selL().params.blend = Number(b.dataset.v); paintInspectorExtras(); saveSoon(); });
  for (const b of $$('#playSeg button')) b.addEventListener('click', () => {
    const L = selL();
    L.params.playMode = b.dataset.v;
    for (const c of L.clips) if (c) applyLoopFlag(L, c);
    paintInspectorExtras(); saveSoon();
  });
  for (const b of $$('.tg')) b.addEventListener('click', () => { const L = selL(); L.params[b.dataset.k] = !L.params[b.dataset.k]; paintLayerMute(L); saveSoon(); });
  $('#tintColor').addEventListener('input', (e) => {
    const P = selL().params;
    P.tintColor = e.target.value;
    if (P.tint < 0.05) P.tint = 0.6;
    repaintAll(); saveSoon();
  });
  const pre = $('#presets');
  for (const col of TINT_PRESETS) {
    const b = document.createElement('button');
    b.style.background = col; b.style.boxShadow = '0 0 10px ' + col; b.title = col;
    b.addEventListener('click', () => { const P = selL().params; P.tintColor = col; if (P.tint < 0.05) P.tint = 0.6; repaintAll(); saveSoon(); });
    pre.appendChild(b);
  }
  $('#btnReset').addEventListener('click', () => {
    const L = selL();
    const keep = { opacity: L.params.opacity, playMode: L.params.playMode, imgDur: L.params.imgDur, volume: L.params.volume, mute: L.params.mute, audioFade: L.params.audioFade };
    L.params = Object.assign({}, DEFAULTS, keep);
    for (const c of [L.cur, L.prev, L.pending]) { const m = mediaOf(c); if (m) m.playbackRate = 1; }
    repaintAll(); saveSoon();
    toast(t('layerReset', { n: state.selected + 1 }));
  });
  $('#btnPlayAll').addEventListener('click', () => playAllFromStart(selL()));
  $('#btnNext').addEventListener('click', () => advanceLayer(selL()));
  for (const b of $$('.tabs .tab')) b.addEventListener('click', () => showTab(b.dataset.tab));
  buildClipTab();
  if (typeof previewInit === 'function') previewInit();
  paintClipTab();
}

/* ===================== عام ===================== */
function toast(msg, err) {
  const box = $('#toasts');
  const el = document.createElement('div');
  el.className = 'toast' + (err ? ' err' : '');
  el.textContent = msg;
  box.appendChild(el);
  while (box.children.length > 4) box.removeChild(box.firstChild);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, err ? 5200 : 3200);
}
function isLearning() { return document.body.classList.contains('learning'); }

function setMaster(v) {
  state.master = clamp(v, 0, 1);
  const ms = $('#masterSl');
  ms.value = state.master;
  ms.parentElement.style.setProperty('--p', (state.master * 100) + '%');
  $('#masterVal').textContent = Math.round(state.master * 100) + '%';
  saveSoon();
}
function toggleBlackout() {
  state.blackout = !state.blackout;
  paintBlackout();
}
function paintBlackout() {
  $('#btnBlack').classList.toggle('on', state.blackout);
  $('#btnBlack').textContent = state.blackout ? t('unblackout') : t('blackout');
}
function compSelectSync() {
  const sel = $('#compSel');
  sel.value = state.compMode === 'auto' || state.compMode === 'custom' || $$('option', sel).some((o) => o.value === state.compMode) ? state.compMode : 'custom';
  const custom = sel.value === 'custom';
  $('#compW').hidden = !custom; $('#compH').hidden = !custom;
  $('#compW').value = state.compCustom.w; $('#compH').value = state.compCustom.h;
}

function bindGlobal() {
  $('#btnAdd').addEventListener('click', () => pickFiles(null));
  $('#btnAddLayer').addEventListener('click', () => addLayer());
  const ms = $('#masterSl');
  ms.addEventListener('input', () => setMaster(parseFloat(ms.value)));
  ms.addEventListener('dblclick', () => setMaster(1));
  $('#btnBlack').addEventListener('click', () => { if (!isLearning()) toggleBlackout(); });
  const mv = $('#masterVolSl');
  mv.addEventListener('input', () => setMasterVol(parseFloat(mv.value)));
  mv.addEventListener('dblclick', () => setMasterVol(1));
  $('#btnMuteAll').addEventListener('click', () => { if (!isLearning()) toggleMuteAll(); });
  $('#audioOutSel').addEventListener('change', (e) => setAudioSink(e.target.value));
  $('#audioOutSel').addEventListener('focus', () => fillAudioOutputs());
  if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) navigator.mediaDevices.addEventListener('devicechange', () => fillAudioOutputs());
  $('#qualitySel').addEventListener('change', (e) => {
    state.quality = e.target.value;
    if (state.quality === 'auto') state.autoLevel = state.software ? 'light' : 'high';
    lowFps = 0;
    applyResolution(); saveSoon();
  });
  $('#compSel').addEventListener('change', (e) => {
    state.compMode = e.target.value;
    if (state.compMode === 'custom') { state.compCustom = { w: state.comp.w, h: state.comp.h }; }
    compSelectSync();
    applyResolution(); saveSoon();
  });
  const onCustom = () => {
    state.compCustom = { w: clamp(parseInt($('#compW').value, 10) || 1920, 64, 16384), h: clamp(parseInt($('#compH').value, 10) || 1080, 64, 16384) };
    applyResolution(); saveSoon();
  };
  $('#compW').addEventListener('change', onCustom);
  $('#compH').addEventListener('change', onCustom);
  $('#btnLang').addEventListener('click', () => { setLang(currentLang() === 'ar' ? 'en' : 'ar'); relabelAll(); saveSoon(); });
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    if (e.dataTransfer && e.dataTransfer.files.length) addFiles(e.dataTransfer.files, null, 0);
  });
  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'SELECT' || (tag === 'INPUT' && e.target.type !== 'range')) return;
    if (e.key === 'Escape') {
      if (!$('#aoModal').hidden) { if (typeof aoClose === 'function') aoClose(); return; }
      if (isLearning() && typeof learnStop === 'function') { learnStop(); return; }
      if (typeof outputsAnyLive === 'function' && outputsAnyLive()) { outputsStopAll(); return; }
    }
    // v7: نقرأ الرقم من مكان المفتاح أيضًا، فيعمل مع Shift ومع لوحة المفاتيح العربية
    const dm = /^(?:Digit|Numpad)([0-9])$/.exec(e.code || '');
    const dk = /^[0-9]$/.test(e.key) ? e.key : (dm ? dm[1] : null);
    if (dk !== null && !e.ctrlKey && !e.altKey && !e.metaKey) {
      const col = dk === '0' ? 9 : Number(dk) - 1;
      if (state.numKeys !== 'layer' && !e.shiftKey) { triggerColumn(col); return; }
      const L = selL(); const c = L.clips[col];
      if (c) { selectClips([c]); trigger(L, c); }
    }
    if (e.key === 'ArrowUp' && e.ctrlKey) { selectLayer(state.selected + 1); e.preventDefault(); }
    if (e.key === 'ArrowDown' && e.ctrlKey) { selectLayer(state.selected - 1); e.preventDefault(); }
  });
  new ResizeObserver(() => sizePreview()).observe($('#previewWrap'));
}

/* تحديث كل النصوص بعد تغيير اللغة */
function relabelAll() {
  applyI18n();
  $('#btnLang').textContent = currentLang() === 'ar' ? 'EN' : 'ع';
  buildGrid();
  selectLayer(state.selected);
  paintBlackout();
  paintMuteAll();
  fillAudioOutputs();
  paintClipTab();
  if (typeof outputsRelabel === 'function') outputsRelabel();
  if (typeof controlRelabel === 'function') controlRelabel();
  if (typeof remoteRelabel === 'function') remoteRelabel();
  $('#gpuInfo').textContent = state.gpuText || '';
  v6Relabel();
  if (typeof v7Relabel === 'function') v7Relabel();
  if (typeof v8Relabel === 'function') v8Relabel();
  if (typeof v9Relabel === 'function') v9Relabel();
  if (typeof v10Relabel === 'function') v10Relabel();
  sizePreview();
}

/* المظهر */
function applyTheme(name) {
  state.theme = THEMES.includes(name) ? name : 'studio';
  document.body.dataset.theme = state.theme;
  for (const b of $$('#themeSeg button')) b.classList.toggle('on', b.dataset.v === state.theme);
  recolorLayers();
  if (state.layers.length && state.layers[0].el) { buildGrid(); selectLayer(state.selected); }
}
function bindTheme() {
  for (const b of $$('#themeSeg button')) b.addEventListener('click', () => { applyTheme(b.dataset.v); saveSoon(); });
}

function fatal(msg) {
  const f = $('#fatal');
  f.hidden = false;
  f.textContent = msg;
}
