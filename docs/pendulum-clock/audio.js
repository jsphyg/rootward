// Synthesized mechanical pendulum clock audio.
// Stays completely dormant (no AudioContext created) until user toggles sound on.

export function createClockAudio() {
  let ctx = null;
  let noiseBuf = null;
  let enabled = false;

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    const len = Math.floor(ctx.sampleRate * 0.05);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.008));
    }
    return ctx;
  }

  function setEnabled(on) {
    enabled = Boolean(on);
    if (enabled) {
      const c = ensureContext();
      if (c && c.state === 'suspended') {
        c.resume().catch(() => {});
      }
    }
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  // Synthesize a warm wooden-case tick (even beat) or tock (odd beat).
  function playTick(isTock = false, volume = 0.7) {
    if (!enabled) return;
    const c = ctx;
    if (!c || c.state !== 'running') return;
    const now = c.currentTime;

    // 1. Crisp pallet-on-tooth impulse transient (bandpass noise burst)
    const src = c.createBufferSource();
    src.buffer = noiseBuf;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(isTock ? 1980 : 2420, now);
    bp.Q.setValueAtTime(3.2, now);
    const nGain = c.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(0.24 * volume, now + 0.0015);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);
    src.connect(bp).connect(nGain).connect(c.destination);
    src.start(now);
    src.stop(now + 0.032);

    // 2. Subtle wooden case body resonance
    const osc = c.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isTock ? 560 : 690, now);
    osc.frequency.exponentialRampToValueAtTime(isTock ? 220 : 270, now + 0.032);
    const oGain = c.createGain();
    oGain.gain.setValueAtTime(0.0001, now);
    oGain.gain.linearRampToValueAtTime(0.11 * volume, now + 0.002);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);
    osc.connect(oGain).connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  // Crisp small ratchet-click sound played when hoisting the weight.
  function playRatchetClick() {
    if (!enabled) return;
    const c = ctx;
    if (!c || c.state !== 'running') return;
    const now = c.currentTime;

    const src = c.createBufferSource();
    src.buffer = noiseBuf;
    const hp = c.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(3400, now);
    hp.Q.setValueAtTime(4.0, now);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.001);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);
    src.connect(hp).connect(g).connect(c.destination);
    src.start(now);
    src.stop(now + 0.02);
  }

  return { setEnabled, isEnabled, playTick, playRatchetClick };
}
