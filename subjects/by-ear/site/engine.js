/* Song listener engine: tempo, beats, key, chords and notes from a mono recording at 44,100 samples a second.
   Runs in a web worker (worker.js) and in Node (tests). Needs tfjs core, converter and the wasm backend as `tf`.
   Beat, key and chord networks: madmom models (Böck, Korzeniowski, Krebs, Widmer; CC BY-NC-SA 4.0).
   Note network: Basic Pitch (Spotify; Apache 2.0). */
(function (root) {
'use strict';
const SR = 44100;
const NAMES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];

/* ---------- Fourier transform: two real frames packed into one complex transform ---------- */
class FFT {
  constructor(n) {
    this.n = n; this.re = new Float64Array(n); this.im = new Float64Array(n);
    this.cos = new Float64Array(n / 2); this.sin = new Float64Array(n / 2);
    for (let i = 0; i < n / 2; i++) { this.cos[i] = Math.cos(2 * Math.PI * i / n); this.sin[i] = Math.sin(2 * Math.PI * i / n); }
    this.rev = new Uint32Array(n); const b = Math.log2(n);
    for (let i = 0; i < n; i++) { let r = 0; for (let j = 0; j < b; j++) if (i >> j & 1) r |= 1 << (b - 1 - j); this.rev[i] = r; }
    this.win = new Float64Array(n); for (let i = 0; i < n; i++) this.win[i] = .5 - .5 * Math.cos(2 * Math.PI * i / (n - 1));
  }
  run() {
    const { n, re, im, cos, sin, rev } = this;
    for (let i = 0; i < n; i++) { const j = rev[i]; if (j > i) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let s = 2; s <= n; s <<= 1) {
      const h = s >> 1, st = n / s;
      for (let k = 0; k < h; k++) {
        const c = cos[k * st], d = -sin[k * st];
        for (let i = k; i < n; i += s) {
          const j = i + h, xr = re[j] * c - im[j] * d, xi = re[j] * d + im[j] * c;
          re[j] = re[i] - xr; im[j] = im[i] - xi; re[i] += xr; im[i] += xi;
        }
      }
    }
  }
  /* magnitudes of the frames starting at samples a and b */
  pair(x, a, b, A, B) {
    const { n, re, im, win } = this, L = x.length, h = n / 2;
    for (let i = 0; i < n; i++) {
      const p = a + i, q = b + i;
      re[i] = p >= 0 && p < L ? x[p] * win[i] : 0; im[i] = q >= 0 && q < L ? x[q] * win[i] : 0;
    }
    this.run();
    for (let k = 0; k < h; k++) {
      const m = (n - k) & (n - 1), ar = (re[k] + re[m]) / 2, ai = (im[k] - im[m]) / 2, br = (im[k] + im[m]) / 2, bi = (re[m] - re[k]) / 2;
      A[k] = Math.sqrt(ar * ar + ai * ai); B[k] = Math.sqrt(br * br + bi * bi);
    }
  }
}
const ffts = {};
const fft = n => ffts[n] || (ffts[n] = new FFT(n));

/* log-spaced spectrogram: frames x bands */
function bands(x, n, fps, bank) {
  const f = fft(n), hop = SR / fps, T = Math.ceil(x.length / hop), K = bank.length, out = new Float32Array(T * K);
  const A = new Float64Array(n / 2), B = new Float64Array(n / 2);
  const put = (M, t) => { for (let k = 0; k < K; k++) { const w = bank[k], s = w[0] - 1; let v = 0; for (let i = 1; i < w.length; i++) v += w[i] * M[s + i]; out[t * K + k] = Math.log10(1 + v); } };
  for (let t = 0; t < T; t += 2) {
    f.pair(x, Math.floor(t * hop) - n / 2, Math.floor((t + 1) * hop) - n / 2, A, B);
    put(A, t); if (t + 1 < T) put(B, t + 1);
  }
  return { d: out, T, K };
}

const sigmoid = v => 1 / (1 + Math.exp(-v));

class Engine {
  constructor(tf) { this.tf = tf; }

  /* model: {idx, nets, fb}, bin: ArrayBuffer, pitch: tfjs graph model */
  load(model, bin, pitch) {
    const tf = this.tf; this.fb = model.fb; this.nets = model.nets; this.pitch = pitch; this.w = {};
    for (const [k, [shape, off, s]] of Object.entries(model.idx)) {
      const n = shape.reduce((a, b) => a * b, 1), q = new Int16Array(bin, off, n), d = new Float32Array(n);
      for (let i = 0; i < n; i++) d[i] = q[i] * s;
      this.w[k] = { d, shape };
    }
    this.t = {};
    for (const k in this.w) if (/^[kc]\d+[Wb]$|^b\d\d[fb]W$/.test(k)) this.t[k] = tf.tensor(this.w[k].d, this.w[k].shape);
  }

  /* ---------- beats ---------- */
  beatInput(x) {
    const P = [[1024, 1], [2048, 1], [4096, 2]].map(([n, g]) => [bands(x, n, 100, this.fb['b' + n]), g]);
    const T = P[0][0].T, K = P.reduce((a, p) => a + 2 * p[0].K, 0), out = new Float32Array(T * K);
    for (let t = 0; t < T; t++) {
      let o = t * K;
      for (const [s, g] of P) {
        const k = s.K; for (let i = 0; i < k; i++) { const v = s.d[t * k + i]; out[o + i] = v; out[o + k + i] = t >= g ? Math.max(0, v - s.d[(t - g) * k + i]) : 0; }
        o += 2 * k;
      }
    }
    return { d: out, T, K };
  }
  lstm(name, inp, T, back, out, stride, at) {
    /* inp already holds input*weights for the four gates, 100 numbers a frame */
    const b = this.w[name + 'b'].d, R = this.w[name + 'R'].d, P = this.w[name + 'P'].d, H = 25;
    const h = new Float64Array(H), c = new Float64Array(H), z = new Float64Array(4 * H);
    for (let q = 0; q < T; q++) {
      const t = back ? T - 1 - q : q, o = t * 100;
      for (let j = 0; j < 100; j++) z[j] = inp[o + j] + b[j];
      for (let i = 0; i < H; i++) { const v = h[i], r = i * 100; for (let j = 0; j < 100; j++) z[j] += v * R[r + j]; }
      for (let i = 0; i < H; i++) {
        const ig = sigmoid(z[i] + c[i] * P[i]), fg = sigmoid(z[H + i] + c[i] * P[H + i]), ce = Math.tanh(z[2 * H + i]);
        c[i] = ce * ig + c[i] * fg;
        h[i] = Math.tanh(c[i]) * sigmoid(z[3 * H + i] + c[i] * P[3 * H + i]);
        out[t * stride + at + i] = h[i];
      }
    }
  }
  async beatActivations(x, tick) {
    const tf = this.tf, f = this.beatInput(x), T = f.T, act = new Float32Array(T * 2), X = tf.tensor2d(f.d, [T, f.K]);
    for (let n = 0; n < 8; n++) {
      let cur = X;
      for (let l = 0; l < 3; l++) {
        const out = new Float32Array(T * 50);
        for (const [d, at] of [['f', 0], ['b', 25]]) {
          const nm = 'b' + n + l + d, m = tf.matMul(cur, this.t[nm + 'W']), v = m.dataSync(); m.dispose();
          this.lstm(nm, v, T, d === 'b', out, 50, at);
        }
        if (cur !== X) cur.dispose();
        cur = l < 2 ? tf.tensor2d(out, [T, 50]) : out;
      }
      const W = this.w['b' + n + 'oW'].d, b = this.w['b' + n + 'ob'].d;
      for (let t = 0; t < T; t++) {
        const s = [b[0], b[1], b[2]]; for (let i = 0; i < 50; i++) { const v = cur[t * 50 + i]; s[0] += v * W[i * 3]; s[1] += v * W[i * 3 + 1]; s[2] += v * W[i * 3 + 2]; }
        const m = Math.max(...s), e = s.map(v => Math.exp(v - m)), z = e[0] + e[1] + e[2];
        act[t * 2] += e[1] / z / 8; act[t * 2 + 1] += e[2] / z / 8;
      }
      if (tick) await tick((n + 1) / 8);
    }
    X.dispose(); return act;
  }
  /* most likely path through "where in the bar, how fast" (dynamic Bayesian network, Viterbi) */
  viterbi(act, T, beats, lo, hi) {
    let iv = [], n = 60; const mn = 6000 / hi, mx = 6000 / lo;
    for (let i = Math.round(mn); i <= Math.round(mx); i++) iv.push(i);
    if (iv.length > 60) { iv = []; while (iv.length < 60) { iv = [...new Set(Array.from({ length: n }, (_, i) => Math.round(mn * (mx / mn) ** (i / (n - 1)))))]; n++; } }
    const I = iv.length, one = iv.reduce((a, b) => a + b, 0), S = one * beats, first = [], last = []; let o = 0;
    for (const v of iv) { first.push(o); o += v; last.push(o - 1); }
    const tr = iv.map(a => { const p = iv.map(b => Math.exp(-100 * Math.abs(b / a - 1))), s = p.reduce((x, y) => x + (y > 2e-16 ? y : 0), 0); return p.map(y => y > 2e-16 ? Math.log(y / s) : -Infinity); });
    const near = iv.map((_, b) => iv.map((_, a) => a).filter(a => tr[a][b] > -Infinity));
    const kind = new Uint8Array(S);
    for (let b = 0; b < beats; b++) for (let i = 0; i < I; i++) for (let k = 0; k < iv[i] && k / iv[i] < 1 / 16; k++) kind[b * one + first[i] + k] = b ? 1 : 2;
    const on = []; for (let s = 0; s < S; s++) if (kind[s]) on.push(s);
    let v = new Float64Array(S).fill(-Math.log(S)); const bt = new Uint8Array(T * beats * I), tmp = new Float64Array(beats * I);
    for (let t = 0; t < T; t++) {
      const B = Math.max(act[t * 2], 1e-12), D = Math.max(act[t * 2 + 1], 1e-12), N = Math.log(Math.max(1 - B - D, 1e-12) / 15), dB = Math.log(B) - N, dD = Math.log(D) - N;
      for (let b = 0; b < beats; b++) { const pb = (b + beats - 1) % beats * one; for (let i = 0; i < I; i++) { let m = -Infinity, w = 0; for (const a of near[i]) { const q = v[pb + last[a]] + tr[a][i]; if (q > m) { m = q; w = a; } } tmp[b * I + i] = m; bt[(t * beats + b) * I + i] = w; } }
      v.copyWithin(1, 0, S - 1);
      for (let b = 0; b < beats; b++) for (let i = 0; i < I; i++) v[b * one + first[i]] = tmp[b * I + i];
      for (let s = 0; s < S; s++) v[s] += N;
      for (const s of on) v[s] += kind[s] === 2 ? dD : dB;
    }
    let s = 0; for (let i = 1; i < S; i++) if (v[i] > v[s]) s = i;
    const score = v[s], path = new Int32Array(T), start = new Map(); first.forEach((f, i) => start.set(f, i));
    for (let t = T - 1; t >= 0; t--) { path[t] = s; const b = Math.floor(s / one), i = start.get(s - b * one); s = i === undefined ? s - 1 : (b + beats - 1) % beats * one + last[bt[(t * beats + b) * I + i]]; }
    const out = [];
    for (let t = 0; t < T;) { if (!kind[path[t]]) { t++; continue; } let p = t, m = -1; for (; t < T && kind[path[t]]; t++) { const q = Math.max(act[t * 2], act[t * 2 + 1]); if (q > m) { m = q; p = t; } } out.push({ f: p, n: Math.floor(path[p] / one) + 1, a: m }); }
    return { score, beats: out };
  }
  track(act, lo = 55, hi = 215) {
    const T0 = act.length / 2; let a = 0, z = T0; const on = t => Math.max(act[t * 2], act[t * 2 + 1]) >= .05;
    while (a < T0 && !on(a)) a++; while (z > a && !on(z - 1)) z--;
    if (z - a < 100) return { beats: [], meter: 0 };
    const cut = act.subarray(a * 2, z * 2), r3 = this.viterbi(cut, z - a, 3, lo, hi), r4 = this.viterbi(cut, z - a, 4, lo, hi), r = r3.score > r4.score ? r3 : r4;
    return { meter: r === r3 ? 3 : 4, margin: (r4.score - r3.score) / (z - a) * 100, beats: r.beats.map(b => ({ t: (b.f + a) / 100, n: b.n, a: b.a })) };
  }

  /* ---------- small convolutional networks for key and chords ---------- */
  cnn(tag, inp, T, K) {
    const tf = this.tf;
    return tf.tidy(() => {
      let y = tf.tensor4d(inp, [1, T, K, 1]);
      for (const l of this.nets[tag]) {
        if (l[0] === 'm') { y = tf.maxPool(y, l[1], l[1], 'valid'); continue; }
        const [, k, pad, fn] = l, p = tag[0] === 'k' ? 'k' : 'c';
        y = tf.add(tf.conv2d(y, this.t[p + k + 'W'], 1, pad ? pad : 'valid'), this.t[p + k + 'b']);
        y = fn === 'elu' ? tf.elu(y) : tf.relu(y);
      }
      return tf.squeeze(y, [0]);
    });
  }
  keyScores(x) {
    const tf = this.tf, s = bands(x, 8192, 5, this.fb.key), y = this.cnn('key', s.d, s.T, s.K), m = tf.mean(y, [0, 1]), v = Array.from(m.dataSync()); y.dispose(); m.dispose();
    const top = Math.max(...v), e = v.map(q => Math.exp(q - top)), z = e.reduce((a, b) => a + b, 0);
    /* network order starts at A; turn into C-based major 0-11, minor 12-23 */
    const p = new Array(24); e.forEach((q, i) => { p[i < 12 ? (i + 9) % 12 : 12 + (i - 12 + 9) % 12] = q / z; }); return p;
  }
  async chords(x, tick) {
    const tf = this.tf, s = bands(x, 8192, 10, this.fb.chord), T = s.T, K = s.K, pad = new Float32Array((T + 22) * K), F = new Float32Array(T * 128); pad.set(s.d, 11 * K);
    /* frames T+22 -> valid convs lose 8+... -> average three frames, as in the original */
    const step = 200; let lost = 0; for (const l of this.nets.chord) if (l[0] === 'c') lost += this.w['c' + l[1] + 'W'].shape[0] - 1;
    const raw = new Float32Array((T + 22 - lost) * 128), R = T + 22 - lost;
    for (let a = 0; a < R; a += step) {
      const n = Math.min(step, R - a), y = this.cnn('chord', pad.subarray(a * K, (a + n + lost) * K), n + lost, K), m = tf.mean(y, 1); raw.set(m.dataSync(), a * 128); y.dispose(); m.dispose();
      if (tick) await tick(Math.min(1, (a + n) / R));
    }
    for (let t = 0; t < T; t++) for (let k = 0; k < 128; k++) { let v = 0; for (let q = 0; q < 3; q++) v += raw[Math.min(R - 1, t + q) * 128 + k]; F[t * 128 + k] = v / 3; }
    const g = n => this.w['crf' + n].d, A = g('A'), W = g('W'), c = g('c'), bt = new Uint8Array(T * 25), obs = new Float32Array(T * 25); let v = Float64Array.from(g('pi'));
    for (let t = 0; t < T; t++) {
      const n = new Float64Array(25);
      for (let j = 0; j < 25; j++) { let m = -Infinity, w = 0; for (let i = 0; i < 25; i++) { const q = v[i] + A[i * 25 + j]; if (q > m) { m = q; w = i; } } let o = 0; for (let k = 0; k < 128; k++) o += F[t * 128 + k] * W[k * 25 + j]; obs[t * 25 + j] = o; n[j] = m + c[j] + o; bt[t * 25 + j] = w; }
      v = n;
    }
    const tau = g('tau'); let s0 = 0; for (let j = 0; j < 25; j++) { v[j] += tau[j]; if (v[j] > v[s0]) s0 = j; }
    const y = new Uint8Array(T); y[T - 1] = s0; for (let t = T - 2; t >= 0; t--) y[t] = bt[(t + 1) * 25 + y[t + 1]];
    const seg = []; for (let t = 0; t < T; t++) { const l = y[t], id = l === 24 ? -1 : (l % 12 + 9) % 12 + (l >= 12 ? 12 : 0), q = seg[seg.length - 1]; if (q && q.id === id) q.e = (t + 1) / 10; else seg.push({ s: t / 10, e: (t + 1) / 10, id }); }
    return seg;
  }

  /* ---------- notes ---------- */
  async pitches(x22, tick) {
    const tf = this.tf, N = 43844, HOP = N - 7680, L = x22.length, W = Math.max(1, Math.ceil((L + 3840) / HOP)), per = 142, T = Math.floor(L * per / HOP);
    const fr = new Float32Array(W * per * 88), on = new Float32Array(W * per * 88);
    for (let i = 0; i < W; i++) {
      const b = new Float32Array(N), a = i * HOP - 3840; b.set(x22.subarray(Math.max(0, a), Math.min(L, a + N)), Math.max(0, -a));
      const inp = tf.tensor3d(b, [1, N, 1]), r = this.pitch.execute(inp, ['Identity_1', 'Identity_2']); let e = 0; for (let q = 0; q < N; q++) e += b[q] * b[q];
      const quiet = Math.sqrt(e / N) < .002;
      [fr, on].forEach((o, q) => { if (!quiet) o.set(r[q].dataSync().subarray(15 * 88, 157 * 88), i * per * 88); });
      inp.dispose(); r.forEach(q => q.dispose()); if (tick) await tick((i + 1) / W);
    }
    return { T: Math.min(T, W * per), fr, on, time: f => f * HOP / 22050 / per };
  }
  notes(p, { onset = .5, frame = .3, min = 11, trick = true, lo = 0, hi = 88 } = {}) {
    const { T, fr } = p, K = 88, on = p.on.slice(0, T * K), left = fr.slice(0, T * K), out = [];
    /* infer missing onsets from sudden rises */
    let mo = 0, md = 0; const df = new Float32Array(T * K);
    for (let i = 0; i < T * K; i++) { if (on[i] > mo) mo = on[i]; const t = i / K | 0; if (t >= 2) { const d = Math.max(0, Math.min(fr[i] - fr[i - K], fr[i] - fr[i - 2 * K])); df[i] = d; if (d > md) md = d; } }
    if (md) for (let i = 0; i < T * K; i++) on[i] = Math.max(on[i], df[i] * mo / md);
    const kill = (t, k) => { left[t * K + k] = 0; if (k) left[t * K + k - 1] = 0; if (k < 87) left[t * K + k + 1] = 0; };
    const amp = (a, b, k) => { let s = 0; for (let t = a; t < b; t++) s += fr[t * K + k]; return s / (b - a); };
    for (let t = T - 2; t >= 1; t--) for (let k = hi - 1; k >= lo; k--) {
      const v = on[t * K + k]; if (v < onset || v <= on[(t - 1) * K + k] || v <= on[(t + 1) * K + k]) continue;
      let i = t + 1, q = 0; while (i < T - 1 && q < 11) { q = left[i * K + k] < frame ? q + 1 : 0; i++; } i -= q;
      if (i - t <= min) continue;
      for (let u = t; u < i; u++) kill(u, k);
      out.push({ s: p.time(t), e: p.time(i), m: k + 21, v: amp(t, i, k) });
    }
    const best = new Float32Array(T), arg = new Int32Array(T), scan = t => { let m = 0, a = lo; for (let k = lo; k < hi; k++) if (left[t * K + k] > m) { m = left[t * K + k]; a = k; } best[t] = m; arg[t] = a; };
    if (trick) for (let t = 0; t < T; t++) scan(t);
    if (trick) for (let guard = 0; guard < 20000; guard++) {
      let m = 0, at = -1; for (let t = 0; t < T; t++) if (best[t] > m) { m = best[t]; at = t * K + arg[t]; }
      if (m <= frame) break;
      const t0 = at / K | 0, k = at % K; left[at] = 0; let i = t0 + 1, q = 0;
      while (i < T - 1 && q < 11) { q = left[i * K + k] < frame ? q + 1 : 0; kill(i, k); i++; } const far = i, e = i - 1 - q;
      i = t0 - 1; q = 0; while (i > 0 && q < 11) { q = left[i * K + k] < frame ? q + 1 : 0; kill(i, k); i--; } const s = i + 1 + q;
      for (let u = i; u <= far && u < T; u++) if (u >= 0) scan(u);
      if (e - s <= min) continue; out.push({ s: p.time(s), e: p.time(e), m: k + 21, v: amp(s, e, k) });
    }
    return out.sort((a, b) => a.s - b.s || a.m - b.m);
  }
}

/* ---------- helpers that need no network ---------- */
function level(x) { /* loudness of the loud parts, so quiet recordings can be raised */
  const n = 4410, r = []; for (let i = 0; i + n <= x.length; i += n) { let s = 0; for (let j = i; j < i + n; j++) s += x[j] * x[j]; r.push(Math.sqrt(s / n)); }
  r.sort((a, b) => a - b); return r.length ? r[Math.floor(r.length * .9)] : 0;
}
function half(x) { /* 44,100 to 22,050 with a low-pass filter */
  const M = 31, h = []; let s = 0; for (let i = -M; i <= M; i++) { const v = (i ? Math.sin(Math.PI * i * .47) / (Math.PI * i) : .47) * (.54 + .46 * Math.cos(Math.PI * i / M)); h.push(v); s += v; }
  const n = x.length >> 1, y = new Float32Array(n);
  for (let i = 0; i < n; i++) { let v = 0; const c = 2 * i; for (let j = -M; j <= M; j++) { const p = c + j; if (p >= 0 && p < x.length) v += x[p] * h[j + M]; } y[i] = v / s; }
  return y;
}
function stretch(x, r) { /* play back at speed r (changes pitch), cubic */
  const n = Math.floor(x.length / r), y = new Float32Array(n);
  for (let i = 0; i < n; i++) { const p = i * r, k = Math.floor(p), f = p - k, a = x[k - 1] || 0, b = x[k] || 0, c = x[k + 1] || 0, d = x[k + 2] || 0; y[i] = b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))); }
  return y;
}
function tuning(x) { /* how far from A = 440, in semitones, -0.5 to 0.5 */
  const n = 8192, f = fft(n), A = new Float64Array(n / 2), B = new Float64Array(n / 2); let c = 0, s = 0, w = 0; const hop = Math.max(8192, Math.floor(x.length / 240));
  const add = M => { let m = 0; for (let k = 20; k < 480; k++) m = Math.max(m, M[k]); if (m < 1e-3) return;
    for (let k = 20; k < 480; k++) if (M[k] > .1 * m && M[k] > M[k - 1] && M[k] >= M[k + 1]) { const a = Math.log(M[k - 1] + 1e-12), b = Math.log(M[k]), d = Math.log(M[k + 1] + 1e-12), q = k + .5 * (a - d) / (a - 2 * b + d), mi = 12 * Math.log2(q * SR / n / 440), g = 2 * Math.PI * (mi - Math.round(mi)), v = M[k] / m; c += v * Math.cos(g); s += v * Math.sin(g); w += v; } };
  for (let i = 0; i + 2 * hop + n < x.length; i += 2 * hop) { f.pair(x, i, i + hop, A, B); add(A); add(B); }
  return w ? { off: Math.atan2(s, c) / (2 * Math.PI), sure: Math.hypot(c, s) / w } : { off: 0, sure: 0 };
}
/* one number from many beats: a straight line through the longest steady run */
function tempo(beats) {
  if (beats.length < 5) return null;
  const d = []; for (let i = 1; i < beats.length; i++) d.push(beats[i].t - beats[i - 1].t);
  const med = d.slice().sort((a, b) => a - b)[d.length >> 1]; let best = [0, 0];
  for (let i = 0; i < d.length;) { if (Math.abs(d[i] / med - 1) > .08) { i++; continue; } let j = i; while (j < d.length && Math.abs(d[j] / med - 1) <= .08) j++; if (j - i > best[1] - best[0]) best = [i, j]; i = j; }
  const run = beats.slice(best[0], best[1] + 1), n = run.length, mx = (n - 1) / 2, my = run.reduce((a, b) => a + b.t, 0) / n; let u = 0, v = 0;
  run.forEach((b, i) => { u += (i - mx) * (b.t - my); v += (i - mx) ** 2; });
  const local = []; for (let i = 0; i + 8 < beats.length; i += 4) local.push(480 / (beats[i + 8].t - beats[i].t)); local.sort((a, b) => a - b);
  const lo = local[Math.floor(local.length * .1)] || 60 / med, hi = local[Math.floor(local.length * .9)] || 60 / med;
  const bpm = n >= 5 ? 60 * v / u : 60 / med;
  return { bpm, lo, hi, steady: hi / lo < 1.06, sure: beats.reduce((a, b) => a + b.a, 0) / beats.length };
}

/* the whole job. Audio: Float32Array, mono, 44,100 Hz. */
async function analyse(E, x, step = async () => {}, opt = {}) {
  const raw = level(x); if (raw < 1e-4) return { silent: true };
  const y = new Float32Array(x.length), g = .2 / raw; for (let i = 0; i < x.length; i++) y[i] = Math.max(-1.5, Math.min(1.5, x[i] * g));
  const out = { duration: x.length / SR, level: raw };
  if (opt.beats !== false) { const act = await E.beatActivations(y, p => step('beats', p)); const b = E.track(act); out.beats = b.beats; out.meter = b.meter; out.meterMargin = b.margin; out.tempo = tempo(b.beats); }
  const tn = tuning(y); out.tuning = tn; let z = y, r = 1;
  if (tn.sure > .35 && Math.abs(tn.off) > .12) { r = 2 ** (-tn.off / 12); z = stretch(y, r); }
  if (opt.key !== false) { await step('key', 0); out.keys = E.keyScores(z); await step('key', 1); }
  if (opt.chords !== false) { out.chords = (await E.chords(z, p => step('chords', p))); if (r !== 1) out.chords.forEach(c => { c.s *= r; c.e *= r; }); }
  if (opt.notes !== false) { const p = await E.pitches(half(z), q => step('notes', q)); out.notes = E.notes(p); if (r !== 1) out.notes.forEach(c => { c.s *= r; c.e *= r; }); if (opt.keep) out.pitch = p; }
  return out;
}
const api = { Engine, analyse, tempo, tuning, half, stretch, level, bands, fft, NAMES, SR };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Listen = api;
})(typeof self !== 'undefined' ? self : this);
