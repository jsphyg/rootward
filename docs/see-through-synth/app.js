{
const $ = id => document.getElementById(id);
const INK = '#3b0a1c', SOFT = '#8a5264', RED = '#c2184f', PALE = '#f3bccb', BLUE = '#0a6fae';
const FONT = 'Lexend, system-ui, sans-serif';
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('sts-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('sts-' + k, JSON.stringify(v)); } catch { } } };

const S = { ...PLAIN };
let vol = .7, tab = 0, oct = 0, hold = false, riff = false, lesson = -1, solved = false, dirty = true, synth = null, ctx = null, lastNote = 60, lastOn = -9;
let done = new Set(store.get('done', [])), mine = store.get('mine', []), L = null, mystery = 0, tip = '';
const past = [];

const hzText = f => f < 1000 ? Math.round(f / 10) * 10 + ' Hz' : (f / 1000).toFixed(1) + ' kHz', sec = s => s < .1 ? Math.round(s * 1000) + ' ms' : s.toFixed(s < 1 ? 2 : 1) + ' s', pc = v => Math.round(v * 100) + '%';
const KNOB = {
  thick: ['Thickness', v => v ? MAP.thick(v).toFixed(0) + ' cents' : 'off'], bright: ['Brightness', v => hzText(MAP.bright(v))], edge: ['Edge', pc], kick: ['Kick', pc],
  attack: ['Fade in', v => sec(MAP.attack(v))], decay: ['Settle', v => sec(MAP.decay(v))], sustain: ['Hold level', pc], release: ['Fade out', v => sec(MAP.release(v))],
  rate: ['Speed', v => MAP.rate(v).toFixed(1) + ' a sec'], depth: ['Depth', pc], gap: ['Gap', v => sec(MAP.gap(v))], repeats: ['Repeats', pc], mix: ['Amount', pc], vol: ['Loudness', pc]
};
const icon = d => `<svg viewBox="0 0 26 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`;
const SHAPES = [['sine', 'Smooth', icon('M1 8C4 -1 9 -1 13 8S22 17 25 8')], ['triangle', 'Triangle', icon('M1 8L7 2L19 14L25 8')], ['sawtooth', 'Saw', icon('M1 8L12 2V14L25 7')], ['square', 'Square', icon('M1 13V3H13V13H25V3')]];
const TARGETS = [['pitch', 'Pitch'], ['bright', 'Brightness'], ['volume', 'Volume']];
const TABS = [
  { n: 'Wave', k: ['thick'], say: '<b>Wave:</b> the raw sound before anything touches it. The bars are the pure tones hidden inside. Synth makers call this the oscillator.' },
  { n: 'Filter', k: ['bright', 'edge', 'kick'], say: '<b>Filter:</b> removes the high tones above the curve. The real names are cutoff (Brightness), resonance (Edge) and envelope amount (Kick).' },
  { n: 'Volume', k: ['attack', 'decay', 'sustain', 'release'], say: '<b>Volume:</b> how each note starts, settles and ends. The real names are attack, decay, sustain and release, or ADSR.' },
  { n: 'Wobble', k: ['rate', 'depth'], say: '<b>Wobble:</b> a slow wave that turns another knob for you. The real name is an LFO, a low frequency oscillator.' },
  { n: 'Echo', k: ['gap', 'repeats', 'mix'], say: '<b>Echo:</b> plays copies of your note, each a bit quieter. The real name is delay.' },
  { n: 'Out', k: ['vol'], say: '<b>Out:</b> the finished sound, measured as it leaves the synth. Play two keys and watch the waves pile up.' }
];

/* ---------- sound on ---------- */
function wake() {
  if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) { tip = 'This browser can’t make sound. Try Chrome.'; say(); return false; } ctx = new A({ latencyHint: 'interactive' }); synth = new Synth(ctx, S); setVol(); }
  if (ctx.state !== 'running') ctx.resume().catch(() => { });
  return true;
}
const setVol = () => synth && synth.master.gain.setTargetAtTime(vol ** 1.5 * 1.15, ctx.currentTime, .02);
const now = () => ctx ? ctx.currentTime : 0;
function noteOn(id, n, byRiff, t) {
  if (!wake()) return; synth.on(id, n, S, t); if (!byRiff) lastNote = n;
  lastOn = t ?? now(); dirty = true;
  if (L) { if (!byRiff) L.heard.add(n); L.played++; L.shapes.add(S.shape); }
}
const noteOff = (id, t) => synth && synth.off(id, t);

/* ---------- changing knobs ---------- */
const remember = () => { past.push({ ...S }); if (past.length > 80) past.shift(); $('bUndo').disabled = false; };
function set(k, v) {
  if (k === 'vol') { vol = v; setVol(); } else { S[k] = v; if (L) { L.played = 0; if (sounding() && k === 'shape') L.shapes.add(v); } if (synth) synth.apply(); }
  dirty = true; keep();
}
function load(P) { Object.assign(S, PLAIN, P); if (synth) synth.apply(); if (L) L.played = 0; dirty = true; panel(); keep(); }
let keepT; const keep = () => { clearTimeout(keepT); keepT = setTimeout(() => store.set('now', { S, vol, tab, oct, lesson }), 400); };
const sounding = () => !!synth && synth.voices.size > 0;
$('bUndo').onclick = () => { const p = past.pop(); if (p) load(p); $('bUndo').disabled = !past.length; };

/* ---------- knobs ---------- */
const val = k => k === 'vol' ? vol : S[k], arc = v => { const a = (-135 + 270 * v) * Math.PI / 180, x = 32 + 26 * Math.sin(a), y = 32 - 26 * Math.cos(a); return `M13.6 50.4A26 26 0 ${v > 2 / 3 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}`; };
function knob(k) {
  const el = document.createElement('div'); el.className = 'knob'; el.id = 'k-' + k; el.tabIndex = 0; el.setAttribute('role', 'slider'); el.setAttribute('aria-label', KNOB[k][0]); el.setAttribute('aria-valuemin', 0); el.setAttribute('aria-valuemax', 100);
  el.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="${arc(1)}" fill="none" stroke="#7a1034" stroke-width="7" stroke-linecap="round"/><path class="v" fill="none" stroke="#ffd447" stroke-width="7" stroke-linecap="round"/><circle cx="32" cy="32" r="19" fill="#fff0f2"/><circle cx="32" cy="32" r="19" fill="none" stroke="#e3aebd" stroke-width="2"/><line class="p" x1="32" y1="28" x2="32" y2="16" stroke="#3b0a1c" stroke-width="4" stroke-linecap="round"/></svg><b>${KNOB[k][0]}</b><small></small>`;
  const show = () => { const v = val(k); el.querySelector('.v').setAttribute('d', arc(Math.max(.001, v))); el.querySelector('.p').setAttribute('transform', `rotate(${-135 + 270 * v} 32 32)`); const s = KNOB[k][1](v); el.lastChild.textContent = s; el.setAttribute('aria-valuenow', Math.round(v * 100)); el.setAttribute('aria-valuetext', s); };
  const put = v => { set(k, clamp(v, 0, 1)); show(); };
  let d = null, tapped = 0;
  el.onpointerdown = e => { if (e.button) return; el.setPointerCapture(e.pointerId); d = { id: e.pointerId, x: e.clientX, y: e.clientY, v: val(k), moved: false }; };
  el.onpointermove = e => { if (!d || e.pointerId !== d.id) return; const m = (e.clientX - d.x) - (e.clientY - d.y); if (!d.moved && Math.abs(m) < 4) return; if (!d.moved) { d.moved = true; if (k !== 'vol') remember(); } put(d.v + m / 170); };
  el.onpointerup = el.onpointercancel = e => { if (!d || e.pointerId !== d.id) return; if (!d.moved && e.type === 'pointerup') { if (e.timeStamp - tapped < 350) { if (k !== 'vol') remember(); put(k === 'vol' ? .7 : PLAIN[k]); } tapped = e.timeStamp; } d = null; };
  let keyT = 0;
  el.onkeydown = e => { const st = { ArrowUp: .02, ArrowRight: .02, ArrowDown: -.02, ArrowLeft: -.02, PageUp: .1, PageDown: -.1, Home: -9, End: 9 }[e.key]; if (!st) return; e.preventDefault(); if (e.timeStamp - keyT > 800 && k !== 'vol') remember(); keyT = e.timeStamp; put(val(k) + st); };
  el.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); // a quick flick would otherwise make Chrome ignore the next tap
  show(); return el;
}
function seg(cls, list, k, label) {
  const g = document.createElement('div'); g.className = 'seg ' + cls; g.setAttribute('role', 'group'); g.setAttribute('aria-label', label);
  for (const [v, n, ic = ''] of list) { const b = document.createElement('button'); b.id = k + '-' + v; b.innerHTML = ic + n; b.setAttribute('aria-pressed', S[k] === v); b.onclick = () => { if (S[k] === v) return; remember(); set(k, v); for (const x of g.children) x.setAttribute('aria-pressed', x === b); }; g.append(b); }
  return g;
}
function panel() {
  const box = $('knobs'); box.textContent = '';
  if (tab === 0) box.append(seg('shapes', SHAPES, 'shape', 'Wave shape'));
  if (tab === 3) box.append(seg('targets', TARGETS, 'target', 'What the wobble moves'));
  for (const k of TABS[tab].k) box.append(knob(k));
}

/* ---------- tabs ---------- */
const minis = [];
TABS.forEach((t, i) => { const b = document.createElement('button'); b.id = 'tab-' + t.n.toLowerCase(); b.setAttribute('role', 'tab'); b.innerHTML = '<canvas aria-hidden="true"></canvas>' + t.n; b.onclick = () => go(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go((tab + d + 6) % 6); $('tabs').children[tab].focus(); } }; $('tabs').append(b); minis.push(b.firstChild); });
function go(i) { tab = i; [...$('tabs').children].forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; }); tip = ''; panel(); say(); dirty = true; keep(); }

/* ---------- words and lessons ---------- */
function say() {
  const el = $('say'), X = LESSONS[lesson]; el.textContent = '';
  const p = document.createElement('p'), box = document.createElement('div'); el.append(p);
  const btn = (n, f, main) => { const b = document.createElement('button'); b.textContent = n; if (main) b.className = 'main'; b.onclick = f; box.append(b); };
  if (tip) { p.textContent = tip; if (X?.game) { btn('Hear it', demo); btn('Check', check, true); el.append(box); } return; }
  if (!X) { p.innerHTML = TABS[tab].say; return; }
  if (solved) {
    p.innerHTML = `<b>Got it.</b> ${X.why}${X.mini ? ` On a Minimoog: <b>${X.mini}</b>.` : ''}`;
    if (X.game) btn('Another', () => begin(lesson), true); else btn('Next', () => begin(lesson + 1), true);
    if (X.game) btn('Finish', () => { lesson = -1; L = null; say(); keep(); });
  } else {
    p.innerHTML = `<b>${lesson + 1}. ${X.t}.</b> <span class="do">${X.ask}</span>${tab !== X.tab && !X.game ? ` It’s in <b>${TABS[X.tab].n}</b>.` : ''}`;
    if (X.game) { btn('Hear it', demo); btn('Check', check, true); }
  }
  if (box.childElementCount) el.append(box);
}
function begin(i) {
  const X = LESSONS[i]; stopAll(); lesson = i; solved = false; tip = '';
  L = { S, heard: new Set(), shapes: new Set(), targets: new Set(), played: 0, since: 0, longest: 0, sweep: 0, lo: 1, hi: 0, bars: 99 };
  remember(); load({ ...X.set }); oct = X.oct || 0; keys();
  if (X.game) { const o = mystery; while (mystery === o) mystery = Math.floor(Math.random() * MYSTERIES.length); }
  go(X.tab); closeSheets();
}
function watch() { // has the lesson been done?
  if (!L || solved || lesson < 0) return;
  const on = sounding(), t = now();
  L.since = L.played || (on ? 1 : 0); L.longest = 0; if (on) for (const v of synth.voices.values()) L.longest = Math.max(L.longest, t - v.t0);
  if (on && S.edge > .5) { L.lo = Math.min(L.lo, S.bright); L.hi = Math.max(L.hi, S.bright); L.sweep = L.hi - L.lo; }
  if (on && S.depth > .1) L.targets.add(S.target);
  L.bars = barsLeft(picture(S, midiHz(lastNote), { cut: MAP.bright(S.bright), w: 2 }));
  if (LESSONS[lesson].ok(L)) win();
}
function win() { solved = true; tip = ''; done.add(lesson); store.set('done', [...done]); say(); }
function demo() { if (!wake()) return; stopAll(); const t = now() + .08, M = MYSTERIES[mystery], len = MAP.attack(M.attack) > .3 ? 1.1 : .45; [48, 55, 60, 48].forEach((n, i) => { const id = 'demo' + Math.random(); synth.on(id, n, M, t + i * len * 1.15); synth.off(id, t + i * len * 1.15 + len); }); tip = 'That’s the mystery sound: C, G, high C, C. Now build it and play the same notes.'; lastOn = t; dirty = true; say(); }
function check() { const w = compare(S, MYSTERIES[mystery]); if (!w.length) return win(); tip = (w.length === 1 ? 'Very close: ' : w.length === 2 ? 'Getting there: ' : 'Not yet: ') + w.slice(0, 2).join(', and ') + '.'; say(); }

/* ---------- piano ---------- */
let whites = 8, held = new Map(), latched = new Map();
const WH = [0, 2, 4, 5, 7, 9, 11], base = () => 48 + 12 * (oct + (whites > 14 ? 0 : 1));
function keys() {
  const box = $('keys'), w = box.clientWidth; whites = w < 640 ? 8 : w < 1000 ? 15 : 22; box.textContent = '';
  const add = (n, x, wd, bk) => { const k = document.createElement('i'); k.dataset.n = n; k.style.cssText = `left:${x}%;width:${wd}%`; if (bk) k.className = 'bk'; else k.textContent = 'CDEFGAB'[WH.indexOf(n % 12)] + (n % 12 ? '' : n / 12 - 1); box.append(k); };
  const u = 100 / whites;
  for (let i = 0; i < whites; i++) { const n = base() + 12 * Math.floor(i / 7) + WH[i % 7]; add(n, i * u, u); if (i < whites - 1 && ![2, 6].includes(i % 7)) add(n + 1, (i + 1) * u - u * .31, u * .62, true); }
  $('oct').textContent = 'C' + (base() / 12 - 1); $('bDown').disabled = base() <= 24; $('bUp').disabled = base() >= 72; light();
}
function light() { const on = new Set([...held.values(), ...latched.keys()]); for (const k of $('keys').children) k.classList.toggle('on', on.has(+k.dataset.n)); }
function hit(e) {
  const r = $('keys').getBoundingClientRect(), x = (e.clientX - r.left) / r.width * whites, y = (e.clientY - r.top) / r.height; if (x < 0 || x >= whites || y < -.15 || y > 1.2) return null;
  const i = Math.floor(x), at = j => base() + 12 * Math.floor(j / 7) + WH[((j % 7) + 7) % 7];
  if (y < .6) { const f = x - i; if (f > .69 && i < whites - 1 && ![2, 6].includes(i % 7)) return at(i) + 1; if (f < .31 && i > 0 && ![0, 3].includes(i % 7)) return at(i) - 1; }
  return at(i);
}
function press(id, n) {
  if (hold) { if (latched.has(n)) { noteOff('h' + n); latched.delete(n); } else { noteOn('h' + n, n); latched.set(n, 1); } }
  else { if (held.has(id)) noteOff(id); held.set(id, n); noteOn(id, n); }
  light();
}
$('keys').addEventListener('touchstart', e => e.preventDefault(), { passive: false });
const lift = id => { if (held.has(id)) { held.delete(id); noteOff(id); light(); } };
$('keys').onpointerdown = e => { if (e.button) return; e.preventDefault(); try { $('keys').setPointerCapture(e.pointerId); } catch { } const n = hit(e); if (n != null) press('p' + e.pointerId, n); };
$('keys').onpointermove = e => { const id = 'p' + e.pointerId; if (hold || !held.has(id)) return; const n = hit(e); if (n != null && n !== held.get(id)) press(id, n); };
for (const x of ['pointerup', 'pointercancel']) addEventListener(x, e => { lift('p' + e.pointerId); if (ctx && ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => { }); });
// Browsers send no click for a second finger, so a button tapped while a key is held needs this.
addEventListener('pointerdown', e => { if (e.isPrimary || e.pointerType !== 'touch') return; const b = e.target.closest?.('button'); if (b && !b.disabled) b.click(); });
const PC = ['KeyA', 'KeyW', 'KeyS', 'KeyE', 'KeyD', 'KeyF', 'KeyT', 'KeyG', 'KeyY', 'KeyH', 'KeyU', 'KeyJ', 'KeyK'];
addEventListener('keydown', e => { if (e.key === 'Escape') return closeSheets(); if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'INPUT' || !$('shade').hidden) return; const i = PC.indexOf(e.code); if (i >= 0) press(e.code, base() + (whites > 14 ? 12 : 0) + i); });
addEventListener('keyup', e => lift(e.code));
$('bDown').onclick = () => { oct--; keys(); keep(); }; $('bUp').onclick = () => { oct++; keys(); keep(); };
$('bHold').onclick = () => { hold = !hold; if (!hold) { for (const n of latched.keys()) noteOff('h' + n); latched.clear(); light(); } $('bHold').setAttribute('aria-pressed', hold); if (hold && !L) { tip = 'Hold is on. Tap a key to start it and tap it again to stop, so your hands are free for the knobs.'; say(); } else if (!L) { tip = ''; say(); } };

/* ---------- play for me: a little tune, so one hand can turn knobs ---------- */
const TUNE = [0, 7, 12, 16, 19, 16, 12, 7, -3, 4, 9, 12, 16, 12, 9, 4, -7, 0, 5, 9, 12, 9, 5, 0, -5, 2, 7, 11, 14, 11, 7, 2], STEP = .28;
let rT = 0, rI = 0, rTimer = 0;
function tick() { if (!riff) return; while (rT < now() + .12) { const n = base() + TUNE[rI % TUNE.length], id = 'r' + rI++; noteOn(id, n, true, rT); noteOff(id, rT + STEP * .85); rT += STEP; } }
function setRiff(on) { if (on && !wake()) return; riff = on; $('bRiff').setAttribute('aria-pressed', on); $('bRiff').textContent = on ? 'Stop playing' : 'Play for me'; clearInterval(rTimer); if (on) { rT = now() + .06; rI = 0; rTimer = setInterval(tick, 30); } }
$('bRiff').onclick = () => setRiff(!riff);
function stopAll() { setRiff(false); held.clear(); latched.clear(); if (synth) synth.allOff(); light(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) { stopAll(); if (ctx) ctx.suspend().catch(() => { }); } else if (ctx) ctx.resume().catch(() => { }); });
addEventListener('blur', () => { for (const id of [...held.keys()]) lift(id); });

/* ---------- sheets ---------- */
let from = null;
function closeSheets() { for (const s of document.querySelectorAll('.sheet')) s.hidden = true; $('shade').hidden = true; $('app').inert = false; if (from) from.focus({ preventScroll: true }); from = null; }
function open(id, b) { from = b; $(id).hidden = false; $('shade').hidden = false; $('app').inert = true; $(id).querySelector('button')?.focus({ preventScroll: true }); }
$('shade').onclick = () => closeSheets();
$('goLearn').onclick = () => { wake(); let i = 0; while (done.has(i) && i < 11) i++; begin(i); };
$('goPlay').onclick = () => { wake(); lesson = -1; L = null; closeSheets(); say(); };
function soundSheet() {
  const s = $('sounds'); s.innerHTML = '<h2>Sounds</h2><p>Load one, then look through the stages to see how it’s made.</p><div class="grid"></div><h3>My sounds</h3><div id="mineBox"></div><div class="row"><input id="saveName" maxlength="30" placeholder="Name this sound" aria-label="Name this sound"><button id="saveIt">Save</button></div><p id="saveNote" style="margin:8px 0 0;font-size:14px">Saved in this browser only.</p><div class="row"><button id="closeS">Close</button></div>';
  const pick = P => { remember(); load(P); closeSheets(); };
  for (const [n, d, P] of SOUNDS) { const b = document.createElement('button'); b.innerHTML = `${n}<small>${d}</small>`; b.onclick = () => pick(P); s.querySelector('.grid').append(b); }
  const list = () => { const m = $('mineBox'); m.textContent = mine.length ? '' : 'None yet.'; mine.forEach((x, i) => { const r = document.createElement('div'); r.className = 'mine'; const a = document.createElement('button'), d = document.createElement('button'); a.textContent = x.n; a.onclick = () => pick(x.P); d.textContent = 'Delete'; d.setAttribute('aria-label', 'Delete ' + x.n); d.onclick = () => { mine.splice(i, 1); store.set('mine', mine); list(); }; r.append(a, d); m.append(r); }); };
  list(); $('closeS').onclick = closeSheets;
  $('saveIt').onclick = () => { const n = $('saveName').value.trim() || 'Sound ' + (mine.length + 1); mine.push({ n, P: { ...S } }); store.set('mine', mine); $('saveName').value = ''; list(); };
}
$('bSounds').onclick = e => { soundSheet(); open('sounds', e.currentTarget); };
$('bLessons').onclick = e => {
  const s = $('lessons'); s.innerHTML = '<h2>Twelve short lessons</h2><p>Each one asks you to do one thing, then tells you why it worked. Starting one resets the knobs, and Undo brings your sound back.</p><ol></ol><div class="row"><button id="noLesson">Just play</button><button id="closeL">Close</button></div>';
  LESSONS.forEach((x, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.innerHTML = `<span>${i + 1}</span>${x.t}${done.has(i) ? '<em>Done</em>' : ''}`; b.onclick = () => { wake(); begin(i); }; li.append(b); s.querySelector('ol').append(li); });
  homeLink(s); $('noLesson').onclick = () => { lesson = -1; L = null; tip = ''; closeSheets(); say(); keep(); }; $('closeL').onclick = closeSheets; open('lessons', e.currentTarget);
};

const home = document.documentElement.dataset.home; // set only on the Atlas copy
function homeLink(sheet) { if (!home) return; const l = document.createElement('a'); l.className = 'home'; l.href = home; l.textContent = 'Atlas home'; sheet.append(l); }
homeLink($('start'));

/* ---------- pictures ---------- */
const cv = $('cv'), buf = new Float32Array(4096), dpr = () => Math.min(2, devicePixelRatio || 1);
function fit(c) { const w = c.clientWidth, h = c.clientHeight, d = dpr(); if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); x.lineJoin = x.lineCap = 'round'; return [x, w, h]; }
const line = (x, pts, c, lw) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.strokeStyle = c; x.lineWidth = lw; x.stroke(); };
const text = (x, s, X, Y, c = SOFT, al = 'left', size = 13, wt = 500) => { x.font = `${wt} ${size}px ${FONT}`; x.fillStyle = c; x.textAlign = al; x.fillText(s, X, Y); };
const voice = () => { const v = synth?.last; return v && now() < v.env.end && now() >= v.t0 ? v : null; };
const lx = (f, x0, w) => x0 + w * Math.log2(f / 50) / Math.log2(18000 / 50), dB = v => clamp(1 + 20 * Math.log10(v + 1e-9) / 48, 0, 1.35);
function state() { // everything the pictures need to know about this instant
  const t = now(), v = voice(), n = v ? v.note : lastNote, P = v ? v.P : S, lf = synth ? synth.lfoAt(t) : 0, live = !!v;
  const cents = live && S.target === 'pitch' ? lf * S.depth ** 2 * 300 : 0, push = live ? MAP.kick(P.kick) * v.env.at(t) + (S.target === 'bright' ? lf * S.depth * 2400 : 0) : 0;
  return { t, v, n, P, lf, cents, cut: MAP.bright(P.bright) * 2 ** (push / 1200), hz: midiHz(n), age: v ? t - v.t0 : 0 };
}
const cutOf = s => Math.min(23000, s.cut);
function drawTones(x, w, h, s, filtered) {
  const pic = picture(s.P, s.hz, { cut: cutOf(s), cents: s.cents, age: s.age, w: Math.min(420, Math.round(w)), rate: ctx?.sampleRate || 48000 });
  const pad = 14, H1 = h * .56, mid = 26 + (H1 - 26) / 2, amp = (H1 - 30) / 2 * .86, W = w - pad * 2;
  const wave = (a, c, lw) => { let m = 1; if (a === pic.out) for (const y of a) m = Math.max(m, Math.abs(y) / 1.12); line(x, Array.from(a, (y, i) => [pad + W * i / (a.length - 1), mid - y / m * amp]), c, lw); };
  line(x, [[pad, mid], [w - pad, mid]], '#f6cfd9', 1.5);
  if (filtered) wave(pic.raw, PALE, 2.5); wave(filtered ? pic.out : pic.raw, RED, 4);
  text(x, filtered ? 'After the filter' : 'The raw wave', pad, 21, INK, 'left', 14, 600);
  text(x, `${NAME(s.n)}: ${s.hz.toFixed(0)} wiggles a second`, w - pad, 21, SOFT, 'right');
  const y0 = h - 24, B = h - H1 - 42, y = v => y0 - dB(v) * B * .78, bw = Math.max(2, Math.min(9, W / 60));
  x.lineCap = 'butt';
  for (const b of pic.bars) { const X = lx(b.hz, pad, W); if (X > w - pad) break; const k = b.n > 24 ? 1.3 : b.n > 10 ? bw * .5 : bw; if (filtered) line(x, [[X, y0], [X, y(b.a)]], '#f6cfd9', k); line(x, [[X, y0], [X, Math.min(y0 - 1, y(filtered ? b.b : b.a))]], RED, k); }
  x.lineCap = 'round';
  if (filtered) { const pts = []; for (let i = 0; i <= 90; i++) { const f = 50 * (18000 / 50) ** (i / 90); pts.push([pad + W * i / 90, Math.min(y0, y(filterAt(f, cutOf(s), MAP.edge(s.P.edge))[0]))]); } line(x, pts, BLUE, 3); }
  line(x, [[pad, y0], [w - pad, y0]], INK, 1.5);
  text(x, 'low tones', pad, h - 8); text(x, 'high tones', w - pad, h - 8, SOFT, 'right');
  const nb = pic.bars.length, left = barsLeft(pic);
  text(x, filtered ? `${left} ${left === 1 ? 'bar' : 'bars'} left` : nb === 1 ? 'one pure tone' : `${nb} pure tones`, w / 2, h - 8, INK, 'center', 13, 600);
}
const NAME = n => ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'][n % 12] + (Math.floor(n / 12) - 1);
function envPts(P, x0, W, y0, H) {
  const A = MAP.attack(P.attack), D = MAP.decay(P.decay), su = P.sustain, R = MAP.release(P.release), Dw = D * 1.2, Ho = Math.max(.25, (A + Dw + R) * .22), T = A + Dw + Ho + R * 1.1, X = t => x0 + W * t / T, pts = [[x0, y0], [X(A), y0 - H]];
  const at = t => su + (1 - su) * Math.exp(-(t - A) / (D / 3)); for (let i = 1; i <= 40; i++) { const t = A + (Dw + Ho) * i / 40; pts.push([X(t), y0 - H * at(t)]); }
  const vr = at(A + Dw + Ho); for (let i = 1; i <= 24; i++) { const u = R * 1.1 * i / 24; pts.push([X(A + Dw + Ho + u), y0 - H * vr * Math.exp(-u / (R / 3))]); }
  return { pts, X, A, Dw, Ho, R, vr, T };
}
function envDot(e, s, y0, H) { const v = s.v; if (!v) return null; const q = v.env.at(s.t); const rel = v.env.segs[v.env.segs.length - 1].to === 0 && v.env.end < Infinity && s.t >= v.env.segs[v.env.segs.length - 1].t; const u = rel ? e.A + e.Dw + e.Ho + Math.min(e.R * 1.1, e.R / 3 * Math.max(0, Math.log(Math.max(1e-3, e.vr) / Math.max(1e-3, q)))) : Math.min(s.t - v.t0, e.A + e.Dw + e.Ho); return [e.X(u), y0 - H * q]; }
const dot = (x, p, r, c = BLUE) => { if (!p) return; x.beginPath(); x.arc(p[0], p[1], r, 0, 7); x.fillStyle = c; x.fill(); };
const DRAW = [
  (x, w, h, s) => drawTones(x, w, h, s, false),
  (x, w, h, s) => drawTones(x, w, h, s, true),
  (x, w, h, s) => {
    const pad = 16, y0 = h - 38, H = h - 82, e = envPts(s.P, pad, w - pad * 2, y0, H), parts = [['Fade in', 0, e.A], ['Settle', e.A, e.A + e.Dw], ['Hold', e.A + e.Dw, e.A + e.Dw + e.Ho], ['Fade out', e.A + e.Dw + e.Ho, e.T]];
    text(x, 'Loudness of one note', pad, 21, INK, 'left', 14, 600); text(x, sec(e.T - e.Ho) + ' in all', w - pad, 21, SOFT, 'right');
    parts.forEach(([n, a, b], i) => { if (i % 2 === 0) { x.fillStyle = '#fbdbe3'; x.fillRect(e.X(a), y0 - H - 6, e.X(b) - e.X(a), H + 6); } });
    x.beginPath(); e.pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.lineTo(w - pad, y0); x.closePath(); x.fillStyle = '#e8557f55'; x.fill(); line(x, e.pts, RED, 4); line(x, [[pad, y0], [w - pad, y0]], INK, 1.5);
    x.font = `500 13px ${FONT}`; for (const [n, a, b] of parts) if (e.X(b) - e.X(a) > x.measureText(n).width + 4) text(x, n, (e.X(a) + e.X(b)) / 2, h - 18, SOFT, 'center');
    dot(x, envDot(e, s, y0, H), 9);
  },
  (x, w, h, s) => {
    const pad = 16, mid = h / 2 + 6, H = (h - 78) / 2, f = MAP.rate(S.rate), span = 3, at = .5, base0 = synth ? synth.lfoP + (s.t - synth.lfoT) * synth.lfoF : 0, W = w - pad * 2;
    text(x, { pitch: 'Pitch goes up and down', bright: 'The filter opens and shuts', volume: 'Volume swells and dips' }[S.target], pad, 21, INK, 'left', 14, 600);
    line(x, [[pad, mid], [w - pad, mid]], '#f6cfd9', 1.5); const y = q => mid - Math.sin(TAU * q) * H * S.depth, n = 320;
    line(x, Array.from({ length: n + 1 }, (_, i) => [pad + W * i / n, y(base0 + (i / n - at) * span * f)]), S.depth < .02 ? PALE : RED, 4);
    if (S.depth < .02) text(x, 'Turn Depth up to start it', w / 2, mid - 14, SOFT, 'center', 15); else { line(x, [[pad + W * at, mid - H - 4], [pad + W * at, mid + H + 4]], PALE, 2); dot(x, [pad + W * at, y(base0)], 10); text(x, 'now', pad + W * at, h - 12, INK, 'center', 13, 600); }
    text(x, 'past', pad, h - 12); text(x, 'next', w - pad, h - 12, SOFT, 'right');
  },
  (x, w, h, s) => {
    const pad = 16, y0 = h - 34, H = h - 76, W = w - pad * 2 - 30, gap = MAP.gap(S.gap), fb = MAP.repeats(S.repeats), m = MAP.mix(S.mix), span = 3, off = m < .02, since = s.t - lastOn;
    text(x, off ? 'Turn Amount up to hear echoes' : 'Your note, then its echoes', pad, 21, INK, 'left', 14, 600); line(x, [[pad, y0], [w - pad, y0]], INK, 1.5);
    for (let i = 0; i * gap <= span; i++) { const lv = i ? (off ? .4 : m) * fb ** (i - 1) : 1; if (lv < .01) break; const X = pad + 14 + W * i * gap / span, lit = synth && since >= i * gap && since < i * gap + .14, bw = Math.min(24, Math.max(6, W * gap / span * .5)); x.beginPath(); x.roundRect(X - bw / 2, y0 - H * lv, bw, H * lv, [5, 5, 0, 0]); if (off && i) { x.strokeStyle = PALE; x.lineWidth = 2; x.stroke(); } else { x.fillStyle = lit ? BLUE : i ? '#e8839f' : RED; x.fill(); } }
    text(x, 'note', pad + 14, h - 14, SOFT, 'center'); text(x, '3 seconds', w - pad, h - 14, SOFT, 'right');
  },
  (x, w, h, s) => {
    const pad = 14, mid = h / 2 + 8, H = h / 2 - 34; text(x, 'The finished sound', pad, 21, INK, 'left', 14, 600); text(x, '30 thousandths of a second', w - pad, 21, SOFT, 'right');
    const p = outPts(pad, w - pad * 2, mid, H, .03, 420); line(x, [[pad, mid], [w - pad, mid]], '#f6cfd9', 1.5); if (p) line(x, p, RED, 3.5); else text(x, 'Play a key', w / 2, mid - 14, SOFT, 'center', 15);
  }
];
let gain = 1; // grows at once and shrinks slowly, so the picture never looks clipped
function outPts(x0, W, mid, H, span, n) { // the real signal, read back from the sound card's side
  if (!synth) return null; synth.scope.getFloatTimeDomainData(buf); let pk = 0; for (const v of buf) pk = Math.max(pk, Math.abs(v)); if (pk < .002) return null;
  gain = Math.max(pk * 1.03, .12, gain * .985); const len = Math.min(3200, span * ctx.sampleRate); let i0 = 1; for (let i = 1; i < 4096 - len - 1; i++) if (buf[i - 1] <= 0 && buf[i] > 0) { i0 = i; break; }
  return Array.from({ length: n }, (_, i) => [x0 + W * i / (n - 1), mid - clamp(buf[Math.floor(i0 + len * i / n)] / gain, -1, 1) * H]);
}
function drawMinis(s) {
  minis.forEach((c, i) => {
    const [x, w, h] = fit(c), on = i === tab, col = on ? RED : '#ffc2d1', m = h / 2, a = h / 2 - 4, X = p => 6 + (w - 12) * p; let pts;
    if (i === 0) pts = Array.from({ length: 49 }, (_, j) => [X(j / 48), m - SHAPE[S.shape]((j / 48 * 2) % 1) * a]);
    if (i === 1) pts = Array.from({ length: 41 }, (_, j) => [X(j / 40), clamp(h - 4 - dB(filterAt(50 * 360 ** (j / 40), cutOf(s), MAP.edge(S.edge))[0]) * (h - 8) * .74, 3, h - 3)]);
    if (i === 2) { const e = envPts(S, 6, w - 12, h - 4, h - 8); line(x, e.pts, col, 2.5); dot(x, envDot(e, s, h - 4, h - 8), 3.5, on ? BLUE : '#ffd447'); return; }
    if (i === 3) pts = Array.from({ length: 41 }, (_, j) => [X(j / 40), m - Math.sin(TAU * (j / 20 + (synth ? synth.lfoP + (s.t - synth.lfoT) * synth.lfoF : 0))) * a * Math.max(S.depth, .05)]);
    if (i === 4) { for (let j = 0; j < 6; j++) { const v = j ? MAP.mix(S.mix) * MAP.repeats(S.repeats) ** (j - 1) : 1; line(x, [[X(.06 + j * .17), h - 4], [X(.06 + j * .17), h - 4 - Math.max(.03, v) * (h - 9)]], col, 3); } return; }
    if (i === 5) pts = outPts(6, w - 12, m, a, .02, 60) || [[6, m], [w - 6, m]];
    line(x, pts, col, 2.5);
  });
}
let lastWatch = 0, was = false;
function frame(ms) {
  requestAnimationFrame(frame); if (document.hidden) return;
  const busy = synth && ctx.state === 'running' && (synth.tail(ctx.currentTime) || (tab === 3 && S.depth > .02));
  if (busy || was || dirty) { dirty = false; const s = state(), [x, w, h] = fit(cv); if (w > 40 && h > 60) DRAW[tab](x, w, h, s); drawMinis(s); } was = busy;
  if (ms - lastWatch > 120) { lastWatch = ms; watch(); }
}
new ResizeObserver(() => { dirty = true; }).observe($('view'));
let kw = 0; const kro = new ResizeObserver(() => { const w = $('keys').clientWidth; if (w !== kw) { kw = w; keys(); } }); kro.observe($('keys'));
document.fonts?.ready.then(() => { dirty = true; });

function boot(d) {
  d = d && d.S ? d : store.get('now', null);
  if (d && d.S) { for (const k in PLAIN) if (typeof d.S[k] === typeof PLAIN[k]) S[k] = typeof d.S[k] === 'number' ? clamp(d.S[k], 0, 1) : d.S[k]; if (!SHAPE[S.shape]) S.shape = 'sine'; if (!TARGETS.some(t => t[0] === S.target)) S.target = 'pitch'; if (d.vol >= 0 && d.vol <= 1) vol = d.vol; tab = TABS[d.tab] ? d.tab : 0; oct = clamp(d.oct | 0, -2, 2); }
  if (done.size) $('goLearn').textContent = 'Continue the lessons';
  $('app').inert = true; go(tab); keys(); requestAnimationFrame(frame);
}
window.synthApp = { S, get synth() { return synth; }, get ctx() { return ctx; }, get L() { return L; }, state, begin, get lesson() { return lesson; }, get solved() { return solved; }, get mystery() { return MYSTERIES[mystery]; }, load };
window.claude?.hot?.snapshot(() => ({ S, vol, tab, oct }));
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
}
