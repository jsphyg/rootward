const assert = require('assert'), M = require('../site/model.js');
const at = o => M.evaluate({ ...M.DEFAULTS, ...o });
// Every brake gives finite, positive results
for (const brake in M.BRAKES) { const r = at({ brake }); assert(r.run > 0 && r.err > 0 && isFinite(r.run + r.err), brake); }
// Twice the weight, twice the run time
assert(Math.abs(at({ mass: 4 }).run / at({ mass: 2 }).run - 2) < 1e-9);
// A careful pendulum clock on 2 kg and 1 m runs about a week; a first try much less
assert(at({}).run > 5 && at({}).run < 9);
assert(at({ quality: 'rough' }).run < 2);
// Every challenge can be solved
const left = new Set(M.CHALLENGES.map(c => c.id));
for (const brake in M.BRAKES) for (const display in M.DISPLAYS) for (const quality in M.QUALITY) for (const room in M.ROOMS)
  for (const mass of [1, 4, 8]) for (const drop of [1, 2.5]) for (const wind of [1, 7, 30]) for (const x of [{}, { rod: 'carbon' }, { wire: 'alloy' }, { comp: true }]) {
    const d = { ...M.DEFAULTS, brake, display, quality, room, mass, drop, wind, ...x }, r = M.evaluate(d);
    for (const c of M.CHALLENGES) if (c.test(d, r)) left.delete(c.id);
  }
assert.strictEqual(left.size, 0, 'unsolvable: ' + [...left]);
console.log('ok');
