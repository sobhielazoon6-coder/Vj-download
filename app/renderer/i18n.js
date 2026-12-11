'use strict';
/* vj_v5 — اللغتان العربية والإنكليزية */
const I18N = {
  ar: {
    tagline: 'برنامج عرض فيديو مباشر',
    addMedia: 'إضافة ملفات', addLayer: 'إضافة طبقة', composition: 'دقة الإخراج', compAuto: 'تلقائي من الشاشات', custom: 'مخصص',
    performance: 'الأداء', qHigh: 'دقة كاملة', qAuto: 'تلقائي', qBalanced: 'متوازن 1080', qLight: 'خفيف 720',
    advancedOutput: 'الشاشات المتقدمة', learn: 'ربط MIDI/DMX', resolution: 'الدقة',
    learnHint: 'اضغط على أي زر أو منزلق، ثم حرّك المقبض أو اضغط الزر في جهاز MIDI أو DMX لربطه. الزر الأيمن يحذف الربط.',
    done: 'تم', clipGrid: 'شبكة المقاطع', gridHint: 'اضغط خلية لتشغيلها · اضغط اسم المقطع لمعاينته · Ctrl+ضغط لتحديد عدة مقاطع · الزر الأيمن للحذف · اسحب الملفات إلى الخلايا',
    preview: 'المعاينة', previewEmpty: 'اضغط على مقطع في الشبكة ليظهر هنا', master: 'الإضاءة العامة', masterVol: 'الصوت العام',
    tabControl: 'التحكم', tabClip: 'المقطع', reset: 'إعادة الضبط', playback: 'طريقة التشغيل',
    pmLoop: 'تكرار المقطع', pmNext: 'قائمة متتالية', pmRandom: 'عشوائي', imgDur: 'مدة الصورة',
    playAll: 'تشغيل الكل من البداية', nextClip: 'المقطع التالي',
    audio: 'الصوت', volume: 'مستوى الصوت', muteLayer: 'كتم الطبقة', audioFade: 'تلاشي الصوت مع الانتقال',
    audioOut: 'مخرج الصوت', audioOutHint: 'اختر كرت الصوت أو السماعة التي يخرج منها صوت البرنامج.', audioDefault: 'الجهاز الافتراضي', audioDevice: 'جهاز صوت',
    muteAll: 'كتم الكل', unmuteAll: 'إلغاء الكتم',
    transition: 'الانتقال', trCut: 'قطع', trFade: 'تلاشٍ', trWipe: 'مسح', trBlack: 'عبر الأسود', trZoom: 'تكبير', transDur: 'مدة الانتقال',
    blendMode: 'طريقة الدمج', bmNormal: 'عادي', bmAdd: 'إضافة', bmScreen: 'شاشة', bmMultiply: 'ضرب',
    colors: 'الألوان', bright: 'السطوع', contrast: 'التباين', sat: 'التشبع', hue: 'تدوير اللون', tint: 'صبغة لونية',
    effects: 'المؤثرات', blur: 'تمويه', pixel: 'بكسلة', strobe: 'وميض', speed: 'السرعة', mirror: 'مرآة', invert: 'عكس الألوان',
    opacity: 'الشفافية',
    sizeFit: 'القياس', fitFit: 'ملاءمة', fitFill: 'ملء', fitStretch: 'تمديد', fitNative: 'الحجم الأصلي',
    scale: 'التكبير', posX: 'أفقي', posY: 'عمودي', rotation: 'تدوير', resetSize: 'إعادة القياس', selectRow: 'تحديد كل مقاطع الطبقة',
    multiSelHint: 'أي تغيير هنا يطبق على كل المقاطع المحددة.', noClipSel: 'اضغط على مقطع لتعديل قياسه، أو Ctrl+ضغط لتحديد عدة مقاطع.',
    nClipsSelected: '{n} مقاطع محددة',
    artReceive: 'استقبال Art-Net', universeOffset: 'رقم Universe', mappings: 'الروابط',
    learnHowTo: 'اضغط زر «ربط MIDI/DMX» في الأعلى لبدء الربط.', clearMaps: 'حذف كل الروابط',
    spreadH: 'توزيع أفقي على الشاشات', sameAll: 'نفس الصورة على كل الشاشات', close: 'إغلاق',
    screens: 'الشاشات', addScreen: 'إضافة شاشة', slices: 'الأجزاء', addSlice: 'إضافة جزء',
    inputSel: 'اختيار من الصورة', outputTf: 'شكل الإخراج',
    layerN: 'طبقة {n}', stopLayer: 'إيقاف الطبقة', removeLayer: 'حذف الطبقة', loading: 'جارٍ التحميل…', stopped: 'متوقفة',
    blackout: 'شاشة سوداء', unblackout: 'إظهار الصورة',
    maxLayers: 'الحد الأعلى {n} طبقة.', layerAdded: 'أضيفت الطبقة {n}.', lastLayer: 'لا يمكن حذف آخر طبقة.',
    confirmRemoveLayer: 'حذف الطبقة {n} مع كل مقاطعها؟',
    gpuLost: 'توقفت البطاقة الرسومية لحظة، جارٍ الاستعادة…', gpuBack: 'عادت البطاقة الرسومية للعمل.',
    loadTimeout: 'تعذر تحميل {name}.', autoLowered: 'خُفّضت الدقة تلقائيًا ليبقى العرض سلسًا.',
    cantPlay: 'لا يمكن تشغيل {name}. جرّب ملف MP4.', noClipsInLayer: 'لا توجد مقاطع في هذه الطبقة.',
    notMedia: 'هذه ليست ملفات فيديو أو صور أو صوت.', gridFull: 'الشبكة ممتلئة، لم يُضف {n} ملف. أضف طبقة جديدة.',
    added: 'أضيف {n} ملف.', layerReset: 'أعيد ضبط الطبقة {n}.',
    noWebgl: 'البطاقة الرسومية لا تدعم WebGL. حدّث تعريف كرت الشاشة ثم أعد التشغيل.'
  },
  en: {
    tagline: 'Live video performance',
    addMedia: 'Add media', addLayer: 'Add layer', composition: 'Output resolution', compAuto: 'Auto from screens', custom: 'Custom',
    performance: 'Performance', qHigh: 'Full resolution', qAuto: 'Auto', qBalanced: 'Balanced 1080', qLight: 'Light 720',
    advancedOutput: 'Advanced output', learn: 'MIDI/DMX map', resolution: 'Resolution',
    learnHint: 'Click any button or slider, then move a knob or press a key on your MIDI or DMX device to link it. Right-click removes a link.',
    done: 'Done', clipGrid: 'Clip grid', gridHint: 'Click a cell to play · Click a clip name to preview · Ctrl+click to select several · Right-click to delete · Drag files onto cells',
    preview: 'Preview', previewEmpty: 'Click a clip in the grid to see it here', master: 'Master', masterVol: 'Master volume',
    tabControl: 'Control', tabClip: 'Clip', reset: 'Reset', playback: 'Playback',
    pmLoop: 'Loop clip', pmNext: 'Playlist', pmRandom: 'Random', imgDur: 'Image duration',
    playAll: 'Play all from start', nextClip: 'Next clip',
    audio: 'Audio', volume: 'Volume', muteLayer: 'Mute layer', audioFade: 'Fade audio with transition',
    audioOut: 'Audio output', audioOutHint: 'Choose the sound card or speaker the program plays through.', audioDefault: 'Default device', audioDevice: 'Audio device',
    muteAll: 'Mute all', unmuteAll: 'Unmute',
    transition: 'Transition', trCut: 'Cut', trFade: 'Fade', trWipe: 'Wipe', trBlack: 'Via black', trZoom: 'Zoom', transDur: 'Duration',
    blendMode: 'Blend mode', bmNormal: 'Normal', bmAdd: 'Add', bmScreen: 'Screen', bmMultiply: 'Multiply',
    colors: 'Colors', bright: 'Brightness', contrast: 'Contrast', sat: 'Saturation', hue: 'Hue', tint: 'Tint',
    effects: 'Effects', blur: 'Blur', pixel: 'Pixelate', strobe: 'Strobe', speed: 'Speed', mirror: 'Mirror', invert: 'Invert',
    opacity: 'Opacity',
    sizeFit: 'Size', fitFit: 'Fit', fitFill: 'Fill', fitStretch: 'Stretch', fitNative: 'Native',
    scale: 'Scale', posX: 'X', posY: 'Y', rotation: 'Rotation', resetSize: 'Reset size', selectRow: 'Select whole layer',
    multiSelHint: 'Changes here apply to every selected clip.', noClipSel: 'Click a clip to size it, or Ctrl+click to select several.',
    nClipsSelected: '{n} clips selected',
    artReceive: 'Receive Art-Net', universeOffset: 'Universe', mappings: 'Mappings',
    learnHowTo: 'Press “MIDI/DMX map” at the top to start mapping.', clearMaps: 'Clear all mappings',
    spreadH: 'Spread across screens', sameAll: 'Same image on all screens', close: 'Close',
    screens: 'Screens', addScreen: 'Add screen', slices: 'Slices', addSlice: 'Add slice',
    inputSel: 'Input selection', outputTf: 'Output transform',
    layerN: 'Layer {n}', stopLayer: 'Stop layer', removeLayer: 'Remove layer', loading: 'Loading…', stopped: 'Stopped',
    blackout: 'Blackout', unblackout: 'Show output',
    maxLayers: 'Maximum is {n} layers.', layerAdded: 'Layer {n} added.', lastLayer: 'The last layer cannot be removed.',
    confirmRemoveLayer: 'Remove layer {n} and all its clips?',
    gpuLost: 'The graphics card paused, recovering…', gpuBack: 'Graphics card is back.',
    loadTimeout: 'Could not load {name}.', autoLowered: 'Resolution lowered automatically to keep playback smooth.',
    cantPlay: 'Cannot play {name}. Try an MP4 file.', noClipsInLayer: 'This layer has no clips.',
    notMedia: 'These are not video, image or audio files.', gridFull: 'The grid is full; {n} file(s) not added. Add a new layer.',
    added: '{n} file(s) added.', layerReset: 'Layer {n} reset.',
    noWebgl: 'This graphics card does not support WebGL. Update the graphics driver and restart.'
  }
};
let LANG = 'ar';
function currentLang() { return LANG; }
function t(key, vars) {
  let s = (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || I18N.ar[key] || key;
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(String(vars[k]));
  return s;
}
function i18nAdd(dict) {
  for (const lang of ['ar', 'en']) if (dict[lang]) Object.assign(I18N[lang], dict[lang]);
}
function applyI18n(root) {
  root = root || document;
  for (const el of root.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  for (const el of root.querySelectorAll('[data-i18n-title]')) el.title = t(el.dataset.i18nTitle);
}
function setLang(l) {
  LANG = l === 'en' ? 'en' : 'ar';
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('ltr', LANG === 'en');
}
