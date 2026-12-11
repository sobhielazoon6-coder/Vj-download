'use strict';
/* vj_v6 — الشاشات: إخراج متعدد، أجزاء، تصحيح الزوايا، دمج الحواف، صورة اختبار، ومحرّر الشاشات المتقدم */

i18nAdd({
  ar: {
    liveOn: 'تشغيل الشاشات', liveOff: 'إيقاف الشاشات', screenN: 'شاشة {n}', sliceN: 'جزء {n}',
    testWindow: 'نافذة تجريبية', displayN: 'شاشة {n}', primaryTag: 'اللابتوب/الرئيسية',
    nScreensLive: '{n} شاشة تعمل', noOutputsLive: 'الشاشات متوقفة',
    outputsStarted: 'بدأ الإخراج على {n} شاشة.', outputsStopped: 'توقف الإخراج.',
    displayMissing: '{name}: الشاشة غير موصولة، فُتحت كنافذة تجريبية.', popupBlocked: 'تعذر فتح نافذة الإخراج.',
    displaysChanged: 'تغيّرت الشاشات الموصولة.', removeScreen: 'حذف الشاشة', removeSlice: 'حذف الجزء',
    lastScreen: 'يجب أن تبقى شاشة واحدة على الأقل.', lastSlice: 'يجب أن يبقى جزء واحد على الأقل.',
    sliceSrc: 'الجزء المأخوذ من الصورة (بكسل)', softEdge: 'دمج الحواف', edgeL: 'يسار', edgeR: 'يمين', edgeT: 'أعلى', edgeB: 'أسفل',
    gamma: 'جاما الدمج', testPattern: 'صورة اختبار', resetCorners: 'إعادة الزوايا', enabled: 'مفعّل',
    flipH: 'قلب أفقي', flipV: 'قلب عمودي', fullSrc: 'كامل الصورة',
    hintInput: 'اسحب المستطيل لتحديد الجزء الذي يظهر من الصورة، واسحب زواياه لتغيير حجمه.',
    hintOutput: 'اسحب الزوايا الأربع لتطابق الصورة شكل الشاشة أو الجدار (تصحيح الزوايا). اسحب من الوسط لتحريك الجزء.',
    layoutSpread: 'وُزّعت الصورة أفقيًا على {n} شاشة.', layoutSame: 'نفس الصورة على كل الشاشات.',
    pickDisplay: 'المخرج', maskN: 'قناع {n}', addMask: 'قناع أسود', feather: 'نعومة حواف القناع',
    hintMask: 'القناع الأسود يغطي جزءًا من الإخراج (مثل شباك أو باب). اسحب زواياه الأربع لتطابق الشباك.',
    viewTest: 'صورة اختبار', viewBlack: 'أسود', outStartedOne: 'بدأت {name}.', outStoppedOne: 'توقفت {name}.',
    sliceInput: 'المصدر', srcComp: 'الصورة الكاملة (كل الطبقات)', srcMixed: 'مختلط',
    feedLegacy: 'اختيار طبقة وحدها يعمل مع المحرك السريع فقط؛ هنا تظهر الصورة الكاملة.',
    meshWarp: 'تشويه بالنقاط (Mesh)', meshOn: 'نقاط التشويه', meshGrid: 'عدد النقاط', resetMesh: 'إعادة النقاط',
    hintMesh: 'اسحب أي نقطة لثني الصورة على سطح غير مستوٍ (عمود، قبة، زاوية). اسحب من الداخل لتحريك الكل. Shift يلغي الالتصاق.',
    meshNote: 'النقاط تحل محل الزوايا الأربع ما دامت مفعّلة.'
  },
  en: {
    liveOn: 'Start outputs', liveOff: 'Stop outputs', screenN: 'Screen {n}', sliceN: 'Slice {n}',
    testWindow: 'Test window', displayN: 'Display {n}', primaryTag: 'laptop/main',
    nScreensLive: '{n} screen(s) live', noOutputsLive: 'Outputs off',
    outputsStarted: 'Output started on {n} screen(s).', outputsStopped: 'Output stopped.',
    displayMissing: '{name}: display not connected, opened as a test window.', popupBlocked: 'Could not open the output window.',
    displaysChanged: 'Connected displays changed.', removeScreen: 'Remove screen', removeSlice: 'Remove slice',
    lastScreen: 'At least one screen must remain.', lastSlice: 'At least one slice must remain.',
    sliceSrc: 'Input area (pixels)', softEdge: 'Edge blend', edgeL: 'Left', edgeR: 'Right', edgeT: 'Top', edgeB: 'Bottom',
    gamma: 'Blend gamma', testPattern: 'Test pattern', resetCorners: 'Reset corners', enabled: 'Enabled',
    flipH: 'Flip H', flipV: 'Flip V', fullSrc: 'Whole image',
    hintInput: 'Drag the rectangle to choose which part of the image is shown; drag its corners to resize it.',
    hintOutput: 'Drag the four corners to match the screen or wall shape (corner pin). Drag the middle to move the slice.',
    layoutSpread: 'Image spread across {n} screens.', layoutSame: 'Same image on all screens.',
    pickDisplay: 'Output to', maskN: 'Mask {n}', addMask: 'Black mask', feather: 'Mask edge softness',
    hintMask: 'A black mask covers part of the output (a window or a door). Drag its four corners to match the window.',
    viewTest: 'test pattern', viewBlack: 'black', outStartedOne: '{name} started.', outStoppedOne: '{name} stopped.',
    sliceInput: 'Source', srcComp: 'Whole composition (all layers)', srcMixed: 'Mixed',
    feedLegacy: 'Sending a single layer works with the fast engine only; the whole composition is shown here.',
    meshWarp: 'Mesh warp (points)', meshOn: 'Warp points', meshGrid: 'Points', resetMesh: 'Reset points',
    hintMesh: 'Drag any point to bend the image onto an uneven surface (pillar, dome, corner). Drag inside to move everything. Shift disables snapping.',
    meshNote: 'While on, the points replace the four corners.'
  }
});

const OUT = { list: [], layout: 'same', live: false, displays: [], sel: 0, selSlice: 0, mode: 'input', uid: 1 };
const DEF_CORNERS = () => [[0, 0], [1, 0], [1, 1], [0, 1]];

function oUid() { return 'o' + Date.now().toString(36) + (OUT.uid++); }
function newSlice(n) {
  return { id: oUid(), name: t('sliceN', { n }), on: true, src: { x: 0, y: 0, w: 1, h: 1 }, dst: DEF_CORNERS(),
    soft: { l: 0, r: 0, t: 0, b: 0 }, gamma: 2.2, test: false, flipH: false, flipV: false, mask: false, feather: 0,
    input: 'comp', warp: null };
}
function newMask(n) {
  const m = newSlice(n);
  m.mask = true; m.name = t('maskN', { n });
  m.dst = [[0.4, 0.35], [0.6, 0.35], [0.6, 0.65], [0.4, 0.65]];
  return m;
}
function keepMasks(o) { return o.slices.filter((x) => x.mask); }
function newOutput(n, disp) {
  return { id: oUid(), name: t('screenN', { n }), displayId: disp ? disp.id : '', displayIndex: disp ? disp.index : 0,
    slices: [newSlice(1)], rt: null };
}
function selOut() { return OUT.list[OUT.sel] || OUT.list[0]; }
function selSlice() { const o = selOut(); return o ? (o.slices[OUT.selSlice] || o.slices[0]) : null; }

function findDisplay(o) {
  if (o.displayId === '' || o.displayId == null) return null;
  return OUT.displays.find((d) => d.id === Number(o.displayId)) ||
    (o.displayIndex ? OUT.displays.find((d) => d.index === o.displayIndex && !d.primary) : null) || null;
}
function outPixelSize(o) {
  if (o.size && o.size.w > 0 && o.size.h > 0) return { w: o.size.w, h: o.size.h }; // v8: حجم حدده المستخدم
  const d = findDisplay(o);
  if (d) return { w: d.pixelWidth, h: d.pixelHeight };
  if (o.rt && o.rt.pw) return { w: o.rt.pw, h: o.rt.ph };
  if (o.rt && o.rt.canvas) return { w: o.rt.canvas.width || 1920, h: o.rt.canvas.height || 1080 };
  return { w: 1920, h: 1080 };
}

/* الدقة التلقائية: الدقة الأصلية للشاشات */
function outputsAutoComp() {
  if (!OUT.list.length) return { w: 1920, h: 1080 };
  const sizes = OUT.list.map((o) => {
    const d = findDisplay(o);
    return d ? { w: d.pixelWidth, h: d.pixelHeight } : { w: 1920, h: 1080 };
  });
  if (OUT.layout === 'smart' && typeof smartTotal === 'function') { const t2 = smartTotal(); if (t2) return t2; }
  if (OUT.layout === 'spread') {
    return { w: sizes.reduce((a, s) => a + s.w, 0), h: Math.max(...sizes.map((s) => s.h)) };
  }
  return { w: Math.max(...sizes.map((s) => s.w)), h: Math.max(...sizes.map((s) => s.h)) };
}

/* ===================== التخزين ===================== */
function outputsSerialize() {
  return { layout: OUT.layout, smart: OUT.smart || null, list: OUT.list.map((o) => ({ id: o.id, name: o.name, displayId: o.displayId, displayIndex: o.displayIndex, size: o.size || null, slices: o.slices })) };
}
function sanitizeSlice(s, n) {
  const d = newSlice(n);
  if (!s || typeof s !== 'object') return d;
  const num = (v, a, b, def) => (typeof v === 'number' && isFinite(v)) ? clamp(v, a, b) : def;
  d.id = typeof s.id === 'string' ? s.id : d.id;
  d.name = typeof s.name === 'string' ? s.name.slice(0, 40) : d.name;
  d.on = s.on !== false;
  if (s.src) d.src = { x: num(s.src.x, 0, 1, 0), y: num(s.src.y, 0, 1, 0), w: num(s.src.w, 0.01, 1, 1), h: num(s.src.h, 0.01, 1, 1) };
  if (Array.isArray(s.dst) && s.dst.length === 4) d.dst = s.dst.map((p, i) => Array.isArray(p) ? [num(p[0], -1, 2, DEF_CORNERS()[i][0]), num(p[1], -1, 2, DEF_CORNERS()[i][1])] : DEF_CORNERS()[i]);
  if (s.soft) d.soft = { l: num(s.soft.l, 0, 0.5, 0), r: num(s.soft.r, 0, 0.5, 0), t: num(s.soft.t, 0, 0.5, 0), b: num(s.soft.b, 0, 0.5, 0) };
  d.gamma = num(s.gamma, 1, 3, 2.2);
  d.test = !!s.test; d.flipH = !!s.flipH; d.flipV = !!s.flipV; d.mask = !!s.mask; d.feather = num(s.feather, 0, 0.5, 0);
  d.input = typeof s.input === 'string' && /^(comp|L\d+)$/.test(s.input) ? s.input : 'comp';
  if (s.warp && typeof s.warp === 'object' && Number.isInteger(s.warp.n) && s.warp.n >= 3 && s.warp.n <= 9 &&
      Array.isArray(s.warp.pts) && s.warp.pts.length === s.warp.n * s.warp.n &&
      s.warp.pts.every((p) => Array.isArray(p) && isFinite(p[0]) && isFinite(p[1]))) {
    d.warp = { on: s.warp.on !== false, n: s.warp.n, pts: s.warp.pts.map((p) => [clamp(Number(p[0]), -1, 2), clamp(Number(p[1]), -1, 2)]) };
  }
  return d;
}
function outputsLoad(saved) {
  OUT.list = [];
  if (saved && Array.isArray(saved.list) && saved.list.length) {
    OUT.layout = ['spread', 'smart'].includes(saved.layout) ? saved.layout : 'same';
    if (saved.smart && typeof saved.smart === 'object') OUT.smart = { arr: ['h', 'v', 'grid'].includes(saved.smart.arr) ? saved.smart.arr : 'h', cols: clamp(Number(saved.smart.cols) || 2, 1, 16), overlap: clamp(Number(saved.smart.overlap) || 0, 0, 4000) };
    saved.list.slice(0, 16).forEach((so, i) => {
      const o = newOutput(i + 1, null);
      if (typeof so.id === 'string') o.id = so.id;
      if (typeof so.name === 'string') o.name = so.name.slice(0, 40);
      o.displayId = (so.displayId === '' || so.displayId == null) ? '' : Number(so.displayId);
      o.displayIndex = Number(so.displayIndex) || 0;
      if (so.size && so.size.w > 0 && so.size.h > 0) o.size = { w: clamp(Math.round(so.size.w), 16, 16384), h: clamp(Math.round(so.size.h), 16, 16384) };
      o.slices = (Array.isArray(so.slices) && so.slices.length ? so.slices.slice(0, 32) : [null]).map((s, k) => sanitizeSlice(s, k + 1));
      OUT.list.push(o);
    });
  }
  if (!OUT.list.length) autoOutputs();
}
/* أول تشغيل: شاشة إخراج لكل شاشة خارجية موصولة */
function autoOutputs() {
  OUT.list = [];
  const ext = OUT.displays.filter((d) => !d.primary);
  if (ext.length) ext.forEach((d, i) => OUT.list.push(newOutput(i + 1, d)));
  else OUT.list.push(newOutput(1, null));
  OUT.layout = 'same';
}

/* ===================== نافذة الإخراج ===================== */
const OVS = `
attribute vec2 aPos;
attribute vec4 aUv;
varying vec4 vUv;
void main(){ vUv = aUv; gl_Position = vec4(aPos.x * 2.0 - 1.0, 1.0 - aPos.y * 2.0, 0.0, 1.0); }`;
const OFS = `
precision highp float;
varying vec4 vUv;
uniform sampler2D uTex;
uniform vec4 uSrc;
uniform vec4 uSoft;
uniform float uGamma;
uniform float uTest;
uniform vec2 uFlip;
uniform float uYUp;   // v7: صورة من ذاكرة الرسم (FBO) أسطرها من الأسفل، فنقلب القراءة
uniform vec2 uRes;
uniform float uMask;
uniform float uFeather;
float ramp(float x, float w){ if (w <= 0.0001) return 1.0; return pow(clamp(x / w, 0.0, 1.0), 1.0 / uGamma); }
vec3 testPat(vec2 st){
  vec2 px = st * uRes;
  vec2 g = abs(fract(px / (uRes / 16.0) + 0.5) - 0.5) * (uRes / 16.0);
  float line = 1.0 - smoothstep(0.0, 1.5, min(g.x, g.y));
  vec3 c = vec3(0.08);
  float bar = floor(st.x * 8.0);
  if (st.y > 0.42 && st.y < 0.58) {
    c = vec3(mod(bar, 2.0) < 1.0 ? 1.0 : 0.0, mod(floor(bar / 2.0), 2.0) < 1.0 ? 1.0 : 0.0, mod(floor(bar / 4.0), 2.0) < 1.0 ? 1.0 : 0.0);
    c = vec3(1.0) - c;
  }
  vec2 d = (st - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float r = length(d);
  float ring = 1.0 - smoothstep(0.0, 0.004, abs(r - 0.4));
  c = mix(c, vec3(1.0), max(line * 0.8, ring));
  if (st.x < 0.02 || st.x > 0.98 || st.y < 0.02 || st.y > 0.98) c = vec3(1.0, 0.25, 0.5);
  float diag = 1.0 - smoothstep(0.0, 0.003, min(abs(st.x - st.y), abs(st.x + st.y - 1.0)));
  return mix(c, vec3(0.2, 0.9, 1.0), diag);
}
void main(){
  vec2 st = vUv.xy / vUv.z;
  if (uMask > 0.5) {
    float fe = uFeather;
    float m = 1.0;
    if (fe > 0.0001) m = smoothstep(0.0, fe, st.x) * smoothstep(0.0, fe, 1.0 - st.x) * smoothstep(0.0, fe, st.y) * smoothstep(0.0, fe, 1.0 - st.y);
    gl_FragColor = vec4(0.0, 0.0, 0.0, m);
    return;
  }
  if (uFlip.x > 0.5) st.x = 1.0 - st.x;
  if (uFlip.y > 0.5) st.y = 1.0 - st.y;
  vec3 c;
  if (uTest > 0.5) c = testPat(st);
  else { vec2 p = uSrc.xy + st * uSrc.zw; if (uYUp > 0.5) p.y = 1.0 - p.y; c = texture2D(uTex, p).rgb; }
  float f = ramp(st.x, uSoft.x) * ramp(1.0 - st.x, uSoft.y) * ramp(st.y, uSoft.z) * ramp(1.0 - st.y, uSoft.w);
  gl_FragColor = vec4(c * f, 1.0);
}`;

function quadVerts(dst) {
  // تصحيح منظوري: أوزان q من تقاطع القطرين
  const P = dst, ST = [[0, 0], [1, 0], [1, 1], [0, 1]];
  let q = [1, 1, 1, 1];
  const x1 = P[0][0], y1 = P[0][1], x2 = P[2][0], y2 = P[2][1], x3 = P[1][0], y3 = P[1][1], x4 = P[3][0], y4 = P[3][1];
  const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(den) > 1e-9) {
    const ta = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den;
    const ub = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / den;
    if (ta > 0 && ta < 1 && ub > 0 && ub < 1) {
      const cx = x1 + ta * (x2 - x1), cy = y1 + ta * (y2 - y1);
      const d = P.map((p) => Math.hypot(p[0] - cx, p[1] - cy));
      if (d.every((v) => v > 1e-6)) q = [(d[0] + d[2]) / d[2], (d[1] + d[3]) / d[3], (d[2] + d[0]) / d[0], (d[3] + d[1]) / d[1]];
    }
  }
  const idx = [0, 1, 2, 0, 2, 3];
  const out = new Float32Array(6 * 6);
  idx.forEach((k, i) => {
    out.set([P[k][0], P[k][1], ST[k][0] * q[k], ST[k][1] * q[k], q[k], 0], i * 6);
  });
  return out;
}

/* ===================== v6: التشويه الشبكي (نقاط Mesh Warp) ===================== */
const MESH_SUB = 8;                       // تقسيمات كل خلية بين نقطتين
const GEO_CACHE = new WeakMap();          // جزء ← { key, arr }
const FULL_SLICE = { id: '__full', on: true, src: { x: 0, y: 0, w: 1, h: 1 }, dst: [[0, 0], [1, 0], [1, 1], [0, 1]],
  soft: { l: 0, r: 0, t: 0, b: 0 }, gamma: 2.2, test: false, flipH: false, flipV: false, mask: false, feather: 0, warp: null };

/* تحويل منظوري من المربع (0..1) إلى رباعي الزوايا */
function sqToQuad(P) {
  const [x0, y0] = P[0], [x1, y1] = P[1], [x2, y2] = P[2], [x3, y3] = P[3];
  const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2;
  const sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
  let g = 0, h = 0;
  if (Math.abs(sx) > 1e-12 || Math.abs(sy) > 1e-12) {
    const den = dx1 * dy2 - dx2 * dy1;
    if (Math.abs(den) > 1e-12) { g = (sx * dy2 - dx2 * sy) / den; h = (dx1 * sy - sx * dy1) / den; }
  }
  const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
  return (u, v) => { const w = g * u + h * v + 1 || 1e-9; return [(a * u + b * v + x0) / w, (d * u + e * v + y0) / w]; };
}
function meshFromQuad(dst, n) {
  const f = sqToQuad(dst), pts = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) pts.push(f(i / (n - 1), j / (n - 1)));
  return pts;
}
function meshValid(w) { return !!(w && w.on && Number.isInteger(w.n) && w.n >= 2 && Array.isArray(w.pts) && w.pts.length === w.n * w.n); }
function meshPt(w, i, j) {
  const n = w.n;
  if (i < 0) { const a = meshPt(w, 0, j), b = meshPt(w, 1, j); return [2 * a[0] - b[0], 2 * a[1] - b[1]]; }
  if (i > n - 1) { const a = meshPt(w, n - 1, j), b = meshPt(w, n - 2, j); return [2 * a[0] - b[0], 2 * a[1] - b[1]]; }
  if (j < 0) { const a = meshPt(w, i, 0), b = meshPt(w, i, 1); return [2 * a[0] - b[0], 2 * a[1] - b[1]]; }
  if (j > n - 1) { const a = meshPt(w, i, n - 1), b = meshPt(w, i, n - 2); return [2 * a[0] - b[0], 2 * a[1] - b[1]]; }
  return w.pts[j * n + i];
}
function crv(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (3 * p1 - p0 - 3 * p2 + p3) * t3);
}
/* نقطة على السطح الناعم المار بكل النقاط (Catmull-Rom) */
function meshEval(w, u, v) {
  const n = w.n;
  const gx = clamp(u, 0, 1) * (n - 1), gy = clamp(v, 0, 1) * (n - 1);
  const i = Math.min(Math.floor(gx), n - 2), j = Math.min(Math.floor(gy), n - 2);
  const tx = gx - i, ty = gy - j;
  const row = (jj) => {
    const a = meshPt(w, i - 1, jj), b = meshPt(w, i, jj), c = meshPt(w, i + 1, jj), d = meshPt(w, i + 2, jj);
    return [crv(a[0], b[0], c[0], d[0], tx), crv(a[1], b[1], c[1], d[1], tx)];
  };
  const r0 = row(j - 1), r1 = row(j), r2 = row(j + 1), r3 = row(j + 2);
  return [crv(r0[0], r1[0], r2[0], r3[0], ty), crv(r0[1], r1[1], r2[1], r3[1], ty)];
}
function meshVerts(w) {
  const seg = Math.min(64, (w.n - 1) * MESH_SUB);
  const P = [];
  for (let b = 0; b <= seg; b++) for (let a = 0; a <= seg; a++) P.push(meshEval(w, a / seg, b / seg));
  const out = new Float32Array(seg * seg * 6 * 6);
  let k = 0;
  const put = (a, b) => { const p = P[b * (seg + 1) + a]; out[k++] = p[0]; out[k++] = p[1]; out[k++] = a / seg; out[k++] = b / seg; out[k++] = 1; out[k++] = 0; };
  for (let b = 0; b < seg; b++) for (let a = 0; a < seg; a++) {
    put(a, b); put(a + 1, b); put(a + 1, b + 1);
    put(a, b); put(a + 1, b + 1); put(a, b + 1);
  }
  return out;
}
/* هندسة الجزء: رباعي منظوري، أو شبكة نقاط إن كان التشويه الشبكي مفعّلًا */
function sliceGeom(s) {
  const mesh = !s.mask && meshValid(s.warp);
  const key = mesh ? 'm' + s.warp.n + ':' + s.warp.pts.map((p) => p[0].toFixed(5) + ',' + p[1].toFixed(5)).join(';') : 'q' + s.dst.map((p) => p[0].toFixed(5) + ',' + p[1].toFixed(5)).join(';');
  const c = GEO_CACHE.get(s);
  if (c && c.key === key) return c;
  const arr = mesh ? meshVerts(s.warp) : quadVerts(s.dst);
  const g = { key, arr, count: arr.length / 6, ver: (c ? c.ver : 0) + 1 };
  GEO_CACHE.set(s, g);
  return g;
}
/* إعادة أخذ عينات الشبكة بحجم جديد مع الحفاظ على الشكل */
function meshResample(w, n) {
  const pts = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) pts.push(meshEval(w, i / (n - 1), j / (n - 1)));
  return pts;
}

/* ===================== v6: الرسم من السياق الواحد ===================== */
function drawSlice(s, tex, W, H, allTest) {
  const u = progOut.u;
  if (s.mask) { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); } else gl.disable(gl.BLEND);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.uniform1i(u.uTex, 0);
  gl.uniform2f(u.uRes, W, H);
  gl.uniform1f(u.uMask, s.mask ? 1 : 0);
  gl.uniform1f(u.uFeather, s.feather || 0);
  gl.uniform4f(u.uSrc, s.src.x, s.src.y, s.src.w, s.src.h);
  gl.uniform4f(u.uSoft, s.soft.l, s.soft.r, s.soft.t, s.soft.b);
  gl.uniform1f(u.uGamma, s.gamma);
  gl.uniform1f(u.uTest, (s.test || allTest) ? 1 : 0);
  gl.uniform2f(u.uFlip, s.flipH ? 1 : 0, s.flipV ? 1 : 0);
  if (u.uYUp) gl.uniform1f(u.uYUp, 1); // v7: إصلاح الصورة المقلوبة منذ v6
  const g = sliceGeom(s);
  let e = GEO.get(s.id);
  if (!e || e.g !== g) {
    if (!e) { e = { buf: gl.createBuffer(), g: null }; GEO.set(s.id, e); }
    gl.bindBuffer(gl.ARRAY_BUFFER, e.buf);
    gl.bufferData(gl.ARRAY_BUFFER, g.arr, gl.STATIC_DRAW);
    e.g = g;
  } else gl.bindBuffer(gl.ARRAY_BUFFER, e.buf);
  gl.enableVertexAttribArray(0);
  gl.enableVertexAttribArray(progOut.aUv);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 24, 0);
  gl.vertexAttribPointer(progOut.aUv, 4, gl.FLOAT, false, 24, 8);
  gl.drawArrays(gl.TRIANGLES, 0, g.count);
}
function drawOutQuad(tex, s, W, H, allTest) {
  gl.useProgram(progOut.p);
  drawSlice(s, tex, W, H, allTest);
}
function drawOutputContent(o, W, H) {
  if (o.view === 'black') return;
  const allTest = o.view === 'test';
  gl.useProgram(progOut.p);
  const ordered = o.slices.filter((x) => !x.mask).concat(o.slices.filter((x) => x.mask));
  for (const s of ordered) if (s.on) drawSlice(s, feedTex(s.input), W, H, allTest);
}
/* الطبقات التي اختارتها شاشات تعمل مصدرًا لها */
function outputsFeedIds() {
  const ids = new Set();
  if (ENGINE !== 'fast') return ids;
  for (const o of OUT.list) {
    if (!o.rt || !o.rt.win || o.rt.win.closed) continue;
    for (const s of o.slices) if (s.on && !s.mask && s.input && s.input !== 'comp') ids.add(s.input);
  }
  // v8: المحرر المتقدم يعرض مصدر الجزء المحدد ومعاينة الشاشة، فنحجز لها الطبقات المطلوبة
  if (!$('#aoModal').hidden) { const o = selOut(); if (o) for (const s of o.slices) if (!s.mask && s.input && s.input !== 'comp') ids.add(s.input); }
  return ids;
}
function liveOuts() { return OUT.list.filter((o) => o.rt && o.rt.win && !o.rt.win.closed && o.rt.br); }
/* كل إطار: المعاينة ثم الشاشات، كل واحدة بحجمها، ثم نقلها إلى نافذتها دون نسخ */
function outputsPresent() {
  if (!prevCtx) prevCtx = prevCanvas.getContext('bitmaprenderer');
  const live = liveOuts();
  const targets = [];
  // v7: لوحة رسم واحدة بحجم ثابت (أكبر شاشة تعمل). كل نافذة تمدّ الصورة إلى حجمها،
  // فلا تُعاد حجز ذاكرة اللوحة في كل إطار (كان ذلك سبب تقطيع مع شاشات بأحجام مختلفة).
  let SW = state.prevPx.w, SH = state.prevPx.h;
  if (live.length) {
    SW = 2; SH = 2;
    for (const o of live) { SW = Math.max(SW, o.rt.pw); SH = Math.max(SH, o.rt.ph); }
    SW = Math.min(SW, 8192); SH = Math.min(SH, 8192);
  }
  targets.push({ w: SW, h: SH, ctx: prevCtx, o: null });
  for (const o of live) targets.push({ w: o.rt.pw, h: o.rt.ph, ctx: o.rt.br, o });
  if (glCanvas.width !== SW || glCanvas.height !== SH) { glCanvas.width = SW; glCanvas.height = SH; }
  for (const tg of targets) {
    if (!tg.ctx) continue;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, SW, SH);
    gl.disable(gl.BLEND);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (tg.o) drawOutputContent(tg.o, tg.w, tg.h);
    else drawOutQuad(compTex, FULL_SLICE, tg.w, tg.h, false);
    try { tg.ctx.transferFromImageBitmap(glCanvas.transferToImageBitmap()); } catch (e) { /* النافذة أُغلقت */ }
    if (tg.o) tg.o.rt.frames = (tg.o.rt.frames || 0) + 1;
  }
  bindQuad();
  if (!$('#aoModal').hidden) { aoDraw(); if (typeof v8AfterPresent === 'function') v8AfterPresent(); }
}

/* v7: لقطة صغيرة صحيحة الاتجاه للهاتف وللمحرّر المتقدم.
   كانت تُنسخ من لوحة المعاينة، وعلى بعض البطاقات (D3D11) تخرج النسخة مقلوبة. الآن نقرأ البكسلات
   من بطاقة الرسم بأنفسنا ونرتب الأسطر من الأعلى إلى الأسفل، فالنتيجة واحدة على كل الأجهزة. */
const SNAP = { fb: null, tex: null, w: 0, h: 0, cv: null, cx: null, buf: null, img: null, seq: -1 };
function compSnapshot(maxW) {
  if (!gl || gl.isContextLost() || !compTex) return SNAP.cv;
  const w = Math.max(2, Math.min(Math.round(maxW), state.comp.w));
  const h = Math.max(2, Math.round(w * state.comp.h / state.comp.w));
  if (SNAP.cv && SNAP.seq === renderSeq && SNAP.w === w && SNAP.h === h) return SNAP.cv;
  if (!SNAP.fb || !gl.isFramebuffer(SNAP.fb) || SNAP.w !== w || SNAP.h !== h) {
    const r = fboPair(SNAP.tex && gl.isTexture(SNAP.tex) ? SNAP.tex : null, SNAP.fb && gl.isFramebuffer(SNAP.fb) ? SNAP.fb : null, w, h);
    SNAP.tex = r.tex; SNAP.fb = r.fb; SNAP.w = w; SNAP.h = h;
    if (!SNAP.cv) { SNAP.cv = document.createElement('canvas'); SNAP.cx = SNAP.cv.getContext('2d', { alpha: false }); }
    SNAP.cv.width = w; SNAP.cv.height = h;
    SNAP.buf = new Uint8Array(w * h * 4);
    SNAP.img = SNAP.cx.createImageData(w, h);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, SNAP.fb);
  gl.viewport(0, 0, w, h);
  gl.disable(gl.BLEND);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  drawOutQuad(compTex, FULL_SLICE, w, h, false);
  gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, SNAP.buf);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  bindQuad();
  // أسطر GL تبدأ من الأسفل، والصورة تبدأ من الأعلى
  const row = w * 4, dst = SNAP.img.data, src = SNAP.buf;
  for (let y = 0; y < h; y++) dst.set(src.subarray((h - 1 - y) * row, (h - y) * row), y * row);
  for (let i = 3; i < dst.length; i += 4) dst[i] = 255;
  SNAP.cx.putImageData(SNAP.img, 0, 0);
  SNAP.seq = renderSeq;
  return SNAP.cv;
}

function setupOutGL(rt) {
  const g = rt.canvas.getContext('webgl', { alpha: false, antialias: true, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' }) ||
    rt.canvas.getContext('experimental-webgl', { alpha: false });
  if (!g) return false;
  try {
    const prog = linkProgram(g, OVS, OFS);
    g.bindAttribLocation(prog.p, 0, 'aPos');
    const aUv = g.getAttribLocation(prog.p, 'aUv');
    const buf = g.createBuffer();
    const tex = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, tex);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false);
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    Object.assign(rt, { gl: g, prog, buf, tex, aUv, aPos: g.getAttribLocation(prog.p, 'aPos') });
    return true;
  } catch (e) { console.warn('output GL failed', e); return false; }
}

async function openOutputWin(o) {
  if (o.rt && o.rt.win && !o.rt.win.closed) return true;
  o.lost = false;
  const frameName = 'vjout_' + o.id;
  let disp = findDisplay(o);
  if (o.displayId !== '' && !disp) toast(t('displayMissing', { name: dispName(o.name) }), true);
  let info = { full: false };
  try { info = await window.vjAPI.prepareOutput(frameName, disp ? disp.id : 0); } catch (e) { /* نافذة عادية */ }
  const w = window.open('about:blank', frameName);
  if (!w) { toast(t('popupBlocked'), true); return false; }
  const doc = w.document;
  doc.open();
  doc.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + dispName(o.name).replace(/[<>&"]/g, '') + '</title>' +
    '<style>html,body{margin:0;height:100%;background:#000;overflow:hidden}' + (info.full ? 'body{cursor:none}' : '') +
    'canvas{display:block;width:100vw;height:100vh}</style></head><body><canvas></canvas></body></html>');
  doc.close();
  const canvas = doc.querySelector('canvas');
  const rt = { win: w, canvas, full: !!info.full, frameName, gl: null, ctx2d: null, br: null, pw: 0, ph: 0 };
  o.rt = rt;
  // المحرك السريع: النافذة تستقبل الصورة جاهزة بحجمها (بلا سياق رسم خاص بها)
  if (ENGINE === 'fast') { try { rt.br = canvas.getContext('bitmaprenderer'); } catch (e) { rt.br = null; } }
  const fit = () => {
    const dpr = w.devicePixelRatio || 1;
    rt.pw = Math.max(2, Math.min(16384, Math.round((w.innerWidth || 800) * dpr)));
    rt.ph = Math.max(2, Math.min(16384, Math.round((w.innerHeight || 450) * dpr)));
    if (!rt.br) { canvas.width = rt.pw; canvas.height = rt.ph; }
  };
  fit();
  w.addEventListener('resize', fit);
  w.addEventListener('keydown', (e) => { if (e.key === 'Escape') outputsStopAll(); });
  w.addEventListener('dblclick', () => {
    if (rt.full) return;
    if (doc.fullscreenElement) doc.exitFullscreen().catch(() => {}); else doc.documentElement.requestFullscreen().catch(() => {});
  });
  // v10: المحرك المتوافق لم يعد يرفع الصورة الكاملة إلى كل نافذة (كان ذلك يجمّد الشاشات أو يبطئها إلى إطار في الثانية).
  // الآن ترسم كل شاشة في السياق الرئيسي بحجمها، ثم تُنسخ إلى نافذتها مباشرة.
  if (ENGINE !== 'fast' && !rt.br) { try { rt.c2 = canvas.getContext('2d', { alpha: false, desynchronized: true }); } catch (e) { rt.c2 = null; } }
  if (!rt.br && !rt.c2 && !setupOutGL(rt)) rt.ctx2d = canvas.getContext('2d', { alpha: false });
  return true;
}
function closeOutputWin(o) {
  o.lost = false;
  if (!o.rt) return;
  try { if (o.rt.win && !o.rt.win.closed) o.rt.win.close(); } catch (e) { /* مغلقة */ }
  o.rt = null;
}

function renderOutput(o) {
  const rt = o.rt;
  if (!rt || rt.win.closed || rt.br || rt.c2) return;
  const W = rt.canvas.width, H = rt.canvas.height;
  if (rt.gl) {
    const g = rt.gl;
    if (g.isContextLost()) return;
    g.viewport(0, 0, W, H);
    g.clearColor(0, 0, 0, 1);
    g.clear(g.COLOR_BUFFER_BIT);
    if (o.view === 'black') return; // وضع «أسود» لهذه الشاشة وحدها
    const allTest = o.view === 'test';
    const needTex = !allTest && o.slices.some((s) => s.on && !s.test && !s.mask);
    g.useProgram(rt.prog.p);
    g.activeTexture(g.TEXTURE0);
    g.bindTexture(g.TEXTURE_2D, rt.tex);
    if (needTex) {
      try { g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, glCanvas); } catch (e) { /* إطار غير جاهز */ }
    }
    const u = rt.prog.u;
    g.uniform1i(u.uTex, 0);
    g.uniform2f(u.uRes, W, H);
    g.bindBuffer(g.ARRAY_BUFFER, rt.buf);
    g.enableVertexAttribArray(rt.aPos);
    g.enableVertexAttribArray(rt.aUv);
    g.vertexAttribPointer(rt.aPos, 2, g.FLOAT, false, 24, 0);
    g.vertexAttribPointer(rt.aUv, 4, g.FLOAT, false, 24, 8);
    const ordered = o.slices.filter((x) => !x.mask).concat(o.slices.filter((x) => x.mask));
    for (const s of ordered) {
      if (!s.on) continue;
      if (s.mask) { g.enable(g.BLEND); g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA); } else g.disable(g.BLEND);
      g.uniform1f(u.uMask, s.mask ? 1 : 0);
      g.uniform1f(u.uFeather, s.feather || 0);
      const geo = sliceGeom(s);
      g.bufferData(g.ARRAY_BUFFER, geo.arr, g.DYNAMIC_DRAW);
      g.uniform4f(u.uSrc, s.src.x, s.src.y, s.src.w, s.src.h);
      g.uniform4f(u.uSoft, s.soft.l, s.soft.r, s.soft.t, s.soft.b);
      g.uniform1f(u.uGamma, s.gamma);
      g.uniform1f(u.uTest, (s.test || allTest) ? 1 : 0);
      g.uniform2f(u.uFlip, s.flipH ? 1 : 0, s.flipV ? 1 : 0);
      g.drawArrays(g.TRIANGLES, 0, geo.count);
    }
  } else if (rt.ctx2d) {
    const x = rt.ctx2d, cw = glCanvas.width, ch = glCanvas.height;
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    if (o.view === 'black') return;
    if (o.view === 'test') { drawTest2d(x, W, H); return; }
    const ordered2 = o.slices.filter((q) => !q.mask).concat(o.slices.filter((q) => q.mask));
    for (const s of ordered2) {
      if (!s.on) continue;
      if (s.mask) {
        x.fillStyle = '#000'; x.beginPath();
        s.dst.forEach((p, i) => (i ? x.lineTo(p[0] * W, p[1] * H) : x.moveTo(p[0] * W, p[1] * H)));
        x.closePath(); x.fill();
        continue;
      }
      const xs = s.dst.map((p) => p[0]), ys = s.dst.map((p) => p[1]);
      const dx = Math.min(...xs) * W, dy = Math.min(...ys) * H, dw = (Math.max(...xs) - Math.min(...xs)) * W, dh = (Math.max(...ys) - Math.min(...ys)) * H;
      x.drawImage(glCanvas, s.src.x * cw, s.src.y * ch, s.src.w * cw, s.src.h * ch, dx, dy, dw, dh);
    }
  }
}

/* صورة اختبار بسيطة لمسار الرسم الاحتياطي (بلا WebGL) */
function drawTest2d(x, W, H) {
  const cols = ['#fff', '#ff0', '#0ff', '#0f0', '#f0f', '#f00', '#00f', '#000'];
  for (let i = 0; i < 8; i++) { x.fillStyle = cols[i]; x.fillRect(i * W / 8, H * 0.42, W / 8 + 1, H * 0.16); }
  x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 1;
  for (let i = 1; i < 16; i++) { x.beginPath(); x.moveTo(i * W / 16, 0); x.lineTo(i * W / 16, H); x.moveTo(0, i * H / 16); x.lineTo(W, i * H / 16); x.stroke(); }
  x.lineWidth = 3; x.beginPath(); x.arc(W / 2, H / 2, H * 0.4, 0, Math.PI * 2); x.stroke();
  x.strokeStyle = '#ff4080'; x.lineWidth = Math.max(4, H * 0.02); x.strokeRect(0, 0, W, H);
}

/* ===================== التحكم بكل شاشة وحدها (من الهاتف) ===================== */
function outputById(id) { return OUT.list.find((o) => o.id === id) || null; }
function outputsInfo() {
  return OUT.list.map((o) => {
    const d = findDisplay(o), sz = outPixelSize(o);
    const live = !!(o.rt && o.rt.win && !o.rt.win.closed);
    return { id: o.id, name: dispName(o.name), w: sz.w, h: sz.h, live, full: live ? !!o.rt.full : false,
      display: d ? d.label || ('#' + d.index) : '', missing: o.displayId !== '' && o.displayId != null && !d,
      view: o.view || 'normal', slices: o.slices.filter((x) => !x.mask).length, masks: o.slices.filter((x) => x.mask).length };
  });
}
async function outputStartOne(o) {
  if (!(await openOutputWin(o))) return false;
  OUT.live = true;
  window.focus();
  paintLive(); schedule();
  toast(t('outStartedOne', { name: dispName(o.name) }));
  return true;
}
function outputStopOne(o) {
  closeOutputWin(o);
  if (!outputsAnyLive()) OUT.live = false;
  paintLive(); schedule();
  toast(t('outStoppedOne', { name: dispName(o.name) }));
}
function outputSetView(o, v) { o.view = v === 'test' || v === 'black' ? v : 'normal'; paintLive(); }

/* المحرك المتوافق فقط: كل نافذة ترسم بنفسها من الصورة الكاملة */
function outputsRender() {
  for (const o of OUT.list) if (o.rt) renderOutput(o);
  outputsPresentLegacy();
  if (!$('#aoModal').hidden) aoDraw();
}
/* v10: المحرك المتوافق. كل شاشة تُرسم في زاوية لوحة الرسم الرئيسية بحجمها ثم تُنسخ إلى نافذتها.
   يُستدعى بعد نسخ المعاينة، فلا يتأثر ما يظهر في المعاينة. */
function outputsPresentLegacy() {
  if (!gl || gl.isContextLost() || ENGINE === 'fast') return;
  const live = OUT.list.filter((o) => o.rt && o.rt.c2 && o.rt.win && !o.rt.win.closed);
  if (!live.length) return;
  const CW = glCanvas.width, CH = glCanvas.height;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  for (const o of live) {
    const rt = o.rt, cv = rt.canvas;
    if (cv.width !== rt.pw || cv.height !== rt.ph) { cv.width = rt.pw; cv.height = rt.ph; }
    const k = Math.min(1, CW / rt.pw, CH / rt.ph);
    const rw = Math.max(2, Math.floor(rt.pw * k)), rh = Math.max(2, Math.floor(rt.ph * k));
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(0, CH - rh, rw, rh);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.disable(gl.SCISSOR_TEST);
    gl.viewport(0, CH - rh, rw, rh);
    gl.disable(gl.BLEND);
    drawOutputContent(o, rw, rh);
    try { rt.c2.drawImage(glCanvas, 0, 0, rw, rh, 0, 0, cv.width, cv.height); } catch (e) { /* النافذة أُغلقت */ }
    rt.frames = (rt.frames || 0) + 1;
  }
  gl.viewport(0, 0, CW, CH);
  bindQuad();
}
function outputsTimingWindow() {
  for (const o of OUT.list) if (o.rt && o.rt.win && !o.rt.win.closed) return o.rt.win;
  return null;
}
function outputsAnyLive() { return OUT.list.some((o) => o.rt && o.rt.win && !o.rt.win.closed); }
function outputsWatch() {
  let changed = false;
  for (const o of OUT.list) if (o.rt && o.rt.win.closed) { o.rt = null; o.lost = true; changed = true; } // أُغلقت النافذة من خارج البرنامج: تنبيه للمراقبة
  if (changed) {
    if (!outputsAnyLive()) OUT.live = false;
    paintLive();
  }
}
async function outputsStartAll() {
  OUT.live = true;
  let n = 0;
  for (const o of OUT.list) if (await openOutputWin(o)) n++;
  window.focus();
  paintLive();
  if (n) toast(t('outputsStarted', { n }));
  schedule();
}
function outputsStopAll() {
  OUT.live = false;
  for (const o of OUT.list) closeOutputWin(o);
  paintLive();
  toast(t('outputsStopped'));
  schedule();
}
function paintLive() {
  const live = outputsAnyLive();
  const b = $('#btnLive');
  b.classList.toggle('on', live);
  $('.lbl', b).textContent = live ? t('liveOff') : t('liveOn');
  const n = OUT.list.filter((o) => o.rt && !o.rt.win.closed).length;
  const odd = OUT.list.filter((o) => o.view === 'test' || o.view === 'black');
  $('#outBadge').textContent = (n ? t('nScreensLive', { n }) : t('noOutputsLive')) +
    odd.map((o) => ' · ' + dispName(o.name) + ': ' + t(o.view === 'test' ? 'viewTest' : 'viewBlack')).join('');
  $('#outBadge').classList.toggle('on', n > 0);
  if (typeof paintScreens === 'function') paintScreens();
}
async function refreshDisplays(notify) {
  try { OUT.displays = await window.vjAPI.getDisplays(); } catch (e) { OUT.displays = []; }
  if (notify) toast(t('displaysChanged'));
  if (state.compMode === 'auto') applyResolution();
  if (!$('#aoModal').hidden) aoBuild();
}

/* ===================== التوزيع ===================== */
function layoutSpread() {
  const sizes = OUT.list.map(outPixelSize);
  const total = sizes.reduce((a, s) => a + s.w, 0) || 1;
  const maxH = Math.max(...sizes.map((s) => s.h)) || 1;
  let off = 0;
  OUT.list.forEach((o, i) => {
    const s = newSlice(1);
    s.src = { x: off / total, y: 0, w: sizes[i].w / total, h: sizes[i].h / maxH };
    off += sizes[i].w;
    o.slices = [s].concat(keepMasks(o));
  });
  OUT.layout = 'spread';
  OUT.selSlice = 0;
  if (state.compMode === 'auto') applyResolution();
  toast(t('layoutSpread', { n: OUT.list.length }));
  aoChanged();
}
function layoutSame() {
  for (const o of OUT.list) o.slices = [newSlice(1)].concat(keepMasks(o));
  OUT.layout = 'same';
  OUT.selSlice = 0;
  if (state.compMode === 'auto') applyResolution();
  toast(t('layoutSame'));
  aoChanged();
}
function aoChanged() {
  aoBuild();
  saveSoon();
}

/* ===================== محرّر الشاشات المتقدم ===================== */
const aoCanvas = $('#aoCanvas');
const aoCtx = aoCanvas.getContext('2d');
let aoDrag = null;

function aoOpen() { $('#aoModal').hidden = false; refreshDisplays(false); aoBuild(); }
function aoClose() { $('#aoModal').hidden = true; aoDrag = null; saveSoon(); }

function displayOptions(sel, o) {
  sel.innerHTML = '';
  const add = (v, txt) => { const op = document.createElement('option'); op.value = v; op.textContent = txt; sel.appendChild(op); };
  add('', t('testWindow'));
  for (const d of OUT.displays) add(String(d.id), t('displayN', { n: d.index }) + ' · ' + d.pixelWidth + '×' + d.pixelHeight + (d.primary ? ' · ' + t('primaryTag') : ''));
  const cur = findDisplay(o);
  sel.value = cur ? String(cur.id) : '';
}

function aoBuild() {
  OUT.sel = clamp(OUT.sel, 0, OUT.list.length - 1);
  const o = selOut();
  OUT.selSlice = clamp(OUT.selSlice, 0, o.slices.length - 1);
  const lo = $('#aoOutputs');
  lo.innerHTML = '';
  OUT.list.forEach((x, i) => {
    const row = document.createElement('div');
    row.className = 'ao-item' + (i === OUT.sel ? ' on' : '') + (x.rt ? ' live' : '');
    const name = document.createElement('input'); name.className = 'ao-name'; name.value = dispName(x.name); name.maxLength = 40;
    name.addEventListener('change', () => { x.name = name.value.trim() || t('screenN', { n: i + 1 }); saveSoon(); });
    const sel = document.createElement('select'); sel.className = 'ao-disp'; sel.title = t('pickDisplay');
    displayOptions(sel, x);
    sel.addEventListener('change', () => {
      const d = OUT.displays.find((dd) => String(dd.id) === sel.value);
      x.displayId = d ? d.id : ''; x.displayIndex = d ? d.index : 0;
      if (x.rt) { closeOutputWin(x); openOutputWin(x).then(paintLive); }
      if (state.compMode === 'auto') applyResolution();
      saveSoon();
    });
    const del = document.createElement('button'); del.className = 'lh-btn'; del.title = t('removeScreen'); del.innerHTML = '<i class="x"></i>';
    del.addEventListener('click', (e) => {
      e.stopPropagation();
      if (OUT.list.length <= 1) { toast(t('lastScreen'), true); return; }
      closeOutputWin(x); OUT.list.splice(i, 1); paintLive(); if (state.compMode === 'auto') applyResolution(); aoChanged();
    });
    row.addEventListener('click', (e) => { if (e.target === row || e.target.classList.contains('ao-dot')) { OUT.sel = i; OUT.selSlice = 0; aoBuild(); } });
    const dot = document.createElement('span'); dot.className = 'ao-dot';
    row.append(dot, name, sel, del);
    name.addEventListener('focus', () => { if (OUT.sel !== i) { OUT.sel = i; OUT.selSlice = 0; aoBuild(); $$('.ao-name')[i] && $$('.ao-name')[i].focus(); } });
    lo.appendChild(row);
  });
  const ls = $('#aoSlices');
  ls.innerHTML = '';
  o.slices.forEach((s, i) => {
    const row = document.createElement('div');
    row.className = 'ao-item' + (i === OUT.selSlice ? ' on' : '') + (s.on ? '' : ' off') + (s.mask ? ' mask' : '');
    const dot = document.createElement('span'); dot.className = 'ao-dot';
    const nm = document.createElement('span'); nm.className = 'ao-sname'; nm.textContent = dispName(s.name);
    const del = document.createElement('button'); del.className = 'lh-btn'; del.title = t('removeSlice'); del.innerHTML = '<i class="x"></i>';
    del.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!s.mask && o.slices.filter((q) => !q.mask).length <= 1) { toast(t('lastSlice'), true); return; }
      o.slices.splice(i, 1); aoChanged();
    });
    row.addEventListener('click', () => { OUT.selSlice = i; if (s.mask) OUT.mode = 'output'; aoBuild(); });
    row.append(dot, nm, del);
    ls.appendChild(row);
  });
  for (const b of $$('#aoModeSeg button')) b.classList.toggle('on', b.dataset.v === OUT.mode);
  const ss = selSlice();
  $('#aoHint').textContent = ss && ss.mask ? t('hintMask') : (OUT.mode === 'input' ? t('hintInput') : (ss && meshValid(ss.warp) ? t('hintMesh') : t('hintOutput')));
  aoProps();
  aoSize();
  aoDraw();
}

function aoProps() {
  const box = $('#aoProps');
  const s = selSlice();
  box.innerHTML = '';
  if (!s) return;
  const W = (state.base && state.base.w) || state.comp.w, H = (state.base && state.base.h) || state.comp.h; // v8: بكسلات حقيقية
  const h3 = (k) => { const e = document.createElement('h3'); e.textContent = t(k); box.appendChild(e); };
  if (s.mask) { aoMaskProps(box, s, h3); return; }
  h3('sliceSrc');
  const grid = document.createElement('div'); grid.className = 'ao-nums';
  const fields = [['X', 'x', W], ['Y', 'y', H], ['W', 'w', W], ['H', 'h', H]];
  for (const [lab, k, base] of fields) {
    const l = document.createElement('label'); l.className = 'field';
    const sp = document.createElement('span'); sp.textContent = lab;
    const inp = document.createElement('input'); inp.type = 'text'; inp.inputMode = 'decimal'; inp.className = 'num'; inp.dataset.expr = '1'; inp.dir = 'ltr'; inp.value = Math.round(s.src[k] * base);
    inp.addEventListener('change', () => {
      const ev = typeof evalExpr === 'function' ? evalExpr(inp.value) : parseFloat(inp.value);
      if (!Number.isFinite(ev)) { inp.value = Math.round(s.src[k] * base); return; }
      let v = ev / base;
      if (k === 'w' || k === 'h') v = clamp(v, 0.01, 1); else v = clamp(v, 0, 0.99);
      s.src[k] = v;
      s.src.w = Math.min(s.src.w, 1 - s.src.x); s.src.h = Math.min(s.src.h, 1 - s.src.y);
      aoChanged();
    });
    l.append(sp, inp); grid.appendChild(l);
  }
  box.appendChild(grid);
  const rowBtns = document.createElement('div'); rowBtns.className = 'row2';
  const mk = (key, fn, on) => { const b = document.createElement('button'); b.className = 'tg' + (on ? ' on' : ''); b.textContent = t(key); b.addEventListener('click', fn); rowBtns.appendChild(b); return b; };
  mk('fullSrc', () => { s.src = { x: 0, y: 0, w: 1, h: 1 }; aoChanged(); }, false);
  mk('resetCorners', () => { s.dst = DEF_CORNERS(); aoChanged(); }, false);
  box.appendChild(rowBtns);
  const rowT = document.createElement('div'); rowT.className = 'row2';
  const tg = (key, prop) => { const b = document.createElement('button'); b.className = 'tg' + (s[prop] ? ' on' : ''); b.textContent = t(key); b.addEventListener('click', () => { s[prop] = !s[prop]; aoChanged(); }); rowT.appendChild(b); };
  tg('enabled', 'on'); tg('testPattern', 'test'); tg('flipH', 'flipH'); tg('flipV', 'flipV');
  box.appendChild(rowT);
  h3('softEdge');
  const sl = (label, get, set, min, max, step, fmt) => {
    const wrap = document.createElement('div'); wrap.className = 'sl'; wrap.style.setProperty('--c', '#3ee0ff');
    wrap.dataset.def = label === t('gamma') ? '2.2' : '0'; // v9: زر إعادة الضبط
    const sp = document.createElement('span'); sp.textContent = label;
    const inp = document.createElement('input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step;
    const b = document.createElement('b');
    const paint = () => { const v = get(); inp.value = v; wrap.style.setProperty('--p', ((v - min) / (max - min) * 100) + '%'); b.textContent = fmt(v); };
    inp.addEventListener('input', () => { set(parseFloat(inp.value)); paint(); saveSoon(); });
    wrap.append(sp, inp, b); box.appendChild(wrap); paint();
  };
  const pct = (v) => Math.round(v * 100) + '%';
  sl(t('edgeL'), () => s.soft.l, (v) => { s.soft.l = v; }, 0, 0.5, 0.005, pct);
  sl(t('edgeR'), () => s.soft.r, (v) => { s.soft.r = v; }, 0, 0.5, 0.005, pct);
  sl(t('edgeT'), () => s.soft.t, (v) => { s.soft.t = v; }, 0, 0.5, 0.005, pct);
  sl(t('edgeB'), () => s.soft.b, (v) => { s.soft.b = v; }, 0, 0.5, 0.005, pct);
  sl(t('gamma'), () => s.gamma, (v) => { s.gamma = v; }, 1, 3, 0.05, (v) => v.toFixed(2));
  // v6: مصدر هذا الجزء: الصورة الكاملة أو طبقة واحدة
  h3('sliceInput');
  const isel = document.createElement('select'); isel.className = 'sel wide'; isel.id = 'aoInputSel';
  fillInputOptions(isel, s.input || 'comp');
  isel.addEventListener('change', () => { s.input = isel.value; aoChanged(); paintScreens(); });
  box.appendChild(isel);
  if (ENGINE !== 'fast') { const n = document.createElement('p'); n.className = 'note'; n.textContent = t('feedLegacy'); box.appendChild(n); }
  // v6: التشويه الشبكي
  h3('meshWarp');
  const rowM = document.createElement('div'); rowM.className = 'row2';
  const mOn = document.createElement('button'); mOn.className = 'tg' + (meshValid(s.warp) ? ' on' : ''); mOn.textContent = t('meshOn'); mOn.id = 'aoMeshOn';
  mOn.addEventListener('click', () => {
    if (meshValid(s.warp)) s.warp.on = false;
    else if (s.warp && Array.isArray(s.warp.pts) && s.warp.pts.length === s.warp.n * s.warp.n) s.warp.on = true;
    else s.warp = { on: true, n: 4, pts: meshFromQuad(s.dst, 4) };
    OUT.mode = 'output';
    aoChanged();
  });
  const nSel = document.createElement('select'); nSel.className = 'sel'; nSel.id = 'aoMeshN'; nSel.title = t('meshGrid');
  for (let n = 3; n <= 9; n++) { const op = document.createElement('option'); op.value = n; op.textContent = n + '×' + n; nSel.appendChild(op); }
  nSel.value = String(s.warp && s.warp.n ? s.warp.n : 4);
  nSel.disabled = !meshValid(s.warp);
  nSel.addEventListener('change', () => { if (!meshValid(s.warp)) return; const n = Number(nSel.value); s.warp = { on: true, n, pts: meshResample(s.warp, n) }; aoChanged(); });
  const mRe = document.createElement('button'); mRe.className = 'tg'; mRe.textContent = t('resetMesh'); mRe.id = 'aoMeshReset';
  mRe.disabled = !meshValid(s.warp);
  mRe.addEventListener('click', () => { if (!meshValid(s.warp)) return; s.warp.pts = meshFromQuad(s.dst, s.warp.n); aoChanged(); });
  rowM.append(mOn, nSel, mRe);
  box.appendChild(rowM);
  if (meshValid(s.warp)) { const n2 = document.createElement('p'); n2.className = 'note'; n2.textContent = t('meshNote'); box.appendChild(n2); }
}
function layerLabel(L) { return t('layerN', { n: layerIndex(L) + 1 }); }
function fillInputOptions(sel, val) {
  sel.innerHTML = '';
  const add = (v, txt) => { const op = document.createElement('option'); op.value = v; op.textContent = txt; sel.appendChild(op); };
  add('comp', t('srcComp'));
  for (let i = state.layers.length - 1; i >= 0; i--) add(state.layers[i].id, layerLabel(state.layers[i]));
  if (val === 'mixed') add('mixed', t('srcMixed'));
  sel.value = $$('option', sel).some((o) => o.value === val) ? val : 'comp';
}
/* حدود الجزء على الشاشة: الزوايا الأربع أو حافة الشبكة */
function sliceOutline(s) {
  if (s.mask || !meshValid(s.warp)) return s.dst;
  const w = s.warp, k = (w.n - 1) * 6, pts = [];
  for (let i = 0; i < k; i++) pts.push(meshEval(w, i / k, 0));
  for (let i = 0; i < k; i++) pts.push(meshEval(w, 1, i / k));
  for (let i = k; i > 0; i--) pts.push(meshEval(w, i / k, 1));
  for (let i = k; i > 0; i--) pts.push(meshEval(w, 0, i / k));
  return pts;
}

function aoMaskProps(box, s, h3) {
  const nm = document.createElement('input'); nm.className = 'ao-name wide'; nm.value = dispName(s.name); nm.maxLength = 40;
  nm.addEventListener('change', () => { s.name = nm.value.trim() || s.name; aoBuild(); saveSoon(); });
  box.appendChild(nm);
  const row = document.createElement('div'); row.className = 'row2';
  const b1 = document.createElement('button'); b1.className = 'tg' + (s.on ? ' on' : ''); b1.textContent = t('enabled');
  b1.addEventListener('click', () => { s.on = !s.on; aoChanged(); });
  row.appendChild(b1); box.appendChild(row);
  h3('feather');
  const wrap = document.createElement('div'); wrap.className = 'sl'; wrap.style.setProperty('--c', '#ff5fa2');
  const sp = document.createElement('span'); sp.textContent = t('feather');
  const inp = document.createElement('input'); inp.type = 'range'; inp.min = 0; inp.max = 0.5; inp.step = 0.005;
  const b = document.createElement('b');
  const paint = () => { inp.value = s.feather; wrap.style.setProperty('--p', (s.feather / 0.5 * 100) + '%'); b.textContent = Math.round(s.feather * 100) + '%'; };
  inp.addEventListener('input', () => { s.feather = parseFloat(inp.value); paint(); saveSoon(); });
  wrap.append(sp, inp, b); box.appendChild(wrap); paint();
}

/* أبعاد لوحة المحرر */
let aoView = { x: 0, y: 0, w: 1, h: 1 };
function aoSize() {
  const wrap = $('#aoCanvasWrap');
  const cw = wrap.clientWidth || 640, ch = wrap.clientHeight || 360;
  const dpr = window.devicePixelRatio || 1;
  if (aoCanvas.width !== Math.round(cw * dpr) || aoCanvas.height !== Math.round(ch * dpr)) {
    aoCanvas.width = Math.round(cw * dpr); aoCanvas.height = Math.round(ch * dpr);
  }
  let aw, ah;
  if (OUT.mode === 'input') { aw = state.comp.w; ah = state.comp.h; }
  else { const p = outPixelSize(selOut()); aw = p.w; ah = p.h; }
  const pad = 28 * dpr;
  const s = Math.min((aoCanvas.width - pad * 2) / aw, (aoCanvas.height - pad * 2) / ah);
  aoView = { w: aw * s, h: ah * s, x: (aoCanvas.width - aw * s) / 2, y: (aoCanvas.height - ah * s) / 2, dpr };
}
function toView(p) { return [aoView.x + p[0] * aoView.w, aoView.y + p[1] * aoView.h]; }
function fromView(x, y) { return [(x - aoView.x) / aoView.w, (y - aoView.y) / aoView.h]; }
function srcCorners(s) { const r = s.src; return [[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]]; }

function aoDraw() {
  const x = aoCtx, dpr = aoView.dpr || 1;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.clearRect(0, 0, aoCanvas.width, aoCanvas.height);
  const o = selOut();
  if (!o) return;
  x.fillStyle = '#05070b';
  x.fillRect(aoView.x, aoView.y, aoView.w, aoView.h);
  if (OUT.mode === 'input') {
    x.globalAlpha = 0.9;
    const ss = selSlice();
    const bg = (typeof v8SourceImage === 'function' && ss && !ss.mask) ? v8SourceImage(ss.input) : compImage();
    try { x.drawImage(bg, aoView.x, aoView.y, aoView.w, aoView.h); } catch (e) { /* لا صورة بعد */ }
    x.globalAlpha = 1;
    if (typeof v8DrawOtherScreens === 'function') v8DrawOtherScreens(x, o, dpr);
    o.slices.forEach((s, i) => {
      if (s.mask) return;
      const pts = srcCorners(s).map(toView);
      aoPoly(pts, i === OUT.selSlice ? '#3ee0ff' : 'rgba(255,255,255,0.45)', i === OUT.selSlice, dispName(s.name), dpr);
    });
  } else {
    // معاينة تقريبية لما يظهر على الشاشة
    o.slices.forEach((s) => {
      if (!s.on || s.mask) return;
      const xs = s.dst.map((p) => p[0]), ys = s.dst.map((p) => p[1]);
      const a = toView([Math.min(...xs), Math.min(...ys)]), b = toView([Math.max(...xs), Math.max(...ys)]);
      x.globalAlpha = 0.55;
      const ci = compImage();
      try { x.drawImage(ci, s.src.x * ci.width, s.src.y * ci.height, s.src.w * ci.width, s.src.h * ci.height, a[0], a[1], b[0] - a[0], b[1] - a[1]); } catch (e) { /* لا شيء */ }
      x.globalAlpha = 1;
    });
    o.slices.forEach((s) => {
      if (!s.mask || !s.on) return;
      const pts = s.dst.map(toView);
      x.beginPath(); pts.forEach((p, k) => (k ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath();
      x.fillStyle = '#000'; x.fill();
    });
    o.slices.forEach((s, i) => {
      const mesh = !s.mask && meshValid(s.warp);
      const col = i === OUT.selSlice ? (s.mask ? '#ffb020' : '#ff5fa2') : (s.mask ? 'rgba(255,176,32,0.6)' : 'rgba(255,255,255,0.45)');
      aoPoly(sliceOutline(s).map(toView), col, i === OUT.selSlice && !mesh, dispName(s.name), dpr);
      if (mesh && i === OUT.selSlice) aoMesh(s.warp, dpr);
    });
  }
  x.strokeStyle = 'rgba(255,255,255,0.25)';
  x.lineWidth = dpr;
  x.strokeRect(aoView.x, aoView.y, aoView.w, aoView.h);
  if (typeof v8DrawGuides === 'function') v8DrawGuides(x, dpr);
}
/* شبكة النقاط: الخطوط المنحنية ثم النقاط */
function aoMesh(w, dpr) {
  const x = aoCtx, n = w.n, k = (n - 1) * 6;
  x.lineWidth = dpr; x.strokeStyle = 'rgba(255,95,162,0.55)';
  for (let j = 0; j < n; j++) {
    x.beginPath();
    for (let i = 0; i <= k; i++) { const p = toView(meshEval(w, i / k, j / (n - 1))); if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }
    x.stroke();
  }
  for (let i = 0; i < n; i++) {
    x.beginPath();
    for (let j = 0; j <= k; j++) { const p = toView(meshEval(w, i / (n - 1), j / k)); if (j) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }
    x.stroke();
  }
  w.pts.forEach((q, idx) => {
    const p = toView(q);
    x.beginPath(); x.arc(p[0], p[1], 6 * dpr, 0, Math.PI * 2);
    x.fillStyle = aoDrag && aoDrag.meshPt === idx ? '#ff5fa2' : '#0a0c11'; x.fill();
    x.lineWidth = 2 * dpr; x.strokeStyle = '#ff5fa2'; x.stroke();
  });
}
function aoPoly(pts, color, active, label, dpr) {
  const x = aoCtx;
  x.beginPath();
  pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])));
  x.closePath();
  x.strokeStyle = color; x.lineWidth = (active ? 2 : 1) * dpr;
  x.fillStyle = active ? 'rgba(62,224,255,0.08)' : 'rgba(255,255,255,0.03)';
  x.fill(); x.stroke();
  x.fillStyle = color; x.font = (12 * dpr) + 'px sans-serif';
  x.fillText(label, pts[0][0] + 6 * dpr, pts[0][1] + 16 * dpr);
  if (!active) return;
  for (const p of pts) {
    x.beginPath(); x.arc(p[0], p[1], 7 * dpr, 0, Math.PI * 2);
    x.fillStyle = '#0a0c11'; x.fill(); x.lineWidth = 2 * dpr; x.strokeStyle = color; x.stroke();
  }
}
function pointInPoly(pt, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
    if (((yi > pt[1]) !== (yj > pt[1])) && (pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi)) inside = !inside;
  }
  return inside;
}
function aoPointer(e) {
  const r = aoCanvas.getBoundingClientRect();
  const dpr = aoView.dpr || 1;
  return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr];
}
function bindAoCanvas() {
  aoCanvas.addEventListener('pointerdown', (e) => {
    const o = selOut(); if (!o) return;
    const p = aoPointer(e);
    const hit = 12 * (aoView.dpr || 1);
    // زاوية الجزء المحدد أولًا
    const order = [OUT.selSlice].concat(o.slices.map((_, i) => i).filter((i) => i !== OUT.selSlice));
    for (const si of order) {
      const s = o.slices[si];
      if (OUT.mode === 'input' && s.mask) continue;
      const pts = (OUT.mode === 'input' ? srcCorners(s) : sliceOutline(s)).map(toView);
      const mesh = OUT.mode === 'output' && !s.mask && meshValid(s.warp);
      if (si === OUT.selSlice && mesh) {
        let best = -1, bd = hit;
        s.warp.pts.forEach((q, k) => { const v = toView(q); const d = Math.hypot(v[0] - p[0], v[1] - p[1]); if (d < bd) { bd = d; best = k; } });
        if (best >= 0) { aoDrag = { si, corner: -1, meshPt: best, start: fromView(p[0], p[1]), orig: JSON.parse(JSON.stringify(s)) }; aoCanvas.setPointerCapture(e.pointerId); aoDraw(); return; }
      }
      if (si === OUT.selSlice && !mesh) {
        const ci = pts.findIndex((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < hit);
        if (ci >= 0) { aoDrag = { si, corner: ci, start: fromView(p[0], p[1]), orig: JSON.parse(JSON.stringify(s)) }; aoCanvas.setPointerCapture(e.pointerId); return; }
      }
      if (pointInPoly(p, pts)) {
        if (OUT.selSlice !== si) { OUT.selSlice = si; aoBuild(); }
        aoDrag = { si, corner: -1, start: fromView(p[0], p[1]), orig: JSON.parse(JSON.stringify(s)) };
        aoCanvas.setPointerCapture(e.pointerId);
        return;
      }
    }
    // v10: الضغط على جزء شاشة أخرى في الصورة يختار تلك الشاشة مباشرة (بلا رجوع إلى القائمة في الأعلى)
    if (OUT.mode === 'input') {
      for (let oi = 0; oi < OUT.list.length; oi++) {
        const q = OUT.list[oi];
        if (q === o) continue;
        const si = q.slices.findIndex((s) => !s.mask && pointInPoly(p, srcCorners(s).map(toView)));
        if (si >= 0) {
          OUT.sel = oi; OUT.selSlice = si;
          aoBuild();
          const q2 = selOut(), s2 = q2.slices[si];
          aoDrag = { si, corner: -1, start: fromView(p[0], p[1]), orig: JSON.parse(JSON.stringify(s2)) };
          aoCanvas.setPointerCapture(e.pointerId);
          if (typeof toast === 'function') toast(t('aoPicked', { name: dispName(q.name) }));
          return;
        }
      }
    }
  });
  aoCanvas.addEventListener('pointermove', (e) => {
    if (!aoDrag) return;
    const o = selOut(); const s = o.slices[aoDrag.si]; if (!s) return;
    const p = aoPointer(e);
    const cur = fromView(p[0], p[1]);
    let dx = cur[0] - aoDrag.start[0], dy = cur[1] - aoDrag.start[1];
    const snap = (v) => (e.shiftKey ? v : (Math.abs(v - Math.round(v * 20) / 20) < 0.006 ? Math.round(v * 20) / 20 : v));
    const mag = typeof v8Magnet === 'function' && !e.shiftKey ? v8Magnet(o, s) : null; // v8: مغناطيس
    if (mag) mag.reset();
    if (OUT.mode === 'input') {
      const r0 = aoDrag.orig.src;
      if (aoDrag.corner < 0) {
        let nx = clamp(r0.x + dx, 0, 1 - r0.w), ny = clamp(r0.y + dy, 0, 1 - r0.h);
        if (mag) { nx = mag.moveX(nx, r0.w); ny = mag.moveY(ny, r0.h); } else { nx = snap(nx); ny = snap(ny); }
        s.src.x = clamp(nx, 0, 1 - r0.w); s.src.y = clamp(ny, 0, 1 - r0.h);
      } else if (mag) {
        let x1 = r0.x, y1 = r0.y, x2 = r0.x + r0.w, y2 = r0.y + r0.h;
        const c = aoDrag.corner;
        if (c === 0 || c === 3) x1 = clamp(mag.x(x1 + dx), 0, x2 - 0.01); else x2 = clamp(mag.x(x2 + dx), x1 + 0.01, 1);
        if (c === 0 || c === 1) y1 = clamp(mag.y(y1 + dy), 0, y2 - 0.01); else y2 = clamp(mag.y(y2 + dy), y1 + 0.01, 1);
        s.src = { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
      } else {
        let x1 = r0.x, y1 = r0.y, x2 = r0.x + r0.w, y2 = r0.y + r0.h;
        const c = aoDrag.corner;
        if (c === 0 || c === 3) x1 = snap(clamp(x1 + dx, 0, x2 - 0.01)); else x2 = snap(clamp(x2 + dx, x1 + 0.01, 1));
        if (c === 0 || c === 1) y1 = snap(clamp(y1 + dy, 0, y2 - 0.01)); else y2 = snap(clamp(y2 + dy, y1 + 0.01, 1));
        s.src = { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
      }
    } else if (aoDrag.meshPt >= 0 && meshValid(s.warp)) {
      const q = aoDrag.orig.warp.pts[aoDrag.meshPt];
      s.warp.pts[aoDrag.meshPt] = [snap(clamp(q[0] + dx, -1, 2)), snap(clamp(q[1] + dy, -1, 2))];
    } else if (aoDrag.corner < 0) {
      if (mag) { const d2 = mag.moveQuad(aoDrag.orig.dst, dx, dy); dx = d2[0]; dy = d2[1]; }
      s.dst = aoDrag.orig.dst.map((q) => [q[0] + dx, q[1] + dy]);
      if (meshValid(s.warp) && aoDrag.orig.warp) s.warp.pts = aoDrag.orig.warp.pts.map((q) => [q[0] + dx, q[1] + dy]);
    } else {
      const q = aoDrag.orig.dst[aoDrag.corner];
      s.dst[aoDrag.corner] = mag ? [mag.x(clamp(q[0] + dx, -1, 2)), mag.y(clamp(q[1] + dy, -1, 2))] : [snap(clamp(q[0] + dx, -1, 2)), snap(clamp(q[1] + dy, -1, 2))];
    }
    aoDraw();
  });
  const end = () => { if (typeof v8ClearGuides === 'function') v8ClearGuides(); if (aoDrag) { aoDrag = null; aoProps(); saveSoon(); } aoDraw(); };
  aoCanvas.addEventListener('pointerup', end);
  aoCanvas.addEventListener('pointercancel', end);
  new ResizeObserver(() => { if (!$('#aoModal').hidden) { aoSize(); aoDraw(); } }).observe($('#aoCanvasWrap'));
}

function outputsRelabel() {
  paintLive();
  if (!$('#aoModal').hidden) aoBuild();
}

async function outputsInit(saved) {
  await refreshDisplays(false);
  outputsLoad(saved);
  $('#btnLive').addEventListener('click', () => { if (isLearning()) return; if (outputsAnyLive()) outputsStopAll(); else outputsStartAll(); });
  $('#btnOutputs').addEventListener('click', aoOpen);
  $('#aoClose').addEventListener('click', aoClose);
  $('#aoModal').addEventListener('pointerdown', (e) => { if (e.target.id === 'aoModal') aoClose(); });
  $('#aoSpread').addEventListener('click', layoutSpread);
  $('#aoSame').addEventListener('click', layoutSame);
  $('#aoAddOut').addEventListener('click', () => {
    const used = new Set(OUT.list.map((o) => String(o.displayId)));
    const free = OUT.displays.find((d) => !d.primary && !used.has(String(d.id)));
    OUT.list.push(newOutput(OUT.list.length + 1, free || null));
    OUT.sel = OUT.list.length - 1; OUT.selSlice = 0;
    if (OUT.layout === 'spread') layoutSpread(); else { if (state.compMode === 'auto') applyResolution(); aoChanged(); }
  });
  $('#aoAddSlice').addEventListener('click', () => {
    const o = selOut();
    const s = newSlice(o.slices.length + 1);
    s.src = { x: 0.25, y: 0.25, w: 0.5, h: 0.5 };
    s.dst = [[0.25, 0.25], [0.75, 0.25], [0.75, 0.75], [0.25, 0.75]];
    o.slices.push(s);
    OUT.selSlice = o.slices.length - 1;
    aoChanged();
  });
  $('#aoAddMask').addEventListener('click', () => {
    const o = selOut();
    const n = o.slices.filter((x) => x.mask).length + 1;
    o.slices.push(newMask(n));
    OUT.selSlice = o.slices.length - 1; OUT.mode = 'output';
    aoBuild(); saveSoon();
  });
  for (const b of $$('#aoModeSeg button')) b.addEventListener('click', () => { OUT.mode = b.dataset.v; aoBuild(); });
  bindAoCanvas();
  if (window.vjAPI && window.vjAPI.onDisplaysChanged) window.vjAPI.onDisplaysChanged(() => refreshDisplays(true));
  window.addEventListener('beforeunload', () => { for (const o of OUT.list) closeOutputWin(o); });
  paintLive();
}
