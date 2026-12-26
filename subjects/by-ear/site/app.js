{
'use strict';
const $ = id => document.getElementById(id), T = Theory, body = document.body, SR = 44100;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if (location.protocol.startsWith('http') && !/claude/.test(location.hostname) && /\/by-ear\/?/.test(location.pathname)) $('atlas').hidden = false;
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const C = { ink: '#f4e7b8', dim: '#5b432e', muted: '#c9b88f', accent: '#86c9bd', home: '#eda25e', bg: '#1b110b' };
const LONGEST = 120, FILE_MAX = 180;
let state = 'idle', song = null, model = false;
const set = s => { state = s; body.dataset.state = s; $('ear').setAttribute('aria-busy', s === 'thinking'); $('go').textContent = s === 'listening' ? 'Stop' : song ? 'Listen again' : 'Listen'; if (s !== 'thinking') $('bar').hidden = true; if (s !== 'listening') $('hubText').textContent = ''; };
const status = t => { $('status').textContent = t; };

/* ---------- the listening worker ---------- */
let worker = null, id = 0, want = null, quickBusy = false, slowNote = '';
function boot() {
  if (worker) return; worker = new Worker('worker.js' + (/no-wasm/.test(location.search) ? '?no-wasm' : ''));
  worker.onerror = () => fail('The listening part could not start in this browser. Try Chrome.');
  worker.onmessage = ({ data: m }) => {
    if (m.type === 'loading' && state === 'thinking' && !model) bar(m.p * .2, 'Loading the listening parts, about 7 MB, the first time only.');
    if (m.type === 'ready') { model = true; if (m.backend === 'cpu') slowNote = ' This browser is slow at this, so it may take a few minutes.'; }
    if (m.type === 'progress' && m.id === id && state === 'thinking') bar(m.p, { beats: 'Finding the beat.', key: 'Finding the key.', chords: 'Naming the chords.', notes: 'Picking out the notes.' }[m.part] + slowNote);
    if (m.type === 'result' && m.id === id) { if (m.quick) { quickBusy = false; if (state === 'listening') early(m.r); } else if (state === 'thinking') finish(m.r); }
    if (m.type === 'error') { quickBusy = false; if (m.id === id && !m.quick || m.id === undefined && state === 'thinking') fail('Something went wrong while listening (' + m.error + '). Try again, or try a shorter clip.'); }
  };
  worker.postMessage({ type: 'load' });
}
const bar = (p, t) => { $('bar').hidden = false; $('bar').firstElementChild.style.width = Math.round(p * 100) + '%'; if ($('status').textContent !== t) status(t); };
function fail(t) { set('idle'); $('go').hidden = false; $('again').hidden = true; status(t); wheel.mode = 'rest'; }

/* ---------- the note wheel: neighbours are a fifth apart, so a key is one unbroken arc ---------- */
const wheel = { v: new Float32Array(12), to: new Float32Array(12), mode: 'rest', key: null, cv: $('wheel') };
const FIFTH = Array.from({ length: 12 }, (_, i) => i * 7 % 12), PLAIN = ['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
function drawWheel(now) {
  const c = wheel.cv, d = Math.min(3, devicePixelRatio || 1), S = c.clientWidth; if (!S) return; if (c.width !== Math.round(S * d)) c.width = c.height = Math.round(S * d);
  const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, S, S); g.translate(S / 2, S / 2);
  const r0 = S * .2, r1 = S * .415, inKey = wheel.key === null ? null : new Set(T.scale(wheel.key).map(n => n.pc)), sp = wheel.key === null ? pc => PLAIN[pc] : T.speller(wheel.key);
  for (let i = 0; i < 12; i++) {
    const pc = FIFTH[i], a = i * Math.PI / 6 - Math.PI / 2; let to = wheel.to[pc];
    if (wheel.mode === 'rest') to = reduced.matches ? .3 : .3 + .12 * Math.sin(now / 1100 + i * 1.7) + .07 * Math.sin(now / 570 + i * 2.9);
    wheel.v[pc] += (to - wheel.v[pc]) * (to > wheel.v[pc] ? .3 : .1);
    const v = Math.max(0, Math.min(1, wheel.v[pc])), w = .225, home = inKey && pc === wheel.key % 12, on = !inKey || inKey.has(pc), r = r0 + (r1 - r0) * (.16 + .84 * v);
    const wedge = (R, col, al) => { g.globalAlpha = al; g.fillStyle = col; g.beginPath(); g.arc(0, 0, R, a - w, a + w); g.arc(0, 0, r0, a + w * .86, a - w * .86, true); g.closePath(); g.fill(); };
    wedge(r1, on ? (home ? C.home : C.ink) : C.dim, on ? .1 : .13); wedge(r, home ? C.home : on ? C.ink : C.dim, on ? .55 + .45 * v : .6);
    g.globalAlpha = 1; g.fillStyle = home ? C.home : on ? C.ink : '#8d7a5c'; g.font = (home ? 700 : 600) + ' ' + Math.round(S * .047) + 'px Inter, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(sp(pc), Math.cos(a) * S * .458, Math.sin(a) * S * .458 + 1);
  }
}

/* ---------- microphone ---------- */
let mic = null;
const TAP = "class Tap extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(4096);this.n=0}process(i){const c=i[0];if(c.length){const L=c[0].length;for(let k=0;k<L;k++){let v=0;for(const q of c)v+=q[k];this.b[this.n++]=v/c.length;if(this.n===4096){this.port.postMessage(this.b);this.b=new Float32Array(4096);this.n=0}}}return true}}registerProcessor('tap',Tap)";
/* one start at a time: a second tap while the browser asks for permission must not open a second microphone */
let starting = false;
async function listen() { if (starting) return; starting = true; try { await begin(++id); } finally { starting = false; } }
async function begin(my) {
  stopPlay(); boot(); status('Your browser may ask to use the microphone. Choose Allow.');
  let stream, ctx;
  try {
    if (!navigator.mediaDevices) throw { name: 'NotFoundError' };
    /* phone clean-up for calls ruins music, so all of it is switched off */
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } });
  } catch (e) {
    if (my !== id) return;
    $('recWay').hidden = false; set('idle');
    status(e && e.name === 'NotFoundError' ? 'No microphone was found. You can open a song file instead.' : 'The microphone is not available yet. If you just allowed it, tap Listen again. Otherwise open this page in Chrome, allow the microphone, or use one of the buttons below.'); return;
  }
  const drop = () => { stream.getTracks().forEach(t => t.stop()); if (ctx) ctx.close(); };
  if (my !== id) return drop(); /* a file was opened meanwhile */
  try { ctx = new AudioContext({ sampleRate: SR }); } catch (e) { ctx = new AudioContext(); }
  let src; try { src = ctx.createMediaStreamSource(stream); } catch (e) { await ctx.close(); ctx = new AudioContext(); src = ctx.createMediaStreamSource(stream); }
  await ctx.resume(); if (my !== id) return drop();
  const an = ctx.createAnalyser(); an.fftSize = 16384; an.smoothingTimeConstant = 0; src.connect(an);
  const m = mic = { stream, ctx, an, parts: [], n: 0, spec: new Float32Array(an.frequencyBinCount), wave: new Float32Array(2048), t0: performance.now(), quick: 0, loud: 0 };
  const push = b => { if (mic === m) { m.parts.push(b); m.n += b.length; } };
  try { const u = URL.createObjectURL(new Blob([TAP], { type: 'text/javascript' })); await ctx.audioWorklet.addModule(u); const w = new AudioWorkletNode(ctx, 'tap', { numberOfOutputs: 1 }); w.port.onmessage = e => push(e.data); src.connect(w); w.connect(ctx.destination); }
  catch (e) { const w = ctx.createScriptProcessor(4096, 1, 1); w.onaudioprocess = ev => push(ev.inputBuffer.getChannelData(0).slice()); src.connect(w); w.connect(ctx.destination); }
  if (mic !== m) return;
  const s = stream.getAudioTracks()[0].getSettings ? stream.getAudioTracks()[0].getSettings() : {};
  m.cleaned = !!(s.echoCancellation || s.noiseSuppression || s.autoGainControl);
  stream.getAudioTracks()[0].onended = () => { if (mic === m) stopMic(true); };
  try { m.lock = await navigator.wakeLock.request('screen'); } catch (e) {}
  id++; quickBusy = false; early.last = null; $('result').hidden = true; wheel.key = null; wheel.mode = 'live'; wheel.to.fill(0); set('listening'); status('Listening. Hold your phone near the speaker.');
}
function hear(now) { /* live picture and early guesses while the song plays */
  const m = mic, { an, spec, wave, ctx } = m, sec = m.n / ctx.sampleRate; an.getFloatFrequencyData(spec); an.getFloatTimeDomainData(wave);
  let e = 0; for (const v of wave) e += v * v; e = Math.sqrt(e / wave.length); m.loud = m.loud * .97 + e * .03;
  const hz = ctx.sampleRate / an.fftSize, ch = new Float32Array(12); let top = -200; const a = Math.ceil(70 / hz), z = Math.floor(2000 / hz); for (let k = a; k < z; k++) if (spec[k] > top) top = spec[k];
  if (e > .0008) for (let k = a; k < z; k++) if (spec[k] > top - 38 && spec[k] > spec[k - 1] && spec[k] >= spec[k + 1]) { const f = 69 + 12 * Math.log2(k * hz / 440), n = Math.round(f); if (Math.abs(f - n) < .4) ch[(n % 12 + 12) % 12] += 10 ** ((spec[k] - top) / 26); }
  const mx = Math.max(.001, ...ch); for (let i = 0; i < 12; i++) wheel.to[i] = e > .0008 ? (ch[i] / mx) ** 1.2 : 0;
  if (Math.floor(sec) !== m.shown) {
    m.shown = Math.floor(sec);
    if (sec > 4 && m.loud < .0012) status('It is very quiet. Move the phone closer or turn the music up.');
    else if (!early.last) status(sec < 12 ? 'Listening. Hold your phone near the speaker.' : 'Listening. First guesses are on the way.');
    if (sec >= 12 && sec - m.quick >= 9 && !quickBusy && model) { m.quick = sec; quickBusy = true; const x = to44(join(m, Math.max(0, m.n - 30 * ctx.sampleRate)), ctx.sampleRate); worker.postMessage({ type: 'go', id, quick: true, audio: x }, [x.buffer]); }
    if (sec >= LONGEST) stopMic(true);
  }
}
function early(r) {
  if (r.silent) return; const s = T.settle(r), ok = T.tempoTrust(s.tempo) !== 'none', k = Theory.pickKey(r.keys); early.last = r;
  status('So far: ' + (ok ? 'about ' + Math.round(s.tempo.bpm) + ' beats a minute' : 'no steady beat yet') + ', maybe ' + T.keyName(k.id) + '. ' + (mic.n / mic.ctx.sampleRate < 28 ? 'Keep going to be surer.' : 'Tap Stop when you like.'));
}
function join(m, from = 0) { const x = new Float32Array(m.n - from); let o = 0; for (const p of m.parts) { const a = Math.max(0, from - o); if (a < p.length) x.set(p.subarray(a), o + a - from); o += p.length; } return x; }
function to44(x, sr) { if (sr === SR) return x; const r = sr / SR, n = Math.floor(x.length / r), y = new Float32Array(n); for (let i = 0; i < n; i++) { const p = i * r, k = Math.floor(p), f = p - k; y[i] = x[k] * (1 - f) + (x[k + 1] || 0) * f; } return y; }
function stopMic(use) {
  const m = mic; if (!m) return; mic = null; m.stream.getTracks().forEach(t => t.stop()); const sr = m.ctx.sampleRate; m.ctx.close(); if (m.lock) m.lock.release().catch(() => {});
  if (!use) { set('idle'); return; } if (m.n / sr < 8) { wheel.mode = 'rest'; set('idle'); status(use === 'left' ? 'It stopped listening because you left this page. Start the song first, then come back and tap Listen.' : 'That was too short to be sure of anything. Give it at least 15 seconds.'); return; }
  let x = to44(join(m), sr); analyse(x, null, m.cleaned ? 'mic-cleaned' : 'mic');
}

/* ---------- files ---------- */
async function open(blob, name, kind) {
  stopPlay(); if (mic) stopMic(false); boot(); song = song || null; id++; set('thinking'); $('result').hidden = true; wheel.key = null; wheel.mode = 'rest'; bar(.01, 'Opening the file.');
  const my = id; let x, cut = false;
  try {
    const o = new OfflineAudioContext(1, 1, SR), b = await o.decodeAudioData(await blob.arrayBuffer()); if (my !== id) return;
    const n = Math.min(b.length, FILE_MAX * SR); cut = b.length > n; x = new Float32Array(n); for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) x[i] += d[i] / b.numberOfChannels; }
  } catch (e) { if (my === id) fail('That file could not be opened as sound. Try an MP3, M4A or WAV file.'); return; }
  if (x.length < 6 * SR) { fail('That clip is too short. It needs at least 6 seconds, and 30 is better.'); return; }
  analyse(x, name, kind || 'file', cut);
}
function analyse(x, name, kind, cut) {
  id++; song = { x, name, kind, cut, dur: x.length / SR }; set('thinking'); $('result').hidden = true; wheel.mode = 'rest'; wheel.key = null; bar(.01, model ? 'Finding the beat.' : 'Loading the listening parts, about 7 MB, the first time only.');
  const y = x.slice(); worker.postMessage({ type: 'go', id, audio: y }, [y.buffer]);
}

/* ---------- results ---------- */
function finish(r) {
  if (r.silent) { song = null; fail('It heard almost nothing. Turn the music up and hold the phone closer.'); return; }
  Object.assign(song, { r, ...T.settle(r), key: T.pickKey(r.keys, r.chords, r.notes) }); song.tune = T.tune(r.notes, song.dur, { beat: song.tempo ? 60 / song.tempo.bpm : .5 }); song.factor = 1; song.base = { tempo: song.tempo, beats: song.beats, meter: song.meter };
  set('done'); $('result').hidden = false; view.t = 0; view.src = 'song'; urls.forEach(u => URL.revokeObjectURL(u)); urls.length = 0; made.song = made.heard = null; press('[data-src]', 'src', 'song');
  wheel.key = song.key.id; wheel.mode = 'key'; const w = new Float32Array(12); r.notes.forEach(n => w[n.m % 12] += (n.e - n.s) * n.v); const mx = Math.max(...w) || 1; for (let i = 0; i < 12; i++) wheel.to[i] = Math.sqrt(w[i] / mx);
  const [n, q] = T.keyName(song.key.id).split(' '); $('hubText').innerHTML = `<b>${n}</b><span>${q}</span>`; $('hubText').hidden = false; $('go').hidden = true;
  status({ mic: `Heard ${mmss(song.dur)} of music.`, 'mic-cleaned': `Heard ${mmss(song.dur)} of music. Your phone filtered the sound as if it were a call, so the notes may be worse than usual.`, sample: 'This sample is "Ode to Joy" with a small band. The right answers are 104 beats a minute and G major.', file: (song.name ? song.name + '. ' : '') + (song.cut ? 'Only the first 3 minutes were used.' : '') }[song.kind]);
  if (r.notes.length < song.dur * .5 && T.tempoTrust(song.tempo) !== 'good') status('That did not sound much like music, so treat these as wild guesses.');
  $('again').hidden = false; facts(); layout(); $('result').scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'nearest' });
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function facts() {
  const { tempo: t, key: k, meter } = song, tr = T.tempoTrust(t), sp = T.speller(k.id); song.sp = sp;
  $('bpm').textContent = tr === 'none' ? 'No beat' : Math.round(t.bpm); $('bpmUnit').hidden = $('octave').hidden = $('pulse').hidden = tr === 'none'; $('bpm').parentNode.title = t ? t.bpm.toFixed(1) : '';
  if (tr === 'none') $('tempoSay').textContent = 'It could not find a steady beat to tap along to. Slow, floating music is often like this.';
  else $('tempoSay').textContent = (tr === 'good' ? '' : tr === 'fair' ? 'Fairly sure. ' : 'Not very sure. ') + (t.steady ? `Steady, counted in ${meter === 3 ? 'threes' : 'fours'}.` : `It speeds up and slows down, from about ${Math.round(t.lo)} to ${Math.round(t.hi)}.`) + (song.factor === 1 ? ' Tap along: if it feels twice too fast or slow, change the count.' : '');
  $('halve').disabled = song.factor < 1; $('double').disabled = song.factor > 1; $('halve').hidden = song.factor < 1; $('double').hidden = song.factor > 1; $('halve').textContent = song.factor > 1 ? 'Undo' : 'Count half as fast'; $('double').textContent = song.factor < 1 ? 'Undo' : 'Count twice as fast';
  $('keyName').textContent = T.keyName(k.id); const names = T.scale(k.id).map(n => T.pretty(n.name));
  $('keySay').textContent = `Home note ${names[0]}. The family is ${names.join(' ')}.`;
  const same = T.relative(k.id) === k.second, close = k.trust !== 'good';
  const twin = T.keyName(T.relative(k.id));
  $('keyAlt').textContent = same && close ? `It could also be ${twin}. That uses the same seven notes with a different home note, so the chords and tune still fit.` : close ? `Not certain. The next best guess is ${T.keyName(k.second)}.` : `Probably right. The usual mix-up would be ${twin}, which uses the same seven notes.`;
  /* chords */
  song.line = T.chordLine(song.r.chords, song.beats, song.dur); const sum = {}; song.line.forEach(c => { if (c.id >= 0) sum[c.id] = (sum[c.id] || 0) + c.e - c.s; });
  const top = Object.entries(sum).sort((a, b) => b[1] - a[1]).filter(e => e[1] > song.dur * .03).slice(0, 6); $('chordsBox').hidden = !top.length;
  $('chords').innerHTML = top.map(([c]) => { c = +c; const p = c % 12, tones = [p, p + (c > 11 ? 3 : 4), p + 7], base = p > 6 ? 0 : 0; return `<figure><figcaption>${T.chordName(c, sp)} <small>${tones.map(x => third(c, x - p)).join(' ')}</small></figcaption>${keys(tones)}</figure>`; }).join('');
  /* bars */
  song.bars = tr === 'none' ? [] : T.bars(song.beats, song.dur); $('barsBox').hidden = song.bars.length < 2;
  $('bars').innerHTML = song.bars.map(b => { const cs = song.line.filter(c => Math.min(c.e, b.e) - Math.max(c.s, b.s) > (b.e - b.s) * .2 && c.id >= 0).map(c => T.chordName(c.id, sp)), ns = song.tune.filter(n => n.s >= b.s - .06 && n.s < b.e - .06).map(n => T.noteName(n.m, sp)); return `<li><button type="button" data-t="${b.s}"><i>${b.no}</i><b>${[...new Set(cs)].join(' ') || '–'}</b><span>${ns.join(' ') || '–'}</span></button></li>`; }).join('');
}
/* chord tones keep their own letters: root, third, fifth */
function third(c, step) { const r = song.sp(c % 12), l = 'CDEFGAB', i = l.indexOf(r[0]), k = step === 0 ? 0 : step === 7 ? 4 : 2, L = l[(i + k) % 7], nat = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[L], d = ((c % 12 + step - nat) % 12 + 18) % 12 - 6; return L + (d > 0 ? '♯'.repeat(d) : '♭'.repeat(-d)); }
function keys(on) { const W = 11, H = 44, wh = [0, 2, 4, 5, 7, 9, 11], s = new Set(on); let a = '', b = ''; for (let i = 0; i < 11; i++) { const m = 12 * Math.floor(i / 7) + wh[i % 7]; a += `<rect x="${i * W}" y="0" width="${W - 1}" height="${H}" rx="1.5" fill="${s.has(m) ? C.home : C.ink}"/>`; if (![2, 6].includes(i % 7) && i < 10) b += `<rect x="${i * W + 7.2}" y="0" width="6.8" height="27" rx="1.2" fill="${s.has(m + 1) ? C.home : '#2a1c12'}"${s.has(m + 1) ? ' stroke="#241811" stroke-width=".8"' : ''}/>`; } return `<svg viewBox="0 0 ${11 * W} ${H}" aria-hidden="true">${a}${b}</svg>`; }
function count(k) { const b = song.base; song.factor = k; if (k === 1) Object.assign(song, b); else { song.beats = T.recount(b.beats, k, b.meter); song.tempo = T.scaleTempo(b.tempo, k); } facts(); layout(); }

/* ---------- player: notes fall onto a piano ---------- */
const au = $('audio'), view = { t: 0, set: 'tune', src: 'song', lo: 48, hi: 84, drag: null }, made = { song: null, heard: null }, urls = [];
function wav(x) { const n = x.length, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), s = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, SR, true); v.setUint32(28, SR * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, n * 2, true); const q = new Int16Array(b, 44); let m = 1e-4; for (let i = 0; i < n; i++) { const a = Math.abs(x[i]); if (a > m) m = a; } const g = .89 / m; for (let i = 0; i < n; i++) q[i] = x[i] * g * 32767; const u = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); urls.push(u); return u; }
/* a soft electric-piano tone for each note it heard */
function render(notes) { const n = Math.ceil(song.dur * SR), y = new Float32Array(n + SR), TB = 4096, tab = new Float32Array(TB + 1); for (let i = 0; i <= TB; i++) { const a = 2 * Math.PI * i / TB; tab[i] = Math.sin(a) + .35 * Math.sin(2 * a) + .16 * Math.sin(3 * a) + .06 * Math.sin(4 * a); }
  for (const q of notes) { const f = 440 * 2 ** ((q.m - 69) / 12), a = Math.floor(q.s * SR), L = Math.max(.12, q.e - q.s), len = Math.min(n + SR - a, Math.floor((L + .12) * SR)), g = .25 * (.35 + q.v) * Math.min(1.4, (72 / Math.max(40, q.m)) ** .9), dk = Math.exp(-1 / (SR * (1.6 - Math.min(1.1, q.m / 100)))); let ph = 0, e = 1; const st = f * TB / SR; for (let i = 0; i < len; i++) { let k = Math.min(1, i / 220); const r = len - i; if (r < 5292) k *= r / 5292; const p = ph | 0; y[a + i] += (tab[p] + (tab[p + 1] - tab[p]) * (ph - p)) * e * k * g; e *= dk; ph += st; if (ph >= TB) ph -= TB; } }
  return y.subarray(0, n); }
const source = () => view.src === 'song' ? made.song || (made.song = wav(song.x)) : (made.heard || (made.heard = {}))[view.set] || (made.heard[view.set] = wav(render(view.set === 'tune' ? song.tune : song.r.notes)));
function ready() { const u = source(); if (au.src !== u) { const go = !au.paused; au.src = u; const at = view.t; au.addEventListener('loadedmetadata', () => { au.currentTime = at; }, { once: true }); if (go) au.play().catch(() => {}); } au.preservesPitch = true; au.playbackRate = $('slow').getAttribute('aria-pressed') === 'true' ? .5 : 1; }
function icon() { const p = !au.paused; $('playBtn').setAttribute('aria-label', p ? 'Pause' : 'Play'); $('playBtn').querySelector('path').setAttribute('d', p ? 'M7 5h3.6v14H7zM13.4 5H17v14h-3.6z' : 'M7 4.5v15l13-7.5z'); }
function stopPlay() { au.pause(); }
function seek(t) { view.t = Math.max(0, Math.min(song.dur - .05, t)); if (au.src && au.readyState) au.currentTime = view.t; }
const press = (sel, k, v) => document.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', b.dataset[k] === v));
const white = m => ![1, 3, 6, 8, 10].includes(m % 12);
function layout() { /* the stretch of piano that holds nearly every note */
  if (!song || !song.r) return; const ns = view.set === 'tune' ? song.tune : song.r.notes, p = ns.map(n => n.m).sort((a, b) => a - b); let lo = p[Math.floor(p.length * .02)] ?? 55, hi = p[Math.floor(p.length * .98)] ?? 79; if (view.set === 'tune') { lo = p[0] ?? lo; hi = p[p.length - 1] ?? hi; }
  while (hi - lo < 23) { lo--; hi++; } lo = Math.max(21, lo); hi = Math.min(108, hi); while (![0, 5].includes(lo % 12) && lo > 21) lo--; while (![4, 11].includes(hi % 12) && hi < 108) hi++; view.lo = lo; view.hi = hi; $('roll').setAttribute('aria-valuemax', Math.round(song.dur));
}
function drawRoll() {
  const c = $('roll'), d = Math.min(2.5, devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight; if (!W || !song || !song.r) return; if (c.width !== Math.round(W * d) || c.height !== Math.round(H * d)) { c.width = Math.round(W * d); c.height = Math.round(H * d); }
  const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  const { lo, hi } = view, wn = []; for (let m = lo; m <= hi; m++) if (white(m)) wn.push(m); const ww = W / wn.length, bw = ww * .62, X = {}; wn.forEach((m, i) => X[m] = [i * ww, ww]); for (let m = lo; m <= hi; m++) if (!white(m)) X[m] = [(X[m - 1] ? X[m - 1][0] + ww : 0) - bw / 2, bw];
  const kh = Math.min(92, Math.max(58, ww * 4.2)), y0 = H - kh, see = view.set === 'tune' ? 4.5 : 3.6, t = view.t, Y = q => y0 - (q - t) / see * y0, top = t + see;
  g.lineWidth = 1; for (const b of song.beats) { if (b.t < t - .05 || b.t > top) continue; const y = Math.round(Y(b.t)) + .5; g.strokeStyle = b.n === 1 ? '#6b5138' : '#3a2819'; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  const ns = view.set === 'tune' ? song.tune : song.r.notes, now = new Map(), fam = new Set(T.scale(song.key.id).map(n => n.pc)), fs = Math.min(15, Math.max(11, ww * .62)); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  for (const n of ns) { if (n.e < t || n.s > top) { continue; } const x = X[n.m]; if (!x) continue; const a = Math.max(-8, Y(n.e)), b = Math.min(y0, Y(n.s)), h = Math.max(4, b - a - 2); if (n.s <= t) now.set(n.m, 1); g.globalAlpha = view.set === 'tune' ? 1 : .45 + .55 * Math.min(1, n.v * 1.4); g.fillStyle = n.m % 12 === song.key.id % 12 ? C.home : fam.has(n.m % 12) ? C.accent : '#c9a3d6'; g.beginPath(); g.roundRect(x[0] + 1, a, x[1] - 2, h, Math.min(5, x[1] / 3)); g.fill(); g.globalAlpha = 1;
    if (view.set === 'tune' && h > fs + 3) { g.fillStyle = '#1b110b'; g.font = `650 ${fs}px Inter, system-ui, sans-serif`; const nm = song.sp(n.m % 12); if (g.measureText(nm).width < x[1] - 1) g.fillText(nm, x[0] + x[1] / 2, b - 6); } }
  g.textAlign = 'left'; g.font = '650 17px Inter, system-ui, sans-serif'; let lastY = 1e9;
  for (const k of song.line) { if (k.id < 0 || k.e < t || k.s > top) continue; const y = Math.min(y0 - 8, Y(k.s) - 6); if (y < 14 || lastY - y < 18) continue; lastY = y; const s = T.chordName(k.id, song.sp), w = g.measureText(s).width; g.globalAlpha = .82; g.fillStyle = C.bg; g.fillRect(4, y - 16, w + 10, 21); g.globalAlpha = 1; g.fillStyle = C.ink; g.fillText(s, 9, y); }
  for (const m of wn) { const [x, w] = X[m]; g.fillStyle = now.has(m) ? C.home : C.ink; g.beginPath(); g.roundRect(x + .5, y0, w - 1, kh - 1, [0, 0, 4, 4]); g.fill(); if (m % 12 === 0 || ww > 21) { g.fillStyle = '#5b432e'; g.textAlign = 'center'; g.font = `600 ${Math.min(13, Math.max(10, ww * .5))}px Inter, system-ui, sans-serif`; g.fillText(m % 12 === 0 ? 'C' + (m / 12 - 1) : song.sp(m % 12), x + w / 2, H - 8); } }
  for (let m = lo; m <= hi; m++) if (!white(m)) { const [x, w] = X[m]; g.fillStyle = now.has(m) ? C.home : '#2a1c12'; g.beginPath(); g.roundRect(x, y0, w, kh * .6, [0, 0, 3, 3]); g.fill(); }
  g.fillStyle = C.home; g.fillRect(0, y0 - 2, W, 2);
}
let lastBar = -1;
function frame(now) {
  requestAnimationFrame(frame); if (document.hidden) return; if (mic) hear(now); drawWheel(now); if (!song || !song.r || $('result').hidden) return;
  if (!au.paused && !view.drag) view.t = au.currentTime; drawRoll(); const s = mmss(view.t); if ($('clock').textContent !== s) { $('clock').textContent = s; $('roll').setAttribute('aria-valuenow', Math.round(view.t)); $('roll').setAttribute('aria-valuetext', s); }
  /* the dot beats in time: with the music while it plays, on its own otherwise */
  const t = song.tempo; if (t) { let ph; if (!au.paused) { let b = 0; for (const q of song.beats) if (q.t <= view.t + .02) b = q.t; ph = (view.t - b) * t.bpm / 60; } else ph = now / 1000 * t.bpm / 60 % 1; $('pulse').style.opacity = .22 + .78 * Math.max(0, 1 - ph * 2.4); $('pulse').style.transform = reduced.matches ? '' : `scale(${1 + .5 * Math.max(0, 1 - ph * 3)})`; }
  const i = song.bars.findIndex(b => view.t >= b.s && view.t < b.e); if (i !== lastBar) { const L = $('bars').children; if (L[lastBar]) L[lastBar].firstChild.removeAttribute('aria-current'); if (L[i]) L[i].firstChild.setAttribute('aria-current', 'true'); lastBar = i; }
}

/* ---------- controls ---------- */
const start = () => { $('go').hidden = false; $('hubText').textContent = ''; if (state === 'listening') stopMic(true); else if (state !== 'thinking') listen(); };
$('go').onclick = start; $('again').onclick = () => { $('again').hidden = true; $('ear').scrollIntoView({ block: 'center' }); start(); };
for (const f of ['file', 'rec']) $(f).onchange = e => { const b = e.target.files[0]; e.target.value = ''; if (b) open(b, f === 'file' ? b.name : ''); };
addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => { e.preventDefault(); const b = e.dataTransfer.files[0]; if (b && state !== 'thinking') open(b, b.name); });
$('demo').onclick = async () => { boot(); id++; set('thinking'); bar(.01, 'Opening the sample.'); try { const r = await fetch('sample.mp3'); if (!r.ok) throw 0; open(await r.blob(), '', 'sample'); } catch (e) { fail('The sample could not be loaded. Check your connection.'); } };
$('halve').onclick = () => count(song.factor > 1 ? 1 : .5); $('double').onclick = () => count(song.factor < 1 ? 1 : 2);
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { view.set = b.dataset.view; press('[data-view]', 'view', view.set); layout(); if (view.src === 'heard') ready(); });
document.querySelectorAll('[data-src]').forEach(b => b.onclick = () => { view.src = b.dataset.src; press('[data-src]', 'src', view.src); ready(); });
$('slow').onclick = () => { $('slow').setAttribute('aria-pressed', $('slow').getAttribute('aria-pressed') !== 'true'); if (au.src) ready(); };
$('playBtn').onclick = () => { if (!au.paused) return au.pause(); if (view.t > song.dur - .3) view.t = 0; ready(); au.play().catch(() => status('Your browser would not play the sound. Tap play again.')); };
au.onplay = au.onpause = icon; au.onended = () => { icon(); };
$('bars').onclick = e => { const b = e.target.closest('button'); if (b) { seek(+b.dataset.t); $('roll').scrollIntoView({ block: 'center', behavior: reduced.matches ? 'auto' : 'smooth' }); } };
const roll = $('roll');
roll.onpointerdown = e => { if (!song) return; view.drag = { y: e.clientY, x: e.clientX, t: view.t, on: e.pointerType === 'mouse' }; if (e.pointerType === 'mouse') roll.setPointerCapture(e.pointerId); };
roll.onpointermove = e => { const q = view.drag; if (!q) return; if (!q.on && Math.abs(e.clientX - q.x) > 8) { q.on = true; q.side = true; roll.setPointerCapture(e.pointerId); } if (q.on) seek(q.t + (q.side ? (q.x - e.clientX) / 40 : (e.clientY - q.y) / 70)); };
roll.onpointerup = roll.onpointercancel = () => { view.drag = null; };
roll.onkeydown = e => { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]; if (k) { seek(view.t + k); e.preventDefault(); } if (e.key === ' ') { $('playBtn').click(); e.preventDefault(); } };
document.addEventListener('visibilitychange', () => { if (document.hidden && mic) stopMic('left'); });
set('idle'); requestAnimationFrame(frame);
}
