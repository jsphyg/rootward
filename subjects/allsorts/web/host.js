// Connects the sound code to the browser: speakers, microphone, MIDI keyboard. Knows nothing about the screen.
class Allsorts {
  constructor(coreText, bytes) { this.coreText = coreText; this.bytes = bytes; this.q = []; this.on = {}; this.ready = false; this.capBuf = null; this.takes = null; }
  emit(k, v) { this.on[k] && this.on[k](v); }
  send(...m) { if (this.port) this.port(m); else if (this.q.length < 4000) this.q.push(m); }
  async start(latency = 'interactive') {
    const AC = window.AudioContext || window.webkitAudioContext; const ctx = this.ctx = new AC({latencyHint: latency}); ctx.resume();
    const hear = m => this.hear(m);
    try {
      const b64 = btoa(unescape(encodeURIComponent(this.coreText)));
      const from = [() => URL.createObjectURL(new Blob([this.coreText], {type: 'text/javascript'})), () => 'data:text/javascript;base64,' + b64]; let err;
      if (location.protocol === 'file:') from.reverse(); // a page opened from disk may only use the second way
      for (const f of from) { try { await ctx.audioWorklet.addModule(f()); err = null; break; } catch (e) { err = e; } } if (err) throw err;
      const n = this.node = new AudioWorkletNode(ctx, 'allsorts', {numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2], channelCount: 1, channelCountMode: 'explicit', processorOptions: {bytes: this.bytes}});
      await new Promise((ok, no) => { const t = setTimeout(() => no(new Error('the sound code did not answer')), 8000); n.port.onmessage = e => { if (e.data.ready) { clearTimeout(t); ok(); } else hear(e.data); }; n.onprocessorerror = () => no(new Error('the sound code stopped')); });
      n.onprocessorerror = () => this.emit('dead'); this.port = m => n.port.postMessage(m); this.how = 'worklet';
    } catch (e) { // slower way, for browsers or pages that refuse the above
      console.warn('Using the slower sound path:', e); const core = makeCore(this.bytes, ctx.sampleRate, hear); const n = this.node = ctx.createScriptProcessor(512, 1, 2);
      n.onaudioprocess = e => core.run(this.mic ? e.inputBuffer.getChannelData(0) : null, e.outputBuffer.getChannelData(0), e.outputBuffer.getChannelData(1)); this.port = m => core.msg(m); this.how = 'page';
    }
    this.node.connect(ctx.destination); for (const m of this.q) this.port(m); this.q = []; this.ready = true; if (ctx.state !== 'running') await ctx.resume(); return this.how;
  }
  hear(m) { if (m.scope) this.emit('scope', m); else if (m.frames) this.emit('frames', m); else if (m.load != null) this.emit('load', m.load); else if (m.rec) this.takes && this.takes.push(...m.rec); else if (m.cap) { if (this.capBuf) { this.capBuf.push(m.cap); let p = 0; for (const v of m.cap) p = Math.max(p, Math.abs(v)); this.emit('level', p); } } }
  delay() { return this.ctx ? ((this.ctx.baseLatency || 0) + (this.ctx.outputLatency || 0)) * 1000 : 0; }
  async micOn() { if (this.mic) return; const s = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: false, noiseSuppression: false, autoGainControl: false}}); this.mic = s; this.micNode = this.ctx.createMediaStreamSource(s); this.micNode.connect(this.node); }
  micOff() { if (!this.mic) return; this.micNode.disconnect(); this.mic.getTracks().forEach(t => t.stop()); this.mic = this.micNode = null; }
  capStart() { this.capBuf = []; this.send('cap', true); }
  capStop() { this.send('cap', false); const b = this.capBuf || []; this.capBuf = null; const o = new Float32Array(b.length * 128); b.forEach((x, i) => o.set(x, i * 128)); return o; }
  takeStart() { this.takes = []; this.send('rec', true); }
  async takeStop() { this.send('rec', false); await new Promise(r => setTimeout(r, 120)); const t = this.takes; this.takes = null; return toWav(t, this.ctx.sampleRate); }
  async midi() {
    if (!navigator.requestMIDIAccess) throw Object.assign(new Error('no midi'), {name: 'NotSupportedError'});
    const a = this.access = await navigator.requestMIDIAccess({sysex: false}); const hook = () => { const names = []; a.inputs.forEach(i => { if (/midi through/i.test(i.name || '')) return; i.onmidimessage = e => this.midiIn(e.data); if (i.state !== 'disconnected') names.push(i.name || 'MIDI keyboard'); }); this.emit('ports', names); }; a.onstatechange = hook; hook(); return true;
  }
  midiIn(d) { // one message from the keyboard
    const k = d[0] & 0xf0, a = d[1], b = d[2];
    if (k === 0x90 && b) this.emit('note', {n: a, v: b / 127}); else if (k === 0x80 || k === 0x90) this.emit('note', {n: a, v: 0}); else if (k === 0xe0) this.emit('bend', Math.max(-1, ((b << 7 | a) - 8192) / 8191)); else if (k === 0xd0) this.emit('press', a / 127); else if (k === 0xa0) this.emit('press', b / 127); else if (k === 0xb0) this.emit('cc', {c: a, v: b / 127, raw: b});
  }
}
function toWav(blocks, sr) { const n = blocks.reduce((a, b) => a + b.length, 0), v = new DataView(new ArrayBuffer(44 + n * 2)); const s = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, n * 2, true); let o = 44; for (const b of blocks) for (const x of b) { v.setInt16(o, Math.max(-1, Math.min(1, x)) * 32767, true); o += 2; } return new Blob([v], {type: 'audio/wav'}); }
// Finds the note in a recording, so your key plays your note. Returns {hz, sure}.
function findPitch(x, sr) { const N = 4096, hits = []; let best = 0; for (let s = 0; s + N * 2 <= x.length; s += N) { let e = 0; for (let i = 0; i < N; i++) e += x[s + i] ** 2; best = Math.max(best, e); hits.push([s, e]); } const out = []; for (const [s, e] of hits) { if (e < best * .15) continue; const lo = Math.floor(sr / 1000), hi = Math.min(N, Math.floor(sr / 65)); const D = []; let run = 0, prev = 1, tau = 0, min = 1, mt = 0; for (let t = 1; t <= hi; t++) { let d = 0; for (let i = 0; i < N; i += 2) { const q = x[s + i] - x[s + i + t]; d += q * q; } run += d; D[t] = d; const c = run ? d * t / run : 1; if (t >= lo) { if (c < min) { min = c; mt = t; } if (!tau && prev < .15 && c > prev) tau = t - 1; } prev = c; } const t = tau || (min < .3 ? mt : 0); if (t) { const a = D[t - 1], b = D[t], c = D[t + 1], q = a - 2 * b + c; out.push(sr / (t + (c !== undefined && q > 0 ? (a - c) / (2 * q) : 0))); } if (out.length > 24) break; } if (out.length < 2) return {hz: 261.63, sure: false}; out.sort((a, b) => a - b); const m = out[out.length >> 1]; return {hz: m, sure: out.filter(f => Math.abs(Math.log2(f / m)) < .06).length / out.length > .5}; }
