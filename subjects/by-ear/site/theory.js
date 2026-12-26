/* Turns the engine's raw findings into music words. No audio and no page here, so it can be tested on its own. */
(function (root) {
'use strict';
const L7 = 'CDEFGAB', NAT = [0, 2, 4, 5, 7, 9, 11];
const MAJ = ['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B'], MIN = ['C','C#','D','Eb','E','F','F#','G','G#','A','Bb','B'];
const pretty = s => s.replace(/b/g, '♭').replace(/#/g, '♯');
/* key ids: 0-11 major from C, 12-23 minor from C */
const rootOf = id => id < 12 ? MAJ[id] : MIN[id - 12];
const keyName = id => pretty(rootOf(id)) + (id < 12 ? ' major' : ' minor');
const relative = id => id < 12 ? 12 + (id + 9) % 12 : (id - 12 + 3) % 12;
/* the seven notes of a key, one letter each */
function scale(id) {
  const r = rootOf(id), steps = id < 12 ? [0,2,4,5,7,9,11] : [0,2,3,5,7,8,10], l0 = L7.indexOf(r[0]), pc0 = id % 12;
  return steps.map((s, i) => { const l = (l0 + i) % 7, pc = (pc0 + s) % 12; let d = (pc - NAT[l] + 18) % 12 - 6; return { pc, name: L7[l] + (d > 0 ? '#'.repeat(d) : 'b'.repeat(-d)) }; });
}
function speller(id) {
  const m = {}; scale(id).forEach(n => m[n.pc] = n.name); const flat = Object.values(m).some(n => n.includes('b'));
  const other = flat ? ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'] : ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
  return pc => pretty(m[pc] || other[pc]);
}
function noteName(m, sp) { const n = sp(m % 12); let o = Math.floor(m / 12) - 1; if (n[0] === 'C' && n.includes('♭')) o++; if (n[0] === 'B' && n.includes('♯')) o--; return n + o; }
const chordName = (id, sp) => id < 0 ? '–' : sp(id % 12) + (id > 11 ? 'm' : '');

const mean = a => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);
const scaleTempo = (t, k) => ({ ...t, bpm: t.bpm * k, lo: t.lo * k, hi: t.hi * k });
/* keep every second beat, or put one between each pair; then number them in bars of four (or three) */
function recount(beats, k, meter) {
  let b;
  if (k < 1) { const odd = mean(beats.filter((_, i) => i % 2).map(x => x.a)), even = mean(beats.filter((_, i) => i % 2 === 0).map(x => x.a)), q = odd > even ? 1 : 0; b = beats.filter((_, i) => i % 2 === q); }
  else { b = []; beats.forEach((x, i) => { b.push(x); if (i + 1 < beats.length) b.push({ t: (x.t + beats[i + 1].t) / 2, a: x.a / 2, n: 0 }); }); }
  /* the bar starts where the old bar starts fell most often */
  const v = new Array(meter).fill(0); b.forEach((x, i) => { if (x.n === 1) v[i % meter] += x.a; }); const p = v.indexOf(Math.max(...v));
  return b.map((x, i) => ({ t: x.t, a: x.a, n: (i - p % meter + meter * 2) % meter + 1 }));
}
/* The tracker sometimes counts twice as fast as people tap. A sign of it: every other beat is far weaker. */
function settle(r) {
  let t = r.tempo, beats = r.beats || [], meter = r.meter || 4; if (!t) return { tempo: null, beats: [], meter };
  if (meter === 4 && t.bpm > 115) {
    const p = mean(beats.filter(b => b.n % 2).map(b => b.a)), q = mean(beats.filter(b => b.n % 2 === 0).map(b => b.a)), ratio = Math.max(p / q, q / p);
    if (ratio > 2.25) { beats = recount(beats, .5, 4); t = scaleTempo(t, .5); }
  }
  return { tempo: t, beats, meter };
}
function tempoTrust(t) { return !t || t.sure < .07 ? 'none' : t.sure < .2 ? 'low' : t.sure < .33 ? 'fair' : 'good'; }
/* How usual each chord is in a major and in a minor key (natural log), counted from the 699 POP909 songs not used for testing. */
const USUAL = [[-1.396,-5.394,-4.003,-5.306,-4.285,-1.975,-5.553,-1.613,-5.031,-4.019,-4.577,-5.435,-5.524,-5.509,-2.578,-5.582,-2.511,-4.481,-5.053,-5.318,-5.494,-2.078,-5.515,-5.316],[-3.012,-5.097,-5.351,-2.223,-5.574,-3.575,-5.497,-2.841,-2.131,-5.544,-1.961,-5.46,-1.381,-5.587,-4.821,-5.554,-5.503,-2.372,-5.573,-2.505,-5.339,-4.979,-5.519,-5.461]];
/* How much of the time each step of the scale sounds, in major and in minor (Albrecht and Shanahan, 2013). */
const STEPS = [[.238,.006,.111,.006,.137,.094,.016,.214,.009,.08,.008,.081], [.22,.006,.104,.123,.019,.103,.012,.214,.062,.022,.061,.052]];
/* The key network's answer, weighed together with which chords and which notes the song spends its time on. */
function pickKey(p, chords, notes) {
  if (chords) {
    const h = new Array(24).fill(0); let z = 0; for (const c of chords) if (c.id >= 0) { h[c.id] += c.e - c.s; z += c.e - c.s; }
    const w = new Array(12).fill(0); let q = 0; for (const n of notes || []) { const a = Math.sqrt(Math.min(2, n.e - n.s)) * n.v; w[n.m % 12] += a; q += a; }
    if (z > 5) { const s = p.map((v, k) => Math.log(v + .01) + (q ? 12 * w.reduce((a, x, c) => a + x / q * Math.log(STEPS[k < 12 ? 0 : 1][(c - k % 12 + 12) % 12]), 0) : 0) + 6 * h.reduce((a, x, c) => a + x / z * USUAL[k < 12 ? 0 : 1][(c % 12 - k % 12 + 12) % 12 + (c > 11 ? 12 : 0)], 0)), m = Math.max(...s), e = s.map(v => Math.exp(v - m)), t = e.reduce((a, b) => a + b, 0); p = e.map(v => v / t); }
  }
  const o = p.map((v, id) => ({ id, v })).sort((a, b) => b.v - a.v);
  return { id: o[0].id, p: o[0].v, second: o[1].id, p2: o[1].v, trust: o[0].v > .7 ? 'good' : o[0].v > .45 ? 'fair' : 'low' };
}
/* chords usually change on a beat: take the most common one between beats, then join repeats */
function chordLine(ch, beats, dur) {
  let cut = beats.map(b => b.t); if (cut.length < 8) cut = Array.from({ length: Math.ceil(dur / .5) + 1 }, (_, i) => i * .5);
  while (cut[0] > .35) cut.unshift(Math.max(0, cut[0] - (cut[1] - cut[0]))); if (dur - cut[cut.length - 1] > .2) cut.push(dur);
  const out = [];
  for (let i = 0; i + 1 < cut.length; i++) { const w = {}; for (const c of ch) { const o = Math.min(c.e, cut[i + 1]) - Math.max(c.s, cut[i]); if (o > 0) w[c.id] = (w[c.id] || 0) + o; }
    const e = Object.entries(w).sort((a, b) => b[1] - a[1])[0], id = e ? +e[0] : -1, l = out[out.length - 1]; if (l && l.id === id) l.e = cut[i + 1]; else out.push({ s: cut[i], e: cut[i + 1], id }); }
  return out;
}
/* The main tune: one note at a time, favouring clear, higher notes and small steps. */
function tune(notes, dur, o = {}) {
  const { beat = .5, high = .02, step = .012, rest = .36, lo = 52, hi = 92, w = 1 } = o, F = 20, T = Math.ceil(dur * F), at = Array.from({ length: T }, () => []);
  notes.forEach((n, i) => { if (n.m < lo || n.m > hi) return; const a = Math.max(0, Math.round(n.s * F)), b = Math.min(T, Math.max(a + 1, Math.round(n.e * F))); for (let t = a; t < b; t++) at[t].push(i); });
  let prev = [{ i: -1, c: 0, m: 0, b: null }];
  for (let t = 0; t < T; t++) {
    const cur = [], opts = at[t].concat(-1); let floor = null;
    for (const i of opts) {
      const n = notes[i], s = i < 0 ? rest : w * n.v + high * (Math.min(n.m, 84) - 60); let best = null, bc = -Infinity;
      for (const p of prev) { let c = p.c; if (p.i !== i) { c -= .22; if (i >= 0 && p.m) c -= step * Math.min(14, Math.abs(n.m - p.m)) + (Math.abs(n.s - t / F) > .12 ? .5 : 0); } if (c > bc) { bc = c; best = p; } }
      cur.push({ i, c: bc + s, m: i < 0 ? best.m : n.m, b: best });
    }
    prev = cur;
  }
  let p = prev.reduce((a, b) => b.c > a.c ? b : a), seq = []; for (let t = T - 1; t >= 0; t--) { seq[t] = p.i; p = p.b; }
  const out = []; for (let t = 0; t < T;) { const i = seq[t]; let u = t; while (u < T && seq[u] === i) u++; if (i >= 0) { const n = notes[i], s = Math.max(n.s, t / F - .03), e = Math.min(n.e, u / F + .03); if (e - s > .06) out.push({ s, e, m: n.m, v: n.v }); } t = u; }
  /* a note struck again after a tiny slice is nearly always the backing leaking in, so join it up */
  const one = []; for (const n of out) { const l = one[one.length - 1]; if (l && l.m === n.m && n.s - l.e < .07 && Math.min(l.e - l.s, n.e - n.s) < beat * (o.join ?? .42)) l.e = n.e; else one.push(n); }
  return one;
}
/* bars from the beats: {s, e, no} */
function bars(beats, dur) {
  const d = beats.filter(b => b.n === 1).map(b => b.t); if (d.length < 2) return [];
  const g = d.slice(1).map((t, i) => t - d[i]).sort((a, b) => a - b)[d.length - 1 >> 1]; while (d[0] > g * .5) d.unshift(d[0] - g); if (dur - d[d.length - 1] > g * .3) d.push(Math.min(dur, d[d.length - 1] + g));
  return d.slice(0, -1).map((s, i) => ({ s: Math.max(0, s), e: d[i + 1], no: i + 1 }));
}
const api = { keyName, relative, scale, speller, noteName, chordName, settle, recount, scaleTempo, tempoTrust, pickKey, chordLine, tune, bars, pretty };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Theory = api;
})(typeof self !== 'undefined' ? self : this);
