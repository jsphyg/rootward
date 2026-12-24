// Checks the sums behind the pictures and the copy-the-sound game. Run: node subjects/see-through-synth/tests/engine.test.js
const assert = require('assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const site = path.join(__dirname, '..', 'site'), box = vm.createContext({ console });
vm.runInContext(['engine.js', 'lessons.js'].map(f => fs.readFileSync(path.join(site, f), 'utf8')).join('\n') + '\nthis.X = { MAP, Env, picture, filterAt, midiHz, SHAPE, PLAIN, SOUNDS, LESSONS, MYSTERIES, compare, barsLeft };', box);
const { MAP, Env, picture, filterAt, midiHz, PLAIN, SOUNDS, LESSONS, MYSTERIES, compare, barsLeft } = box.X;
let n = 0; const ok = (name, c) => { assert.ok(c, name); n++; };
for (const shape of ['sine', 'triangle', 'square', 'sawtooth']) { // pure tones add back up to the drawn shape
  const p = picture({ ...PLAIN, shape }, midiHz(48), { cut: 23000 }); let gap = 0; p.raw.forEach((v, i) => { gap += Math.abs(v - p.out[i]) / p.raw.length; });
  ok(`${shape}: tones rebuild the wave (${gap})`, gap < .03);
}
ok('A4 is 440', Math.abs(midiHz(69) - 440) < 1e-9);
ok('the filter lets low tones through', Math.abs(filterAt(100, 4000, 0)[0] - 1) < .02);
ok('the filter stops high tones', filterAt(8000, 500, 0)[0] < .001);
ok('Edge lifts tones at the cutoff', filterAt(1000, 1000, 22)[0] > 5 * filterAt(1000, 1000, 0)[0]);
const saw = b => barsLeft(picture({ ...PLAIN, shape: 'sawtooth' }, midiHz(60), { cut: MAP.bright(b) }));
ok('less Brightness leaves fewer bars', saw(.2) < saw(.4) && saw(.4) < saw(.8));
for (const attack of [0, .4, .8]) for (const rel of [.05, .3, 3]) { // the volume shape never jumps, even if a key is let go early
  const e = new Env({ ...PLAIN, attack, sustain: .4 }, 0); e.release(rel); let step = 0; for (let t = .01; t < 5; t += .0005) step = Math.max(step, Math.abs(e.at(t) - e.at(t - .0005)));
  ok(`no jump, fade in ${attack}, let go at ${rel} (${step})`, step < .13); ok('ends silent', e.at(e.end) < .002);
}
for (const m of MYSTERIES) { ok('a mystery matches itself', compare(m, m).length === 0); ok('the plain sound never wins', compare(PLAIN, m).length > 0); for (const o of MYSTERIES) if (o !== m) ok('mysteries differ', compare(o, m).length > 0); }
for (const [name, , P] of SOUNDS) for (const k in PLAIN) ok(`${name}.${k}`, typeof P[k] === typeof PLAIN[k] && (typeof P[k] !== 'number' || (P[k] >= 0 && P[k] <= 1)));
ok('twelve lessons', LESSONS.length === 12); for (const l of LESSONS) for (const k in l.set) ok(`${l.t}: ${k}`, k in PLAIN);
console.log(`${n} checks passed`);
