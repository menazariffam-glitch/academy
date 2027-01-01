/* Casino Academy - app logic */
(function () {
'use strict';

var API = window.API_URL || '';
var TOKEN_KEY = 'ca.token', LANG_KEY = 'ca.lang', NAME_KEY = 'ca.name';

var S = { lang: 'en', token: '', user: null, progress: {}, messages: [], unread: 0, view: { name: 'home' }, ready: false, busy: false };

/* ---------------- i18n ---------------- */
var T = {
  appName: { en: 'Casino Academy', ar: 'أكاديمية الكازينو' },
  tag: { en: 'Learn · Practise · Get certified', ar: 'اتعلم · اتمرن · خد شهادة' },
  home: { en: 'Home', ar: 'الرئيسية' },
  courses: { en: 'Courses', ar: 'الكورسات' },
  messages: { en: 'Messages', ar: 'الرسايل' },
  team: { en: 'Team', ar: 'الفريق' },
  profile: { en: 'Profile', ar: 'حسابي' },
  admin: { en: 'Admin', ar: 'أدمن' },
  manager: { en: 'Manager', ar: 'مانجر' },
  employee: { en: 'Employee', ar: 'موظف' },
  signIn: { en: 'Sign in', ar: 'تسجيل الدخول' },
  signOut: { en: 'Sign out', ar: 'خروج' },
  name: { en: 'Name', ar: 'الاسم' },
  password: { en: 'Password', ar: 'الباسورد' },
  welcome: { en: 'Welcome back', ar: 'أهلاً بيك تاني' },
  yourProgress: { en: 'Your progress', ar: 'تقدمك' },
  level: { en: 'Level', ar: 'المستوى' },
  xp: { en: 'points', ar: 'نقطة' },
  continueLearning: { en: 'Continue learning', ar: 'كمّل تعلّم' },
  startLearning: { en: 'Start learning', ar: 'ابدأ التعلّم' },
  careerPath: { en: 'Career path', ar: 'مسار الكارير' },
  lessons: { en: 'lessons', ar: 'درس' },
  quiz: { en: 'Final quiz', ar: 'الاختبار النهائي' },
  certificate: { en: 'Certificate', ar: 'الشهادة' },
  comingNext: { en: 'Coming next', ar: 'قريب' },
  markDone: { en: 'Mark as done and continue', ar: 'خلصته، كمّل' },
  back: { en: 'Back', ar: 'رجوع' },
  passMark: { en: 'Pass mark 8 of 10', ar: 'النجاح 8 من 10' },
  retake: { en: 'Retake the quiz', ar: 'أعد الاختبار' },
  startQuiz: { en: 'Start the quiz', ar: 'ابدأ الاختبار' },
  passed: { en: 'Passed', ar: 'ناجح' },
  failed: { en: 'Not this time', ar: 'مش المرة دي' },
  youScored: { en: 'You scored', ar: 'نتيجتك' },
  correct: { en: 'Correct', ar: 'صح' },
  wrong: { en: 'Wrong', ar: 'غلط' },
  viewCertificate: { en: 'View your certificate', ar: 'شوف شهادتك' },
  print: { en: 'Print / Save PDF', ar: 'طباعة / حفظ PDF' },
  next: { en: 'Next', ar: 'التالي' },
  finish: { en: 'Finish', ar: 'خلص' },
  question: { en: 'Question', ar: 'سؤال' },
  of: { en: 'of', ar: 'من' },
  noMessages: { en: 'No messages yet.', ar: 'مفيش رسايل لحد الآن.' },
  compose: { en: 'New message', ar: 'رسالة جديدة' },
  audience: { en: 'Who sees it', ar: 'مين يشوفها' },
  everyone: { en: 'Everyone', ar: 'الكل' },
  title: { en: 'Title', ar: 'العنوان' },
  body: { en: 'Message', ar: 'الرسالة' },
  send: { en: 'Send', ar: 'إرسال' },
  sent: { en: 'Message sent', ar: 'الرسالة اتبعتت' },
  addEmployee: { en: 'Add account', ar: 'إضافة حساب' },
  role: { en: 'Role', ar: 'الوظيفة' },
  department: { en: 'Department', ar: 'القسم' },
  save: { en: 'Save', ar: 'حفظ' },
  saved: { en: 'Saved', ar: 'اتحفظ' },
  quizBest: { en: 'Quiz best', ar: 'أحسن نتيجة' },
  attempts: { en: 'Attempts', ar: 'عدد المرات' },
  notTaken: { en: 'Not taken yet', ar: 'لسه ما اتعملش' },
  wrongLogin: { en: 'Name or password is not right.', ar: 'الاسم أو الباسورد مش مظبوط.' },
  demoAccounts: { en: 'Demo accounts, tap to fill', ar: 'حسابات تجريبية، اضغط تملى لوحدها' },
  loading: { en: 'Loading…', ar: 'بيحمّل…' },
  offline: { en: 'Could not reach the server. Check the connection and try again.', ar: 'مش قادر أوصل للسيرفر. اتأكد من النت وجرب تاني.' },
  certificateNote: { en: 'This certificate records the training result in Casino Academy.', ar: 'الشهادة دي بتسجّل نتيجة التدريب في أكاديمية الكازينو.' },
  awardedTo: { en: 'Awarded to', ar: 'اتمنحت لـ' },
  forCompleting: { en: 'for completing', ar: 'لإنه خلّص' },
  score: { en: 'Score', ar: 'النتيجة' },
  date: { en: 'Date', ar: 'التاريخ' },
  certNo: { en: 'Certificate no.', ar: 'رقم الشهادة' },
  outline: { en: 'What is inside', ar: 'اللي جواها' },
  soonNote: { en: 'The lessons are being written now. You will see them here first.', ar: 'الدروس بتتكتب دلوقتي. هتشوفها هنا الأول.' },
  unread: { en: 'unread', ar: 'جديد' },
  depts: { en: 'Departments', ar: 'الأقسام' },
  progressLabel: { en: 'Progress', ar: 'التقدم' },
  noAccess: { en: 'This screen is for managers and admins.', ar: 'الشاشة دي للمانجر والأدمن.' },
  adminOnly: { en: 'Only an admin can send messages.', ar: 'الأدمن بس اللي يبعت رسايل.' },
  askName: { en: 'Type your name and password.', ar: 'اكتب اسمك والباسورد.' },
  userTaken: { en: 'This name already has an account.', ar: 'الاسم ده عليه حساب بالفعل.' },
  you: { en: 'You', ar: 'انت' },
  myLearning: { en: 'My learning', ar: 'تعلّمي' },
  lastUpdate: { en: 'Updated', ar: 'آخر تحديث' },
  startHere: { en: 'Start here', ar: 'ابدأ من هنا' }
};

function t(k) { var o = T[k]; return o ? (o[S.lang] || o.en) : k; }
function L(o) { if (!o) return ''; if (typeof o === 'string') return o; return o[S.lang] || o.en || ''; }

/* ---------------- dom helpers ---------------- */
function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function toast(msg) { var el = $('toast'); if (!el) return; el.textContent = msg; el.className = 'toast on'; clearTimeout(el._t); el._t = setTimeout(function () { el.className = 'toast'; }, 2200); }
function num(n) { return (n == null ? 0 : n).toLocaleString('en-US'); }
function today() { try { return new Date().toLocaleDateString(S.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return new Date().toDateString(); } }

/* ---------------- api (jsonp) ---------------- */
var seq = 0;
function api(params) {
  return new Promise(function (resolve, reject) {
    if (!API) { reject(new Error('no endpoint')); return; }
    var q = [];
    Object.keys(params).forEach(function (k) {
      var v = params[k];
      if (v === undefined || v === null) return;
      q.push(encodeURIComponent(k) + '=' + encodeURIComponent(v));
    });
    q.push('_=' + Date.now());
    var url = API + (API.indexOf('?') >= 0 ? '&' : '?') + q.join('&');
    var done = false;
    var timer = setTimeout(function () { if (!done) { done = true; reject(new Error('timeout')); } }, 25000);
    fetch(url, { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.text(); }).then(function (txt) {
      if (done) return;
      done = true; clearTimeout(timer);
      var s = String(txt || '').trim();
      var m = s.match(/^[A-Za-z0-9_$.]+\(([\s\S]*)\)\s*;?$/);
      if (m) s = m[1];
      try { resolve(JSON.parse(s)); } catch (e) { reject(new Error('bad response')); }
    }).catch(function (e) {
      if (done) return;
      done = true; clearTimeout(timer);
      reject(e);
    });
  });
}

/* ---------------- offline queue ---------------- */
var QUEUE_KEY = 'ca.queue';

function queueRead() {
  try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch (e) { return []; }
}
function queueWrite(q) {
  try { localStorage.setItem(QUEUE_KEY, JSON.stringify(q)); } catch (e) { }
}
function queueWho() { return (S.user && S.user.id) || ''; }

function queueAdd(item) {
  var q = queueRead();
  q = q.filter(function (x) {
    if (x.who !== item.who) return true;
    if (item.action === 'lesson') return !(x.action === 'lesson' && x.course === item.course && x.lesson === item.lesson);
    return !(x.action === 'quiz' && x.course === item.course);
  });
  q.push(item);
  queueWrite(q);
}

var flushing = false;
function queueCount() {
  var who = queueWho();
  return queueRead().filter(function (x) { return x.who === who; }).length;
}

function queueFlush() {
  if (flushing || !S.token) return Promise.resolve(0);
  var who = queueWho();
  var q = queueRead();
  var item = null;
  for (var i = 0; i < q.length; i++) { if (q[i].who === who) { item = q[i]; break; } }
  if (!item) return Promise.resolve(0);
  flushing = true;
  var params = { action: item.action, token: S.token, course: item.course };
  if (item.action === 'lesson') params.lesson = item.lesson;
  else { params.score = item.score; params.total = item.total; }
  return api(params).then(function (res) {
    flushing = false;
    var rest = queueRead().filter(function (x) { return !(x.who === item.who && x.action === item.action && x.course === item.course && (x.lesson || '') === (item.lesson || '')); });
    queueWrite(rest);
    if (res && res.ok && res.progress) { S.progress = res.progress; }
    if (queueCount() > 0) return queueFlush().then(function (n) { return n + 1; });
    return 1;
  }).catch(function () { flushing = false; return 0; });
}

function queueAfterOnline() {
  if (!queueCount()) return;
  queueFlush().then(function (n) {
    if (n > 0) { render(); toast(S.lang === 'ar' ? 'اتسجل اللي خلصته وأنت أوف لاين' : 'What you finished offline is saved'); }
  });
}

function hashPass(pw) {
  if (window.crypto && crypto.subtle && crypto.subtle.digest) {
    try {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      });
    } catch (e) { /* fall through */ }
  }
  return Promise.resolve('plain:' + pw);
}

/* ---------------- progress model ---------------- */
function passMark(c) { return Math.ceil((c.quiz.length) * 0.8); }
function passText(c) { return S.lang === 'ar' ? ('النجاح ' + passMark(c) + ' من ' + c.quiz.length) : ('Pass mark ' + passMark(c) + ' of ' + c.quiz.length); }
function courseById(id) { var c = window.CONTENT.courses; for (var i = 0; i < c.length; i++) if (c[i].id === id) return c[i]; return null; }
function prog(courseId) {
  var p = S.progress[courseId] || { lessons: [], best: 0, attempts: 0 };
  if (!Array.isArray(p.lessons)) p.lessons = [];
  return p;
}
function xpFor() {
  var total = 0;
  window.CONTENT.courses.forEach(function (c) {
    if (!c.live) return;
    var r = courseResult(c);
    total += r.done * 10;
    if (r.passed) total += 50;
    if (r.pctScore) total += Math.round(r.pctScore / 10);
  });
  return total;
}

var LEVELS = [
  { at: 0, en: 'Rookie', ar: 'مبتدئ' },
  { at: 40, en: 'Trainee', ar: 'متدرب' },
  { at: 90, en: 'Dealer', ar: 'ديلر' },
  { at: 150, en: 'Senior dealer', ar: 'ديلر أول' },
  { at: 220, en: 'Table inspector', ar: 'انسبكتور' }
];
function levelInfo() {
  var xp = xpFor(), i = 0;
  for (var k = 0; k < LEVELS.length; k++) if (xp >= LEVELS[k].at) i = k;
  var cur = LEVELS[i], next = LEVELS[i + 1];
  var span = next ? next.at - cur.at : 1;
  var into = next ? (xp - cur.at) : 1;
  return { n: i + 1, xp: xp, name: cur, next: next, pct: next ? Math.max(4, Math.min(100, Math.round(into / span * 100))) : 100 };
}
function lessonKey(e) { return String(e).split('|')[0]; }
function lessonDone(p, id) {
  var list = (p && p.lessons) || [];
  for (var i = 0; i < list.length; i++) if (lessonKey(list[i]) === id) return true;
  return false;
}
function lessonScore(p, id) {
  var list = (p && p.lessons) || [], best = null;
  for (var i = 0; i < list.length; i++) {
    var parts = String(list[i]).split('|');
    if (parts[0] !== id || !parts[1]) continue;
    var a = parts[1].split('/');
    var sc = { correct: Number(a[0]) || 0, total: Number(a[1]) || 0 };
    if (!best || (sc.total && sc.correct / sc.total > best.correct / (best.total || 1))) best = sc;
  }
  return best;
}
function courseResult(c) {
  var p = prog(c.id), r = { done: 0, total: c.lessons.length, pct: 0, passed: false, score: '', correct: 0, qtotal: 0, pctScore: 0 };
  var i, done = 0;
  for (i = 0; i < c.lessons.length; i++) if (lessonDone(p, c.lessons[i].id)) done++;
  r.done = done;
  if (c.quiz) {
    var pass = p.best >= passMark(c);
    r.total = c.lessons.length + 1;
    r.done = done + (pass ? 1 : 0);
    r.pct = Math.round(r.done / r.total * 100);
    r.passed = pass;
    r.score = p.best ? p.best + '/' + c.quiz.length : '';
    r.pctScore = p.best ? Math.round(p.best / c.quiz.length * 100) : 0;
    return r;
  }
  var correct = 0, qtotal = 0;
  for (i = 0; i < c.lessons.length; i++) {
    var l = c.lessons[i], sc = lessonScore(p, l.id);
    if (sc && sc.total) { correct += sc.correct; qtotal += sc.total; }
    else if (l.quiz) qtotal += l.quiz.length;
  }
  r.correct = correct; r.qtotal = qtotal;
  r.pctScore = qtotal ? Math.round(correct / qtotal * 100) : 0;
  r.pct = c.lessons.length ? Math.round(done / c.lessons.length * 100) : 0;
  r.passed = done === c.lessons.length && qtotal > 0 && r.pctScore >= 80;
  r.score = qtotal ? correct + '/' + qtotal : '';
  return r;
}
function firstCourse() { var cs = window.CONTENT.courses; for (var i = 0; i < cs.length; i++) if (cs[i].live) return cs[i]; return cs[0]; }

/* ---------------- diagrams ---------------- */
var RED = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
var WHEEL = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
function isRed(n) { return RED.indexOf(n) >= 0; }
function colorOf(n) { return n === 0 ? '#0e7a52' : (isRed(n) ? '#b3272d' : '#15191e'); }

function svgWheel(opts) {
  opts = opts || {};
  var sectors = opts.sectors || null;
  var cx = 150, cy = 150, R = 138, r = 96, n = 37, step = 2 * Math.PI / n;
  var out = '<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">';
  out += '<circle cx="150" cy="150" r="146" fill="#101519" stroke="#2a343f"/>';
  for (var i = 0; i < n; i++) {
    var a0 = -Math.PI / 2 + i * step, a1 = a0 + step;
    var x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0);
    var x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
    var xi1 = cx + r * Math.cos(a1), yi1 = cy + r * Math.sin(a1);
    var xi0 = cx + r * Math.cos(a0), yi0 = cy + r * Math.sin(a0);
    var num = WHEEL[i];
    var fill = colorOf(num);
    if (sectors) {
      var sec = sectors[num];
      if (sec) fill = sec;
    }
    out += '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + R + ' ' + R + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
      ' L' + xi1.toFixed(1) + ' ' + yi1.toFixed(1) + ' A' + r + ' ' + r + ' 0 0 0 ' + xi0.toFixed(1) + ' ' + yi0.toFixed(1) + ' Z" fill="' + fill + '" stroke="#0b0f12" stroke-width="0.8"/>';
    var am = a0 + step / 2, tr = (R + r) / 2;
    var tx = cx + tr * Math.cos(am), ty = cy + tr * Math.sin(am);
    out += '<text x="' + tx.toFixed(1) + '" y="' + (ty + 3).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff" transform="rotate(' + (am * 180 / Math.PI + 90).toFixed(1) + ' ' + tx.toFixed(1) + ' ' + ty.toFixed(1) + ')">' + num + '</text>';
  }
  out += '<circle cx="150" cy="150" r="' + r + '" fill="#0d1116" stroke="#2a343f"/>';
  out += '<circle cx="150" cy="150" r="26" fill="#171f27" stroke="#3a4753"/>';
  out += '<text x="150" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#d4af37">' + (opts.center || 'SINGLE') + '</text>';
  out += '<text x="150" y="162" text-anchor="middle" font-size="10" fill="#93a1b0">ZERO</text>';
  return out + '</svg>';
}

function svgLayout() {
  var out = '<svg viewBox="0 0 420 292" xmlns="http://www.w3.org/2000/svg" font-family="inherit">';
  var x0 = 46, y0 = 26, cw = 96, rh = 17;
  out += '<rect x="2" y="2" width="416" height="288" rx="10" fill="#0b5d45" stroke="#1d7a5c"/>';
  // 0
  out += '<rect x="' + (x0 - 40) + '" y="' + y0 + '" width="38" height="' + (rh * 3) + '" fill="#0e7a52" stroke="#0b0f12"/>';
  out += '<text x="' + (x0 - 21) + '" y="' + (y0 + rh * 1.7) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">0</text>';
  for (var r = 0; r < 12; r++) {
    for (var c = 0; c < 3; c++) {
      var num = (r * 3) + (3 - c);
      var x = x0 + c * cw, y = y0 + r * rh;
      out += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + rh + '" fill="' + colorOf(num) + '" stroke="#0b0f12" stroke-width="0.7"/>';
      out += '<text x="' + (x + cw / 2) + '" y="' + (y + rh * 0.72) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">' + num + '</text>';
    }
  }
  // dozens
  var dy = y0 + rh * 12;
  ['1st 12', '2nd 12', '3rd 12'].forEach(function (label, i) {
    out += '<rect x="' + (x0 + i * cw) + '" y="' + dy + '" width="' + cw + '" height="20" fill="#12181e" stroke="#0b0f12"/>';
    out += '<text x="' + (x0 + i * cw + cw / 2) + '" y="' + (dy + 13.5) + '" text-anchor="middle" font-size="9" fill="#e8edf2">' + label + '</text>';
  });
  // even money row
  var ey = dy + 20;
  ['1-18', 'EVEN', 'RED', 'BLACK', 'ODD', '19-36'].forEach(function (label, i) {
    var w = cw * 3 / 6;
    out += '<rect x="' + (x0 + i * w) + '" y="' + ey + '" width="' + w + '" height="20" fill="#12181e" stroke="#0b0f12"/>';
    if (label === 'RED') out += '<rect x="' + (x0 + i * w + 3) + '" y="' + (ey + 4) + '" width="10" height="12" fill="#b3272d"/>';
    if (label === 'BLACK') out += '<rect x="' + (x0 + i * w + 3) + '" y="' + (ey + 4) + '" width="10" height="12" fill="#000"/>';
    out += '<text x="' + (x0 + i * w + w / 2 + (label === 'RED' || label === 'BLACK' ? 7 : 0)) + '" y="' + (ey + 13.5) + '" text-anchor="middle" font-size="9" fill="#e8edf2">' + label + '</text>';
  });
  // columns
  for (var k = 0; k < 3; k++) {
    out += '<rect x="' + (x0 + 3 * cw) + '" y="' + (y0 + k * rh * 4) + '" width="34" height="' + (rh * 4) + '" fill="#12181e" stroke="#0b0f12"/>';
    out += '<text x="' + (x0 + 3 * cw + 17) + '" y="' + (y0 + k * rh * 4 + rh * 2 + 3) + '" text-anchor="middle" font-size="8.5" fill="#e8edf2" transform="rotate(90 ' + (x0 + 3 * cw + 17) + ' ' + (y0 + k * rh * 4 + rh * 2 + 3) + ')">2 to 1</text>';
  }
  // labels
  out += '<text x="' + (x0 - 40) + '" y="' + (y0 + rh * 3 + 14) + '" font-size="7.5" fill="#cfe6dc">ZERO</text>';
  out += '<text x="6" y="' + (y0 + 8) + '" font-size="7.5" fill="#cfe6dc">INSIDE</text>';
  out += '<text x="6" y="' + (dy + 13) + '" font-size="7.5" fill="#cfe6dc">DOZENS</text>';
  out += '<text x="6" y="' + (ey + 13) + '" font-size="7.5" fill="#cfe6dc">EVEN</text>';
  out += '<text x="' + (x0 + 3 * cw + 2) + '" y="' + (y0 - 6) + '" font-size="7.5" fill="#cfe6dc">COL</text>';
  return out + '</svg>';
}

function svgChips() {
  var out = '<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg">';
  function stack(x, count, color) {
    var s = '';
    for (var i = 0; i < count; i++) {
      var y = 112 - i * 5.2;
      s += '<ellipse cx="' + x + '" cy="' + y + '" rx="19" ry="5" fill="' + color + '" stroke="#0b0f12" stroke-width="1"/>';
    }
    return s;
  }
  out += stack(50, 20, '#b3272d');
  out += '<text x="50" y="126" text-anchor="middle" font-size="10" fill="#93a1b0">20</text>';
  out += stack(120, 10, '#1f6fb2');
  out += '<text x="120" y="126" text-anchor="middle" font-size="10" fill="#93a1b0">10</text>';
  out += stack(180, 5, '#2fa86a');
  out += '<text x="180" y="126" text-anchor="middle" font-size="10" fill="#93a1b0">5</text>';
  out += stack(250, 3, '#d4af37');
  out += '<text x="250" y="126" text-anchor="middle" font-size="10" fill="#93a1b0">cut</text>';
  return out + '</svg>';
}

function svgPayout() {
  var out = '<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-family="inherit">';
  // bet
  out += '<rect x="6" y="40" width="86" height="70" rx="10" fill="#12181e" stroke="#2a343f"/>';
  out += '<text x="49" y="62" text-anchor="middle" font-size="10" fill="#93a1b0">STAKE</text>';
  out += '<circle cx="49" cy="84" r="15" fill="#b3272d" stroke="#0b0f12" stroke-width="2"/>';
  out += '<text x="49" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">20</text>';
  // arrow
  out += '<path d="M96 75 h26" stroke="#d4af37" stroke-width="2" marker-end="url(#a)"/>';
  out += '<defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#d4af37"/></marker></defs>';
  out += '<text x="109" y="66" text-anchor="middle" font-size="10" fill="#f0d47a">35:1</text>';
  // winnings
  out += '<rect x="128" y="30" width="100" height="90" rx="10" fill="#12181e" stroke="#2a343f"/>';
  out += '<text x="178" y="52" text-anchor="middle" font-size="10" fill="#93a1b0">WINNINGS</text>';
  out += '<text x="178" y="82" text-anchor="middle" font-size="26" font-weight="800" fill="#f0d47a">700</text>';
  out += '<text x="178" y="102" text-anchor="middle" font-size="9" fill="#93a1b0">20 x 35</text>';
  out += '<path d="M234 75 h26" stroke="#d4af37" stroke-width="2" marker-end="url(#a)"/>';
  // return
  out += '<rect x="264" y="40" width="70" height="70" rx="10" fill="#132a20" stroke="#2fa86a"/>';
  out += '<text x="299" y="62" text-anchor="middle" font-size="10" fill="#93a1b0">RETURN</text>';
  out += '<text x="299" y="92" text-anchor="middle" font-size="24" font-weight="800" fill="#e8edf2">720</text>';
  return out + '</svg>';
}

function svgSequence() {
  var steps = S.lang === 'ar'
    ? ['الرهانات', 'اللف', 'قفل الرهانات', 'نداء الرقم', 'الدولي', 'اشيل وادفع', 'ارجّع']
    : ['Bets', 'Spin', 'No more', 'Call', 'Dolly', 'Clear & pay', 'Push'];
  var out = '<svg viewBox="0 0 360 118" xmlns="http://www.w3.org/2000/svg">';
  for (var i = 0; i < steps.length; i++) {
    var x = 8 + i * 50;
    out += '<circle cx="' + (x + 20) + '" cy="42" r="19" fill="#12181e" stroke="#d4af37" stroke-width="1.4"/>';
    out += '<text x="' + (x + 20) + '" y="47" text-anchor="middle" font-size="13" font-weight="800" fill="#f0d47a">' + (i + 1) + '</text>';
    if (i < steps.length - 1) out += '<path d="M' + (x + 41) + ' 42 h9" stroke="#3a4753" stroke-width="2"/>';
    out += '<text x="' + (x + 20) + '" y="82" text-anchor="middle" font-size="8.5" fill="#93a1b0">' + steps[i] + '</text>';
  }
  return out + '</svg>';
}

function svgHandover() {
  var items = S.lang === 'ar'
    ? ['عدّ الفلوت', 'العجلة والكورة', 'كارت الحدود', 'الفِل والكريت', 'ملاحظات', 'التوقيعات']
    : ['Count the float', 'Wheel and ball', 'Limits card', 'Fills and credits', 'Notes', 'Signatures'];
  var out = '<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="6" y="6" width="328" height="188" rx="12" fill="#12181e" stroke="#2a343f"/>';
  out += '<rect x="18" y="18" width="304" height="26" rx="6" fill="#1b242c"/>';
  out += '<text x="170" y="35" text-anchor="middle" font-size="10" font-weight="700" fill="#f0d47a">' + (S.lang === 'ar' ? 'تشك ليست التسليم' : 'HANDOVER CHECKLIST') + '</text>';
  items.forEach(function (it, i) {
    var y = 62 + i * 21;
    out += '<rect x="24" y="' + (y - 9) + '" width="12" height="12" rx="3" fill="none" stroke="#d4af37" stroke-width="1.4"/>';
    out += '<path d="M26 ' + (y - 3) + ' l3 3 l6 -7" stroke="#2fa86a" stroke-width="2" fill="none"/>';
    out += '<text x="44" y="' + (y + 1) + '" font-size="10" fill="#dbe3ea">' + it + '</text>';
  });
  return out + '</svg>';
}

function svgSectors() {
  var s = {};
  WHEEL.forEach(function (n) {
    if ([22, 18, 29, 7, 28, 12, 35, 3, 26, 0, 32, 15, 19, 4, 21, 2, 25].indexOf(n) >= 0) s[n] = '#0e7a52';
    else if ([27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33].indexOf(n) >= 0) s[n] = '#8a6d1f';
    else s[n] = '#7a1f24';
  });
  return svgWheel({ sectors: s, center: 'SECTORS' });
}

function diagram(name, caption) {
  var fn = { wheel: svgWheel, layout: svgLayout, chips: svgChips, payout: svgPayout, sequence: svgSequence, handover: svgHandover, sectors: svgSectors }[name];
  if (!fn) return '';
  return '<div class="diagram">' + fn() + '</div>' + (caption ? '<div class="caption">' + esc(L(caption)) + '</div>' : '');
}

/* ---------------- render core ---------------- */
function render() {
  var app = $('app');
  if (!app) return;
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  if (!S.user) { app.innerHTML = ''; app.appendChild(viewLogin()); return; }
  var frag = document.createDocumentFragment();
  frag.appendChild(viewHeader());
  var wrap = h('div', 'wrap');
  wrap.appendChild(routeView());
  wrap.appendChild(footer());
  frag.appendChild(wrap);
  frag.appendChild(viewTabs());
  app.innerHTML = '';
  app.appendChild(frag);
  if (S.view.name === 'lesson') { window.scrollTo(0, 0); }
}

function footer() {
  var f = h('div', 'footer');
  f.innerHTML = '<b>Created by Mina Fam</b><br>© 2026 Mina Fam. All rights reserved.<br><span style="opacity:.6">Casino Academy v' + esc(window.CONTENT.version) + '</span>';
  return f;
}

function viewHeader() {
  var top = h('header', 'top');
  var li = levelInfo();
  var bar = h('div', 'bar');
  bar.innerHTML = '<div class="logo">CA</div>' +
    '<div class="brand"><b>' + esc(t('appName')) + '</b><span>' + esc(S.user.name) + ' · ' + esc(t(S.user.role)) + ' · ' + esc(t('level')) + ' ' + li.n + ' ' + esc(L(li.name)) + '</span></div>' +
    '<div class="spacer"></div>';
  var lang = h('div', 'lang');
  ['en', 'ar'].forEach(function (code) {
    var b = h('button', S.lang === code ? 'on' : '', code === 'en' ? 'EN' : 'ع');
    b.onclick = function () { setLang(code); };
    lang.appendChild(b);
  });
  bar.appendChild(lang);
  top.appendChild(bar);
  return top;
}

function viewTabs() {
  var nav = h('nav', 'tabs');
  var inner = h('div', 'in');
  var tabs = [
    { id: 'home', ic: '⌂', label: 'home' },
    { id: 'courses', ic: '◎', label: 'courses' },
    { id: 'messages', ic: '✉', label: 'messages', badge: S.unread },
    { id: 'team', ic: '☰', label: 'team', hide: !canManage() },
    { id: 'profile', ic: '☺', label: 'profile' }
  ];
  tabs.forEach(function (tb) {
    if (tb.hide) return;
    var b = h('button', S.view.name === tb.id ? 'on' : '');
    b.innerHTML = '<span class="ic">' + tb.ic + '</span>' + esc(t(tb.label)) + (tb.badge ? '<span class="nb">' + (tb.badge > 9 ? '9+' : tb.badge) + '</span>' : '');
    b.onclick = function () { go(tb.id); };
    inner.appendChild(b);
  });
  nav.appendChild(inner);
  return nav;
}

function canManage() { return S.user && (S.user.role === 'admin' || S.user.role === 'manager'); }
function isAdmin() { return S.user && S.user.role === 'admin'; }

function go(name, extra) {
  S.view = { name: name };
  if (extra) Object.keys(extra).forEach(function (k) { S.view[k] = extra[k]; });
  render();
}

function routeView() {
  switch (S.view.name) {
    case 'courses': return viewCourses();
    case 'course': return viewCourse(S.view.id);
    case 'lesson': return viewLesson(S.view.id, S.view.n);
    case 'quiz': return viewQuiz(S.view.id);
    case 'cert': return viewCert(S.view.id);
    case 'messages': return viewMessages();
    case 'compose': return viewCompose();
    case 'team': return viewTeam();
    case 'profile': return viewProfile();
    default: return viewHome();
  }
}

/* ---------------- login ---------------- */
function viewLogin() {
  var wrap = h('div', 'login-wrap');
  var card = h('div', 'card login-card');
  card.innerHTML =
    '<div class="crest">♠</div>' +
    '<h1 class="center" style="margin-bottom:2px">' + esc(t('appName')) + '</h1>' +
    '<p class="center muted small" style="margin-bottom:18px">' + esc(t('tag')) + '</p>' +
    '<label class="field"><span>' + esc(t('name')) + '</span><input id="li-name" autocomplete="username" placeholder="' + esc(t('name')) + '"></label>' +
    '<label class="field"><span>' + esc(t('password')) + '</span><input id="li-pass" type="password" autocomplete="current-password" placeholder="••••••"></label>' +
    '<div class="err" id="li-err"></div>' +
    '<button class="btn block" id="li-go">' + esc(t('signIn')) + '</button>' +
    '<div class="demo"><div class="small muted" style="margin-bottom:4px">' + esc(t('demoAccounts')) + '</div>' +
    '<button data-n="Mina Fam" data-p="demo1234">Mina Fam · ' + esc(t('admin')) + '</button>' +
    '<button data-n="Karim Adel" data-p="demo1234">Karim Adel · ' + esc(t('manager')) + '</button>' +
    '<button data-n="Ahmed Samir" data-p="demo1234">Ahmed Samir · ' + esc(t('employee')) + '</button>' +
    '</div>' +
    '<div class="footer" style="padding-bottom:0">' + footer().innerHTML + '</div>';
  wrap.appendChild(card);

  card.querySelectorAll('.demo button').forEach(function (b) {
    b.onclick = function () {
      card.querySelector('#li-name').value = b.getAttribute('data-n');
      card.querySelector('#li-pass').value = b.getAttribute('data-p');
    };
  });
  var lang = h('div', 'lang');
  lang.style.margin = '0 auto 14px';
  ['en', 'ar'].forEach(function (code) {
    var b = h('button', S.lang === code ? 'on' : '', code === 'en' ? 'EN' : 'ع');
    b.onclick = function () { setLang(code); };
    lang.appendChild(b);
  });
  card.insertBefore(lang, card.firstChild.nextSibling);

  function submit() {
    var nm = card.querySelector('#li-name').value.trim();
    var pw = card.querySelector('#li-pass').value;
    var err = card.querySelector('#li-err');
    if (!nm || !pw) { err.textContent = t('askName'); return; }
    err.textContent = '';
    var btn = card.querySelector('#li-go');
    btn.disabled = true; btn.textContent = t('loading');
    hashPass(pw).then(function (hp) {
      return api({ action: 'login', u: nm, p: hp });
    }).then(function (res) {
      btn.disabled = false; btn.textContent = t('signIn');
      if (!res || !res.ok) { err.textContent = t('wrongLogin'); return; }
      S.token = res.token; S.user = res.user; S.progress = res.progress || {}; S.messages = res.messages || []; S.unread = res.unread || 0;
      try { localStorage.setItem(TOKEN_KEY, S.token); localStorage.setItem(NAME_KEY, S.user.name); } catch (e) { }
      S.view = { name: 'home' };
      render();
    }).catch(function () {
      btn.disabled = false; btn.textContent = t('signIn');
      err.textContent = t('offline');
    });
  }
  card.querySelector('#li-go').onclick = submit;
  card.querySelector('#li-pass').addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
  setTimeout(function () { var n = card.querySelector('#li-name'); if (n) n.focus(); }, 60);
  return wrap;
}

function setLang(code) {
  S.lang = code;
  try { localStorage.setItem(LANG_KEY, code); } catch (e) { }
  render();
}

/* ---------------- home ---------------- */
function viewHome() {
  var wrap = h('div');
  var li = levelInfo();
  var fc = firstCourse();
  var dp = courseResult(fc);
  var hero = h('div', 'card hero');
  var ring = '<svg class="ring" viewBox="0 0 80 80"><circle cx="40" cy="40" r="33" fill="none" stroke="#26313c" stroke-width="7"/>' +
    '<circle cx="40" cy="40" r="33" fill="none" stroke="#d4af37" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + (2 * Math.PI * 33).toFixed(1) + '" stroke-dashoffset="' + (2 * Math.PI * 33 * (1 - dp.pct / 100)).toFixed(1) + '" transform="rotate(-90 40 40)"/>' +
    '<text x="40" y="45" text-anchor="middle">' + dp.pct + '%</text></svg>';
  hero.innerHTML = '<div class="felt"></div>' +
    '<div class="row" style="gap:14px">' + ring +
    '<div style="flex:1;min-width:0"><div class="muted small">' + esc(t('welcome')) + '</div>' +
    '<h2 style="margin:0 0 2px">' + esc(S.user.name) + '</h2>' +
    '<div class="small gold">' + esc(t('level')) + ' ' + li.n + ' · ' + esc(L(li.name)) + ' · ' + num(li.xp) + ' ' + esc(t('xp')) + '</div></div></div>' +
    '<div class="hr"></div>' +
    '<div class="row"><div style="flex:1"><div class="small muted">' + esc(t('yourProgress')) + ' · ' + esc(L(fc.title)) + '</div>' +
    '<div class="small">' + dp.done + ' / ' + dp.total + ' ' + esc(S.lang === 'ar' ? 'خطوة' : 'steps') + '</div></div>' +
    '<button class="btn sm" id="cont">' + esc(t('continueLearning')) + '</button></div>';
  wrap.appendChild(hero);
  hero.querySelector('#cont').onclick = function () { openNext(); };

  var cs = window.CONTENT.courses.slice(0, 3);
  var cp = h('div', 'card');
  cp.innerHTML = '<div class="small muted" style="margin-bottom:10px">' + esc(t('careerPath')) + '</div>' +
    '<div class="row" style="gap:8px;align-items:stretch">' +
    cs.map(function (c, i) {
      var on = i === 0;
      return '<div style="flex:1;text-align:center;padding:10px 4px;border-radius:12px;border:1px solid ' + (on ? '#d4af37' : '#2a343f') + ';background:' + (on ? 'rgba(212,175,55,.10)' : '#0d1217') + '">' +
        '<div style="font-size:18px">' + c.glyph + '</div><div class="small" style="font-weight:700;margin-top:3px">' + esc(L(c.title)) + '</div>' +
        '<div class="small muted" style="font-size:10px">' + (on ? esc(t('startHere')) : (c.live ? '' : esc(t('comingNext')))) + '</div></div>';
    }).join('') + '</div>';
  wrap.appendChild(cp);

  var cl = h('div');
  cl.innerHTML = '<div class="row" style="margin:18px 0 10px"><h3 style="margin:0;flex:1">' + esc(t('myLearning')) + '</h3><button class="btn ghost sm" id="allc">' + esc(t('courses')) + '</button></div>';
  wrap.appendChild(cl);
  cl.querySelector('#allc').onclick = function () { go('courses'); };
  window.CONTENT.courses.forEach(function (c) { wrap.appendChild(courseCard(c)); });

  var unread = S.messages.filter(function (m) { return !m.read; });
  if (unread.length) {
    var m = unread[0];
    var mc = h('div', 'card tight');
    mc.style.marginTop = '14px';
    mc.innerHTML = '<div class="row"><span class="dot"></span><div class="small muted">' + esc(t('messages')) + ' · ' + unread.length + ' ' + esc(t('unread')) + '</div></div>' +
      '<h4 style="margin:6px 0 2px">' + esc(L(m.title)) + '</h4><div class="small muted">' + esc((L(m.body) || '').slice(0, 90)) + '…</div>';
    mc.onclick = function () { go('messages'); };
    wrap.appendChild(mc);
  }
  return wrap;
}

function openNext() {
  var c = firstCourse(), p = prog(c.id);
  for (var i = 0; i < c.lessons.length; i++) {
    if (!lessonDone(p, c.lessons[i].id)) { go('lesson', { id: c.id, n: i }); return; }
  }
  if (c.quiz) {
    if (p.best >= passMark(c)) { go('cert', { id: c.id }); return; }
    go('quiz', { id: c.id });
    return;
  }
  var r = courseResult(c);
  if (r.passed) { go('cert', { id: c.id }); return; }
  go('course', { id: c.id });
}

function courseCard(c) {
  var r = c.live ? courseResult(c) : { pct: 0, passed: false };
  var pill = c.live
    ? (r.passed ? '<span class="pill green">' + esc(t('passed')) + '</span>' : '<span class="pill">' + r.pct + '%</span>')
    : '<span class="pill soon">' + esc(t('comingNext')) + '</span>';
  var meta = esc(L(c.tag)) + (c.live ? ' · ' + c.lessons.length + ' ' + esc(t('lessons')) + ' · ' + c.minutes + ' ' + esc(S.lang === 'ar' ? 'دقيقة' : 'min') : '');
  var card = h('div', 'card course' + (c.live ? '' : ' soon'));
  card.innerHTML = '<div class="glyph">' + c.glyph + '</div>' +
    '<div class="t"><div class="row"><h3 style="flex:1">' + esc(L(c.title)) + '</h3>' + pill + '</div>' +
    '<div class="small muted">' + meta + '</div>' +
    '<div class="small" style="margin-top:6px;opacity:.8">' + esc(L(c.desc)) + '</div>' +
    (c.live ? '<div class="bar"><i style="width:' + r.pct + '%"></i></div>' : '') + '</div>';
  card.onclick = function () { go('course', { id: c.id }); };
  return card;
}

/* ---------------- courses ---------------- */
function viewCourses() {
  var wrap = h('div');
  wrap.innerHTML = '<h1 style="margin:6px 0 14px">' + esc(t('courses')) + '</h1>';
  window.CONTENT.courses.forEach(function (c) { wrap.appendChild(courseCard(c)); });
  return wrap;
}

/* ---------------- course ---------------- */
function viewCourse(id) {
  var c = courseById(id);
  if (!c) return viewCourses();
  var wrap = h('div');
  var r = c.live ? courseResult(c) : { pct: 0, done: 0, total: 0 };
  var head = h('div', 'card');
  head.innerHTML = '<button class="btn ghost sm" id="bk" style="margin-bottom:12px">← ' + esc(t('back')) + '</button>' +
    '<div class="row"><div class="glyph" style="width:46px;height:46px;border-radius:13px;display:grid;place-items:center;font-size:20px;background:#0d1217;border:1px solid #2a343f">' + c.glyph + '</div>' +
    '<div><h1 style="margin:0;font-size:22px">' + esc(L(c.title)) + '</h1><div class="small muted">' + esc(L(c.tag)) + ' · ' + c.minutes + ' ' + esc(S.lang === 'ar' ? 'دقيقة' : 'min') + '</div></div></div>' +
    '<p class="small" style="margin-top:12px;color:#c8d2dc">' + esc(L(c.desc)) + '</p>' +
    (c.live ? '<div class="bar" style="height:8px;border-radius:99px;background:#0d1217;border:1px solid #2a343f;overflow:hidden"><i style="display:block;height:100%;width:' + r.pct + '%;background:linear-gradient(90deg,#d4af37,#f0d47a)"></i></div>' : '');
  wrap.appendChild(head);
  head.querySelector('#bk').onclick = function () { go('courses'); };

  if (!c.live) {
    var oc = h('div', 'card');
    oc.innerHTML = '<div class="row"><h3 style="margin:0;flex:1">' + esc(t('outline')) + '</h3><span class="pill soon">' + esc(t('comingNext')) + '</span></div>' +
      '<div style="margin-top:12px">' + c.outline.map(function (o, i) {
        return '<div class="lrow"><div class="n">' + (i + 1) + '</div><div class="lt"><b>' + esc(L(o)) + '</b></div></div>';
      }).join('') + '</div>' +
      '<p class="small muted" style="margin-top:14px">' + esc(t('soonNote')) + '</p>';
    wrap.appendChild(oc);
    return wrap;
  }

  var p = prog(c.id);
  var list = h('div', 'card');
  list.innerHTML = '<h3 style="margin-bottom:6px">' + esc(t('lessons')) + '</h3>';
  c.lessons.forEach(function (ls, i) {
    var done = lessonDone(p, ls.id);
    var sc = lessonScore(p, ls.id);
    var row = h('div', 'lrow' + (done ? ' done' : ''));
    row.innerHTML = '<div class="n">' + (done ? '✓' : (i + 1)) + '</div><div class="lt"><b>' + esc(L(ls.title)) + '</b><span>' +
      ls.minutes + ' ' + esc(S.lang === 'ar' ? 'دقيقة' : 'min') +
      (ls.quiz && ls.quiz.length ? ' · ' + ls.quiz.length + ' ' + esc(S.lang === 'ar' ? 'سؤال' : 'questions') : '') +
      (sc ? ' · ' + sc.correct + '/' + sc.total : '') + '</span></div><div class="muted">›</div>';
    row.onclick = function () { go('lesson', { id: id, n: i }); };
    list.appendChild(row);
  });
  wrap.appendChild(list);

  if (c.quiz) {
    var allDone = c.lessons.filter(function (l) { return lessonDone(p, l.id); }).length >= c.lessons.length;
    var qc = h('div', 'card');
    qc.innerHTML = '<div class="row"><div style="flex:1"><h3 style="margin:0">' + esc(t('quiz')) + '</h3>' +
      '<div class="small muted">' + esc(passText(c)) + ' · ' + c.quiz.length + ' ' + esc(S.lang === 'ar' ? 'أسئلة' : 'questions') + '</div></div>' +
      (p.best >= passMark(c) ? '<span class="pill green">' + p.best + '/' + c.quiz.length + '</span>' : (p.best ? '<span class="pill">' + p.best + '/' + c.quiz.length + '</span>' : '')) + '</div>' +
      '<div style="margin-top:12px"><button class="btn block" id="qs">' + esc(p.attempts ? t('retake') : t('startQuiz')) + '</button></div>' +
      (allDone ? '' : '<div class="small muted" style="margin-top:8px">' + esc(S.lang === 'ar' ? 'خلّص الدروس الأول، بعدين الاختبار.' : 'Finish the lessons first, then the quiz.') + '</div>');
    wrap.appendChild(qc);
    qc.querySelector('#qs').onclick = function () {
      if (!allDone) { toast(S.lang === 'ar' ? 'خلّص الدروس الأول' : 'Finish the lessons first'); return; }
      go('quiz', { id: id });
    };
  }

  if (r.passed) {
    var cc = h('div', 'card');
    cc.innerHTML = '<div class="row"><div style="flex:1"><h3 style="margin:0">' + esc(t('certificate')) + '</h3><div class="small muted">' + esc(t('passed')) + ' · ' + esc(r.score) + '</div></div>' +
      '<button class="btn sm" id="cv">' + esc(t('viewCertificate')) + '</button></div>';
    wrap.appendChild(cc);
    cc.querySelector('#cv').onclick = function () { go('cert', { id: id }); };
  }
  return wrap;
}

/* ---------------- lesson ---------------- */
var LQ = null;

function viewLesson(id, n) {
  var c = courseById(id);
  if (!c || !c.live) return viewCourses();
  var ls = c.lessons[n];
  if (!ls) return viewCourse(id);
  var p = prog(id);
  var done = lessonDone(p, ls.id);
  var hasQ = !!(ls.quiz && ls.quiz.length);
  if (hasQ && (!LQ || LQ.lessonId !== ls.id)) LQ = { lessonId: ls.id, answers: {} };

  var wrap = h('div');
  var card = h('div', 'card');
  var html = '<button class="btn ghost sm" id="bk" style="margin-bottom:12px">← ' + esc(t('back')) + '</button>' +
    '<div class="small muted">' + esc(t('lessons')) + ' ' + (n + 1) + ' ' + esc(t('of')) + ' ' + c.lessons.length + ' · ' + ls.minutes + ' ' + esc(S.lang === 'ar' ? 'دقيقة' : 'min') + '</div>' +
    '<h1 style="margin:4px 0 14px">' + esc(L(ls.title)) + '</h1><div class="prose">';
  ls.body.forEach(function (b) {
    if (b.t === 'p') html += '<p>' + esc(L(b)) + '</p>';
    else if (b.t === 'h') html += '<h3>' + esc(L(b)) + '</h3>';
    else if (b.t === 'ul') html += '<ul>' + (b[S.lang] || b.en).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    else if (b.t === 'ol') html += '<ol>' + (b[S.lang] || b.en).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
    else if (b.t === 'table') {
      html += '<table><thead><tr>' + b.head.map(function (c2) { return '<th>' + esc(L(c2)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        b.rows.map(function (r) { return '<tr>' + r.map(function (c2) { return '<td>' + esc(L(c2)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    } else if (b.t === 'svg') html += diagram(b.name, b.caption);
  });
  html += '</div>';

  if (hasQ) {
    html += '<div class="hr"></div><h3 style="margin-bottom:4px">' + esc(S.lang === 'ar' ? 'اختبر نفسك' : 'Check yourself') + '</h3>' +
      '<div class="small muted" style="margin-bottom:14px">' + esc(S.lang === 'ar' ? 'اختر الإجابة الصح. هتعرف على طول إذا كانت صح وليه.' : 'Pick the right answer. You will see straight away if it is right and why.') + '</div>';
    ls.quiz.forEach(function (q, qi) {
      html += '<div class="qcard" style="margin-bottom:12px;padding:14px" id="q' + qi + '">' +
        '<div class="small muted" style="margin-bottom:6px">' + esc(S.lang === 'ar' ? 'سؤال' : 'Question') + ' ' + (qi + 1) + ' ' + esc(t('of')) + ' ' + ls.quiz.length + '</div>' +
        '<div style="font-weight:700;margin-bottom:10px">' + esc(L(q.q)) + '</div>' +
        q.o.map(function (o, oi) { return '<button class="opt" data-q="' + qi + '" data-o="' + oi + '">' + esc(L(o)) + '</button>'; }).join('') +
        '<div class="why-slot"></div></div>';
    });
    html += '<div id="qsum" class="small muted" style="margin:6px 0 12px"></div>';
  }

  html += '<div style="margin-top:6px"><button class="btn block" id="nx"' + (hasQ && !done ? ' disabled' : '') + '>' +
    esc(done ? (n >= c.lessons.length - 1 ? t('next') : t('next')) : t('markDone')) + '</button></div>';
  card.innerHTML = html;
  wrap.appendChild(card);
  card.querySelector('#bk').onclick = function () { go('course', { id: id }); };

  var btn = card.querySelector('#nx');
  function answeredCount() { var k = 0; Object.keys(LQ.answers).forEach(function (x) { k++; }); return k; }
  function correctCount() {
    var k = 0;
    ls.quiz.forEach(function (q, qi) { if (LQ.answers[qi] === q.a) k++; });
    return k;
  }
  function refreshSummary() {
    var sum = card.querySelector('#qsum');
    if (!sum) return;
    var a = answeredCount(), t2 = ls.quiz.length;
    sum.textContent = a < t2
      ? (S.lang === 'ar' ? a + ' من ' + t2 + ' اتجاوبوا' : a + ' of ' + t2 + ' answered')
      : (S.lang === 'ar' ? 'نتيجتك ' + correctCount() + ' من ' + t2 : 'Your score: ' + correctCount() + ' of ' + t2);
    if (a === t2 && !done) btn.disabled = false;
  }

  card.querySelectorAll('.opt').forEach(function (b) {
    b.onclick = function () {
      var qi = Number(b.getAttribute('data-q')), oi = Number(b.getAttribute('data-o'));
      if (LQ.answers[qi] !== undefined) return;
      LQ.answers[qi] = oi;
      var q = ls.quiz[qi];
      var box = card.querySelector('#q' + qi);
      box.querySelectorAll('.opt').forEach(function (x, xi) {
        x.disabled = true;
        if (xi === q.a) x.classList.add('ok');
        if (xi === oi && oi !== q.a) x.classList.add('no');
      });
      box.querySelector('.why-slot').innerHTML = '<div class="why">' + (oi === q.a ? '✓ ' + esc(t('correct')) : '✕ ' + esc(t('wrong')) + ' — ' + esc(L(q.o[q.a]))) + '. ' + esc(L(q.why)) + '</div>';
      refreshSummary();
    };
  });
  refreshSummary();

  btn.onclick = function () {
    if (done) { advance(); return; }
    if (hasQ && answeredCount() < ls.quiz.length) { toast(S.lang === 'ar' ? 'جاوب على الأسئلة الأول' : 'Answer the questions first'); return; }
    var key = hasQ ? (ls.id + '|' + correctCount() + '/' + ls.quiz.length) : ls.id;
    btn.disabled = true; btn.textContent = t('loading');
    api({ action: 'lesson', token: S.token, course: id, lesson: key }).then(function (res) {
      if (res && res.ok) {
        if (!S.progress[id]) S.progress[id] = { lessons: [], best: 0, attempts: 0 };
        if (!lessonDone(S.progress[id], ls.id)) S.progress[id].lessons.push(key);
        queueFlush();
      }
      advance();
    }).catch(function () {
      /* no network: keep it here and send it when the connection is back */
      queueAdd({ action: 'lesson', who: queueWho(), course: id, lesson: key, at: Date.now() });
      if (!S.progress[id]) S.progress[id] = { lessons: [], best: 0, attempts: 0 };
      if (!lessonDone(S.progress[id], ls.id)) S.progress[id].lessons.push(key);
      toast(S.lang === 'ar' ? 'محفوظ على الجهاز، هيتسجل أول ما النت يرجع' : 'Saved on this device, it will sync when you are back online');
      advance();
    });
  };
  function advance() {
    if (n >= c.lessons.length - 1) {
      if (c.quiz) go('quiz', { id: id });
      else go('course', { id: id });
      return;
    }
    go('lesson', { id: id, n: n + 1 });
  }
  return wrap;
}

/* ---------------- quiz ---------------- */
var Q = null;

function viewQuiz(id) {
  var c = courseById(id);
  if (!c || !c.live) return viewCourses();
  if (!Q || Q.id !== id || Q.fresh) { Q = { id: id, i: 0, answers: {}, done: false, score: 0 }; Q.fresh = false; }
  var wrap = h('div');
  if (Q.done) return quizResult(c);

  var card = h('div', 'qcard');
  var q = c.quiz[Q.i];
  var dots = c.quiz.map(function (_, k) {
    var cls = '';
    if (k < Q.i) cls = Q.answers[k] === c.quiz[k].a ? 'right' : 'wrong';
    else if (k === Q.i) cls = 'on';
    return '<i class="' + cls + '"></i>';
  }).join('');
  var html = '<button class="btn ghost sm" id="bk" style="margin-bottom:14px">← ' + esc(t('back')) + '</button>' +
    '<div class="row"><div class="small muted">' + esc(t('question')) + ' ' + (Q.i + 1) + ' ' + esc(t('of')) + ' ' + c.quiz.length + '</div><div class="spacer"></div><div class="small muted">' + esc(t('passMark')) + '</div></div>' +
    '<div class="qdots" style="margin-top:8px">' + dots + '</div>' +
    '<h2 style="margin:6px 0 16px;font-size:18px;line-height:1.4">' + esc(L(q.q)) + '</h2><div id="opts"></div>' +
    '<div id="why"></div>' +
    '<div style="margin-top:14px"><button class="btn block" id="nx" disabled>' + esc(Q.i === c.quiz.length - 1 ? t('finish') : t('next')) + '</button></div>';
  card.innerHTML = html;
  wrap.appendChild(card);
  var opts = card.querySelector('#opts');
  q.o.forEach(function (o, k) {
    var b = h('button', 'opt', '<b style="opacity:.5;margin-inline-end:8px">' + String.fromCharCode(65 + k) + '</b>' + esc(L(o)));
    b.onclick = function () {
      if (opts.getAttribute('data-locked')) return;
      opts.setAttribute('data-locked', '1');
      Q.answers[Q.i] = k;
      opts.querySelectorAll('.opt').forEach(function (x, xi) {
        x.classList.remove('sel');
        if (xi === q.a) x.classList.add('ok');
        if (xi === k && k !== q.a) x.classList.add('no');
      });
      var why = card.querySelector('#why');
      why.innerHTML = '<div class="why">' + (k === q.a ? '✓ ' + esc(t('correct')) : '✕ ' + esc(t('wrong'))) + ' — ' + esc(L(q.why)) + '</div>';
      card.querySelector('#nx').disabled = false;
    };
    opts.appendChild(b);
  });
  card.querySelector('#bk').onclick = function () { go('course', { id: id }); };
  card.querySelector('#nx').onclick = function () {
    if (Q.i < c.quiz.length - 1) { Q.i++; render(); return; }
    finishQuiz(c);
  };
  return wrap;
}

function finishQuiz(c) {
  var score = 0;
  c.quiz.forEach(function (q, k) { if (Q.answers[k] === q.a) score++; });
  Q.done = true; Q.score = score;
  var p = prog(c.id);
  if (!S.progress[c.id]) S.progress[c.id] = { lessons: p.lessons || [], best: 0, attempts: 0 };
  if (score > S.progress[c.id].best) S.progress[c.id].best = score;
  S.progress[c.id].attempts = (S.progress[c.id].attempts || 0) + 1;
  api({ action: 'quiz', token: S.token, course: c.id, score: score, total: c.quiz.length }).then(function (res) {
    if (res && res.ok) queueFlush();
  }).catch(function () {
    queueAdd({ action: 'quiz', who: queueWho(), course: c.id, score: score, total: c.quiz.length, at: Date.now() });
  });
  render();
}

function quizResult(c) {
  var wrap = h('div');
  var pass = Q.score >= passMark(c);
  var card = h('div', 'card center');
  card.innerHTML = '<div class="big-emoji">' + (pass ? '🏆' : '📘') + '</div>' +
    '<h1 style="margin:8px 0 2px">' + esc(pass ? t('passed') : t('failed')) + '</h1>' +
    '<div class="muted small">' + esc(t('youScored')) + '</div>' +
    '<div class="score gold">' + Q.score + ' / ' + c.quiz.length + '</div>' +
    '<div class="muted small" style="margin-bottom:16px">' + esc(passText(c)) + '</div>' +
    (pass ? '<button class="btn block" id="cv" style="margin-bottom:10px">' + esc(t('viewCertificate')) + '</button>' : '') +
    '<button class="btn ghost block" id="rt">' + esc(t('retake')) + '</button>' +
    '<button class="btn ghost block" id="bk" style="margin-top:10px">' + esc(t('back')) + '</button>';
  wrap.appendChild(card);
  if (pass) card.querySelector('#cv').onclick = function () { go('cert', { id: c.id }); };
  card.querySelector('#rt').onclick = function () { Q = { id: c.id, i: 0, answers: {}, done: false, score: 0, fresh: false }; render(); };
  card.querySelector('#bk').onclick = function () { go('course', { id: c.id }); };
  return wrap;
}

/* ---------------- certificate ---------------- */
function viewCert(id) {
  var c = courseById(id);
  var p = prog(id);
  var r = courseResult(c);
  var wrap = h('div');
  if (!r.passed) {
    var nc = h('div', 'card center');
    nc.innerHTML = '<p class="muted">' + esc(S.lang === 'ar' ? 'الشهادة بتفتح بعد ما تخلّص الدروس وتنجح في الأسئلة.' : 'The certificate opens once you finish the lessons and pass the questions.') + '</p>';
    wrap.appendChild(nc);
    return wrap;
  }
  var li = levelInfo();
  var scoreText = c.quiz ? (p.best + '/' + c.quiz.length) : (r.correct + '/' + r.qtotal + ' (' + r.pctScore + '%)');
  var certNo = 'CA-' + String(S.user.id || '0').slice(-4).toUpperCase() + '-' + (r.pctScore + 100);
  var card = h('div', 'cert');
  card.innerHTML = '<div class="seal">CASINO<br>ACADEMY</div>' +
    '<div class="small muted" style="letter-spacing:2px;text-transform:uppercase">' + esc(S.lang === 'ar' ? 'شهادة إتمام' : 'Certificate of completion') + '</div>' +
    '<div class="small muted" style="margin-top:14px">' + esc(t('awardedTo')) + '</div>' +
    '<div class="nm">' + esc(S.user.name) + '</div>' +
    '<div class="small muted">' + esc(t('forCompleting')) + '</div>' +
    '<div class="crs">' + esc(L(c.title)) + ' · ' + esc(L(c.tag)) + '</div>' +
    '<div class="small" style="max-width:420px;margin:6px auto 0;color:#c8d2dc">' + esc(t('certificateNote')) + '</div>' +
    '<div class="meta"><div>' + esc(t('score')) + ': <b>' + esc(scoreText) + '</b></div><div>' + esc(t('level')) + ': <b>' + li.n + ' · ' + esc(L(li.name)) + '</b></div>' +
    '<div>' + esc(t('date')) + ': <b>' + esc(today()) + '</b></div><div>' + esc(t('certNo')) + ': <b>' + esc(certNo) + '</b></div></div>' +
    '<div class="small" style="margin-top:18px;color:#f0d47a;font-weight:700">Mina Fam</div>' +
    '<div class="small muted" style="font-size:11px">Founder · Casino Academy</div>';
  wrap.appendChild(card);
  var bar = h('div', 'noprint');
  bar.style.marginTop = '14px';
  bar.innerHTML = '<button class="btn block" id="pr">' + esc(t('print')) + '</button>' +
    '<button class="btn ghost block" id="bk" style="margin-top:10px">' + esc(t('back')) + '</button>';
  wrap.appendChild(bar);
  bar.querySelector('#pr').onclick = function () { window.print(); };
  bar.querySelector('#bk').onclick = function () { go('course', { id: id }); };
  return wrap;
}

/* ---------------- messages ---------------- */
function viewMessages() {
  var wrap = h('div');
  var head = h('div', 'row');
  head.style.margin = '6px 0 14px';
  head.innerHTML = '<h1 style="margin:0;flex:1">' + esc(t('messages')) + '</h1>';
  wrap.appendChild(head);
  if (isAdmin()) {
    var nb = h('button', 'btn sm', '＋ ' + esc(t('compose')));
    nb.onclick = function () { go('compose'); };
    head.appendChild(nb);
  }
  if (!S.messages.length) {
    var e = h('div', 'card center muted');
    e.textContent = t('noMessages');
    wrap.appendChild(e);
    return wrap;
  }
  S.messages.forEach(function (m) {
    var card = h('div', 'msg' + (m.read ? '' : ' unread'));
    card.innerHTML = '<div class="mh">' + (m.read ? '' : '<span class="dot"></span>') +
      '<span>' + esc(m.from || 'Admin') + '</span><span>·</span><span>' + esc(m.stamp || '') + '</span>' +
      '<span class="spacer"></span><span class="pill">' + esc(m.audience === 'all' ? t('everyone') : m.audience) + '</span></div>' +
      '<h4>' + esc(L(m.title)) + '</h4>' +
      '<div class="body" style="display:none">' + esc(L(m.body)) + '</div>';
    card.onclick = function () {
      var body = card.querySelector('.body');
      var open = body.style.display !== 'none';
      body.style.display = open ? 'none' : 'block';
      if (!open && !m.read) {
        m.read = true;
        card.classList.remove('unread');
        S.unread = Math.max(0, S.unread - 1);
        api({ action: 'read', token: S.token, id: m.id }).catch(function () { });
        var tabs = document.querySelector('nav.tabs');
        if (tabs) { var old = tabs; tabs.parentNode.replaceChild(viewTabs(), old); }
      }
    };
    wrap.appendChild(card);
  });
  return wrap;
}

function viewCompose() {
  var wrap = h('div');
  var depts = window.CONTENT.depts || ['Supervisors', 'Dealers', 'Reception & Security', 'Bar', 'Slot', 'Guest Attendants'];
  var card = h('div', 'card');
  card.innerHTML = '<button class="btn ghost sm" id="bk" style="margin-bottom:12px">← ' + esc(t('back')) + '</button>' +
    '<h2 style="margin:0 0 14px">' + esc(t('compose')) + '</h2>' +
    '<label class="field"><span>' + esc(t('audience')) + '</span><select id="au"><option value="all">' + esc(t('everyone')) + '</option>' +
    depts.map(function (d) { return '<option value="' + esc(d) + '">' + esc(d) + '</option>'; }).join('') + '</select></label>' +
    '<label class="field"><span>' + esc(t('title')) + ' (EN)</span><input id="te" placeholder="Title in English"></label>' +
    '<label class="field"><span>' + esc(t('title')) + ' (AR)</span><input id="ta" placeholder="العنوان بالعربي" dir="rtl"></label>' +
    '<label class="field"><span>' + esc(t('body')) + ' (EN)</span><textarea id="be" placeholder="Message in English"></textarea></label>' +
    '<label class="field"><span>' + esc(t('body')) + ' (AR)</span><textarea id="ba" placeholder="الرسالة بالعربي" dir="rtl"></textarea></label>' +
    '<button class="btn block" id="sd">' + esc(t('send')) + '</button>';
  wrap.appendChild(card);
  card.querySelector('#bk').onclick = function () { go('messages'); };
  card.querySelector('#sd').onclick = function () {
    var te = card.querySelector('#te').value.trim(), ta = card.querySelector('#ta').value.trim();
    var be = card.querySelector('#be').value.trim(), ba = card.querySelector('#ba').value.trim();
    if (!te && !ta) { toast(S.lang === 'ar' ? 'اكتب عنوان' : 'Add a title'); return; }
    var btn = card.querySelector('#sd');
    btn.disabled = true; btn.textContent = t('loading');
    api({
      action: 'post', token: S.token, audience: card.querySelector('#au').value,
      te: te, ta: ta || te, be: be, ba: ba || be
    }).then(function (res) {
      btn.disabled = false; btn.textContent = t('send');
      if (res && res.ok) {
        S.messages.unshift(res.message);
        toast(t('sent'));
        go('messages');
      } else { toast((res && res.error) || t('offline')); }
    }).catch(function () { btn.disabled = false; btn.textContent = t('send'); toast(t('offline')); });
  };
  return wrap;
}

/* ---------------- team ---------------- */
function viewTeam() {
  var wrap = h('div');
  if (!canManage()) {
    var n = h('div', 'card center muted');
    n.textContent = t('noAccess');
    wrap.appendChild(n);
    return wrap;
  }
  var head = h('div', 'row');
  head.style.margin = '6px 0 14px';
  head.innerHTML = '<h1 style="margin:0;flex:1">' + esc(t('team')) + '</h1>';
  wrap.appendChild(head);
  var card = h('div', 'card');
  card.innerHTML = '<div class="muted small">' + esc(t('loading')) + '</div>';
  wrap.appendChild(card);
  api({ action: 'team', token: S.token }).then(function (res) {
    if (!res || !res.ok) { card.innerHTML = '<div class="muted">' + esc((res && res.error) || t('offline')) + '</div>'; return; }
    var rows = res.team || [];
    card.innerHTML = rows.map(function (r) {
      var dp = 0, tot = 9;
      var pr = r.progress || {};
      var dealer = pr.dealer || { lessons: [], best: 0 };
      dp = Math.round(((dealer.lessons || []).length + (dealer.best >= 8 ? 1 : 0)) / tot * 100);
      return '<div class="trow"><div class="av">' + esc(initials(r.name)) + '</div>' +
        '<div class="tt"><b>' + esc(r.name) + '</b><span>' + esc(t(r.role) || r.role) + (r.dept ? ' · ' + esc(r.dept) : '') +
        ' · ' + esc(t('quizBest')) + ': ' + (dealer.best ? dealer.best + '/10' : esc(t('notTaken'))) + '</span>' +
        '<div class="mini"><i style="width:' + dp + '%"></i></div></div>' +
        '<div class="small muted">' + dp + '%</div></div>';
    }).join('') || '<div class="muted">—</div>';
  }).catch(function () { card.innerHTML = '<div class="muted">' + esc(t('offline')) + '</div>'; });

  if (isAdmin()) {
    var add = h('div', 'card');
    add.innerHTML = '<h3 style="margin-bottom:12px">' + esc(t('addEmployee')) + '</h3>' +
      '<label class="field"><span>' + esc(t('name')) + '</span><input id="nu" placeholder="Full name"></label>' +
      '<label class="field"><span>' + esc(t('password')) + '</span><input id="np" type="text" placeholder="Password"></label>' +
      '<label class="field"><span>' + esc(t('role')) + '</span><select id="nr"><option value="employee">' + esc(t('employee')) + '</option><option value="manager">' + esc(t('manager')) + '</option><option value="admin">' + esc(t('admin')) + '</option></select></label>' +
      '<label class="field"><span>' + esc(t('department')) + '</span><select id="nd">' +
      ['Dealers', 'Supervisors', 'Reception & Security', 'Bar', 'Slot', 'Guest Attendants'].map(function (d) { return '<option>' + esc(d) + '</option>'; }).join('') + '</select></label>' +
      '<button class="btn block" id="nu-go">' + esc(t('save')) + '</button>';
    wrap.appendChild(add);
    add.querySelector('#nu-go').onclick = function () {
      var nm = add.querySelector('#nu').value.trim(), pw = add.querySelector('#np').value;
      if (!nm || !pw) { toast(t('askName')); return; }
      var b = add.querySelector('#nu-go'); b.disabled = true; b.textContent = t('loading');
      hashPass(pw).then(function (hp) {
        return api({ action: 'adduser', token: S.token, name: nm, p: hp, role: add.querySelector('#nr').value, dept: add.querySelector('#nd').value });
      }).then(function (res) {
        b.disabled = false; b.textContent = t('save');
        if (res && res.ok) { toast(t('saved')); render(); }
        else toast((res && res.error) || t('offline'));
      }).catch(function () { b.disabled = false; b.textContent = t('save'); toast(t('offline')); });
    };
  }
  return wrap;
}

function initials(n) {
  return String(n || '?').split(/\s+/).slice(0, 2).map(function (x) { return x.charAt(0).toUpperCase(); }).join('');
}

/* ---------------- profile ---------------- */
function viewProfile() {
  var wrap = h('div');
  var li = levelInfo();
  var card = h('div', 'card');
  card.innerHTML = '<div class="row" style="gap:14px"><div class="av" style="width:56px;height:56px;flex:0 0 56px;font-size:18px">' + esc(initials(S.user.name)) + '</div>' +
    '<div style="flex:1"><h2 style="margin:0">' + esc(S.user.name) + '</h2><div class="small muted">' + esc(t(S.user.role)) + (S.user.dept ? ' · ' + esc(S.user.dept) : '') + '</div></div></div>' +
    '<div class="hr"></div>' +
    '<div class="row"><div style="flex:1"><div class="small muted">' + esc(t('level')) + '</div><div style="font-weight:800">' + li.n + ' · ' + esc(L(li.name)) + '</div></div>' +
    '<div style="flex:1"><div class="small muted">' + esc(t('xp')) + '</div><div style="font-weight:800">' + num(li.xp) + '</div></div></div>' +
    '<div class="bar" style="height:8px;border-radius:99px;background:#0d1217;border:1px solid #2a343f;overflow:hidden;margin-top:12px"><i style="display:block;height:100%;width:' + li.pct + '%;background:linear-gradient(90deg,#d4af37,#f0d47a)"></i></div>' +
    '<div class="small muted" style="margin-top:6px">' + (li.next ? esc(S.lang === 'ar' ? 'باقي ' + (li.next.at - li.xp) + ' نقطة لـ ' + L(li.next) : (li.next.at - li.xp) + ' points to ' + L(li.next)) : esc(S.lang === 'ar' ? 'أعلى مستوى' : 'Top level')) + '</div>';
  wrap.appendChild(card);

  var pc = h('div', 'card');
  pc.innerHTML = '<h3 style="margin-bottom:10px">' + esc(t('myLearning')) + '</h3>' +
    window.CONTENT.courses.filter(function (c) { return c.live; }).map(function (c) {
      var r = courseResult(c);
      return '<div class="lrow" style="cursor:default"><div class="n' + (r.passed ? ' done' : '') + '">' + (r.passed ? '✓' : '•') + '</div>' +
        '<div class="lt"><b>' + esc(L(c.title)) + '</b><span>' + r.done + '/' + r.total + ' · ' +
        (c.quiz ? (esc(t('quizBest')) + ': ' + (r.score || esc(t('notTaken')))) : (esc(t('score')) + ': ' + (r.score || '—'))) + '</span></div></div>';
    }).join('');
  wrap.appendChild(pc);

  var out = h('div', 'card');
  out.innerHTML = '<button class="btn ghost block" id="so">' + esc(t('signOut')) + '</button>';
  wrap.appendChild(out);
  out.querySelector('#so').onclick = function () {
    S.token = ''; S.user = null; S.progress = {}; S.messages = []; S.unread = 0;
    try { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(NAME_KEY); } catch (e) { }
    S.view = { name: 'home' };
    render();
  };
  return wrap;
}

/* ---------------- boot ---------------- */
function boot() {
  try { S.lang = localStorage.getItem(LANG_KEY) || 'en'; } catch (e) { S.lang = 'en'; }
  if (S.lang !== 'ar') S.lang = 'en';
  var tk = '';
  try { tk = localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { }
  if (!tk) { render(); return; }
  S.token = tk;
  render();
  api({ action: 'state', token: tk }).then(function (res) {
    if (!res || !res.ok) {
      S.token = ''; S.user = null;
      try { localStorage.removeItem(TOKEN_KEY); } catch (e) { }
      render();
      return;
    }
    S.user = res.user; S.progress = res.progress || {}; S.messages = res.messages || []; S.unread = res.unread || 0;
    render();
    queueAfterOnline();
  }).catch(function () { render(); });
}

window.addEventListener('online', queueAfterOnline);
window.__ca = { S: S, go: go, render: render, api: api, queue: queueRead, flush: queueFlush };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

})();
