// Every sound is made here, live: filtered noise for water and sand, a few soft tones, and a long room echo.
const Sound = (() => {
  let ctx, master, send, noise, room = {}, on = true, cur = null, tick = {}, wash = null;
  const g = (v, to) => { const n = ctx.createGain(); n.gain.value = v; if (to) n.connect(to); return n; };
  const filt = (type, f, q, to) => { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; n.connect(to); return n; };
  const osc = (f, type, to, det = 0) => { const n = ctx.createOscillator(); n.type = type; n.frequency.value = f; n.detune.value = det; n.connect(to); n.start(); return n; };
  const hiss = to => { const n = ctx.createBufferSource(); n.buffer = noise; n.loop = true; n.playbackRate.value = .9 + Math.random() * .2; n.connect(to); n.start(0, Math.random() * 5); return n; };
  const slow = (param, v, tau) => param.setTargetAtTime(v, ctx.currentTime, tau);
  const lfo = (rate, depth, param) => { const d = g(depth); d.connect(param); osc(rate, 'sine', d); };
  // a held chord, each note two slightly different tones that drift against each other
  const pad = (notes, to) => { const f = filt('lowpass', 700, .3, to), all = notes.map((n, i) => { const swell = g(1, f), v = g(0, swell), t = g(.5, v); osc(n, 'sine', t, -4); osc(n, 'sine', t, 4); const s = g(.10, v); osc(n * 2, 'sine', s, 3); osc(n, 'triangle', g(.16, v), 2); lfo(.05 + i * .017, .32, swell.gain); return v; }); return { f, all }; };
  const build = c => {
    ctx = c; const sr = ctx.sampleRate; const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -14; lim.knee.value = 12; lim.ratio.value = 6; lim.attack.value = .01; lim.release.value = .4; lim.connect(ctx.destination); master = g(0, filt('highpass', 95, .4, lim));
    noise = ctx.createBuffer(1, sr * 7, sr); const d = noise.getChannelData(0); let a = 0, b = 0, e = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; a = .997 * a + w * .0295; b = .963 * b + w * .0750; e = .57 * e + w * .2; d[i] = (a * .9 + b * 1.5 + e * .9 + w * .12) * .46; } for (let i = 0; i < sr * .4; i++) { const t = i / (sr * .4), j = d.length - Math.floor(sr * .4) + i; d[j] = d[j] * Math.cos(t * 1.5708) + d[i] * Math.sin(t * 1.5708); }
    const ir = ctx.createBuffer(2, sr * 4.6, sr); for (let ch = 0; ch < 2; ch++) { const x = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < x.length; i++) { const t = i / sr, k = .50 - .42 * Math.min(1, t / 3); lp += ((Math.random() * 2 - 1) - lp) * k; x[i] = lp * Math.exp(-t * 1.45) * Math.min(1, t / .03); } }
    const cv = ctx.createConvolver(); cv.buffer = ir; cv.connect(g(.55, master)); send = cv;
    const mk = n => { const out = g(0, master), wet = g(0, send); room[n] = { out, wet }; return room[n]; };
    { const r = mk('tide'); r.lp = filt('lowpass', 420, .2, r.v = g(.0, r.out)); hiss(r.lp); r.hp = filt('highpass', 1500, .3, filt('lowpass', 5200, .2, r.h = g(0, r.out))); hiss(r.hp); hiss(filt('lowpass', 260, .2, g(.16, r.out))); r.p = pad([146.83, 220, 293.66, 329.63, 440, 659.26], r.pg = g(.5, r.out)); r.pg.connect(g(.5, r.wet)); }
    { const r = mk('pond'); hiss(filt('bandpass', 420, .5, r.w = g(.05, r.out))); lfo(.09, .016, r.w.gain); r.p = pad([220, 293.66, 440, 587.33], r.pg = g(.34, r.out)); r.pg.connect(g(.5, r.wet)); }
    { const r = mk('river'); hiss(filt('lowpass', 620, .3, r.w = g(.12, r.out))); lfo(.07, .03, r.w.gain); const b = filt('bandpass', 1050, 1.1, r.b = g(.05, r.out)); hiss(b); lfo(.13, 260, b.frequency); lfo(.19, .02, r.b.gain); r.p = pad([196, 246.94, 293.66, 440, 493.88], r.pg = g(.40, r.out)); r.pg.connect(g(.5, r.wet)); }
    { const r = mk('sand'); r.bp = filt('bandpass', 2100, .55, r.v = g(0, r.out)); hiss(r.bp); r.bp2 = filt('highpass', 3800, .3, r.v2 = g(0, r.out)); hiss(r.bp2); r.wl = filt('lowpass', 500, .2, r.wg = g(0, r.out)); hiss(r.wl); r.p = pad([164.81, 246.94, 329.63, 369.99, 493.88], r.pg = g(.36, r.out)); r.pg.connect(g(.5, r.wet)); }
    { const r = mk('snow'); hiss(filt('lowpass', 480, .3, r.w = g(.05, r.out))); lfo(.06, .025, r.w.gain); r.a = filt('bandpass', 1900, .6, r.b = g(.008, r.out)); hiss(r.a); lfo(.045, 500, r.a.frequency); r.p = pad([196, 293.66, 392, 493.88, 587.33], r.pg = g(.40, r.out)); r.pg.connect(g(.6, r.wet)); }
    { const r = mk('train'); hiss(filt('lowpass', 210, .3, r.w = g(.20, r.out))); hiss(filt('bandpass', 640, .5, r.b = g(.05, r.out))); lfo(.11, .015, r.b.gain); hiss(filt('highpass', 2300, .2, filt('lowpass', 6500, .2, r.r = g(0, r.out)))); hiss(filt('bandpass', 1300, .8, r.wi = g(0, r.out))); r.p = pad([146.83, 220, 293.66, 369.99, 440], r.pg = g(.36, r.out)); r.pg.connect(g(.5, r.wet)); }
    { const r = mk('line'); hiss(filt('bandpass', 1500, .4, r.w = g(.022, r.out))); lfo(.08, .012, r.w.gain); r.p = pad([196, 293.66, 392, 493.88, 659.26], r.pg = g(.36, r.out)); r.pg.connect(g(.55, r.wet)); }
    { const r = mk('stack'); hiss(filt('lowpass', 560, .3, r.w = g(.10, r.out))); const b = filt('bandpass', 1250, 1.2, r.b = g(.045, r.out)); hiss(b); lfo(.17, 330, b.frequency); lfo(.23, .018, r.b.gain); r.p = pad([174.61, 261.63, 349.23, 440, 523.25], r.pg = g(.38, r.out)); r.pg.connect(g(.5, r.wet)); }
    { const r = mk('bowl'); r.h = [[220, .9, 1], [596.5, 1.3, 1.5], [1134, 1.9, 2.1], [1803, 2.6, 2.8]].map(([f, beat, pw]) => { const v = g(0, r.out), w = g(0, null); v.connect(g(.7, r.wet)); osc(f, 'sine', g(.6, v)); osc(f + beat, 'sine', g(.4, v)); return { v, pw }; }); hiss(filt('bandpass', 820, 2.2, r.f = g(0, r.out))); hiss(filt('lowpass', 300, .2, g(.02, r.out))); }
    if (cur) for (const n of [room[cur].out, room[cur].wet]) n.gain.setTargetAtTime(1, ctx.currentTime, 1.4); slow(master.gain, on ? .9 : 0, 1.6);
  };
  const live = (n, every = .05) => { if (!ctx || cur !== n) return null; const t = ctx.currentTime; if (t - (tick[n] ?? -1) < every) return null; tick[n] = t; return room[n]; };
  const chord = (r, base, K, steps) => r.p.all.forEach((v, i) => slow(v.gain, base * (i < 2 ? 1 : sstep(steps[i] - .12, steps[i] + .12, K)) * (i > 2 ? .62 : .85), 2.5));
  const me = {
    start() { if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { build(new A({ latencyHint: 'interactive' })); } catch (e) { ctx = null; } } if (ctx && ctx.state !== 'running' && !document.hidden) ctx.resume?.().catch(() => { }); },
    build, get ctx() { return ctx; }, get on() { return on; },
    set on(v) { on = v; if (ctx) slow(master.gain, v ? .9 : 0, v ? 1.0 : .25); },
    hide(h) { if (!ctx) return; if (h) { slow(master.gain, 0, .2); setTimeout(() => document.hidden && ctx.suspend?.(), 900); } else { ctx.resume?.(); slow(master.gain, on ? .9 : 0, 1.2); } },
    room(n) { if (ctx) for (const k in room) for (const o of [room[k].out, room[k].wet]) slow(o.gain, k === n ? 1 : 0, k === n ? 1.4 : .8); cur = n; },
    tide(inn, out, gather, K) { const r = live('tide'); if (!r) return; const o = Math.pow(out, .8); slow(r.lp.frequency, 330 + 1500 * o + 260 * gather, .22); slow(r.v.gain, .09 + .44 * o + .10 * gather, .25); slow(r.h.gain, .012 + .20 * o * o + .055 * inn, .25); slow(r.p.f.frequency, 480 + 620 * gather + 500 * K, .5); if (live2('tideP')) chord(r, .100 + .022 * gather, K, [0, 0, .22, .42, .62, .82]); },
    pond(K) { if (!live2('pondP')) return; const r = room.pond; chord(r, .080, K, [0, 0, .35, .7]); },
    river(K) { if (!live2('riverP')) return; const r = room.river; chord(r, .100, K, [0, 0, .25, .5, .8]); slow(r.p.f.frequency, 520 + 600 * K, 3); },
    sand(speed, K) { const r = live('sand', .04); if (!r) return; const s = clamp(speed / 900); slow(r.v.gain, .52 * Math.pow(s, .62) * (.8 + .4 * Math.random()), .06); slow(r.v2.gain, .13 * s, .06); slow(r.bp.frequency, 1500 + 1500 * s + 250 * Math.random(), .08); if (live2('sandP')) chord(r, .090, K, [0, 0, .3, .55, .8]); },
    washSand() { if (!ctx) return; const r = room.sand, t = ctx.currentTime, a = r.wg.gain, f = r.wl.frequency; a.cancelScheduledValues(t); f.cancelScheduledValues(t); a.setTargetAtTime(.60, t, 2.4); f.setTargetAtTime(1900, t, 2.8); a.setTargetAtTime(.22, t + 7, 1.2); f.setTargetAtTime(800, t + 7, 1.4); a.setTargetAtTime(.34, t + 9.5, 1.6); f.setTargetAtTime(1500, t + 9.5, 2); a.setTargetAtTime(0, t + 13.5, 1.6); f.setTargetAtTime(400, t + 13.5, 2); },
    note(f, v, pan, where = 'pond') { // a soft plucked tone, rounded so that it never clicks
      if (!ctx || cur !== where) return; const t = ctx.currentTime + .01, out = g(0); const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null; if (p) { p.pan.value = clamp(pan, -.7, .7); out.connect(p); p.connect(room[where].out); p.connect(g(.55, send)); } else { out.connect(room[where].out); out.connect(g(.55, send)); }
      const lev = .15 * v * Math.pow(440 / f, .28); out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(lev, t + .028); out.gain.setTargetAtTime(0, t + .028, .85);
      [[1, 1, 1], [2.003, .22, .45], [3.01, .07, .16], [.5, .16, 1]].forEach(([m, a, d]) => { const e = g(0, out), o = ctx.createOscillator(); o.frequency.value = f * m; o.connect(e); e.gain.setValueAtTime(a, t); e.gain.setTargetAtTime(0, t + .05, d * 1.6); o.start(t); o.stop(t + 5.5); if (m === 1) o.onended = () => { out.disconnect(); p && p.disconnect(); }; });
    },
    snow(K, go) { if (!live2('snowP')) return; const r = room.snow; chord(r, .085, K, [0, 0, .3, .55, .8]); slow(r.w.gain, .035 + .055 * go, 1.2); slow(r.b.gain, .004 + .010 * go, 1.2); },
    line(K, walk) { if (!live2('lineP')) return; const r = room.line; chord(r, .080, K, [0, 0, .3, .55, .8]); slow(r.w.gain, .016 + .020 * walk, .8); },
    stack(K) { if (!live2('stackP')) return; chord(room.stack, .085, K, [0, 0, .3, .55, .8]); },
    train(K, speed, rain) {
      if (!ctx || cur !== 'train') return; const r = room.train, t = ctx.currentTime;
      if (live2('trainP')) { chord(r, .085, K, [0, 0, .3, .55, .8]); slow(r.r.gain, .075 * rain, 2); slow(r.w.gain, .08 + .26 * speed, 1.5); r.clack = Math.max(r.clack || 0, t + .3); }
      if (r.clack && r.clack < t + .25) { [[0, 1], [.17, .8]].forEach(([d, v]) => thump(r.clack + d, v * (.5 + .5 * Math.min(1, speed * 2)))); r.clack += 1.15 / Math.max(.15, speed); }
    },
    wipe(v) { if (!ctx || cur !== 'train') return; const a = room.train.wi.gain, t = ctx.currentTime; a.cancelScheduledValues(t); a.setTargetAtTime(.055 * v, t, .06); a.setTargetAtTime(0, t + .16, .14); },
    bowlHum(e, touch) { const r = live('bowl', .05); if (!r) return; r.h.forEach(({ v, pw }, i) => slow(v.gain, [.20, .085, .026, .008][i] * Math.pow(e, pw), .18)); slow(r.f.gain, .030 * touch, .3); },
    strike(v) { if (!ctx || cur !== 'bowl') return; soft(room.bowl, [[220, 1, 3], [597, .40, 1.8], [1135, .12, .9]], .10 * v, .05, 0); },
    knock(i, pan, v = 1) { if (!ctx || cur !== 'stack') return; const f = 300 + i * 46; soft(room.stack, [[f, 1, .070], [f * 2.32, .45, .035], [f * 3.9, .16, .018]], .15 * v, .006, pan); },
    drop(v, pan) { if (!ctx || cur !== 'stack') return; const t = ctx.currentTime + .01, a = g(0, room.stack.out), o = ctx.createOscillator(); a.connect(g(.6, send)); o.frequency.setValueAtTime(250, t); o.frequency.exponentialRampToValueAtTime(520, t + .16); o.connect(a); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(.13 * v, t + .03); a.gain.setTargetAtTime(0, t + .06, .05); o.start(t); o.stop(t + .6); o.onended = () => a.disconnect(); },
    bowl(pan) { // the lantern's bell: slow to bloom, long to fade
      if (!ctx || cur !== 'river') return; const t = ctx.currentTime + .01, out = g(0, room.river.out); out.connect(g(.6, send)); out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(.095, t + .22); out.gain.setTargetAtTime(0, t + .22, 2.3);
      [[293.66, 1, 1], [294.5, .7, 1], [587.9, .30, .8], [880.6, .15, .5], [1465, .035, .3]].forEach(([f, a, d], i) => { const e = g(a, out), o = ctx.createOscillator(); o.frequency.value = f; o.connect(e); e.gain.setValueAtTime(a, t); e.gain.setTargetAtTime(0, t + .2, d * 3.2); o.start(t); o.stop(t + 12); if (!i) o.onended = () => out.disconnect(); });
    }
  };
  // a struck tone from a few partials: [pitch, strength, how long it rings]
  const soft = (r, parts, lev, attack, pan) => { const t = ctx.currentTime + .01, out = g(lev), p = ctx.createStereoPanner ? ctx.createStereoPanner() : g(1); if (p.pan) p.pan.value = clamp(pan, -.7, .7); out.connect(p); p.connect(r.out); p.connect(g(.6, send)); parts.forEach(([f, a, d], i) => { const e = g(0, out), o = ctx.createOscillator(); o.frequency.value = f; o.connect(e); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(a, t + attack); e.gain.setTargetAtTime(0, t + attack, d); o.start(t); o.stop(t + attack + d * 7 + .1); if (!i) o.onended = () => { out.disconnect(); p.disconnect(); }; }); };
  // wheels over a joint in the rails, heard from inside
  const thump = (t, v) => { const out = g(0, room.train.out), f = filt('lowpass', 380, .5, out), n = ctx.createBufferSource(); n.buffer = noise; n.connect(f); const o = ctx.createOscillator(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(92, t + .12); o.connect(g(.30, out)); out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(.20 * v, t + .022); out.gain.setTargetAtTime(0, t + .03, .055); n.start(t, Math.random() * 5, .5); o.start(t); o.stop(t + .5); o.onended = () => out.disconnect(); };
  const live2 = k => { const n = k.slice(0, -1); if (!ctx || cur !== n) return false; const t = ctx.currentTime; if (t - (tick[k] ?? -9) < .5) return false; tick[k] = t; return true; };
  return me;
})();
