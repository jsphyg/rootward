// The music rules, with no sound and no browser. node subjects/by-ear/tests/theory.test.js
const T = require('../site/theory.js'); let bad = 0; const ok = (t, v) => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', t); };
const names = id => T.scale(id).map(n => n.name).join(' ');
ok('G major is spelled G A B C D E F#', names(7) === 'G A B C D E F#');
ok('F major uses B flat', names(5) === 'F G A Bb C D E');
ok('E flat minor and F sharp major use each letter once', [15, 6].every(k => new Set(T.scale(k).map(n => n.name[0])).size === 7) && names(6).includes('E#'));
ok('all 24 keys use seven different letters', Array.from({ length: 24 }, (_, k) => new Set(T.scale(k).map(n => n.name[0])).size).every(n => n === 7));
ok('twins share their notes', Array.from({ length: 24 }, (_, k) => { const s = i => T.scale(i).map(n => n.pc).sort().join(); return s(k) === s(T.relative(k)) && T.relative(T.relative(k)) === k; }).every(Boolean));
ok('middle C is C4', T.noteName(60, T.speller(0)) === 'C4'); ok('B sharp and C flat stay in the right octave', T.noteName(60, () => 'B♯') === 'B♯3' && T.noteName(59, () => 'C♭') === 'C♭4');
const beat = (n, gap, weak = 1) => Array.from({ length: n }, (_, i) => ({ t: i * gap, n: i % 4 + 1, a: i % 2 ? .6 * weak : .6 }));
const tp = bpm => ({ bpm, lo: bpm, hi: bpm, steady: true, sure: .6 });
ok('even beats at 140 stay at 140', T.settle({ tempo: tp(140), beats: beat(64, 60 / 140), meter: 4 }).tempo.bpm === 140);
{ const s = T.settle({ tempo: tp(140), beats: beat(64, 60 / 140, .2), meter: 4 }); ok('weak in-between beats bring 140 down to 70', s.tempo.bpm === 70 && s.beats.length === 32 && s.beats[0].n === 1); }
{ const b = beat(16, .5), d = T.recount(b, 2, 4), h = T.recount(b, .5, 4); ok('counting twice as fast adds beats in between', d.length === 31 && Math.abs(d[1].t - .25) < 1e-9); ok('counting half as fast keeps every second beat', h.length === 8 && h[1].t === 1); }
{ const c = [['s', 0], [0, 7], [5, 0], [7, 0]].slice(1), chords = [7, 0, 2, 7, 4 + 12, 0, 2, 7].map((id, i) => ({ s: i * 2, e: i * 2 + 2, id })), flat = new Array(24).fill(1 / 24); ok('G C D G Em C D G is G major', T.pickKey(flat, chords).id === 7); const m = [9, 2, 4, 9].map((x, i) => ({ s: i * 4, e: i * 4 + 4, id: x === 4 ? 4 : x + 12 })); ok('Am Dm E Am is A minor', T.pickKey(flat, m).id === 21); }
{ const l = T.chordLine([{ s: 0, e: 1.9, id: 7 }, { s: 1.9, e: 2.05, id: 3 }, { s: 2.05, e: 4, id: 0 }], beat(9, .5), 4); ok('chord changes land on beats and blips vanish', l.length === 2 && l[0].id === 7 && l[1].id === 0 && l[1].s === 2); }
{ const n = [60, 62, 64, 65, 67].map((m, i) => ({ s: i * .5, e: i * .5 + .45, m: m + 12, v: .6 })).concat([48, 52, 55].map(m => ({ s: 0, e: 2.5, m, v: .4 }))); ok('the tune is picked out from over held chords', T.tune(n, 2.6).map(x => x.m).join() === '72,74,76,77,79'); }
ok('bars start on the first beat', T.bars(beat(16, .5), 8).length === 4);
console.log(bad ? bad + ' failed' : 'all passed'); process.exitCode = bad ? 1 : 0;
