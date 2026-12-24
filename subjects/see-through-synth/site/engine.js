// See-through synth, part 1: the sound itself, and the sums that draw it.
// Every picture is worked out from the same numbers that make the sound (tests compare the two).
const TAU = Math.PI * 2, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const midiHz = n => 440 * 2 ** ((n - 69) / 12);

// Knobs run 0 to 1. These turn a knob position into a real amount.
const MAP = {
  bright: v => 80 * 2 ** (v * 7.8),          // filter cutoff, 80 Hz to about 17.8 kHz
  edge: v => v * 22,                          // extra resonance, dB
  kick: v => v * 4800,                        // how far each note pushes the cutoff up, cents
  thick: v => v * 30,                         // distance between the two oscillators, cents
  attack: v => .004 + v ** 2.5 * 2.5,         // seconds
  decay: v => .04 + v ** 2 * 3,
  sustain: v => v,
  release: v => .03 + v ** 2 * 4,
  rate: v => .2 * 2 ** (v * 6),               // wobbles per second
  depth: v => v,
  gap: v => .08 + v * .72,                    // seconds between echoes
  repeats: v => v * .85,
  mix: v => v * .7
};

// Sound recipes for the four shapes: how strong the nth pure tone is (sign included).
const PART = {
  sine: n => n === 1 ? 1 : 0,
  triangle: n => n % 2 ? 8 / Math.PI ** 2 * (n % 4 === 1 ? 1 : -1) / n ** 2 : 0,
  square: n => n % 2 ? 4 / Math.PI / n : 0,
  sawtooth: n => (n % 2 ? 1 : -1) * 2 / Math.PI / n
};
// The same shapes drawn directly, for one trip round the wave (p from 0 to 1).
const SHAPE = {
  sine: p => Math.sin(TAU * p),
  triangle: p => p < .25 ? 4 * p : p < .75 ? 2 - 4 * p : 4 * p - 4,
  square: p => p < .5 ? 1 : -1,
  sawtooth: p => p < .5 ? 2 * p : 2 * p - 2
};

// One low-pass stage, the same recipe the browser uses (Q is in dB). Returns loudness and delay (phase).
function lowpass(f, fc, q, rate = 48000) {
  fc = clamp(fc, 10, rate / 2 * .999);
  const w0 = TAU * fc / rate, c = Math.cos(w0), al = Math.sin(w0) / 2 / 10 ** (q / 20), b1 = 1 - c, b0 = b1 / 2, a0 = 1 + al, a1 = -2 * c, a2 = 1 - al;
  const w = TAU * f / rate, c1 = Math.cos(w), s1 = Math.sin(w), c2 = Math.cos(2 * w), s2 = Math.sin(2 * w);
  const nr = b0 + b1 * c1 + b0 * c2, ni = -(b1 * s1 + b0 * s2), dr = a0 + a1 * c1 + a2 * c2, di = -(a1 * s1 + a2 * s2);
  return [Math.hypot(nr, ni) / Math.hypot(dr, di), Math.atan2(ni, nr) - Math.atan2(di, dr)];
}
const Q1 = -5.3, Q2 = 2.3; // two stages together give a smooth four-pole filter, like the classic synths
function filterAt(f, fc, edge, rate) {
  const a = lowpass(f, fc, Q1, rate), b = lowpass(f, fc, Q2 + edge, rate);
  return [a[0] * b[0], a[1] + b[1]];
}

// The loudness shape of one note, as pieces of time. The sound and the picture both read this.
class Env {
  constructor(P, t) { this.P = P; this.t0 = t; this.A = MAP.attack(P.attack); this.end = Infinity; this.segs = [{ t: t + this.A, v: 1, to: MAP.sustain(P.sustain), tau: MAP.decay(P.decay) / 3 }]; }
  at(t) {
    if (t <= this.t0) return 0;
    let s = null; for (const x of this.segs) if (x.t <= t) s = x;
    if (!s) return (t - this.t0) / this.A;
    return s.to + (s.v - s.to) * Math.exp(-(t - s.t) / s.tau);
  }
  bend(t, to, tau) { const v = this.at(t); this.segs = this.segs.filter(x => x.t <= t); this.segs.push({ t, v, to, tau }); return v; }
  release(t, P = this.P) { const tau = MAP.release(P.release) / 3; const v = this.bend(t, 0, tau); this.end = t + tau * 7; return [v, tau]; }
}

class Synth {
  constructor(ctx, S, dest = ctx.destination) {
    this.ctx = ctx; this.S = S; this.voices = new Map(); this.dying = new Set();
    const g = v => { const n = ctx.createGain(); n.gain.value = v; return n; };
    this.bus = g(1); this.trem = g(1); this.master = g(.75);
    this.comp = ctx.createDynamicsCompressor(); this.comp.threshold.value = -10; this.comp.ratio.value = 8; this.comp.attack.value = .003; this.comp.release.value = .15;
    this.delay = ctx.createDelay(1.5); this.fb = g(0); this.wet = g(0);
    this.scope = ctx.createAnalyser(); this.scope.fftSize = 4096;
    this.bus.connect(this.trem); this.trem.connect(this.master);
    this.trem.connect(this.delay); this.delay.connect(this.fb); this.fb.connect(this.delay); this.delay.connect(this.wet); this.wet.connect(this.master);
    this.master.connect(this.comp); this.comp.connect(this.scope); this.scope.connect(dest);
    this.lfo = ctx.createOscillator(); this.toPitch = g(0); this.toCut = g(0); this.toVol = g(0);
    for (const n of [this.toPitch, this.toCut, this.toVol]) this.lfo.connect(n);
    this.toVol.connect(this.trem.gain);
    this.lfoT = ctx.currentTime; this.lfoP = 0; this.lfoF = MAP.rate(S.rate); this.lfo.frequency.value = this.lfoF; this.lfo.start(this.lfoT);
    this.apply(true);
  }
  lfoAt(t) { return Math.sin(TAU * (this.lfoP + (t - this.lfoT) * this.lfoF)); }
  apply(now) { // push the knobs into the running sound
    const S = this.S, t = this.ctx.currentTime, go = (p, v, tau = .015) => { if (now) p.value = v; else { p.cancelScheduledValues(t); p.setTargetAtTime(v, t, tau); } };
    const f = MAP.rate(S.rate);
    if (f !== this.lfoF) { this.lfoP = (this.lfoP + (t - this.lfoT) * this.lfoF) % 1; this.lfoT = t; this.lfoF = f; this.lfo.frequency.setValueAtTime(f, t); }
    go(this.toPitch.gain, S.target === 'pitch' ? S.depth ** 2 * 300 : 0);
    go(this.toCut.gain, S.target === 'bright' ? S.depth * 2400 : 0);
    go(this.toVol.gain, S.target === 'volume' ? S.depth / 2 : 0);
    go(this.trem.gain, S.target === 'volume' ? 1 - S.depth / 2 : 1);
    go(this.delay.delayTime, MAP.gap(S.gap), .06); go(this.fb.gain, MAP.repeats(S.repeats)); go(this.wet.gain, MAP.mix(S.mix));
    for (const v of [...this.voices.values(), ...this.dying]) if (v.P === S) this.tune(v, go, t);
  }
  tune(v, go, t) {
    const P = v.P, fc = MAP.bright(P.bright), th = MAP.thick(P.thick);
    v.a.type !== P.shape && (v.a.type = v.b.type = P.shape);
    for (const f of v.f) go(f.frequency, fc);
    go(v.f[1].Q, Q2 + MAP.edge(P.edge)); go(v.kick.gain, MAP.kick(P.kick));
    go(v.a.detune, -th / 2); go(v.b.detune, th / 2); go(v.mixB.gain, mixB(P)); go(v.pre.gain, level(P));
    const s = MAP.sustain(P.sustain), tau = MAP.decay(P.decay) / 3, last = v.env.segs[v.env.segs.length - 1];
    if (v.env.end !== Infinity || (last.to === s && last.tau === tau)) return;
    if (t <= last.t) { // knob moved while the note is still fading in: keep the fade, change what follows it
      const a = Math.max(t, v.t0), val = v.env.at(a); last.to = s; last.tau = tau;
      v.src.offset.cancelScheduledValues(a); v.src.offset.setValueAtTime(val, a); v.src.offset.linearRampToValueAtTime(1, last.t); v.src.offset.setTargetAtTime(s, last.t, tau);
    } else { // knob moved under a held note
      const val = v.env.bend(t, s, tau); v.src.offset.cancelScheduledValues(t); v.src.offset.setValueAtTime(val, t); v.src.offset.setTargetAtTime(s, t, tau);
    }
  }
  on(id, note, P = this.S, t = this.ctx.currentTime) {
    if (this.voices.has(id)) this.off(id, t);
    if (this.voices.size > 7) this.off(this.voices.keys().next().value, t);
    const c = this.ctx, hz = midiHz(note), v = { id, note, hz, P, t0: t, env: new Env(P, t) };
    v.a = c.createOscillator(); v.b = c.createOscillator(); v.mixB = c.createGain(); v.pre = c.createGain(); v.f = [c.createBiquadFilter(), c.createBiquadFilter()]; v.amp = c.createGain(); v.src = c.createConstantSource(); v.kick = c.createGain();
    for (const o of [v.a, v.b]) { o.frequency.value = hz; this.toPitch.connect(o.detune); }
    v.f[0].type = v.f[1].type = 'lowpass'; v.f[0].Q.value = Q1; v.amp.gain.value = 0; v.src.offset.value = 0;
    v.a.connect(v.pre); v.b.connect(v.mixB); v.mixB.connect(v.pre); v.pre.connect(v.f[0]); v.f[0].connect(v.f[1]); v.f[1].connect(v.amp); v.amp.connect(this.bus);
    v.src.connect(v.amp.gain); v.src.connect(v.kick); for (const f of v.f) { v.kick.connect(f.detune); this.toCut.connect(f.detune); }
    this.tune(v, (p, x) => { p.value = x; }, t - 1);
    const s0 = v.env.segs[0]; v.src.offset.setValueAtTime(0, t); v.src.offset.linearRampToValueAtTime(1, s0.t); v.src.offset.setTargetAtTime(s0.to, s0.t, s0.tau);
    for (const o of [v.a, v.b, v.src]) o.start(t);
    this.voices.set(id, v); this.last = v; return v;
  }
  off(id, t = this.ctx.currentTime) {
    const v = this.voices.get(id); if (!v) return; this.voices.delete(id); this.dying.add(v); this.fade(v, t);
    v.src.onended = () => this.drop(v);
  }
  fade(v, t) {
    const [val, tau] = v.env.release(t); v.src.offset.cancelScheduledValues(t);
    t < v.t0 + v.env.A ? v.src.offset.linearRampToValueAtTime(val, t) : v.src.offset.setValueAtTime(val, t); // let go during the fade in: stop part way up
    v.src.offset.setTargetAtTime(0, t, tau);
    for (const o of [v.a, v.b, v.src]) o.stop(v.env.end);
  }
  drop(v) { if (!this.dying.delete(v)) return; for (const o of [v.a, v.b]) try { this.toPitch.disconnect(o.detune); } catch { } for (const f of v.f) try { this.toCut.disconnect(f.detune); } catch { } v.amp.disconnect(); }
  allOff() { // stops what is sounding and also what is only queued up
    const t = this.ctx.currentTime; for (const id of [...this.voices.keys()]) this.off(id);
    for (const v of [...this.dying]) {
      if (v.t0 > t) { v.env.end = 0; this.drop(v); for (const o of [v.a, v.b, v.src]) o.stop(t); }
      else if (v.env.segs[v.env.segs.length - 1].t > t) this.fade(v, t);
    }
  }
  tail(t) { const S = this.S; if (this.voices.size || this.dying.size) this.busy = t; return t - (this.busy ?? -99) < .3 + (S.mix > .02 ? MAP.gap(S.gap) * (1 + 40 * S.repeats ** 3) : 0); }
}
const mixB = P => Math.min(1, P.thick * 8);
const level = P => .3 / (1 + mixB(P) * .6) * ({ sine: 1.15, triangle: 1.15, square: .7, sawtooth: .8 })[P.shape] / (1 + P.edge * .5);

// What a note looks like at one moment: the raw wave, the wave after the filter, and its pure tones.
function picture(P, hz, { cut, cents = 0, age = 0, span = .015, w = 240, rate = 48000 }) {
  const th = MAP.thick(P.thick), edge = MAP.edge(P.edge), mb = mixB(P), norm = 1 / (1 + mb * .6);
  const fa = hz * 2 ** ((cents - th / 2) / 1200), fb = hz * 2 ** ((cents + th / 2) / 1200);
  const drift = mb ? ((fb - fa) * age) % 1 : 0;
  const raw = new Float32Array(w), out = new Float32Array(w), bars = [];
  const sh = SHAPE[P.shape], pt = PART[P.shape], frac = x => x - Math.floor(x);
  for (let i = 0; i < w; i++) { const t = i / (w - 1) * span; raw[i] = (sh(frac(fa * t)) + (mb ? mb * sh(frac(fb * t + drift)) : 0)) * norm; }
  const top = Math.min(P.shape === 'sine' ? 1 : 110, Math.floor(rate / 2.05 / hz));
  for (let n = 1; n <= top; n++) {
    const a = pt(n); if (!a) continue;
    const [m, ph] = filterAt(n * hz, cut, edge, rate); bars.push({ n, hz: n * hz, a: Math.abs(a), b: Math.abs(a) * m });
    if (Math.abs(a) * m < 4e-4) continue;
    for (const [f, k, d] of mb ? [[fa, 1, 0], [fb, mb, drift]] : [[fa, 1, 0]]) { // spin a pointer round instead of calling sin every time
      const st = TAU * n * f * span / (w - 1), cs = Math.cos(st), sn = Math.sin(st), amp = a * m * k * norm; let x = TAU * n * d + ph, c = Math.cos(x), s = Math.sin(x);
      for (let i = 0; i < w; i++) { out[i] += amp * s; const c2 = c * cs - s * sn; s = s * cs + c * sn; c = c2; }
    }
  }
  return { raw, out, bars, span };
}
const barsLeft = p => p.bars.filter(b => b.b > .008).length;
if (typeof module !== 'undefined') module.exports = { MAP, Env, picture, filterAt, midiHz, PART, SHAPE };
