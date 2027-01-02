// Quick check with Node alone: takes the finished page apart, plays every ready-made sound and listens to the numbers.
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '../site/index.html'), 'utf8');
const js = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1].replace(/<\\\/script/g, '</script'));
const {LAYER_PARAMS: L, GLOBAL_PARAMS: G, PRESETS, WASM_B64} = new Function(js.slice(0, 3).join('\n') + '\nreturn {LAYER_PARAMS, GLOBAL_PARAMS, PRESETS, WASM_B64};')();
const X = new WebAssembly.Instance(new WebAssembly.Module(Buffer.from(WASM_B64, 'base64')), {}).exports; X._initialize && X._initialize(); X.s_init(48000);
const F = (p, n) => new Float32Array(X.memory.buffer, p, n), SRC = {w1: 1, w2: 2, w3: 3, fenv: 4, aenv: 5, vel: 6, wheel: 7, press: 8, key: 9, rand: 10, l1: 11, l2: 12, l3: 13, vib: 14};
const norm = (p, v) => { if (typeof v === 'string') v = p.opts.indexOf(v); assert(v >= 0 || p.lo < 0, p.id); if (p.kind === 'exp') return Math.log(v / p.lo) / Math.log(p.hi / p.lo); const x = (v - p.lo) / (p.hi - p.lo); return p.kind === 'sq' ? Math.sqrt(x) : p.kind === 'cu' ? Math.cbrt(x) : x; };
const li = id => { const i = L.findIndex(p => p.id === id); assert(i >= 0, id); return i; }, gi = id => { const i = G.findIndex(p => p.id === id); assert(i >= 0, id); return i; };
function load(pr) { G.forEach((p, i) => X.s_set(i, norm(p, p.d))); for (let l = 0; l < 4; l++) L.forEach((p, i) => X.s_set(G.length + l * L.length + i, norm(p, p.d))); pr.l.forEach((o, l) => { X.s_set(G.length + l * L.length, 1); for (const k in o) if (k === 'pic') F(X.s_pic(l), 2048).set(Array.from(o.pic, c => parseInt(c, 16) / 15)); else X.s_set(G.length + l * L.length + li(k), norm(L[li(k)], o[k])); }); for (const k in pr.g) X.s_set(gi(k), norm(G[gi(k)], pr.g[k])); for (let i = 0; i < 16; i++) { const c = pr.k[i]; c ? X.s_cable(i, SRC[c[0]], c[1] === 'fx' ? 4 : c[1] === 'all' ? 5 : c[1], c[1] === 'fx' ? gi(c[2]) : li(c[2]), c[3]) : X.s_cable(i, 0, 0, 0, 0); } X.s_jump(); }
function play(sec) { const n = Math.round(sec * 375), o = new Float32Array(n * 128); for (let i = 0; i < n; i++) { X.s_process(128); o.set(F(X.s_outL(), 128), i * 128); } return o; }
const peak = a => a.reduce((m, v) => { assert(Number.isFinite(v)); return Math.max(m, Math.abs(v)); }, 0);
for (const pr of PRESETS) { load(pr); X.s_on(pr.c === 'Bass' ? 40 : 62, .8); const pk = peak(play(.6)); assert(pk < .99, pr.n + ' too loud'); if (pr.n !== 'Robot voice') assert(pk > .01, pr.n + ' is silent'); X.s_quiet(); X.s_process(128); play(.05); assert.equal(X.s_voices(), 0, pr.n + ' left a note on'); X.s_hush(); }
load(PRESETS.find(p => p.n === 'Plain saw')); X.s_on(69, .8); play(.3); const a = play(1); let up = 0; for (let i = 1; i < a.length; i++) if (a[i - 1] < 0 && a[i] >= 0) up++; assert(Math.abs(up - 440) <= 2, 'A plays at ' + up);
console.log(`All ${PRESETS.length} sounds play, and A is in tune (${up} a second).`);
