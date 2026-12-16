// Regression tests for the eligibility engine. Runs against the production file app/rules.js.
// Run: node tests/rules.test.js   (exit code 1 if any test fails)
'use strict';
var R = require('../app/rules.js');
var results = [], n = 0;
function base(x) {
  return Object.assign({ id: 'e' + (++n), vessel: 'MV Test', category: 'D', days: 10, start: '2026-03-01', end: '2026-03-20',
    vesselLength: '20', vesselPower: '500', propulsion: 'I', fuel: 'D', operationType: 'C', modeOfOperation: 'VU' }, x || {});
}
var HELD_ALL = { master24: { held: true, date: '2020-01-01' }, master45: { held: true, date: '2020-01-01' }, med2: { held: true, date: '2020-01-01' },
  med1: { held: true, date: '2020-01-01' }, workshop: { held: true, date: '2020-01-01' }, ew: { held: true, date: '2020-01-01' },
  mate80: { held: true, date: '2020-01-01' }, cox1: { held: true, date: '2020-01-01' } };
function ev(entries, ticket, o) { return R.evaluate(entries, ticket, Object.assign({ mode: 'without', quals: HELD_ALL }, o || {})); }
function check(name, actual, expected) {
  var pass = typeof expected === 'function' ? expected(actual) : JSON.stringify(actual) === JSON.stringify(expected);
  results.push({ name: name, pass: !!pass, actual: actual, expected: typeof expected === 'function' ? '(see test)' : expected });
}
function r1(x) { return Math.round(x * 1000) / 1000; }

// ---- Master <45m ----
var r = ev([base({ category: 'INW', days: 100, start: '2019-01-01', end: '2019-06-01' })], 'master45', { quals: { master24: { held: true, date: '2020-01-01' } } });
check('Master 45m: service before Master <24m issued is excluded', [r.qualifying, r.excluded], [0, 100]);
r = ev([base({ category: 'INW', days: 100, vesselLength: '' })], 'master45');
check('Master 45m: unknown vessel length is pending, not qualifying', [r.qualifying, r.pending], [0, 100]);
r = ev([base({ category: 'INW', days: 100 }), base({ category: 'INW', days: 20, modeOfOperation: 'NUD' }), base({ category: 'D', days: 60 })], 'master45', { mode: 'with' });
check('Master 45m (task book): 100 INW + 20 alongside INW + 60 deck = total 180 but watch 100/120, not met', [r.qualifying, r.sub.qualifying, r.met, r.needed], [180, 100, false, 20]);
r = ev([base({ category: 'D', days: 120 }), base({ category: 'INW', days: 240 })], 'master45');
check('Master 45m: 120 deck + 240 INW = met', [r.qualifying, r.sub.qualifying, r.met], [360, 240, true]);
r = ev([base({ category: 'C', days: 100 })], 'master45');
check('Master 45m: coxswain days do not count', r.qualifying, 0);
r = ev([base({ category: 'GPH', days: 30 })], 'master45');
check('Master 45m: GPH days held as pending (AMSA to confirm)', [r.qualifying, r.pending], [0, 30]);
r = ev([base({ category: 'INW', days: 10, start: '2019-12-20', end: '2020-01-10' })], 'master45', { quals: { master24: { held: true, date: '2020-01-01' } } });
check('Master 45m: entry spanning the prerequisite date is pending', [r.qualifying, r.pending], [0, 10]);
r = ev([base({ category: 'INW', days: 10 })], 'master45', { quals: { master24: { held: true, date: '' } } });
check('Master 45m: prerequisite held with no date is pending', [r.qualifying, r.pending], [0, 10]);
r = ev([base({ category: 'INW', days: 10 })], 'master45', { quals: {} });
check('Master 45m: prerequisite not held is excluded', [r.qualifying, r.excluded], [0, 10]);

r = ev([base({ category: 'INW', days: 50 })], 'master45', { quals: { master24: { held: true, date: '', assume: true } } });
check('Master 45m: "Not sure" of prerequisite date counts days as an estimate (flagged)', [r.qualifying, r.assumed, r.pending], [50, 50, 0]);
r = ev([base({ category: 'INW', days: 50 })], 'master45', { quals: { master24: { held: true, date: '2020-01-01', assume: true } } });
check('Master 45m: a real date overrides "Not sure" (no estimate flag)', [r.qualifying, r.assumed], [50, 0]);

// ---- Master <24m ----
r = ev([base({ days: 300, operationType: 'R', modeOfOperation: 'NUD' }), base({ days: 60 })], 'master24');
check('Master 24m (no task book): 300 recreational refit + 60 commercial underway = 114', r1(r.qualifying), 114);
r = ev([base({ days: 40, operationType: '' })], 'master24');
check('Master 24m: missing commercial status is pending', [r.qualifying, r.pending], [0, 40]);
r = ev([base({ days: 40, start: '2010-01-01', end: '2010-02-01' })], 'master24', { dob: '1995-01-01' });
check('Master 24m: service at age 15 excluded', [r.qualifying, r.excluded], [0, 40]);
r = ev([base({ category: 'DE', days: 40 })], 'master24', { mode: 'with' });
check('Master 24m (task book): deck and engineering days pending (task-book pathway says deck capacity)', [r.qualifying, r.pending], [0, 40]);
r = ev([base({ category: 'DE', days: 40 })], 'master24', { mode: 'without' });
check('Master 24m (no task book): deck and engineering days count', r.qualifying, 40);

// ---- Coxswain 3 ----
r = R.evaluate([], 'cox3', { pathway: 'course' });
check('Coxswain 3: approved course pathway needs no sea service', [r.required, r.met], [0, true]);
r = R.evaluate([base({ days: 1 })], 'cox3', { pathway: 'licence' });
check('Coxswain 3: licence pathway needs 1 commercial day (plus declaration)', [r.required, r.qualifying, r.met], [1, 1, true]);
r = R.evaluate([base({ days: 1, operationType: 'R' })], 'cox3', { pathway: 'licence' });
check('Coxswain 3: licence pathway recreational day does not count', r.qualifying, 0);

// ---- Coxswain 2 ----
r = ev([base({ days: 20, operationType: 'M' })], 'cox2');
check('Coxswain 2: military service needs recognition (pending, not credited)', [r.qualifying, r.pending], [0, 20]);
r = ev([base({ days: 20, operationType: 'R' })], 'cox2');
check('Coxswain 2: recreational service counts', r.qualifying, 20);

// ---- Coxswain 1 ----
r = ev([base({ days: 20, start: '2009-03-01', end: '2009-03-20' })], 'cox1', { dob: '1996-01-01' });
check('Coxswain 1: service aged 13 excluded', [r.qualifying, r.excluded], [0, 20]);
r = ev([base({ days: 20, start: '2011-03-01', end: '2011-03-20' })], 'cox1', { dob: '1996-01-01' });
check('Coxswain 1: service aged 15 counts', r.qualifying, 20);
r = ev([base({ days: 20, modeOfOperation: 'NUD' })], 'cox1');
check('Coxswain 1: alongside days count for nothing', r.qualifying, 0);
r = ev([base({ days: 20, modeOfOperation: 'VA' })], 'cox1');
check('Coxswain 1: at anchor with anchor watch counts as operational', r.qualifying, 20);
r = ev([base({ category: 'INW', days: 10 }), base({ category: 'C', days: 5 })], 'cox1');
check('Coxswain 1: watch and command days count (deck capacity)', r.qualifying, 15);

// ---- MED 3 ----
r = ev([base({ category: 'GPH', days: 30, fuel: 'P' })], 'med3');
check('MED 3: inboard petrol contributes zero to the diesel minimum', [r.qualifying, r.sub.qualifying, r.met], [30, 0, false]);
r = ev([base({ category: 'C3', days: 60 })], 'med3');
check('MED 3: Coxswain Grade 3 days alone do not count', r.qualifying, 0);
r = ev([base({ category: 'GPH', days: 13 }), base({ category: 'GPH', days: 7, modeOfOperation: 'NUE' })], 'med3', { mode: 'with' });
check('MED 3 (task book, 20 days): 7 not-underway days capped at 6.6', r1(r.qualifying), 19.6);
r = ev([base({ category: 'C', days: 30 }), base({ category: 'AE/ED', days: 30, propulsion: 'O', fuel: '' })], 'med3');
check('MED 3: 30 inboard diesel + 30 outboard = met', [r.qualifying, r.sub.qualifying, r.met], [60, 30, true]);

// ---- MED 2 ----
r = ev([base({ category: 'E/ED', days: 100, fuel: 'E' })], 'med2');
check('MED 2: inboard electric excluded', [r.qualifying, r.excluded], [0, 100]);
r = ev([base({ category: 'E/ED', days: 100, fuel: '' })], 'med2');
check('MED 2: fuel type missing is pending', [r.qualifying, r.pending], [0, 100]);
r = ev([], 'med2', { pathway: 'workshop', mode: 'with' });
check('MED 2: workshop pathway with task book requires 90 days', r.required, 90);
r = ev([base({ category: 'GPH', days: 50 })], 'med2');
check('MED 2: GPH days count', r.qualifying, 50);

// ---- MED 1 ----
r = ev([], 'med1', { pathway: 'workshop', mode: 'without' });
check('MED 1: workshop pathway without task book requires 180 days', r.required, 180);
r = ev([base({ category: 'E/ED', days: 50, start: '2019-01-01', end: '2019-03-01' })], 'med1', { quals: { med2: { held: true, date: '2020-01-01' } } });
check('MED 1: service before MED 2 excluded', [r.qualifying, r.excluded], [0, 50]);

// ---- Engineer Class 3 ----
r = ev([], 'eng3', { pathway: 'ew', mode: 'with' });
check('Engineer Class 3: Engineer Watchkeeper pathway requires 90 days (no task book only)', [r.required, r.mode], [90, 'without']);

// ---- Master <100m ----
r = ev([base({ category: 'INW', days: 180, vesselLength: '30' })], 'master100', { pathway: 'mate', mode: 'with' });
check('Master 100m: Mate <80m pathway (task book) with 180 OOW days still needs 180', [r.required, r.qualifying, r.needed], [360, 180, 180]);
r = ev([base({ category: 'D', days: 240, vesselLength: '30' }), base({ category: 'INW', days: 120, vesselLength: '30' })], 'master100', { pathway: 'm45' });
check('Master 100m: Master <45m pathway 240 deck + 120 OOW = met (360 incl 120 OOW)', [r.qualifying, r.sub.qualifying, r.met], [360, 120, true]);

// ---- Dual role ----
var dualQuals = { master24: { held: true, date: '2020-01-01' }, med2: { held: true, date: '2020-01-01' } };
var a = base({ id: 'A', category: 'INW', days: 10, vesselPower: '750', links: [{ to: 'B', days: 10 }] }), b = base({ id: 'B', category: 'E/ED', days: 10, vesselPower: '750', links: [{ to: 'A', days: 10 }] });
r = R.evaluate([a, b], 'master24', { mode: 'without', quals: dualQuals });
check('Dual role: 750 kW with deck and engineering certificates = simultaneous credit', r.qualifying, 10);
var a2 = Object.assign({}, a, { vesselPower: '751' }), b2 = Object.assign({}, b, { vesselPower: '751' });
r = R.evaluate([a2, b2], 'master24', { mode: 'without', quals: dualQuals });
check('Dual role: 751 kW is not credited automatically (pending)', [r.qualifying, r.pending], [0, 10]);
check('Dual role: headline total counts a shared day once', R.totalDays([a, b]), 10);
var aS = Object.assign({}, a, { supSig: 'x' });
check('Dual role: ten signed days with unsigned counterpart = ten signed headline days', R.totalDays([aS, b], true), 10);
var d1 = base({ id: 'D1', category: 'D', days: 10, links: [{ to: 'D2', days: 10 }] }), d2 = base({ id: 'D2', category: 'INW', days: 10, links: [{ to: 'D1', days: 10 }] });
r = R.evaluate([d1, d2], 'master24', { mode: 'without', quals: dualQuals });
check('Dual role: same ten days entered under two duties for one ticket = ten days', r.qualifying, 10);

// ---- Validation ----
r = ev([base({ days: NaN })], 'gph'); check('NaN days not counted', r.qualifying, 0);
r = ev([base({ days: 'Infinity' })], 'gph'); check('Infinity days not counted', r.qualifying, 0);
r = ev([base({ days: -5 })], 'gph'); check('Negative days not counted', r.qualifying, 0);
r = ev([base({ days: 10, vesselLength: 'abc' })], 'master24'); check('Invalid length is pending', [r.qualifying, r.pending], [0, 10]);
r = ev([base({ category: 'GPH', days: 10, vesselPower: '-3' })], 'med3'); check('Invalid power is pending', [r.qualifying, r.pending], [0, 10]);

// ---- Hours ----
var hrs = base({ days: 0, hourLog: { '2026-03-01': 3, '2026-03-03': 3, '2026-03-05': 3 } });
check('Three separate 3-hour days = 1 day + 1 hour', R.fmtDays(R.entryDays(hrs)), '1 day 1 h');
check('12 hours in one calendar day = 1 qualifying day', R.entryDays(base({ days: 0, hourLog: { '2026-03-01': 12 } })), 1);

// ---- Report ----
var failed = results.filter(function (x) { return !x.pass; });
results.forEach(function (x) { console.log((x.pass ? 'PASS ' : 'FAIL ') + x.name + (x.pass ? '' : '  actual=' + JSON.stringify(x.actual) + ' expected=' + JSON.stringify(x.expected))); });
console.log('\n' + (results.length - failed.length) + ' / ' + results.length + ' passed');
if (typeof module !== 'undefined') module.exports = results;
if (require.main === module && failed.length) process.exit(1);
