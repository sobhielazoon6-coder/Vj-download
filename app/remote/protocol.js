'use strict';
/* vj_v6 — بروتوكول التحكم عن بعد، الإصدار 1
   طبقة مستقلة عن واجهة البرنامج: أي تطبيق (Android أو iOS أو متصفح) يتكلم نفس الرسائل.
   التوثيق الكامل في docs/REMOTE_API.md */

const PROTOCOL = 'vjremote';
const PROTOCOL_VERSION = 1;

/* الصلاحيات: كل صلاحية تشمل ما تحتها في الترتيب */
const ROLES = ['viewer', 'lighting', 'operator', 'owner'];
const roleRank = (r) => ROLES.indexOf(r);
const isRole = (r) => ROLES.includes(r);

/* فحص القيم */
const isStr = (v, max) => typeof v === 'string' && v.length > 0 && v.length <= (max || 64);
const isNum = (v) => typeof v === 'number' && isFinite(v);
const isInt = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
const isBool = (v) => typeof v === 'boolean';
const layer = (p) => isStr(p.l, 16);

/* قائمة الأوامر: من يملك الحق، وهل هو خطِر يحتاج تأكيدًا، وكيف نفحص المعطيات.
   الأمر الخطِر يُرفض ما لم يرسل الهاتف confirm: true بعد سؤال المستخدم. */
const COMMANDS = {
  // تشغيل
  'clip.trigger':   { role: 'operator', check: (p) => layer(p) && isInt(p.c, 0, 99) },
  'column.trigger': { role: 'operator', check: (p) => isInt(p.c, 0, 99) },
  'layer.stop':     { role: 'operator', check: layer },
  'layer.playAll':  { role: 'operator', check: layer },
  'layer.next':     { role: 'operator', check: layer },
  'layer.restart':  { role: 'operator', check: layer },
  'layer.select':   { role: 'operator', check: layer },
  'layer.param':    { role: 'operator', check: (p) => layer(p) && isStr(p.k, 24) && (isNum(p.v) || isBool(p.v) || isStr(p.v, 16)) },
  'show.stopAll':   { role: 'operator', danger: true, check: () => true },
  'output.live':    { role: 'operator', check: (p) => isBool(p.on), dangerIf: (p) => p.on === false },
  'audio.master':   { role: 'operator', check: (p) => isNum(p.v) },
  'audio.muteAll':  { role: 'operator', check: (p) => p.on === undefined || isBool(p.on) },
  // إضاءة الصورة العامة (متاحة لصلاحية الإضاءة أيضًا)
  'video.master':   { role: 'lighting', check: (p) => isNum(p.v) },
  'video.blackout': { role: 'lighting', check: (p) => isBool(p.on), dangerIf: (p) => p.on === true },
  // المشاهد (المشهد = عمود في الشبكة)
  'scene.cue':      { role: 'operator', check: (p) => isInt(p.c, 0, 99) },
  'scene.take':     { role: 'operator', check: () => true },
  'scene.go':       { role: 'operator', check: () => true },
  'scene.stop':     { role: 'operator', check: (p) => isInt(p.c, 0, 99) },
  // مكتبة الوسائط (الملفات التي أُضيفت إلى البرنامج فقط، لا تصفح لملفات الحاسوب)
  'media.play':     { role: 'operator', check: (p) => isStr(p.id, 24) && (p.l === undefined || layer(p)) },
  'media.add':      { role: 'operator', check: (p) => isStr(p.id, 24) && layer(p) },
  'clip.remove':    { role: 'operator', danger: true, check: (p) => layer(p) && isInt(p.c, 0, 99) },
  // الشاشات واحدة واحدة
  'output.start':   { role: 'operator', check: (p) => isStr(p.id, 40) },
  'output.stop':    { role: 'operator', danger: true, check: (p) => isStr(p.id, 40) },
  'output.mode':    { role: 'operator', check: (p) => isStr(p.id, 40) && ['normal', 'test', 'black'].includes(p.mode), dangerIf: (p) => p.mode !== 'normal' },
  // v10: تثبيت التحديث الجاهز على الكمبيوتر (يُعاد تشغيل البرنامج)، للمالك وبعد تأكيد
  'app.update':     { role: 'owner', danger: true, check: () => true },
  // قفل الأوامر: جهاز واحد يتحكم والباقون يشاهدون (المالك يستطيع دائمًا)
  'control.lock':   { role: 'operator', local: true, check: (p) => isBool(p.on) },
  // إدارة الأجهزة (للمالك فقط)
  'devices.list':   { role: 'owner', local: true, check: () => true },
  'devices.revoke': { role: 'owner', local: true, danger: true, check: (p) => isStr(p.id, 40) },
  'devices.role':   { role: 'owner', local: true, check: (p) => isStr(p.id, 40) && isRole(p.role) },
  'devices.disconnectAll': { role: 'owner', local: true, danger: true, check: () => true }
};

function checkCommand(name, params, role) {
  const def = COMMANDS[name];
  if (!def) return { error: 'unknown_command' };
  if (roleRank(role) < roleRank(def.role)) return { error: 'forbidden' };
  if (!params || typeof params !== 'object' || Array.isArray(params)) return { error: 'bad_params' };
  if (!def.check(params)) return { error: 'bad_params' };
  const danger = !!def.danger || (def.dangerIf ? !!def.dangerIf(params) : false);
  if (danger && params.confirm !== true) return { error: 'confirm_required' };
  return { ok: true, def, danger };
}

/* ما يُسمح لكل صلاحية برؤيته من الأوامر (يُرسل للهاتف ليخفي الأزرار غير المسموحة) */
function allowedCommands(role) {
  return Object.keys(COMMANDS).filter((k) => roleRank(role) >= roleRank(COMMANDS[k].role));
}

/* الأوامر الخطرة كما يعرضها الهاتف قبل الإرسال */
function dangerList() {
  return Object.keys(COMMANDS).filter((k) => COMMANDS[k].danger || COMMANDS[k].dangerIf);
}

module.exports = { dangerList, PROTOCOL, PROTOCOL_VERSION, ROLES, roleRank, isRole, COMMANDS, checkCommand, allowedCommands };
