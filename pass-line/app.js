/* Pass Line — app engine. Plain JavaScript, no build step.
   Progress is saved in this browser under the key "passline.v1" (all mini-apps share one storage area). */
(function () {
  'use strict';
  var PL = window.PL;
  var KEY = 'passline.v1', DAY = 864e5, PASS = 30, TEST_N = 40;
  var main = document.getElementById('main'), rail = document.getElementById('rail'), tabs = document.getElementById('tabs'), shell = document.getElementById('shell');

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function now() { return Date.now(); }
  function dayKey(t) { var d = new Date(t || now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function tomorrow() { var d = new Date(); d.setHours(4, 0, 0, 0); return d.getTime() + DAY; }
  function pct(x) { return Math.round(x * 100); }
  function plural(n, a, b) { return n + ' ' + (n === 1 ? a : (b || a + 's')); }
  function mins(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function fmtDate(t) { return new Date(t).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
  function live(msg) { var el = document.getElementById('live'); el.textContent = ''; setTimeout(function () { el.textContent = msg; }, 30); }
  function toast(msg) { var t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2200); }

  /* ---------- icons ---------- */
  var I = {
    today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="1"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
    route: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M8 21L10 3M16 21L14 3M12 5v2M12 11v2M12 17v2"/></svg>',
    signs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17v.5"/></svg>',
    test: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="1"/><path d="M9 4V2.5h6V4M8.5 13l2.5 2.5 4.5-5"/></svg>',
    nums: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M10 9.5h3v6"/></svg>',
    mist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12l8-8M4 20L20 4M12 20l8-8"/></svg>',
    bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3.5" y="7" width="13" height="13.5" rx="1"/><path d="M7.5 3.5h13v13.5M7 12h6M7 16h4"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 21V4h11l-2 4 2 4H5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
    law: '<svg class="ic" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#FFFFFF" stroke="#C4122F" stroke-width="6"/></svg>',
    trap: '<svg class="ic" viewBox="0 0 40 40" aria-hidden="true"><polygon points="20,4 37,34 3,34" fill="#FFFFFF" stroke="#C4122F" stroke-width="4.5" stroke-linejoin="round"/><rect x="18.2" y="14" width="3.6" height="11" fill="#1B1C19"/><rect x="18.2" y="27.4" width="3.6" height="3.6" fill="#1B1C19"/></svg>',
    know: '<svg class="ic" viewBox="0 0 40 40" aria-hidden="true"><rect x="3" y="3" width="34" height="34" rx="4" fill="#0A4FA3"/><rect x="5.5" y="5.5" width="29" height="29" rx="2.5" fill="none" stroke="#FFFFFF" stroke-width="1.5"/><rect x="18" y="17" width="4" height="12" fill="#FFFFFF"/><rect x="18" y="11" width="4" height="4" fill="#FFFFFF"/></svg>',
    warnSm: '<svg viewBox="0 0 40 40" width="18" height="18" role="img" aria-label="Below the pass line"><polygon points="20,4 37,34 3,34" fill="#FFFFFF" stroke="#C4122F" stroke-width="5" stroke-linejoin="round"/><rect x="18" y="14" width="4" height="11" fill="#1B1C19"/><rect x="18" y="27.5" width="4" height="4" fill="#1B1C19"/></svg>'
  };

  /* ---------- content ---------- */
  var LESSONS = PL.lessons.slice().sort(function (a, b) { return a.no < b.no ? -1 : 1; });
  var LBY = {}; LESSONS.forEach(function (l) { LBY[l.id] = l; });
  var SHORT = { e01: 'Licence & learning', e02: 'Speed & distance', e03: 'Driver condition', e04: 'Weather & night', e05: 'Your vehicle', e06: 'Sharing the road', e07: 'Emergency & tram', e08: 'Signs', e09: 'Markings & lights', e10: 'Priority & roundabouts', e11: 'Lanes & freeways', e12: 'Crashes, parking & fines' };
  var QS = PL.questions; var QBY = {};
  QS.forEach(function (q) { q.id = 'q' + hash(q.x + '|' + q.q); q.kind = 'text'; QBY[q.id] = q; });
  var SIGNS = PL.signs, SBY = PL.signById;
  var FAM_ORDER = ['control', 'prohibitory', 'mandatory', 'warning', 'parking', 'marking', 'freeway', 'hazard', 'guide'];
  var DECK = []; FAM_ORDER.forEach(function (f) { SIGNS.forEach(function (s) { if (s.fam === f) DECK.push(s); }); });
  var FBY = {}; PL.signFamilies.forEach(function (f) { FBY[f.id] = f; });
  var NUMS = PL.numbers; NUMS.forEach(function (n) { n.id = 'n' + hash(n.what); });

  /* wrong answers for a sign question are picked once and kept (S.gen), so they never change while you answer */
  function pickDistractors(s) {
    var pool = SIGNS.filter(function (o) { return o.id !== s.id && o.name !== s.name; });
    var same = shuffle(pool.filter(function (o) { return o.fam === s.fam; }));
    var others = shuffle(pool.filter(function (o) { return o.fam !== s.fam; }));
    var d = [];
    if (s.conf && SBY[s.conf] && SBY[s.conf].name !== s.name) d.push(SBY[s.conf]);
    same.concat(others).forEach(function (o) { if (d.length < 2 && d.indexOf(o) < 0 && (!d[0] || d[0].name !== o.name)) d.push(o); });
    return [d[0].id, d[1].id];
  }
  function validGen(s, g) { return g && g.length === 2 && SBY[g[0]] && SBY[g[1]] && g[0] !== g[1] && g[0] !== s.id && g[1] !== s.id && SBY[g[0]].name !== s.name && SBY[g[1]].name !== s.name && SBY[g[0]].name !== SBY[g[1]].name; }
  function signQ(s, mode, g) {
    if (!validGen(s, g)) g = pickDistractors(s);
    var d = [SBY[g[0]], SBY[g[1]]];
    if (mode === 'which') return { id: 'sw-' + s.id, kind: 'which', x: 'e08', sign: s.id, q: 'Which sign means: ' + s.name + '?', o: [s.id, d[0].id, d[1].id], w: s.mean, p: String(s.p) };
    return { id: 'sg-' + s.id, kind: 'sign', x: 'e08', sign: s.id, q: 'What does this sign mean?', o: [s.name, d[0].name, d[1].name], w: s.mean, p: String(s.p) };
  }
  function numQ(n) { return { id: 'nm-' + n.id, kind: 'text', x: 'num', q: n.what + ':', o: [n.ans].concat(n.alt), w: n.what + ': ' + n.ans + '.', p: n.p, lbl: 'Key number' }; }
  /* ---------- school bank (Drive Dubai), stored encrypted in data/school-bank.bin ---------- */
  var BANK_SECTIONS = [
    { id: 's01', name: 'New drivers & risk', ex: 'e01' }, { id: 's02', name: 'Road scenarios', ex: 'e10' },
    { id: 's03', name: 'Hazards & safe habits', ex: 'e01' }, { id: 's04', name: 'Seat belts & driver aids', ex: 'e02' },
    { id: 's05', name: 'Night, bends & attitude', ex: 'e04' }, { id: 's06', name: 'Merging & pedestrians', ex: 'e06' },
    { id: 's07', name: 'Trucks, bikes & emergencies', ex: 'e06' }, { id: 's08', name: 'Lights & road rules', ex: 'e09' },
    { id: 's09', name: 'Signs', ex: 'e08' }, { id: 's10', name: 'Fog, floods & phones', ex: 'e04' },
    { id: 's11', name: 'Markings, overtaking & priority', ex: 'e09' }, { id: 's12', name: 'Cycling, tram & new signs', ex: 'e07' },
    { id: 's13', name: 'Breakdowns, freeways & crashes', ex: 'e12' }, { id: 's14', name: 'Dubai Police app', ex: 'e12' }
  ];
  var BSEC = {}; BANK_SECTIONS.forEach(function (s) { BSEC[s.id] = s; });
  var BANK = null, BQ = {}, bankBuf = null, bankBase = 0, bankUrls = {}, bankBusy = false, bankErr = '';
  function topicName(x) { return SHORT[x] || (BSEC[x] ? BSEC[x].name : x === 'num' ? 'Key numbers' : x); }
  function idbReq(mode, fn) {
    return new Promise(function (res, rej) {
      if (!window.indexedDB) { rej(new Error('no indexedDB')); return; }
      var r = indexedDB.open('passline', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('kv'); };
      r.onerror = function () { rej(r.error); };
      r.onsuccess = function () {
        var db = r.result, tx = db.transaction('kv', mode), q = fn(tx.objectStore('kv'));
        tx.oncomplete = function () { db.close(); res(q ? q.result : undefined); };
        tx.onerror = function () { db.close(); rej(tx.error); };
      };
    });
  }
  function parseBank(buf) {
    var n = new DataView(buf).getUint32(0, true);
    var data = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
    bankBuf = buf; bankBase = 4 + n; BQ = {};
    data.qs.forEach(function (q) { q.kind = 'bank'; q.x = q.s; q.w = ''; BQ[q.id] = q; });
    BANK = data;
  }
  function bankImg(key) {
    if (!BANK || !BANK.img[key]) return '';
    if (!bankUrls[key]) { var e = BANK.img[key]; bankUrls[key] = URL.createObjectURL(new Blob([new Uint8Array(bankBuf, bankBase + e[0], e[1])], { type: 'image/webp' })); }
    return bankUrls[key];
  }
  function loadBankCache() {
    return idbReq('readonly', function (st) { return st.get('bank'); }).then(function (buf) { if (buf && !BANK) { parseBank(buf); render(); } }).catch(function () {});
  }
  var bankTyped = '';
  function unlockBank(code) {
    if (bankBusy) return;
    bankTyped = code; bankBusy = true; bankErr = ''; render();
    var enc = new TextEncoder();
    fetch('data/school-bank.bin', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('fetch'); return r.arrayBuffer(); }).then(function (file) {
      var b = new Uint8Array(file);
      if (String.fromCharCode(b[0], b[1], b[2], b[3]) !== 'PLB1') throw new Error('format');
      return crypto.subtle.importKey('raw', enc.encode(code.trim().toLowerCase()), 'PBKDF2', false, ['deriveKey']).then(function (km) {
        return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b.slice(4, 20), iterations: 310000, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      }).then(function (key) {
        return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(20, 32) }, key, b.slice(32)).catch(function () { throw new Error('code'); });
      });
    }).then(function (plain) {
      parseBank(plain);
      return idbReq('readwrite', function (st) { return st.put(plain, 'bank'); }).catch(function () {});
    }).then(function () { bankBusy = false; bankTyped = ''; toast('School bank unlocked on this device'); render(); })
      .catch(function (e) { bankBusy = false; bankErr = e.message === 'code' ? 'That passcode did not work. Check it and try again.' : 'Could not load the school bank. Check your connection and try again.'; render(); });
  }
  function lockBank() {
    Object.keys(bankUrls).forEach(function (k) { URL.revokeObjectURL(bankUrls[k]); });
    bankUrls = {}; BANK = null; BQ = {}; bankBuf = null;
    if (run && run.items && run.items.some(function (it) { return /^d\d/.test(it.id); })) run = null;
    return idbReq('readwrite', function (st) { return st.delete('bank'); }).catch(function () {});
  }
  function unlockForm(msg) {
    return '<form class="plate unlock" data-form="unlock"><span class="lbl">Locked on this device</span><p style="margin:6px 0 12px">' + (msg || 'The school’s questions are stored encrypted. Enter your passcode once on this device to open them.') + '</p>' +
      '<label class="field"><span class="src">Passcode</span><input name="code" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" required value="' + esc(bankErr ? bankTyped : '') + '"' + (bankBusy ? ' disabled' : '') + '></label>' +
      '<button class="btn primary block" type="submit" style="margin-top:12px"' + (bankBusy ? ' disabled' : '') + '>' + (bankBusy ? 'Unlocking…' : 'Unlock') + '</button>' +
      (bankErr ? '<p class="err" role="alert">' + esc(bankErr) + '</p>' : '') + '</form>';
  }
  function bankList(sec) { return BANK ? BANK.qs.filter(function (q) { return !sec || q.s === sec; }) : []; }
  function bankSeen(list) { return list.filter(function (q) { return S.qs[q.id]; }).length; }
  function bankAcc(list) { var a = 0, c = 0; list.forEach(function (q) { var r = S.qs[q.id]; if (r) { a += r.s; c += r.r; } }); return a ? c / a : null; }
  function bankSession(list) {
    var unseen = shuffle(list.filter(function (q) { return !S.qs[q.id]; }));
    var wrong = shuffle(list.filter(function (q) { var r = S.qs[q.id]; return r && r.w > 0 && r.b < 2; }));
    var rest = list.filter(function (q) { return unseen.indexOf(q) < 0 && wrong.indexOf(q) < 0; }).sort(function (a, b) { return (S.qs[a.id].r / S.qs[a.id].s) - (S.qs[b.id].r / S.qs[b.id].s); });
    return unseen.concat(wrong, rest).slice(0, 20);
  }
  function startBankPractice(sec) {
    var list = sec === 'notes' ? bankList().filter(function (q) { return q.note; }) : bankList(sec);
    if (!list.length) { go('bank'); return; }
    var items = sec === 'notes' ? list : bankSession(list);
    startQuiz('bank', 'School bank · ' + (sec === 'notes' ? 'Handbook checks' : BSEC[sec].name), items, '#/bank', { sec: sec });
  }
  function vBank() {
    var h = '<div class="screenhead" style="padding-top:22px"><div class="lbl muted">Your driving school’s questions</div><h1 class="h1">School bank</h1>' +
      '<p class="lead">' + (BANK ? BANK.n : 617) + ' questions from the Drive Dubai theory question bank, checked against the RTA handbook. Practise them by section or take a 40-question school mock test.</p></div>';
    if (!BANK) return h + unlockForm();
    var all = bankList(), seen = bankSeen(all), acc = bankAcc(all), notes = all.filter(function (q) { return q.note; });
    h += '<section class="plate"><div class="between"><span class="lbl">Answered</span><span class="src">' + (acc === null ? 'No answers yet' : pct(acc) + '% right so far') + '</span></div>' +
      '<div class="row" style="align-items:flex-end;gap:10px;margin-top:6px"><div class="big">' + seen + '</div><p class="src" style="margin:0 0 6px">of ' + all.length + ' questions</p></div>' +
      '<div style="margin:12px 0 14px">' + segsCls(BANK_SECTIONS.map(function (s) { var l = bankList(s.id), n = bankSeen(l); return n === l.length ? 'on' : n ? 'now' : ''; })) + '</div>' +
      '<div class="grid2"><button class="btn primary" data-act="banktest">' + (S.active && S.active.src === 'bank' ? 'Resume school test' : 'School mock test') + '</button><button class="btn" data-act="bankgo" data-sec="' + nextBankSection() + '">Keep practising</button></div></section>';
    h += '<div class="lbl" style="margin:22px 0 8px">Sections</div><div class="card" style="padding:0 14px">';
    BANK_SECTIONS.forEach(function (s) {
      var l = bankList(s.id), n = bankSeen(l), a = bankAcc(l), weak = a !== null && a < 0.75;
      h += '<button class="secrow" data-act="bankgo" data-sec="' + s.id + '"><span><strong>' + esc(s.name) + '</strong><span class="src">' + n + ' of ' + l.length + ' answered' + (a === null ? '' : ' · ' + pct(a) + '% right') + '</span></span>' +
        '<span class="sbar' + (weak ? ' weak' : '') + '" aria-hidden="true"><i style="width:' + Math.round(n / l.length * 100) + '%"></i></span>' + I.chev.replace('<svg ', '<svg width="20" height="20" ') + '</button>';
    });
    h += '</div>';
    h += '<button class="callout trap" data-act="bankgo" data-sec="notes" style="margin-top:16px;width:100%;text-align:left;cursor:pointer">' + I.trap + '<div><div class="head"><span class="lbl">Handbook checks</span><span class="src">' + plural(notes.length, 'question') + '</span></div><p>Where Drive Dubai’s file and the RTA handbook disagree, or the school’s question is garbled. Each one explains what Pass Line did.</p></div></button>';
    h += '<p class="src" style="margin-top:16px">From the question bank PDF Drive Dubai shares with its students (' + BANK.pdfQuestions + ' questions, ' + (BANK.pdfQuestions - BANK.n) + ' exact repeats removed). Stored encrypted in the app and unlocked on this device. Not made or endorsed by Drive Dubai or the RTA.</p>';
    return h;
  }
  function nextBankSection() {
    for (var i = 0; i < BANK_SECTIONS.length; i++) { var l = bankList(BANK_SECTIONS[i].id); if (bankSeen(l) < l.length) return BANK_SECTIONS[i].id; }
    var worst = null, wa = 2; BANK_SECTIONS.forEach(function (s) { var a = bankAcc(bankList(s.id)); if (a !== null && a < wa) { wa = a; worst = s.id; } });
    return worst || 's01';
  }
  function buildBankTest() {
    var lastIds = {}; S.tests.filter(function (t) { return t.src === 'bank'; }).slice(-1).forEach(function (t) { t.ids.forEach(function (id) { lastIds[id] = 1; }); });
    var pool = bankList().filter(function (q) { return !q.nomock; }), ids = [], quota = [], tot = pool.length;
    BANK_SECTIONS.forEach(function (s) { var n = pool.filter(function (q) { return q.s === s.id; }).length, e = n * TEST_N / tot; quota.push({ s: s.id, k: Math.floor(e), r: e - Math.floor(e) }); });
    var left = TEST_N - quota.reduce(function (a, b) { return a + b.k; }, 0);
    quota.slice().sort(function (a, b) { return b.r - a.r; }).slice(0, left).forEach(function (o) { o.k++; });
    quota.forEach(function (o) {
      var sp = pool.filter(function (q) { return q.s === o.s; });
      var fresh = shuffle(sp.filter(function (q) { return !lastIds[q.id]; })), rest = shuffle(sp.filter(function (q) { return lastIds[q.id]; }));
      fresh.sort(function (a, b) { return (S.qs[a.id] ? S.qs[a.id].s : 0) - (S.qs[b.id] ? S.qs[b.id].s : 0); });
      fresh.concat(rest).slice(0, o.k).forEach(function (q) { ids.push(q.id); });
    });
    ids = shuffle(ids);
    S.active = { src: 'bank', ids: ids, orders: ids.map(function (id) { return shuffle(BQ[id].o.map(function (_, i) { return i; })); }), picks: ids.map(function () { return -1; }), flags: ids.map(function () { return 0; }), start: now(), i: 0 };
    save();
  }
  function bankFig(q, small) { return q.img ? '<figure class="bankfig' + (small ? ' sm' : '') + '"><img src="' + bankImg(q.img) + '" alt="Picture for this question" decoding="async"></figure>' : ''; }
  function bankOptImg(q, oi, cls) { return '<img class="' + (cls || 'oimg') + '" src="' + bankImg(q.oi[oi]) + '" alt="' + esc(q.o[oi]) + '">'; }
  function optLabel(q, oi) { return q.kind === 'which' ? esc(SBY[q.o[oi]].name) : q.oi ? bankOptImg(q, oi, 'othumb') : esc(q.o[oi]); }

  function genFor(id) {
    var s = SBY[id.slice(3)];
    if (!validGen(s, S.gen[id])) { S.gen[id] = pickDistractors(s); save(); }
    return S.gen[id];
  }
  function rollGen(ids) {
    var keep = {}; if (S.active) S.active.ids.forEach(function (id) { keep[id] = 1; });
    ids.forEach(function (id) { if (/^s[gw]-/.test(id) && !keep[id]) delete S.gen[id]; });
  }
  function qById(id, gen) {
    if (BQ[id]) return BQ[id];
    if (QBY[id]) return QBY[id];
    if (/^s[gw]-/.test(id) && SBY[id.slice(3)]) return signQ(SBY[id.slice(3)], id[1] === 'g' ? 'meaning' : 'which', gen && gen[id] ? gen[id] : genFor(id));
    if (id.indexOf('nm-') === 0) { for (var i = 0; i < NUMS.length; i++) if ('nm-' + NUMS[i].id === id) return numQ(NUMS[i]); }
    return null;
  }

  /* ---------- state ---------- */
  function fresh() { return { v: 1, theme: 'auto', newPerDay: 8, start: now(), parts: {}, last: null, checks: {}, signs: {}, qs: {}, tests: [], intro: { day: '', n: 0 }, active: null, gen: {} }; }
  var S = (function () { try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.v === 1) { var f = fresh(); for (var k in f) if (!(k in s)) s[k] = f[k]; return s; } } catch (e) {} return fresh(); })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  function applyTheme() {
    var t = S.theme === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'daylight') : S.theme;
    document.documentElement.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', t === 'night' ? '#141513' : '#F2EDE3');
    return t;
  }
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { if (S.theme === 'auto') applyTheme(); });

  /* answers: wrong puts a question in Mistakes; two later correct answers clear it */
  function record(id, ok) {
    var r = S.qs[id] || { s: 0, r: 0, w: 0, b: 0, d: 0 };
    r.s++; r.l = now();
    if (ok) { r.r++; if (r.w > 0 && r.b < 2) { r.b++; r.d = now() + (r.b === 1 ? DAY : 3 * DAY); } }
    else { r.w++; r.b = 0; r.d = now(); }
    S.qs[id] = r;
  }
  function mistakeIds(dueOnly) {
    return Object.keys(S.qs).filter(function (id) { var r = S.qs[id]; return r.w > 0 && r.b < 2 && (!dueOnly || r.d <= now()) && qById(id); });
  }

  /* signs: spaced review */
  var IV = [0, 3, 7, 14, 30, 60];
  function ivLabel(days) { return days < 1 ? 'in 1 minute' : days === 1 ? 'tomorrow' : 'in ' + days + ' days'; }
  function introToday() { return S.intro.day === dayKey() ? S.intro.n : 0; }
  function dueSigns(fam) {
    var t = now(), due = [], fresh = [];
    DECK.forEach(function (s) {
      if (fam && s.fam !== fam) return;
      var r = S.signs[s.id];
      if (r) { if (r.d <= t) due.push(s); } else fresh.push(s);
    });
    var room = fam ? 12 : Math.max(0, S.newPerDay - introToday());
    return due.concat(fresh.slice(0, room));
  }
  function gradeSign(id, g) {
    var r = S.signs[id], isNew = !r;
    r = r || { b: 0, d: 0, s: 0, r: 0 };
    r.s++;
    if (g === 0) { r.b = 0; r.d = now() + 60e3; }
    else if (g === 1) { r.b = Math.max(1, r.b); r.d = tomorrow(); }
    else { r.b = Math.min(r.b + 1, 5); r.r++; r.d = now() + IV[r.b] * DAY; }
    S.signs[id] = r;
    if (isNew) { if (S.intro.day !== dayKey()) S.intro = { day: dayKey(), n: 0 }; S.intro.n++; }
  }
  function mastered(fam) { return SIGNS.filter(function (s) { return (!fam || s.fam === fam) && S.signs[s.id] && S.signs[s.id].b >= 3; }).length; }

  /* progress */
  function partKey(e, p) { return e + '.' + p; }
  function lessonDone(l) { return l.parts.every(function (_, i) { return S.parts[partKey(l.id, i)]; }); }
  function partsDone(l) { return l.parts.filter(function (_, i) { return S.parts[partKey(l.id, i)]; }).length; }
  function nextPart() {
    if (S.last && LBY[S.last.e]) { var L = LBY[S.last.e]; for (var i = 0; i < L.parts.length; i++) if (!S.parts[partKey(L.id, i)]) return { l: L, p: i }; }
    for (var j = 0; j < LESSONS.length; j++) { var l = LESSONS[j]; for (var k = 0; k < l.parts.length; k++) if (!S.parts[partKey(l.id, k)]) return { l: l, p: k }; }
    return null;
  }
  function accByExit() {
    var m = {};
    Object.keys(S.qs).forEach(function (id) { var q = qById(id); if (!q || q.x === 'num') return; var r = S.qs[id]; var a = m[q.x] || (m[q.x] = { r: 0, s: 0 }); a.r += r.r; a.s += r.s; });
    return m;
  }
  function readiness() {
    var t = S.tests.slice(-3);
    if (t.length) { var s = 0; t.forEach(function (x) { s += x.score / x.n; }); return { p: s / t.length, basis: 'tests', n: t.length }; }
    var a = 0, c = 0; Object.keys(S.qs).forEach(function (id) { a += S.qs[id].s; c += S.qs[id].r; });
    if (a >= 20) return { p: c / a, basis: 'practice' };
    return null;
  }
  function weakest(n) {
    var m = accByExit(), arr = [];
    Object.keys(m).forEach(function (x) { if (m[x].s >= 3 && LBY[x]) arr.push({ x: x, a: m[x].r / m[x].s }); });
    return arr.filter(function (o) { return o.a < 0.75; }).sort(function (a, b) { return a.a - b.a; }).slice(0, n || 2);
  }

  /* ---------- figures (drawn here; never copied from the handbook) ---------- */
  var HATCH = '<defs><pattern id="hz" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#F2B500" opacity=".18"/><rect width="4" height="10" fill="#F2B500" opacity=".85"/></pattern></defs>';
  function laneText(x, y, s, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="15" fill="#F2EDE3" stroke="#1B1C19" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>'; }
  var FIG = {
    stopping: function () {
      return '<div class="stopbars" role="img" aria-label="Total stopping distance in good conditions: 33 metres at 60 km/h, 87 metres at 100 km/h, 130 metres at 120 km/h">' +
        '<div class="lbl">Total stopping distance, good conditions</div>' +
        [[60, 33, 25], [100, 87, 62], [120, 130, 88]].map(function (r) { return '<div class="sb"><span>' + r[0] + ' km/h</span><span><i style="width:' + r[2] + '%"></i><b>' + r[1] + ' m</b></span></div>'; }).join('') +
        '<div class="src">About one and a half football pitches at 120 km/h. Handbook p.43–44</div></div>';
    },
    blindspots: function () {
      return '<figure class="fig"><svg viewBox="0 0 360 230" role="img" aria-label="Top view of a car. The mirrors cover areas behind; the blind spots are beside the rear corners, where a car in the next lane can hide." xmlns="http://www.w3.org/2000/svg">' + HATCH +
        '<rect width="360" height="230" fill="#2A2B27"/><path d="M120 0V230M240 0V230" stroke="#F2EDE3" stroke-width="3" stroke-dasharray="18 16" opacity=".6"/>' +
        '<polygon points="160,112 92,230 138,230" fill="#86B6FF" opacity=".28"/><polygon points="200,112 222,230 268,230" fill="#86B6FF" opacity=".28"/><polygon points="168,160 192,160 212,230 148,230" fill="#86B6FF" opacity=".28"/>' +
        '<polygon points="150,110 66,110 66,198 108,198 150,126" fill="url(#hz)"/><polygon points="210,110 294,110 294,198 252,198 210,126" fill="url(#hz)"/>' +
        '<rect x="76" y="132" width="34" height="56" rx="7" fill="#9A958A"/>' +
        '<rect x="160" y="88" width="40" height="72" rx="9" fill="#F2EDE3"/><rect x="165" y="100" width="30" height="14" rx="3" fill="#2A2B27" opacity=".55"/><rect x="155" y="108" width="6" height="5" rx="1" fill="#F2EDE3"/><rect x="199" y="108" width="6" height="5" rx="1" fill="#F2EDE3"/>' +
        laneText(88, 100, 'BLIND SPOT') + laneText(272, 100, 'BLIND SPOT') + laneText(180, 222, 'MIRRORS') + '</svg>' +
        '<figcaption><span><i style="background:#F2B500"></i>Blind spot: head check</span><span><i style="background:#86B6FF"></i>Seen in mirrors</span></figcaption></figure>';
    },
    truckblind: function () {
      return '<figure class="fig"><svg viewBox="0 0 360 300" role="img" aria-label="Top view of a truck with blind spots in front, directly behind, beside the driver’s left door and along the right side." xmlns="http://www.w3.org/2000/svg">' + HATCH +
        '<rect width="360" height="300" fill="#2A2B27"/>' +
        '<rect x="138" y="8" width="84" height="54" fill="url(#hz)"/><rect x="138" y="248" width="84" height="48" fill="url(#hz)"/><rect x="88" y="66" width="52" height="64" fill="url(#hz)"/><rect x="220" y="80" width="56" height="164" fill="url(#hz)"/>' +
        '<rect x="148" y="66" width="64" height="42" rx="6" fill="#F2EDE3"/><rect x="155" y="72" width="50" height="12" rx="2" fill="#2A2B27" opacity=".5"/><rect x="146" y="110" width="68" height="134" rx="3" fill="#D9D3C6"/>' +
        laneText(180, 40, 'IN FRONT') + laneText(180, 278, 'BEHIND') + laneText(114, 150, 'LEFT', 'middle') + laneText(114, 166, 'DOOR', 'middle') + laneText(248, 166, 'RIGHT', 'middle') + laneText(248, 182, 'SIDE', 'middle') + '</svg>' +
        '<figcaption><span><i style="background:#F2B500"></i>Truck and bus blind spots. Stay where the driver can see you.</span></figcaption></figure>';
    },
    twosec: function () {
      return '<figure class="fig"><svg viewBox="0 0 360 140" role="img" aria-label="Two cars on a road. When the front car passes a marker post, count: you should not reach the post before two seconds." xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="360" height="140" fill="#2A2B27"/><path d="M0 70H360" stroke="#F2EDE3" stroke-width="3" stroke-dasharray="18 16" opacity=".5"/>' +
        '<rect x="246" y="14" width="6" height="34" fill="#F2EDE3"/><rect x="236" y="8" width="26" height="14" rx="2" fill="#00704A" stroke="#F2EDE3" stroke-width="1.5"/>' +
        '<rect x="252" y="82" width="64" height="34" rx="8" fill="#F2EDE3"/><rect x="292" y="88" width="14" height="22" rx="3" fill="#2A2B27" opacity=".5"/>' +
        '<rect x="44" y="82" width="64" height="34" rx="8" fill="#F2B500"/><rect x="84" y="88" width="14" height="22" rx="3" fill="#2A2B27" opacity=".5"/>' +
        '<path d="M110 128H248" stroke="#F2EDE3" stroke-width="2"/><path d="M110 122V134M248 122V134" stroke="#F2EDE3" stroke-width="2"/>' + laneText(180, 122, 'AT LEAST 2 SECONDS') + '</svg>' +
        '<figcaption><span>Count from when the car ahead passes a marker until you pass it.</span></figcaption></figure>';
    },
    roundabout2: function () {
      return '<figure class="fig"><svg viewBox="0 0 358 300" role="img" aria-label="Two-lane roundabout, traffic anticlockwise. Turning right: right lane in, outer lane, right exit. Turning left or U-turn: left lane in, inner lane, left exit." xmlns="http://www.w3.org/2000/svg"><rect width="358" height="300" fill="#E7E0D2"/><rect x="149" y="0" width="60" height="80" fill="#1B1C19"/><rect x="149" y="220" width="60" height="80" fill="#1B1C19"/><rect x="0" y="120" width="90" height="60" fill="#1B1C19"/><rect x="268" y="120" width="90" height="60" fill="#1B1C19"/><circle cx="179" cy="150" r="100" fill="#1B1C19"/><circle cx="179" cy="150" r="70" fill="none" stroke="#F2EDE3" stroke-width="2" stroke-dasharray="9 9" opacity=".6"/><circle cx="179" cy="150" r="40" fill="#CFC5AF" stroke="#F2EDE3" stroke-width="3"/><path d="M179 252V300M179 0V48M0 150H48M310 150H358" stroke="#F2EDE3" stroke-width="2" stroke-dasharray="9 9" opacity=".6"/><line x1="150" y1="254" x2="208" y2="254" stroke="#F2EDE3" stroke-width="3" stroke-dasharray="6 5"/><g fill="#F2EDE3" opacity=".9"><rect x="161.5" y="276" width="5" height="16"/><polygon points="157,278 171,278 164,268"/><path d="M164 276q0-8-9-9" fill="none" stroke="#F2EDE3" stroke-width="4"/><polygon points="157,262 157,273 150,267"/><rect x="191.5" y="276" width="5" height="16"/><polygon points="187,278 201,278 194,268"/><path d="M194 276q0-8 9-9" fill="none" stroke="#F2EDE3" stroke-width="4"/><polygon points="201,262 201,273 208,267"/></g><path d="M194 262L194 233.7A85 85 0 0 0 262.7 165L338 165" fill="none" stroke="#52CC97" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polygon points="350,165 336,157 336,173" fill="#52CC97"/><path d="M164 262L164 202.9A55 55 0 1 0 126.1 165L20 165" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polygon points="8,165 22,157 22,173" fill="#FFFFFF"/><path d="M196.3 140A20 20 0 1 0 189 167.3" fill="none" stroke="#1B1C19" stroke-width="3"/><polygon points="195.1,163.8 189.4,174 183.4,163.6" fill="#1B1C19"/></svg>' +
        '<figcaption><span><i style="background:#52CC97"></i>Turning right</span><span><i style="background:#FFFFFF"></i>Turning left or U-turn</span></figcaption></figure>';
    },
    q4: function () {
      return '<figure class="fig"><svg viewBox="0 0 358 210" role="img" aria-label="Approach to a two-lane roundabout. Vehicle A is in the left lane, vehicle B in the right lane. Both want to turn right." xmlns="http://www.w3.org/2000/svg"><rect width="358" height="210" fill="#E7E0D2"/><circle cx="179" cy="-20" r="120" fill="#1B1C19"/><circle cx="179" cy="-20" r="50" fill="#CFC5AF" stroke="#F2EDE3" stroke-width="3"/><circle cx="179" cy="-20" r="85" fill="none" stroke="#F2EDE3" stroke-width="2" stroke-dasharray="9 9" opacity=".6"/><rect x="129" y="90" width="100" height="120" fill="#1B1C19"/><line x1="179" y1="108" x2="179" y2="210" stroke="#F2EDE3" stroke-width="2" stroke-dasharray="9 9" opacity=".6"/><line x1="130" y1="104" x2="228" y2="104" stroke="#F2EDE3" stroke-width="3" stroke-dasharray="6 5"/><rect x="268" y="10" width="90" height="60" fill="#1B1C19"/><path d="M204 120L204 92A104 104 0 0 0 262 52L330 52" fill="none" stroke="#52CC97" stroke-width="3" stroke-dasharray="7 6"/><polygon points="342,52 330,45 330,59" fill="#52CC97"/>' +
        ['A', 'B'].map(function (lab, i) { var x = i ? 204 : 154; return '<rect x="' + (x - 14) + '" y="128" width="28" height="46" rx="6" fill="#F2EDE3"/><rect x="' + (x - 10) + '" y="136" width="20" height="10" rx="2" fill="#1B1C19" opacity=".35"/><rect x="' + (x + 9) + '" y="129" width="5" height="5" rx="1" fill="#F2B500"/><rect x="' + (x + 9) + '" y="168" width="5" height="5" rx="1" fill="#F2B500"/><text x="' + x + '" y="166" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="18" fill="#1B1C19">' + lab + '</text>'; }).join('') + '</svg></figure>';
    },
    q3ped: function () {
      var z = ''; for (var i = 0; i < 6; i++) z += '<rect x="64" y="' + (64 + i * 13) + '" width="48" height="7" fill="#F2EDE3"/>';
      return '<figure class="fig"><svg viewBox="0 0 358 250" role="img" aria-label="Vehicle A approaches a junction from below and wants to turn left into a road where a pedestrian is on the crossing." xmlns="http://www.w3.org/2000/svg"><rect width="358" height="250" fill="#E7E0D2"/>' +
        '<rect x="130" y="0" width="100" height="250" fill="#1B1C19"/><rect x="0" y="56" width="130" height="84" fill="#1B1C19"/><path d="M180 150V250M180 0V48" stroke="#F2EDE3" stroke-width="2" stroke-dasharray="9 9" opacity=".6"/><path d="M0 98H56" stroke="#F2EDE3" stroke-width="2" stroke-dasharray="9 9" opacity=".6"/>' + z +
        '<circle cx="92" cy="74" r="5" fill="#F2B500"/><path d="M92 80V96M92 84L84 92M92 84L100 90M92 96L86 108M92 96L98 108" stroke="#F2B500" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M205 190V140C205 110 180 98 130 98" fill="none" stroke="#52CC97" stroke-width="3" stroke-dasharray="7 6"/><polygon points="124,98 136,91 136,105" fill="#52CC97"/>' +
        '<rect x="191" y="186" width="28" height="46" rx="6" fill="#F2EDE3"/><rect x="195" y="194" width="20" height="10" rx="2" fill="#1B1C19" opacity=".35"/><rect x="186" y="187" width="5" height="5" rx="1" fill="#F2B500"/><text x="205" y="224" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="18" fill="#1B1C19">A</text></svg></figure>';
    }
  };

  /* ---------- small renderers ---------- */
  function exitPlate(l) { return '<span class="exit" aria-label="Exit ' + l.no + '"><b>EXIT</b><i>' + l.no + '</i></span>'; }
  function exitChip(l) { return '<span class="exit chip">EXIT ' + l.no + '</span>'; }
  function segs(n, done, cur) { var h = '<div class="segs" aria-hidden="true" style="grid-template-columns:repeat(' + n + ',minmax(0,1fr))">'; for (var i = 0; i < n; i++) h += '<span class="' + (i < done ? 'on' : i === cur ? 'now' : '') + '"></span>'; return h + '</div>'; }
  function segsCls(cls) { return '<div class="segs" aria-hidden="true" style="grid-template-columns:repeat(' + cls.length + ',minmax(0,1fr))">' + cls.map(function (c) { return '<span class="' + c + '"></span>'; }).join('') + '</div>'; }
  function road(p, label) {
    return '<div class="road" role="img" aria-label="' + esc(label) + '"><div class="pass" style="left:75%"></div><div class="car" style="left:' + Math.max(4, Math.min(96, p * 100)) + '%"></div></div>';
  }
  function roundel(n, u, cls) { return '<span class="rd ' + (cls || '') + (String(n).length > 3 ? ' long' : '') + '">' + esc(n) + '<small>' + esc(u) + '</small></span>'; }
  function signSvg(id) { return SBY[id] ? SBY[id].svg.replace('<svg ', '<svg role="img" aria-label="' + esc(SBY[id].name) + '" ').replace(' aria-hidden="true"', '') : ''; }
  function hideSvg(id) { return SBY[id] ? SBY[id].svg.replace('<svg ', '<svg role="img" aria-label="Road sign" ').replace(' aria-hidden="true"', '') : ''; }

  function block(b) {
    var t = b[0];
    if (t === 'p') return '<div class="reading"><p>' + b[1] + '</p></div>';
    if (t === 'list') return '<ul class="blist">' + b[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    if (t === 'steps') return '<div class="steps">' + b[1].map(function (s, i) { return '<div class="step"><span class="n">' + (i + 1) + '</span><div><h4>' + s[0] + '</h4><p>' + s[1] + '</p></div></div>'; }).join('') + '</div>';
    if (t === 'law') return '<div class="callout law">' + I.law + '<div><div class="head"><span class="lbl">Law</span><span class="src">' + b[1] + '</span></div><p>' + b[2] + '</p></div></div>';
    if (t === 'trap') return '<div class="callout trap">' + I.trap + '<div><div class="head"><span class="lbl">Exam trap</span></div><p>' + b[1] + '</p></div></div>';
    if (t === 'know') return '<div class="callout">' + I.know + '<div><div class="head"><span class="lbl">Know</span><span class="src">' + (/^rta/.test(b[1]) ? b[1] : 'Handbook ' + b[1]) + '</span></div><p>' + b[2] + '</p></div></div>';
    if (t === 'num') return '<div class="keynum">' + roundel(b[1], b[2]) + '<div><div style="font-weight:700;font-size:16px;line-height:22px">' + b[3] + '</div><div class="src">Handbook ' + b[4] + '</div></div></div>';
    if (t === 'fig') return FIG[b[1]] ? FIG[b[1]]() : '';
    if (t === 'table') return '<div class="ktable">' + b[1].map(function (r) { return '<div class="kr"><b>' + r[0] + '</b><span>' + r[1] + '</span></div>'; }).join('') + '</div>';
    if (t === 'signs') return '<div class="signrow">' + b[1].map(function (id) { return SBY[id] ? '<button class="signbtn" data-act="sign" data-id="' + id + '">' + SBY[id].svg + '<span>' + esc(SBY[id].name) + '</span></button>' : ''; }).join('') + '</div>';
    return '';
  }

  /* ---------- navigation ---------- */
  var NAV = [['today', 'Today', I.today], ['route', 'Route', I.route], ['signs', 'Signs', I.signs], ['test', 'Mock test', I.test]];
  function navTop(r) { var r0 = r.split('/')[0]; if (r0 === 'bank') return 'bank'; if (r0 === 'lesson' || r0 === 'check' || r0 === 'practice' || r0 === 'numbers') return r0 === 'numbers' ? 'numbers' : 'route'; return r0 || 'today'; }
  function renderNav(r) {
    var top = navTop(r), mc = mistakeIds(false).length;
    tabs.innerHTML = NAV.map(function (n) { return '<a class="tab" href="#/' + n[0] + '"' + (top === n[0] || (top === 'numbers' && n[0] === 'route') || (top === 'bank' && n[0] === 'test') ? ' aria-current="page"' : '') + '>' + n[2] + (n[0] === 'test' ? 'Test' : n[1]) + '</a>'; }).join('');
    rail.innerHTML = '<a class="wordmark" href="#/today" style="padding:0 12px;align-self:flex-start"><b>PASS LINE</b><i></i></a><nav aria-label="Main">' +
      NAV.concat([['bank', 'School bank', I.bank], ['numbers', 'Key numbers', I.nums], ['mistakes', 'Mistakes', I.mist], ['settings', 'Settings', I.gear]]).map(function (n) {
        return '<a class="navlink" href="#/' + n[0] + '"' + (top === n[0] ? ' aria-current="page"' : '') + '>' + n[2] + n[1] + (n[0] === 'mistakes' && mc ? '<span class="count">' + mc + '</span>' : '') + '</a>';
      }).join('') + '</nav><p class="fine">Based on the RTA Light Motor Vehicle Handbook, 10th edition. Not an official RTA app.</p>';
  }

  var run = null, timer = null;
  function route() { return (location.hash || '#/today').slice(2) || 'today'; }
  function go(r) { if (location.hash === '#/' + r) render(); else location.hash = '#/' + r; }

  function render() {
    clearInterval(timer); timer = null;
    var r = route(), p = r.split('/'), html = '', flow = false, wide = false;
    try {
      if (p[0] === 'today') { html = vToday(); wide = true; }
      else if (p[0] === 'route') html = vRoute();
      else if (p[0] === 'lesson') { html = vLesson(p[1], +p[2] || 0); flow = true; }
      else if (p[0] === 'check' || p[0] === 'practice') { html = vQuizStart(p[0], p[1]); flow = true; }
      else if (p[0] === 'quiz') { html = vQuiz(); flow = true; }
      else if (p[0] === 'numbers') html = vNumbers(p[1]);
      else if (p[0] === 'signs' && p[1] === 'study') { html = vStudy(p[2]); flow = true; }
      else if (p[0] === 'signs' && p[1] === 'family') html = vFamily(p[2]);
      else if (p[0] === 'signs') html = vSigns();
      else if (p[0] === 'test' && p[1] === 'run') { html = vTestRun(); flow = true; }
      else if (p[0] === 'test' && p[1] === 'result') html = vResult(+p[2]);
      else if (p[0] === 'test') html = vTestHome();
      else if (p[0] === 'bank' && p[1]) { if (!BANK) { go('bank'); return; } setTimeout(function () { startBankPractice(p[1]); }, 0); return; }
      else if (p[0] === 'bank') html = vBank();
      else if (p[0] === 'mistakes') html = vMistakes();
      else if (p[0] === 'settings') html = vSettings();
      else { go('today'); return; }
    } catch (e) { console.error(e); html = '<div class="empty"><p>Something went wrong showing this page.</p><a class="btn" href="#/today">Go to Today</a></div>'; }
    shell.classList.toggle('flow', flow);
    main.classList.toggle('wide', wide);
    main.innerHTML = html;
    renderNav(r);
    if (!flow || p[0] !== 'test') window.scrollTo(0, 0);
    var h = main.querySelector('h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    var ci = main.querySelector('.unlock input'); if (ci && bankErr) ci.focus();
    if (p[0] === 'test' && p[1] === 'run') startTimer();
  }
  window.addEventListener('hashchange', render);

  /* ---------- Today ---------- */
  function vToday() {
    var t = applyTheme(), rd = readiness(), np = nextPart(), due = dueSigns(), mc = mistakeIds(false).length, last = S.tests[S.tests.length - 1];
    var dayN = Math.floor((now() - S.start) / DAY) + 1;
    var h = '<div class="topbar"><a class="wordmark" href="#/today"><b>PASS LINE</b><i></i></a><div class="row" style="gap:6px">' +
      '<button class="iconbtn box" data-act="theme" aria-label="Switch to ' + (t === 'night' ? 'Daylight' : 'Night drive') + ' theme">' + (t === 'night' ? I.sun : I.moon) + '</button>' +
      '<a class="iconbtn box" href="#/settings" aria-label="Settings">' + I.gear + '</a></div></div>';
    h += '<div class="screenhead"><div class="lbl muted">' + new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + ' · Day ' + dayN + '</div><h1 class="h1">Today</h1></div>';
    h += '<div class="dgrid">';
    // readiness
    h += '<section class="plate">';
    if (rd) {
      var need = Math.max(0, Math.ceil(PASS - rd.p * TEST_N));
      h += '<div class="between"><span class="lbl">Readiness</span><span class="src">' + (rd.basis === 'tests' ? 'From your last ' + plural(rd.n, 'mock test') : 'Estimate from practice answers') + '</span></div>' +
        '<div class="row" style="align-items:flex-end;gap:14px;margin-top:6px"><div class="big">' + pct(rd.p) + '<small>%</small></div><p class="src" style="margin:0 0 4px">Pass line is 75% (30 of 40). ' + (need ? 'About ' + plural(need, 'more right answer') + ' per test.' : 'You are above it. Keep it there.') + '</p></div>' +
        '<div style="margin-top:14px">' + road(rd.p, 'Readiness ' + pct(rd.p) + ' percent, pass line 75 percent') + '</div>' +
        '<div class="legend"><span style="left:0">Start</span><span style="right:0">Pass 30/40</span></div>';
      var wk = weakest(2);
      if (wk.length) h += '<div class="chips" style="margin-top:12px;align-items:center"><span class="src">Weakest:</span>' + wk.map(function (w) { return '<a class="chip" href="#/practice/' + w.x + '">' + esc(SHORT[w.x]) + '</a>'; }).join('') + '</div>';
    } else {
      h += '<span class="lbl">Readiness</span><p class="lead" style="margin-top:6px">No score yet. A mock test shows where you stand against the pass line of 30 out of 40.</p>' +
        '<div style="margin-top:14px">' + road(0.04, 'No readiness score yet') + '</div><div class="legend"><span style="left:0">Start</span><span style="right:0">Pass 30/40</span></div>' +
        '<a class="btn sm" href="#/test" style="margin-top:12px">Take a mock test</a>';
    }
    h += '</section>';
    // continue
    h += '<section class="card" style="display:flex;flex-direction:column">';
    if (np) {
      var started = partsDone(np.l) > 0 || np.p > 0;
      h += '<span class="lbl muted">' + (started ? 'Continue' : 'Next lesson') + '</span><div class="row" style="margin-top:8px">' + exitPlate(np.l) + '<div><div class="h3" style="font-size:22px;line-height:26px">' + esc(np.l.title) + '</div><div class="src">Part ' + (np.p + 1) + ' of ' + np.l.parts.length + ' · ' + esc(np.l.parts[np.p].title) + '</div></div></div>' +
        '<div style="margin:14px 0">' + segs(np.l.parts.length, partsDone(np.l), np.p) + '</div>' +
        '<a class="btn primary block" style="margin-top:auto" href="#/lesson/' + np.l.id + '/' + np.p + '">' + (started ? 'Continue lesson' : 'Start lesson') + I.arrow + '</a>';
    } else {
      h += '<span class="lbl muted">Route complete</span><p class="lead" style="margin-top:6px">You have read all 12 exits. Keep your score up with mock tests and your weakest topics.</p><a class="btn primary block" style="margin-top:14px" href="#/test">Take a mock test</a>';
    }
    h += '</section>';
    // signs + test
    h += '<div class="grid2 span2">';
    h += '<section class="card" style="display:flex;flex-direction:column;padding:14px"><span class="lbl muted">Signs due</span><div class="h1" style="font-size:40px;margin-top:6px">' + due.length + '</div><div class="src">' + (due.length ? 'cards · about ' + Math.max(1, Math.round(due.length * 15 / 60)) + ' min' : 'All caught up') + '</div>' +
      '<div class="row" style="gap:6px;margin:12px 0 14px;min-height:34px">' + due.slice(0, 4).map(function (s) { return '<span style="width:34px;height:34px;display:block">' + s.svg + '</span>'; }).join('') + '</div>' +
      '<a class="btn sm" style="margin-top:auto" href="' + (due.length ? '#/signs/study' : '#/signs') + '">' + (due.length ? 'Review' : 'Open signs') + '</a></section>';
    var tl = S.tests.slice(-3);
    h += '<section class="card" style="display:flex;flex-direction:column;padding:14px"><span class="lbl muted">Mock test</span>' +
      (last ? '<div class="h1" style="font-size:40px;margin-top:6px">' + last.score + '<span class="muted" style="font-size:22px">/40</span></div><div class="src">last score · ' + (last.score >= PASS ? 'passed' : 'below the line') + '</div>' +
        '<div class="minibars" role="img" aria-label="Recent scores ' + tl.map(function (x) { return x.score; }).join(', ') + ' out of 40, pass line 30" style="margin:12px 0 14px">' + tl.map(function (x, i) { return '<i class="' + (i === tl.length - 1 ? 'last' : '') + '" style="height:' + Math.round(x.score / 40 * 36) + 'px"></i>'; }).join('') + '<b style="bottom:' + Math.round(30 / 40 * 36) + 'px"></b></div>'
        : '<div class="h1" style="font-size:40px;margin-top:6px">—</div><div class="src">not taken yet</div><div style="height:66px"></div>') +
      '<a class="btn sm" style="margin-top:auto" href="#/test">' + (S.active ? 'Resume test' : 'Start test') + '</a></section>';
    h += '</div>';
    if (mc) h += '<a class="hatch span2" href="#/mistakes"><span class="hx" aria-hidden="true"></span><span class="ht"><strong>' + plural(mc, 'mistake') + ' to clear</strong><br><span class="small" style="opacity:.8">' + mistakeIds(true).length + ' due now · from checks and mock tests</span></span>' + I.chev + '</a>';
    var bseen = BANK ? bankSeen(bankList()) : 0;
    h += '<a class="card span2 row" href="#/bank" style="text-decoration:none;padding:12px 14px"><span class="bankic" aria-hidden="true">' + I.bank + '</span><span style="flex:1"><strong style="font:700 19px/22px var(--font-display)">School bank</strong><br><span class="src">' + (BANK ? bseen + ' of ' + BANK.n + ' Drive Dubai questions answered' : 'Drive Dubai’s questions · locked on this device') + '</span></span>' + I.chev.replace('<svg ', '<svg width="20" height="20" ') + '</a>';
    h += '<a class="card span2 row" href="#/numbers" style="text-decoration:none;padding:12px 14px">' + roundel('2', 'sec', 'sm') + '<span style="flex:1"><strong style="font:700 19px/22px var(--font-display)">Numbers that get tested</strong><br><span class="src">' + NUMS.length + ' figures from the handbook, with a drill</span></span>' + I.chev.replace('<svg ', '<svg width="20" height="20" ') + '</a>';
    h += '</div>';
    return h;
  }

  /* ---------- Route ---------- */
  function vRoute() {
    var done = LESSONS.filter(lessonDone).length, np = nextPart();
    var h = '<div class="screenhead" style="padding-top:22px"><div class="lbl muted">12 exits · follows RTA’s 8 theory lessons</div><h1 class="h1">The route</h1><p class="muted" style="margin:6px 0 0">Take any exit, any time. The order is a suggestion, not a lock.</p>' +
      '<div class="between" style="margin-top:16px"><span class="lbl">' + done + ' of 12 done</span><span class="src">' + QS.length + ' practice questions</span></div>' +
      '<div style="margin-top:8px">' + segsCls(LESSONS.map(function (l) { return lessonDone(l) ? 'on' : partsDone(l) ? 'now' : ''; })) + '</div></div>';
    h += '<div class="route"><div class="asph" aria-hidden="true"></div>';
    LESSONS.forEach(function (l) {
      var pd = partsDone(l), ld = lessonDone(l), ck = S.checks[l.id], cur = np && np.l === l && pd > 0;
      var status = ld ? '<span class="ok">' + I.check + (ck ? ck.best + '/' + ck.n : 'Done') + '</span>' : pd ? '<span class="lbl" style="text-align:right">Part<br>' + (pd + 1) + ' of ' + l.parts.length + '</span>' : '<span class="src">' + plural(l.parts.length, 'part') + '</span>';
      var href = '#/lesson/' + l.id + '/' + (ld ? 0 : Math.min(pd, l.parts.length - 1));
      if (pd && !ld) { for (var i = 0; i < l.parts.length; i++) if (!S.parts[partKey(l.id, i)]) { href = '#/lesson/' + l.id + '/' + i; break; } }
      h += '<a class="ex' + (cur ? ' cur' : '') + '" href="' + href + '">' + exitPlate(l) + '<span><span class="t">' + esc(l.title) + '</span><span class="m">' + esc(l.blurb.split(',').slice(0, 3).join(',').replace(/\.$/, '')) + ' · p.' + l.pages.split(',')[0] + '</span></span>' + status + '</a>';
    });
    h += '</div>';
    h += '<div class="stack" style="margin-top:20px"><a class="card row" href="#/numbers" style="text-decoration:none">' + roundel('2', 'sec', 'sm') + '<span style="flex:1"><strong style="font:700 19px/22px var(--font-display)">Numbers that get tested</strong><br><span class="src">Speeds, distances, deadlines and fines</span></span>' + I.chev.replace('<svg ', '<svg width="20" height="20" ') + '</a></div>';
    return h;
  }

  /* ---------- Lesson ---------- */
  function vLesson(id, pi) {
    var l = LBY[id]; if (!l) return '<div class="empty">Lesson not found. <a href="#/route">Back to the route</a></div>';
    pi = Math.max(0, Math.min(pi, l.parts.length - 1));
    var part = l.parts[pi], last = pi === l.parts.length - 1, nq = QS.filter(function (q) { return q.x === l.id; }).length;
    S.last = { e: l.id, p: pi }; save();
    var h = '<div class="flowbar"><a class="iconbtn" href="#/route" aria-label="Back to the route">' + I.back + '</a>' + exitChip(l) + '<span class="src" style="flex:1">Part ' + (pi + 1) + ' of ' + l.parts.length + '</span></div>';
    h += segsCls(l.parts.map(function (_, i) { return S.parts[partKey(l.id, i)] || i < pi ? 'on' : i === pi ? 'now' : ''; }));
    h += '<article style="padding-top:18px"><header style="margin-bottom:18px"><div class="lbl muted">' + esc(l.title) + '</div><h1 class="h1">' + esc(part.title) + '</h1><div class="src" style="margin-top:4px">Handbook p.' + esc(part.pages) + '</div></header>';
    h += '<div class="blocks">' + part.blocks.map(block).join('') + '</div></article>';
    h += '<div class="foot static stack" style="gap:10px">';
    if (!last) h += '<button class="btn primary block" data-act="partnext" data-e="' + l.id + '" data-p="' + pi + '">Next: ' + esc(l.parts[pi + 1].title) + I.arrow + '</button>';
    else h += '<button class="btn primary block" data-act="partcheck" data-e="' + l.id + '" data-p="' + pi + '">Check yourself · ' + Math.min(5, nq) + ' questions</button>';
    h += '<div class="btnrow" style="grid-template-columns:1fr 1fr">' + (pi > 0 ? '<a class="btn sm" href="#/lesson/' + l.id + '/' + (pi - 1) + '">Previous</a>' : '<a class="btn sm" href="#/route">Route</a>') +
      (last ? '<a class="btn sm" href="#/practice/' + l.id + '">All ' + nq + ' questions</a>' : '<button class="btn sm" data-act="partcheck" data-e="' + l.id + '" data-p="' + pi + '" data-skip="1">Check now</button>') + '</div></div>';
    return h;
  }

  /* ---------- Quiz runner (checks, practice, sign quiz, number drill, mistakes) ---------- */
  function prepItem(q) { var order = shuffle(q.o.map(function (_, i) { return i; })); return { id: q.id, order: order, pick: -1 }; }
  function startQuiz(kind, title, items, back, extra) {
    run = { kind: kind, title: title, items: items.map(prepItem), i: 0, back: back, done: false, extra: extra || {} };
    go('quiz');
  }
  function vQuizStart(kind, id) {
    var l = LBY[id]; if (!l) { go('route'); return ''; }
    var pool = QS.filter(function (q) { return q.x === id; });
    var items;
    if (kind === 'check') {
      var unseen = pool.filter(function (q) { return !S.qs[q.id]; }), seen = pool.filter(function (q) { return S.qs[q.id]; });
      items = shuffle(unseen).concat(shuffle(seen)).slice(0, 5);
    } else items = shuffle(pool);
    setTimeout(function () { startQuiz(kind, (kind === 'check' ? 'Check' : 'Practice') + ' · EXIT ' + l.no, items, kind === 'check' ? '#/lesson/' + id + '/' + (l.parts.length - 1) : '#/route', { exit: id }); }, 0);
    return '';
  }
  function qBody(q, it, reveal) {
    var h = '';
    if (q.kind === 'sign') h += hideSvg(q.sign).replace('<svg ', '<svg class="qsign" ');
    if (q.f && FIG[q.f]) h += '<div style="margin:10px 0">' + FIG[q.f]() + '</div>';
    if (q.kind === 'bank') h += bankFig(q);
    h += '<h1 class="qtext">' + esc(q.q) + '</h1>';
    h += '<div class="opts" role="group" aria-label="Answers" style="margin-top:16px">';
    it.order.forEach(function (oi, k) {
      var cls = 'opt', st = '';
      if (reveal) {
        if (oi === 0) { cls += ' correct'; st = '<span class="st">' + I.check + 'Correct</span>'; }
        else if (k === it.pick) { cls += ' wrong'; st = '<span class="st">' + I.cross + 'Your answer</span>'; }
        else cls += ' dim';
      } else if (k === it.pick) cls += ' sel';
      var label = q.kind === 'which' ? signSvg(q.o[oi]).replace('<svg ', '<svg class="osign" ') : q.oi ? bankOptImg(q, oi) : esc(q.o[oi]);
      if (q.kind === 'which') cls += ' signopt';
      if (q.oi) cls += ' imgopt';
      h += '<button class="' + cls + '" data-act="pick" data-k="' + k + '"' + (reveal ? ' disabled' : '') + (k === it.pick && !reveal ? ' aria-pressed="true"' : '') + '><span class="k">' + 'ABC'[k] + '</span><span>' + label + '</span>' + (reveal ? st : '<span></span>') + '</button>';
    });
    return h + '</div>';
  }
  function letterOf(it) { return 'ABC'[it.order.indexOf(0)]; }
  function bankNote(q) { return q.note ? '<div class="callout trap" style="margin-top:12px">' + I.trap + '<div><div class="head"><span class="lbl">Handbook check</span>' + (q.hb ? '<span class="src">Handbook p.' + esc(q.hb) + '</span>' : '') + '</div><p>' + esc(q.note) + '</p></div></div>' : ''; }
  function bankFeedback(q, it, ok) {
    var l = LBY[BSEC[q.s].ex];
    return '<section class="feedback" style="margin-top:16px"><h2>' + (ok ? 'Correct.' : 'Not quite. The answer is ' + letterOf(it) + '.') + '</h2>' + bankNote(q) +
      '<div class="between" style="margin-top:10px;flex-wrap:wrap;gap:8px"><span class="src">Drive Dubai bank · PDF page ' + q.pg + '</span>' + (!ok && l ? '<a class="chip" href="#/lesson/' + l.id + '/0">Revise EXIT ' + l.no + ' · ' + esc(SHORT[l.id]) + '</a>' : '') + '</div></section>';
  }
  function vQuiz() {
    if (!run || run.kind === 'test') { go('today'); return ''; }
    if (run.done) return vQuizEnd();
    var it = run.items[run.i], q = qById(it.id), n = run.items.length, answered = it.pick >= 0;
    var h = '<div class="flowbar"><a class="iconbtn" href="' + run.back + '" aria-label="Close">' + I.close + '</a><span class="lbl" style="flex:1">' + esc(run.title) + '</span><span class="src">' + (run.i + 1) + ' of ' + n + '</span></div>' + segs(n, run.i, run.i);
    h += '<div style="padding-top:18px">';
    if (q.kind === 'bank') { if (run.title.indexOf(BSEC[q.s].name) < 0) h += '<div class="lbl muted">School bank · ' + esc(BSEC[q.s].name) + '</div>'; }
    else if (q.lbl || q.hb) h += '<div class="lbl muted">' + (q.hb ? 'From the handbook’s sample questions' : esc(q.lbl)) + '</div>';
    h += qBody(q, it, answered);
    if (answered) {
      var ok = it.order[it.pick] === 0;
      if (q.kind === 'bank') h += bankFeedback(q, it, ok);
      else h += '<section class="feedback" style="margin-top:16px"><h2>' + (ok ? 'Correct.' : 'Not quite. The answer is ' + letterOf(it) + '.') + '</h2><p>' + esc(q.w) + '</p><div class="src" style="margin-top:8px">' + (q.p === 'rta.ae' ? 'rta.ae' : 'Handbook p.' + esc(q.p)) + '</div></section>';
      if (!ok && q.x !== 'num') h += '<div class="row small muted" style="margin-top:12px"><span aria-hidden="true" style="width:28px;height:28px;flex:none;border-radius:3px;background-color:var(--asphalt);background-image:repeating-linear-gradient(45deg,var(--marking) 0 3px,transparent 3px 9px),repeating-linear-gradient(-45deg,var(--marking) 0 3px,transparent 3px 9px)"></span>Added to your mistakes. It comes back for review.</div>';
      h += '<div class="foot"><button class="btn primary block" data-act="qnext">' + (run.i === n - 1 ? 'See results' : 'Next question') + I.arrow + '</button></div>';
    }
    return h + '</div>';
  }
  function vQuizEnd() {
    var n = run.items.length, c = run.items.filter(function (it) { return it.order[it.pick] === 0; }).length;
    var wrong = run.items.filter(function (it) { return it.order[it.pick] !== 0; });
    var h = '<div class="flowbar"><a class="iconbtn" href="' + run.back + '" aria-label="Close">' + I.close + '</a><span class="lbl" style="flex:1">' + esc(run.title) + '</span></div>';
    h += '<div class="screenhead"><div class="big">' + c + '<small class="muted">/' + n + '</small></div><h1 class="qtext" style="margin-top:10px">' + (c === n ? 'All correct.' : c / n >= 0.75 ? 'Above the pass line.' : 'Below the pass line this time.') + '</h1><p class="src">' + (wrong.length ? plural(wrong.length, 'question') + ' added to your mistakes.' : 'Nothing added to your mistakes.') + '</p></div>';
    if (wrong.length) h += '<div class="card">' + wrong.map(function (it) { var q = qById(it.id); return '<div class="review" style="border-top:0;padding:8px 0">' + (q.kind === 'bank' ? bankFig(q, true) : '') + '<div style="font-weight:700">' + esc(q.kind === 'which' ? q.q : q.kind === 'sign' ? 'Sign: ' + SBY[q.sign].name : q.q) + '</div><div class="small"><span class="right">' + optLabel(q, 0) + '</span>' + (q.w ? ' · ' + esc(q.w) : '') + '</div></div>'; }).join('') + '</div>';
    h += '<div class="stack" style="margin-top:18px">';
    if (run.kind === 'check') h += '<a class="btn primary block" href="#/practice/' + run.extra.exit + '">Practise all questions for this exit</a><a class="btn block" href="#/route">Back to the route</a>';
    else if (run.kind === 'mistakes') h += '<a class="btn primary block" href="#/mistakes">Back to mistakes</a><a class="btn block" href="#/today">Today</a>';
    else if (run.kind === 'signquiz') h += '<button class="btn primary block" data-act="signquiz" data-fam="' + (run.extra.fam || '') + '">Another sign quiz</button><a class="btn block" href="#/signs">Back to signs</a>';
    else if (run.kind === 'bank') h += (run.extra.sec !== 'notes' ? '<button class="btn primary block" data-act="bankgo" data-sec="' + run.extra.sec + '">Next ' + Math.min(20, bankList(run.extra.sec).length) + ' in this section</button>' : '') + '<a class="btn block" href="#/bank">Back to the school bank</a>';
    else if (run.kind === 'numbers') h += '<button class="btn primary block" data-act="numdrill" data-cat="' + (run.extra.cat || '') + '">Drill again</button><a class="btn block" href="#/numbers">Back to key numbers</a>';
    else h += '<a class="btn primary block" href="#/route">Back to the route</a>';
    return h + '</div>';
  }
  function pick(k) {
    if (!run) return;
    if (k >= run.items[run.i].order.length) return;
    if (run.kind === 'test') { var t = run.items[run.i]; t.pick = k; saveActive(); render(); return; }
    var it = run.items[run.i]; if (it.pick >= 0) return;
    it.pick = k; var q = qById(it.id), ok = it.order[k] === 0;
    if (q.x !== 'num') record(q.id, ok);
    if (q.kind === 'sign' || q.kind === 'which') gradeSign(q.sign, ok ? 2 : 0);
    save(); render(); live(ok ? 'Correct' : 'Not quite. The answer is ' + letterOf(it));
    var fb = main.querySelector('.feedback'); if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function qnext() {
    if (run.i < run.items.length - 1) { run.i++; render(); return; }
    run.done = true;
    if (run.kind === 'check') { var c = run.items.filter(function (it) { return it.order[it.pick] === 0; }).length, prev = S.checks[run.extra.exit]; S.checks[run.extra.exit] = { best: Math.max(c, prev ? prev.best : 0), n: run.items.length, last: c }; save(); }
    render();
  }

  /* ---------- Key numbers ---------- */
  var numCat = '';
  function vNumbers() {
    var cats = PL.numberCats, list = NUMS.filter(function (n) { return !numCat || n.cat === numCat; });
    var h = '<div class="screenhead" style="padding-top:22px"><h1 class="h1">Numbers that get tested</h1><p class="muted" style="margin:6px 0 0">Every figure is from the RTA handbook. Drill them until they are automatic.</p>' +
      '<div class="chips" style="margin-top:14px"><button class="chip" data-act="numcat" data-cat="" aria-pressed="' + (!numCat) + '">All ' + NUMS.length + '</button>' + cats.map(function (c) { return '<button class="chip" data-act="numcat" data-cat="' + c.id + '" aria-pressed="' + (numCat === c.id) + '">' + c.name + '</button>'; }).join('') + '</div>' +
      '<button class="btn primary block" style="margin-top:14px" data-act="numdrill" data-cat="' + numCat + '">Drill ' + (numCat ? 'these ' + list.length : 'all ' + list.length) + ' numbers</button></div>';
    if (!numCat || numCat === 'distance') h += FIG.stopping();
    cats.forEach(function (c) {
      var items = list.filter(function (n) { return n.cat === c.id; }); if (!items.length) return;
      h += '<section style="margin-top:20px"><div class="lbl" style="margin-bottom:10px">' + c.name + '</div><div class="grid2">' + items.map(function (n) {
        return '<div class="card" style="padding:12px;display:flex;flex-direction:column;gap:8px">' + roundel(n.n, n.u) + '<span style="font-size:14px;line-height:20px;font-weight:700">' + esc(n.what) + '</span><span class="src" style="font-size:13px">' + (n.p === 'rta.ae' ? 'rta.ae' : 'Handbook p.' + n.p) + '</span></div>';
      }).join('') + '</div></section>';
    });
    h += '<p class="src" style="margin-top:20px">Fines are as printed in the handbook (10th edition). Check rta.ae for current amounts.</p>';
    return h;
  }

  /* ---------- Signs ---------- */
  var studyMode = 'cards';
  function vSigns() {
    var due = dueSigns(), m = mastered();
    var shapes = [['<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke="#C4122F" stroke-width="14"/></svg>', 'Must not'], [SBY['ahead-only'].svg, 'Must do'], ['<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,8 94,86 6,86" fill="#FFFFFF" stroke="#C4122F" stroke-width="12" stroke-linejoin="round"/></svg>', 'Warning'], [SBY['guide-green'].svg, 'Direction']];
    var h = '<div class="screenhead" style="padding-top:22px"><div class="lbl muted">' + SIGNS.length + ' signs and markings · handbook p.110–130</div><h1 class="h1">Signs</h1><p class="muted" style="margin:6px 0 0">Learn the shape first. It tells you the rule before you read the symbol.</p></div>';
    h += '<div class="shapes">' + shapes.map(function (s) { return '<div class="shape">' + s[0] + s[1] + '</div>'; }).join('') + '</div>';
    h += '<section class="plate" style="margin-top:14px"><div class="between" style="align-items:flex-start"><div><span class="lbl muted">Due today</span><div class="h1" style="font-size:36px;line-height:38px">' + plural(due.length, 'sign') + '</div><div class="src">' + (due.length ? due.filter(function (s) { return !S.signs[s.id]; }).length + ' new · ' + due.filter(function (s) { return S.signs[s.id]; }).length + ' to review' : 'All caught up for today') + '</div></div>' +
      '<div class="seg" role="group" aria-label="Study mode"><button data-act="mode" data-m="cards" aria-pressed="' + (studyMode === 'cards') + '">Cards</button><button data-act="mode" data-m="quiz" aria-pressed="' + (studyMode === 'quiz') + '">Quiz</button></div></div>' +
      (studyMode === 'cards' ? (due.length ? '<a class="btn primary block" style="margin-top:14px" href="#/signs/study">Study ' + plural(due.length, 'sign') + '</a>' : '<button class="btn primary block" style="margin-top:14px" data-act="signquiz" data-fam="">Quiz yourself instead</button>')
        : '<button class="btn primary block" style="margin-top:14px" data-act="signquiz" data-fam="">Start a 12-sign quiz</button>') + '</section>';
    h += '<div class="between" style="padding:22px 0 8px"><span class="lbl">By family</span><span class="src">' + m + ' of ' + SIGNS.length + ' mastered</span></div><div style="border-top:1px solid var(--line);margin:0 -16px">';
    var icon = { control: 'stop', mandatory: 'keep-right', prohibitory: 'no-uturn', parking: 'no-stopping', freeway: 'freeway', warning: 'w-hump', hazard: 'chevron', guide: 'guide-green', marking: 'm-box' };
    PL.signFamilies.forEach(function (f) {
      var tot = SIGNS.filter(function (s) { return s.fam === f.id; }).length, mm = mastered(f.id);
      h += '<a class="famrow" href="#/signs/family/' + f.id + '">' + SBY[icon[f.id]].svg + '<span><span class="nm">' + f.name + '</span><span class="ct">' + mm + ' of ' + tot + ' mastered</span></span><span class="bar"><i style="width:' + Math.round(mm / tot * 100) + '%"></i></span></a>';
    });
    return h + '</div>';
  }
  function vFamily(fam) {
    var f = FBY[fam]; if (!f) { go('signs'); return ''; }
    var list = SIGNS.filter(function (s) { return s.fam === fam; });
    var h = '<div class="flowbar" style="position:static"><a class="iconbtn" href="#/signs" aria-label="Back to signs">' + I.back + '</a><span class="lbl" style="flex:1">Signs</span></div>';
    h += '<div class="screenhead"><h1 class="h1">' + f.name + '</h1><p class="muted" style="margin:6px 0 0">' + f.blurb + ' Tap a sign for its meaning.</p></div>';
    h += '<div class="grid2" style="margin-bottom:16px"><a class="btn primary" href="#/signs/study/' + fam + '">Study cards</a><button class="btn" data-act="signquiz" data-fam="' + fam + '">Quiz</button></div>';
    h += '<div class="signgrid">' + list.map(function (s) { var b = S.signs[s.id] ? S.signs[s.id].b : 0; return '<button class="signtile" data-act="sign" data-id="' + s.id + '">' + s.svg + '<span>' + esc(s.name) + '</span><span class="dots" aria-label="Mastery ' + Math.min(b, 3) + ' of 3"><i class="' + (b >= 1 ? 'on' : '') + '"></i><i class="' + (b >= 2 ? 'on' : '') + '"></i><i class="' + (b >= 3 ? 'on' : '') + '"></i></span></button>'; }).join('') + '</div>';
    return h;
  }
  function signSheet(id) {
    var s = SBY[id]; if (!s) return;
    var c = s.conf && SBY[s.conf];
    sheet('<div class="flash" style="border:0;padding:0"><span class="lbl muted">' + FBY[s.fam].name + '</span>' + signSvg(s.id).replace('<svg ', '<svg class="art" ') + '<h2 class="ans">' + esc(s.name) + '</h2><p style="margin:8px 0 0;text-align:left">' + esc(s.mean) + '</p><p class="hook">' + esc(s.hook) + '</p>' +
      (c ? '<div class="conf">' + c.svg + '<div><div class="lbl muted">Don’t confuse with</div><div style="font-size:15px;line-height:22px"><strong>' + esc(c.name) + '</strong>: ' + esc(c.mean) + '</div></div></div>' : '') +
      '<div class="src" style="text-align:left;margin-top:12px">Handbook p.' + s.p + '</div></div><button class="btn block" style="margin-top:16px" data-act="closesheet">Close</button>');
  }
  var study = null;
  function vStudy(fam) {
    if (!study || study.fam !== (fam || '')) { var list = dueSigns(fam); study = { fam: fam || '', q: list.map(function (s) { return s.id; }), i: 0, show: false, seen: 0, start: list.length }; }
    var back = fam ? '#/signs/family/' + fam : '#/signs';
    var h = '<div class="flowbar"><a class="iconbtn" href="' + back + '" aria-label="Close and save progress" data-act="endstudy">' + I.close + '</a><span class="src" style="flex:1">' + (fam ? FBY[fam].name : 'Signs due today') + '</span><span class="lbl">' + Math.min(study.seen + 1, Math.max(study.q.length, 1)) + ' of ' + Math.max(study.start, study.q.length) + '</span></div>';
    h += '<div class="bar" style="height:6px" role="img" aria-label="' + study.seen + ' cards done"><i style="width:' + (study.start ? Math.min(100, Math.round(study.seen / Math.max(study.start, 1) * 100)) : 100) + '%"></i></div>';
    if (study.i >= study.q.length) {
      var mm = mastered(fam);
      h += '<div class="screenhead" style="padding-top:28px"><h1 class="h1">Done for now</h1><p class="lead">' + plural(study.seen, 'card') + ' reviewed. ' + mm + ' of ' + (fam ? SIGNS.filter(function (s) { return s.fam === fam; }).length : SIGNS.length) + ' signs mastered.</p></div><div class="stack"><button class="btn primary block" data-act="signquiz" data-fam="' + (fam || '') + '">Quiz these signs</button><a class="btn block" href="' + back + '">Back to signs</a></div>';
      study = null; return h;
    }
    var s = SBY[study.q[study.i]], r = S.signs[s.id], b = r ? r.b : 0, c = s.conf && SBY[s.conf];
    h += '<div style="padding-top:16px"><section class="flash"><span class="lbl muted">' + FBY[s.fam].name + '</span>';
    if (!study.show) {
      h += hideSvg(s.id).replace('<svg ', '<svg class="art" ') + '<h1 class="qtext">What does this sign mean?</h1></section><div style="margin-top:16px"><button class="btn block" data-act="flip">Show answer</button></div>';
    } else {
      h += signSvg(s.id).replace('<svg ', '<svg class="art" ') + '<h1 class="ans">' + esc(s.name) + '</h1><p style="margin:8px 0 0;text-align:left;font-size:16px;line-height:24px">' + esc(s.mean) + '</p><p class="hook">' + esc(s.hook) + '</p>' +
        (c ? '<div class="conf">' + c.svg + '<div><div class="lbl muted">Don’t confuse with</div><div style="font-size:15px;line-height:22px"><strong>' + esc(c.name) + '</strong>: ' + esc(c.mean) + '</div></div></div>' : '') +
        '<div class="src" style="text-align:left;margin-top:12px">Handbook p.' + s.p + '</div></section>' +
        '<div style="margin-top:16px"><div class="lbl muted" style="margin-bottom:8px">How well did you know it?</div><div class="recall"><button data-act="grade" data-g="0">Again<small>in 1 minute</small></button><button data-act="grade" data-g="1">Unsure<small>tomorrow</small></button><button class="got" data-act="grade" data-g="2">Got it<small>' + ivLabel(IV[Math.min(b + 1, 5)]) + '</small></button></div></div>';
    }
    return h + '</div>';
  }
  function grade(g) {
    var id = study.q[study.i]; gradeSign(id, g); save();
    if (g === 0) study.q.push(id);
    study.i++; study.seen++; study.show = false; render();
  }
  function signQuiz(fam) {
    var pool = SIGNS.filter(function (s) { return !fam || s.fam === fam; });
    var seenFirst = shuffle(pool.filter(function (s) { return S.signs[s.id]; })).concat(shuffle(pool.filter(function (s) { return !S.signs[s.id]; })));
    var ids = seenFirst.slice(0, 12).map(function (s, i) { return (i % 3 === 2 ? 'sw-' : 'sg-') + s.id; });
    rollGen(ids);
    var items = ids.map(function (id) { return qById(id); });
    startQuiz('signquiz', 'Sign quiz' + (fam ? ' · ' + FBY[fam].name : ''), items, fam ? '#/signs/family/' + fam : '#/signs', { fam: fam || '' });
  }

  /* ---------- Mock test ---------- */
  var MIX = { e01: 2, e02: 3, e03: 2, e04: 3, e05: 2, e06: 4, e07: 3, e08: 2, signs: 6, e09: 3, e10: 4, e11: 3, e12: 3 };
  function buildTest() {
    var lastIds = {}; (S.tests.slice(-1)[0] || { ids: [] }).ids.forEach(function (id) { lastIds[id] = 1; });
    var ids = [];
    Object.keys(MIX).forEach(function (x) {
      if (x === 'signs') {
        var sg = shuffle(SIGNS).slice(0, MIX.signs);
        sg.forEach(function (s, i) { ids.push((i < 4 ? 'sg-' : 'sw-') + s.id); });
        return;
      }
      var pool = QS.filter(function (q) { return q.x === x; });
      var fresh = shuffle(pool.filter(function (q) { return !lastIds[q.id]; })), rest = shuffle(pool.filter(function (q) { return lastIds[q.id]; }));
      fresh.sort(function (a, b) { return (S.qs[a.id] ? S.qs[a.id].s : 0) - (S.qs[b.id] ? S.qs[b.id].s : 0); });
      fresh.concat(rest).slice(0, MIX[x]).forEach(function (q) { ids.push(q.id); });
    });
    ids = shuffle(ids);
    rollGen(ids); ids.forEach(function (id) { if (/^s[gw]-/.test(id)) genFor(id); });
    S.active = { ids: ids, orders: ids.map(function () { return shuffle([0, 1, 2]); }), picks: ids.map(function () { return -1; }), flags: ids.map(function () { return 0; }), start: now(), i: 0 };
    save();
  }
  function loadRun() {
    var a = S.active; if (!a) return false;
    run = { kind: 'test', i: a.i, items: a.ids.map(function (id, k) { return { id: id, order: a.orders[k], pick: a.picks[k], flag: a.flags[k] }; }) };
    return true;
  }
  function saveActive() { if (!run || run.kind !== 'test' || !S.active) return; S.active.i = run.i; S.active.picks = run.items.map(function (x) { return x.pick; }); S.active.flags = run.items.map(function (x) { return x.flag ? 1 : 0; }); save(); }
  function vTestHome() {
    var src = S.testSrc === 'bank' ? 'bank' : 'pl';
    var h = '<div class="screenhead" style="padding-top:22px"><div class="lbl muted">RTA knowledge test practice</div><h1 class="h1">Mock test</h1>' +
      '<div class="seg wide" role="group" aria-label="Question source" style="margin-top:14px"><button data-act="testsrc" data-src="pl" aria-pressed="' + (src === 'pl') + '">Pass Line</button><button data-act="testsrc" data-src="bank" aria-pressed="' + (src === 'bank') + '">School bank</button></div>' +
      '<p class="lead" style="margin-top:14px">' + (src === 'bank' ? '40 questions drawn from your driving school’s bank, spread across its 14 sections. You need <strong>30 correct</strong> to pass. No answers are shown until you finish.' : '40 questions across all topics, signs included. You need <strong>30 correct</strong> to pass, the same as the RTA test. No answers are shown until you finish.') + '</p></div>';
    if (S.active) { var a = S.active, ans = a.picks.filter(function (x) { return x >= 0; }).length; h += '<section class="plate"><span class="lbl">' + (a.src === 'bank' ? 'School test in progress' : 'Test in progress') + '</span><p style="margin:6px 0 12px">' + ans + ' of 40 answered · started ' + fmtDate(a.start) + '</p><div class="grid2"><a class="btn primary" href="#/test/run">Resume</a><button class="btn" data-act="discard">Discard</button></div></section>'; }
    else if (src === 'bank' && !BANK) h += unlockForm();
    else h += '<button class="btn primary block" data-act="' + (src === 'bank' ? 'banktest' : 'newtest') + '">Start a new ' + (src === 'bank' ? 'school ' : '') + 'test' + I.arrow + '</button>';
    if (src === 'bank') h += '<a class="btn block" href="#/bank" style="margin-top:10px">Practise the school bank by section</a>';
    h += '<ul class="blist" style="margin-top:18px"><li>Untimed. The clock shows how long you have taken.</li><li>Flag questions you are unsure of and come back to them.</li><li>Every wrong answer goes into your mistakes for review.</li></ul>';
    if (S.tests.length) {
      h += '<div class="lbl" style="margin:24px 0 8px">Your tests</div><div class="card" style="padding:0 14px">' + S.tests.slice().reverse().map(function (t, k) {
        var idx = S.tests.length - 1 - k;
        return '<a href="#/test/result/' + idx + '" class="between" style="padding:12px 0;border-bottom:1px solid var(--line);text-decoration:none;align-items:center"><span><strong style="font:700 22px/1 var(--font-display)">' + t.score + '/40</strong> <span class="src">· ' + (t.src === 'bank' ? 'School · ' : '') + fmtDate(t.at) + ' · ' + mins(t.dur) + '</span></span><span class="lbl" style="color:' + (t.score >= PASS ? 'var(--correct)' : 'var(--wrong)') + '">' + (t.score >= PASS ? 'Pass' : 'Below') + '</span></a>';
      }).join('') + '</div>';
    }
    return h;
  }
  function vTestRun() {
    if (S.active && S.active.src === 'bank' && !BANK) return '<div class="flowbar"><a class="iconbtn" href="#/test" aria-label="Close">' + I.close + '</a><span class="lbl">School mock test</span></div><div style="padding-top:18px">' + unlockForm('This test uses your school’s questions. Unlock them on this device to carry on.') + '</div>';
    if (!run || run.kind !== 'test') { if (!loadRun()) { go('test'); return ''; } }
    var it = run.items[run.i], q = qById(it.id), n = run.items.length;
    if (!q) { run.items.splice(run.i, 1); return vTestRun(); }
    var answered = run.items.filter(function (x) { return x.pick >= 0; }).length, flagged = run.items.filter(function (x) { return x.flag; }).length;
    var h = '<header class="examhead"><div class="between" style="align-items:center"><button class="linkish" data-act="finish">End test</button><span class="lbl">' + (S.active.src === 'bank' ? 'School test' : 'Mock test') + ' · untimed</span><span class="row" style="gap:6px;font:600 18px/1 var(--font-display)"><span style="width:18px;height:18px;display:inline-block">' + I.clock + '</span><span id="clock">' + mins(now() - S.active.start) + '</span></span></div>' +
      '<div style="font:700 28px/30px var(--font-display);margin-top:6px">Question ' + (run.i + 1) + ' <span style="font-weight:500;opacity:.7">of ' + n + '</span></div>' +
      '<div class="ticks" role="group" aria-label="Jump to a question">' + run.items.map(function (x, k) { return '<button data-act="jump" data-k="' + k + '" class="' + (k === run.i ? 'now' : x.flag ? 'f' : x.pick >= 0 ? 'a' : '') + '" aria-label="Question ' + (k + 1) + (x.pick >= 0 ? ', answered' : '') + (x.flag ? ', flagged' : '') + '"></button>'; }).join('') + '</div>' +
      '<div class="ticklegend"><span><i style="background:var(--lane-white)"></i>' + answered + ' answered</span><span><i style="background:repeating-linear-gradient(45deg,var(--lane-white) 0 2px,#3A3B35 2px 5px)"></i>' + flagged + ' flagged</span></div></header>';
    h += '<div style="padding-top:20px"><div class="lbl muted">Choose one answer</div>' + qBody(q, it, false) +
      '<button class="flagbtn" style="margin-top:14px" data-act="flag" aria-pressed="' + (it.flag ? 'true' : 'false') + '">' + I.flag + (it.flag ? 'Flagged' : 'Flag for review') + '</button></div>';
    h += '<div class="foot"><p class="src" style="margin:0 0 12px">No answers shown until the end, like the real test. 30 of 40 to pass.</p><div class="btnrow"><button class="btn" data-act="tprev"' + (run.i === 0 ? ' disabled' : '') + '>Back</button>' +
      (run.i === n - 1 ? '<button class="btn primary" data-act="finish">Finish test</button>' : '<button class="btn primary" data-act="tnext">Next' + I.arrow + '</button>') + '</div></div>';
    return h;
  }
  function startTimer() { timer = setInterval(function () { var c = document.getElementById('clock'); if (c && S.active) c.textContent = mins(now() - S.active.start); }, 1000); }
  function finishTest(force) {
    var un = run.items.filter(function (x) { return x.pick < 0; }).length;
    if (un && !force) { sheet('<h2 class="h2">Finish the test?</h2><p>You have ' + plural(un, 'unanswered question') + '. Unanswered questions count as wrong.</p><div class="grid2" style="margin-top:16px"><button class="btn" data-act="closesheet">Keep going</button><button class="btn primary" data-act="finishnow">Finish</button></div>'); return; }
    var by = {}, score = 0;
    run.items.forEach(function (x) {
      var q = qById(x.id), ok = x.pick >= 0 && x.order[x.pick] === 0; if (ok) score++;
      var k = q.x; var b = by[k] || (by[k] = [0, 0]); b[1]++; if (ok) b[0]++;
      record(q.id, ok); if (q.sign) gradeSign(q.sign, ok ? 2 : 0);
    });
    var t = { src: S.active.src || 'pl', at: now(), dur: now() - S.active.start, score: score, n: run.items.length, by: by, ids: run.items.map(function (x) { return x.id; }), orders: run.items.map(function (x) { return x.order; }), picks: run.items.map(function (x) { return x.pick; }) };
    t.gen = {}; t.ids.forEach(function (id) { if (S.gen[id]) t.gen[id] = S.gen[id].slice(); });
    S.tests.push(t); if (S.tests.length > 30) S.tests = S.tests.slice(-30);
    S.active = null; run = null; save(); closeSheet();
    go('test/result/' + (S.tests.length - 1));
  }
  var showAll = false;
  function vResult(idx) {
    var t = S.tests[idx]; if (!t) { go('test'); return ''; }
    var pass = t.score >= PASS, diff = t.score - PASS, best = Math.max.apply(null, S.tests.map(function (x) { return x.score; }));
    var h = '<div class="flowbar" style="position:static"><a class="iconbtn" href="#/today" aria-label="Close results">' + I.close + '</a><span class="lbl muted">' + (t.src === 'bank' ? 'School mock test' : 'Mock test') + ' ' + (idx + 1) + ' · ' + fmtDate(t.at) + '</span></div>';
    h += '<section><div class="row" style="gap:16px;flex-wrap:wrap"><div class="big" style="font-size:72px;line-height:66px">' + t.score + '<small class="muted">/40</small></div><span class="stamp ' + (pass ? 'pass' : 'fail') + '">' + (pass ? I.check + 'PASS' : 'BELOW') + '</span></div>' +
      '<h1 class="qtext" style="margin-top:10px">' + (pass ? (diff === 0 ? 'Exactly on the pass line.' : plural(diff, 'answer') + ' above the pass line.') : plural(-diff, 'more right answer') + ' needed to pass.') + (t.score === best && S.tests.length > 1 ? ' Your best score yet.' : '') + '</h1>' +
      '<p class="src" style="margin:2px 0 0">' + mins(t.dur) + ' taken</p><div style="margin-top:16px">' + road(t.score / 40, 'Score ' + t.score + ' of 40, pass line 30') + '</div><div class="legend"><span style="left:0">0</span><span style="left:75%;transform:translateX(-50%)">Pass 30</span><span style="right:0">40</span></div></section>';
    h += '<div class="between" style="margin:20px 0 8px"><span class="lbl">By topic</span><span class="src">Line = 75%</span></div><div class="topics">';
    if (t.src === 'bank' && !BANK) h += '<p class="src" style="margin:0 0 8px">Unlock the school bank to see these questions.</p>';
    Object.keys(t.by).sort().forEach(function (x) {
      var b = t.by[x], weak = b[0] / b[1] < 0.75;
      h += '<div class="tr' + (weak ? ' weak' : '') + '"><span class="tn">' + (weak ? I.warnSm : '') + esc(topicName(x)) + '</span><span class="sc">' + b[0] + '/' + b[1] + '</span><span class="bar"><i style="width:' + Math.round(b[0] / b[1] * 100) + '%"></i><b></b></span></div>';
    });
    h += '</div>';
    var wrongN = t.n - t.score, md = mistakeIds(true).length;
    h += '<div class="stack" style="margin-top:20px">' + (wrongN ? '<div class="hatch" style="cursor:default"><span class="hx" aria-hidden="true"></span><span class="ht"><strong style="font-size:18px">' + plural(wrongN, 'mistake') + '</strong> added to your review deck</span></div>' : '') +
      (md ? '<button class="btn primary block" data-act="review">Review ' + plural(Math.min(md, 20), 'mistake') + '</button>' : '') +
      '<div class="grid2"><button class="btn" data-act="' + (t.src === 'bank' ? 'banktest' : 'newtest') + '">New test</button><button class="btn" data-act="showall">' + (showAll ? 'Hide answers' : 'All answers') + '</button></div></div>';
    if (showAll) {
      h += '<div style="margin-top:12px">' + t.ids.map(function (id, k) {
        var q = qById(id, t.gen); if (!q) return '';
        var o = t.orders[k], p = t.picks[k], ok = p >= 0 && o[p] === 0;
        var name = function (oi) { return optLabel(q, oi); };
        return '<div class="review"><div class="lbl ' + (ok ? '' : 'muted') + '" style="color:' + (ok ? 'var(--correct)' : 'var(--wrong)') + '">' + (k + 1) + ' · ' + (ok ? 'Correct' : p < 0 ? 'Not answered' : 'Wrong') + '</div>' +
          (q.kind === 'sign' ? '<div style="width:72px;height:72px;margin:6px 0">' + SBY[q.sign].svg + '</div>' : '') + (q.kind === 'bank' ? bankFig(q, true) : '') + '<div style="font-weight:700;margin-top:2px">' + esc(q.q) + '</div>' +
          (!ok && p >= 0 ? '<div class="small">Your answer: <span class="yours">' + name(o[p]) + '</span></div>' : '') + '<div class="small">Answer: <span class="right">' + name(0) + '</span></div>' +
          (q.kind === 'bank' ? bankNote(q) + '<div class="src">Drive Dubai bank · PDF page ' + q.pg + '</div>' : '<div class="src">' + esc(q.w) + ' · ' + (q.p === 'rta.ae' ? 'rta.ae' : 'p.' + esc(q.p)) + '</div>') + '</div>';
      }).join('') + '</div>';
    }
    return h;
  }

  /* ---------- Mistakes ---------- */
  function vMistakes() {
    var all = mistakeIds(false), due = mistakeIds(true);
    var h = '<div class="screenhead" style="padding-top:22px"><h1 class="h1">Mistakes</h1><p class="muted" style="margin:6px 0 0">Every question you get wrong lands here. Answer it right twice, a day or more apart, to clear it.</p></div>';
    if (!all.length) return h + '<div class="card empty"><p style="margin:0 0 12px">No mistakes to clear. Nice.</p><a class="btn" href="#/test">Take a mock test</a></div>';
    h += '<section class="plate"><div class="between"><span class="lbl">To clear</span><span class="src">' + due.length + ' due now</span></div><div class="big" style="margin-top:6px">' + all.length + '</div>' +
      (due.length ? '<button class="btn primary block" style="margin-top:14px" data-act="review">Review ' + plural(Math.min(due.length, 20), 'mistake') + '</button>' : '<p class="src" style="margin:10px 0 0">Nothing due right now. Mistakes you just cleared once come back tomorrow.</p>') + '</section>';
    var by = {}; all.forEach(function (id) { var q = qById(id); var k = q.x === 'num' ? 'num' : q.x; (by[k] = by[k] || []).push(q); });
    h += '<div class="lbl" style="margin:22px 0 8px">By topic</div><div class="card" style="padding:0 14px">' + Object.keys(by).sort().map(function (x) { return '<div class="between" style="padding:12px 0;border-bottom:1px solid var(--line)"><span style="font:600 18px/1 var(--font-display)">' + (BSEC[x] ? '<span class="tag">School</span>' : '') + esc(topicName(x)) + '</span><span class="lbl">' + by[x].length + '</span></div>'; }).join('') + '</div>';
    return h;
  }
  function startReview() {
    var due = shuffle(mistakeIds(true)).slice(0, 20).map(qById).filter(Boolean);
    if (!due.length) { toast('Nothing due right now'); return; }
    startQuiz('mistakes', 'Mistakes review', due, '#/mistakes');
  }

  /* ---------- Settings ---------- */
  function vSettings() {
    var a = 0, c = 0; Object.keys(S.qs).forEach(function (id) { a += S.qs[id].s; c += S.qs[id].r; });
    var h = '<div class="flowbar" style="position:static"><a class="iconbtn" href="#/today" aria-label="Back to Today">' + I.back + '</a></div><div class="screenhead"><h1 class="h1">Settings</h1></div>';
    h += '<div class="setrow"><span><strong>Theme</strong><br><span class="src">Night drive is easier on the eyes in the evening</span></span><div class="seg" role="group" aria-label="Theme">' + [['auto', 'Auto'], ['daylight', 'Day'], ['night', 'Night']].map(function (t) { return '<button data-act="settheme" data-t="' + t[0] + '" aria-pressed="' + (S.theme === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div></div>';
    h += '<div class="setrow"><span><strong>New signs per day</strong><br><span class="src">Reviews are always shown</span></span><div class="seg" role="group" aria-label="New signs per day">' + [5, 8, 12].map(function (n) { return '<button data-act="setnew" data-n="' + n + '" aria-pressed="' + (S.newPerDay === n) + '">' + n + '</button>'; }).join('') + '</div></div>';
    h += '<div class="setrow"><span><strong>Your progress</strong><br><span class="src">' + a + ' answers, ' + (a ? pct(c / a) : 0) + '% correct · ' + S.tests.length + ' mock tests · ' + Object.keys(S.signs).length + ' signs started</span></span></div>';
    h += '<div class="stack" style="margin-top:16px"><button class="btn block" data-act="export">Save progress to a file</button><label class="btn block" style="cursor:pointer">Load progress from a file<input type="file" accept="application/json,.json" data-act="import" class="sr"></label><button class="btn quiet" data-act="reset" style="color:var(--wrong)">Reset all progress</button></div>';
    h += '<p class="src" style="margin-top:12px">Progress is saved in this browser on this device. Use the file to move it to another device.</p>';
    h += '<div class="setrow"><span><strong>School bank</strong><br><span class="src">' + (BANK ? 'Unlocked on this device' : 'Locked on this device') + '</span></span>' + (BANK ? '<button class="btn sm" data-act="banklock">Lock</button>' : '<a class="btn sm" href="#/bank">Unlock</a>') + '</div>';
    h += '<hr class="dash"><h2 class="h3">About</h2><div class="reading small" style="margin-top:8px"><p style="font-size:15px;line-height:23px">Pass Line is a personal study app for the Dubai RTA theory (knowledge) test. Lessons and questions are written from the <strong>RTA Light Motor Vehicle Handbook, 10th edition</strong>, with page references throughout. The pass mark (30 of 40) is from rta.ae. Practice questions are written in the style of the test; they are not the official RTA question bank.</p>' +
      '<p style="font-size:15px;line-height:23px">The school bank holds the questions from the Drive Dubai theory question bank PDF. They are stored encrypted in the app and open with a passcode. Pass Line checked them against the handbook and notes every place where it changed an answer or found a problem.</p>' +
      '<p style="font-size:15px;line-height:23px">Not made or endorsed by the Roads and Transport Authority or Drive Dubai. Fines, Salik charges and rules can change: check rta.ae before relying on them. Road signs are redrawn for this app.</p>' +
      '<p style="font-size:15px;line-height:23px">Fonts: Barlow Condensed and Atkinson Hyperlegible, under the SIL Open Font License.</p></div>';
    return h;
  }
  function exportProgress() {
    var blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'pass-line-progress-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  function importProgress(file) {
    var fr = new FileReader();
    fr.onload = function () { try { var s = JSON.parse(fr.result); if (!s || s.v !== 1) throw 0; var f = fresh(); for (var k in f) if (!(k in s)) s[k] = f[k]; S = s; save(); applyTheme(); toast('Progress loaded'); render(); } catch (e) { toast('That file is not Pass Line progress'); } };
    fr.readAsText(file);
  }

  /* ---------- sheet ---------- */
  var lastFocus = null;
  function sheet(html) {
    closeSheet(); lastFocus = document.activeElement;
    var b = document.createElement('div'); b.className = 'sheet-back'; b.id = 'sheet';
    b.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' + html + '</div>';
    b.addEventListener('click', function (e) { if (e.target === b) closeSheet(); });
    document.body.appendChild(b);
    var f = b.querySelector('button, a'); if (f) f.focus();
  }
  function closeSheet() { var s = document.getElementById('sheet'); if (s) { s.remove(); if (lastFocus && lastFocus.focus) lastFocus.focus(); } }

  /* ---------- events ---------- */
  var ACT = {
    theme: function () { var cur = document.documentElement.getAttribute('data-theme'); S.theme = cur === 'night' ? 'daylight' : 'night'; save(); applyTheme(); render(); },
    settheme: function (el) { S.theme = el.dataset.t; save(); applyTheme(); render(); },
    setnew: function (el) { S.newPerDay = +el.dataset.n; save(); render(); },
    sign: function (el) { signSheet(el.dataset.id); },
    closesheet: closeSheet,
    partnext: function (el) { S.parts[partKey(el.dataset.e, +el.dataset.p)] = now(); save(); go('lesson/' + el.dataset.e + '/' + (+el.dataset.p + 1)); },
    partcheck: function (el) { if (!el.dataset.skip) S.parts[partKey(el.dataset.e, +el.dataset.p)] = now(); save(); go('check/' + el.dataset.e); },
    pick: function (el) { pick(+el.dataset.k); },
    qnext: qnext,
    numcat: function (el) { numCat = el.dataset.cat; render(); },
    numdrill: function (el) { var cat = el.dataset.cat; var items = shuffle(NUMS.filter(function (n) { return !cat || n.cat === cat; })).slice(0, 12).map(numQ); startQuiz('numbers', 'Key numbers drill', items, '#/numbers', { cat: cat }); },
    mode: function (el) { studyMode = el.dataset.m; render(); },
    signquiz: function (el) { signQuiz(el.dataset.fam || ''); },
    flip: function () { study.show = true; render(); },
    grade: function (el) { grade(+el.dataset.g); },
    endstudy: function () { study = null; },
    newtest: function () { buildTest(); loadRun(); showAll = false; go('test/run'); },
    banktest: function () { if (!BANK) { go('bank'); return; } if (!(S.active && S.active.src === 'bank')) { if (S.active) { S.testSrc = 'bank'; save(); go('test'); return; } buildBankTest(); } run = null; loadRun(); showAll = false; go('test/run'); },
    bankgo: function (el) { if (!BANK) { go('bank'); return; } startBankPractice(el.dataset.sec); },
    testsrc: function (el) { S.testSrc = el.dataset.src; save(); render(); },
    banklock: function () { lockBank().then(function () { toast('School bank locked on this device'); render(); }); },
    discard: function () { sheet('<h2 class="h2">Discard this test?</h2><p>Your answers so far will not be saved.</p><div class="grid2" style="margin-top:16px"><button class="btn" data-act="closesheet">Keep it</button><button class="btn primary" data-act="discardnow">Discard</button></div>'); },
    discardnow: function () { S.active = null; run = null; save(); closeSheet(); render(); },
    jump: function (el) { run.i = +el.dataset.k; saveActive(); render(); },
    flag: function () { var it = run.items[run.i]; it.flag = !it.flag; saveActive(); render(); },
    tnext: function () { if (run.i < run.items.length - 1) { run.i++; saveActive(); render(); window.scrollTo(0, 0); } },
    tprev: function () { if (run.i > 0) { run.i--; saveActive(); render(); window.scrollTo(0, 0); } },
    finish: function () { finishTest(false); },
    finishnow: function () { finishTest(true); },
    showall: function () { showAll = !showAll; render(); },
    review: startReview,
    export: exportProgress,
    reset: function () { sheet('<h2 class="h2">Reset all progress?</h2><p>Lessons, signs, mistakes and mock test history will be deleted from this browser. This cannot be undone.</p><div class="grid2" style="margin-top:16px"><button class="btn" data-act="closesheet">Cancel</button><button class="btn primary" data-act="resetnow">Reset</button></div>'); },
    resetnow: function () { var th = S.theme; S = fresh(); S.theme = th; save(); closeSheet(); toast('Progress reset'); go('today'); }
  };
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el || el.tagName === 'INPUT') return;
    if (el.dataset.act === 'endstudy') { study = null; return; }
    var f = ACT[el.dataset.act]; if (!f) return;
    e.preventDefault();
    f(el);
  });
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f.dataset || f.dataset.form !== 'unlock') return;
    e.preventDefault(); var v = f.elements.code.value; if (v.trim()) unlockBank(v);
  });
  document.addEventListener('change', function (e) { if (e.target.dataset && e.target.dataset.act === 'import' && e.target.files[0]) importProgress(e.target.files[0]); });
  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input,textarea,select')) return;
    if (e.key === 'Escape') { closeSheet(); return; }
    if (document.getElementById('sheet')) return;
    var r = route();
    if (r === 'quiz' && run && !run.done) {
      var it = run.items[run.i];
      if (it.pick < 0 && /^[123]$/.test(e.key)) { pick(+e.key - 1); e.preventDefault(); }
      else if (it.pick >= 0 && e.key === 'Enter') { qnext(); e.preventDefault(); }
    } else if (r.indexOf('signs/study') === 0 && study) {
      if (!study.show && (e.key === ' ' || e.key === 'Enter')) { study.show = true; render(); e.preventDefault(); }
      else if (study.show && /^[123]$/.test(e.key)) { grade(+e.key - 1); e.preventDefault(); }
    } else if (r === 'test/run' && run) {
      if (/^[123]$/.test(e.key)) { pick(+e.key - 1); e.preventDefault(); }
      else if (e.key === 'ArrowRight') ACT.tnext(); else if (e.key === 'ArrowLeft') ACT.tprev();
    }
  });

  applyTheme();
  render();
  loadBankCache();
  window.PassLine = { state: function () { return S; }, bank: function () { return BANK; }, bankImg: bankImg, q: function (id) { return qById(id); }, counts: { questions: QS.length, signs: SIGNS.length, numbers: NUMS.length, lessons: LESSONS.length } };
})();
