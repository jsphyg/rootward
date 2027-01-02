// Runs next to the sound card, away from the page, so drawing the screen never makes the sound stutter.
// makeCore wraps the compiled sound code; the same function also runs on the page itself as a fallback.
function makeCore(bytes, sr, post) {
  const X = new WebAssembly.Instance(new WebAssembly.Module(bytes), {wasi_snapshot_preview1: new Proxy({}, {get: () => () => 0})}).exports;
  if (X._initialize) X._initialize();
  X.s_init(sr);
  const F = (p, n) => new Float32Array(X.memory.buffer, p, n);
  const MIC = F(X.s_mic(), 128), OL = F(X.s_outL(), 128), OR = F(X.s_outR(), 128), SC = F(X.s_scope(), 8192), LV = F(X.s_live(), 16), PB = F(X.s_picb(), 129), WB = F(X.s_wob(), 8); // the memory never grows, so these stay valid
  let pending = null, wait = 0, look = false, rec = null, cap = false, count = 0, busy = 0, seen = 0;
  const putPic = (l, a) => F(X.s_pic(l), 2048).set(a);
  const apply = m => { m.x.forEach((v, i) => X.s_set(i, v)); for (let i = 0; i < 16; i++) { const c = m.k[i] || [0, 0, 0, 0]; X.s_cable(i, c[0], c[1], c[2], c[3]); } m.p.forEach((a, l) => a && putPic(l, a)); (m.w || []).forEach((a, k) => F(X.s_path(k), 1025).set(a)); X.s_jump(); };
  const DO = {
    set: m => pending ? (pending.x[m[1]] = m[2]) : X.s_set(m[1], m[2]), on: m => { if (pending) { apply(pending); pending = null; } X.s_on(m[1], m[2]); }, off: m => X.s_off(m[1]), pedal: m => X.s_pedal(m[1]), bend: m => X.s_bend(m[1]), wheel: m => X.s_wheel(m[1]), press: m => X.s_press(m[1]),
    cables: m => { for (let i = 0; i < 16; i++) { const c = m[1][i] || [0, 0, 0, 0]; X.s_cable(i, c[0], c[1], c[2], c[3]); } }, pic: m => putPic(m[1], m[2]),
    patch: m => { X.s_quiet(); pending = m[1]; wait = 3; }, quiet: () => X.s_quiet(), hush: () => { X.s_quiet(); X.s_hush(); },
    sample: m => { F(X.s_rec(), m[1].length).set(m[1]); X.s_recset(m[1].length, m[2], m[3]); }, look: m => look = m[1], rec: m => { if (rec && !m[1]) post({rec}); rec = m[1] ? [] : null; }, cap: m => { cap = m[1]; },
    path: m => F(X.s_path(m[1]), 1025).set(m[2]), own: m => { F(X.s_own(), 16384).set(m[1]); X.s_ownset(); }, frames: m => { const d = new Float32Array(32 * 65); for (let f = 0; f < 32; f++) { X.s_frame(m[1], f); for (let i = 0; i < 65; i++) d[f * 65 + i] = PB[Math.min(128, i * 2)]; } post({frames: d, set: m[1]}); }
  };
  return {
    msg: m => DO[m[0]](m),
    run(inp, L, R) {
      const n = L.length, t = Date.now();
      for (let o = 0; o < n; o += 128) {
        if (pending && --wait <= 0) { apply(pending); pending = null; }
        if (inp) { MIC.set(inp.subarray(o, o + 128)); if (cap) post({cap: inp.slice(o, o + 128)}); } else MIC.fill(0);
        X.s_process(128); L.set(OL, o); if (R) R.set(OR, o);
      }
      if (rec) { const b = new Float32Array(n * 2); for (let i = 0; i < n; i++) { b[2 * i] = L[i]; b[2 * i + 1] = R ? R[i] : L[i]; } rec.push(b); if (rec.length * n >= 8192) { post({rec}); rec = []; } }
      busy += Date.now() - t; seen += n; count += n;
      if (look && count >= 1024) { count = 0; const S = SC, w = X.s_scopew(), o = new Float32Array(1024); for (let l = 0; l < 4; l++) for (let i = 0; i < 256; i++) o[l * 256 + i] = S[l * 2048 + ((w + i * 8) & 2047)]; const now = [null, null, null, null]; for (let l = 0; l < 4; l++) { PB[0] = 9; const p = X.s_now(l); if (p >= 0) now[l] = [p, PB[0] === 9 ? null : PB.slice(0, 128)]; } post({scope: o, voices: X.s_voices(), live: LV.slice(), now, wob: WB.slice()}); }
      if (seen >= sr * 2) { post({load: busy / (seen / sr * 1000)}); seen = busy = 0; }
    }
  };
}
if (typeof registerProcessor === 'function') registerProcessor('allsorts', class extends AudioWorkletProcessor {
  constructor(o) { super(); this.c = makeCore(o.processorOptions.bytes, sampleRate, m => this.port.postMessage(m)); this.port.onmessage = e => this.c.msg(e.data); this.port.postMessage({ready: 1}); }
  process(i, o) { const n = i[0] && i[0][0]; this.c.run(n && n.length ? n : null, o[0][0], o[0][1]); return true; }
});
