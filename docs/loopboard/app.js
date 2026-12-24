// Loopboard page: the board, touch and mouse handling, drawing, missions and saving.
{
const E = window.Loop, $ = id => document.getElementById(id), cv = $("cv"), g = cv.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const INK = "#f4e7b8", DARK = "#1a110c", BRASS = "#d8b25c", ACC = "#86c9bd";
const LEDC = { red: "#ff5b4a", green: "#6fe06a", blue: "#6aa8ff" };
const PARTS = [["wire", "Wire"], ["battery", "Battery"], ["switch", "Switch"], ["button", "Button"], ["lamp", "Lamp"], ["resistor", "Resistor"], ["led", "LED"], ["capacitor", "Capacitor"], ["transistor", "Transistor"], ["speaker", "Speaker"], ["gate", "Chip"], ["bridge", "Hop wire"]];
const VALUES = { resistor: [100, 330, 1000, 3300, 10000, 100000, 330000, 470000, 1000000], led: ["red", "green", "blue"], capacitor: [0.01, 0.1, 1, 10, 100, 470, 1000, 2200], transistor: ["NPN", "PNP"], gate: ["AND", "OR", "NAND", "NOR", "XOR"] };
const isLong = t => E.LONG.includes(t); // covers three pegs
const show = p => p.type === "resistor" ? p.value.toLocaleString("en-US") + " Ω" : p.type === "capacitor" ? p.value + " µF" : p.value, short = v => v >= 1e6 ? v / 1e6 + "M" : v >= 1e5 ? v / 1e3 + "k" : v;
const SPEEDS = [[1, "Time 1×"], [0.1, "Slow 1/10"], [0.01, "Slow 1/100"], [0, "Paused"]];
const KEY = "loopboard1", FREE = { cols: 6, rows: 7 };

// ---------- state ----------
let st = { at: 0, free: false, goals: {}, seen: {}, boards: {}, sound: true, volts: false };
let c, sol, mission, mem, latched, ui, tool = "wire", sel = null, undo = [], redo = [], speed = 0, dirty = true, idle = false, nextId = 1, told = false, note = "";
let parts = [], pick = {}, press = null, pressSnap = null, drag = null, cur = null, phase = {}, puffs = [], trace = [], tNow = 0, lastExplain = 0, info = { kind: "idle", text: "", pegs: [], parts: [] }, exNote = "";

const bare = p => { const { ups, on, clock, x, y, wait, next, ...q } = p; return { ...q, heat: 0 }; };
const snap = () => JSON.stringify(c.parts.map(bare));
const restore = s => { c.parts = JSON.parse(s); sel = null; nextId = 1 + Math.max(0, ...c.parts.map(p => p.id)); touched(); };
const mark = s => { undo.push(s || snap()); if (undo.length > 80) undo.shift(); redo = []; };
function touched() { E.reset(c); loud(); dirty = true; idle = false; phase = {}; told = !!(mission && mission.id === "loop"); save(); buttons(); }
let saveT; function save() { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(state())); } catch (e) {} }, 250); }
function state() { st.boards[mission ? mission.id : "free"] = c.parts.map(p => ({ ...bare(p), closed: p.type === "button" ? false : p.closed })); return st; }

function open(i, fresh) { // i = mission number, or -1 for free build
  if (c) state();
  st.free = i < 0; if (i >= 0) st.at = i;
  mission = i < 0 ? null : MISSIONS[i]; const id = mission ? mission.id : "free";
  if (fresh) { delete st.boards[id]; if (mission) delete st.goals[id]; }
  c = mission ? E.build(mission.start, mission.cols, mission.rows) : { ...FREE, parts: [] };
  if (!mission && !st.boards.free) { const x = E.build("battery 1,4 N; wire 1,3 N; wire 1,2 E; lamp 2,2 E; wire 3,2 E; switch 4,2 S on; wire 4,3 S; wire 4,4 W; wire 3,4 W; wire 2,4 W", FREE.cols, FREE.rows); c.parts = x.parts; }
  if (st.boards[id]) c.parts = st.boards[id];
  nextId = 1 + Math.max(0, ...c.parts.map(p => p.id)); mem = {}; ui = {}; latched = (st.goals[id] || []).slice();
  if (mission && done()) { mem.finished = true; }
  undo = []; redo = []; sel = null; sol = null; trace = []; pick = { ...(mission && mission.preset) }; exNote = ""; puffs = [];
  if (mission && mission.watch) { const w = c.parts.find(p => p.type === mission.watch); if (w) sel = w.id; }
  const show = mission ? mission.tray || PARTS.slice(0, 10).map(x => x[0]) : PARTS.map(x => x[0]); for (const b of $("tray").children) b.hidden = !show.includes(b.dataset.t); $("tray").className = show.length > 10 ? "six" : show.length < 6 ? "few" : ""; $("app").classList.toggle("tall", c.rows > 7); icons();
  setTool(mission ? mission.tool : "wire"); $("hint").hidden = true; hide(); size(); touched(); draw_goals();
}
const done = () => mission && mission.goals.every((x, i) => latched[i]);

// ---------- geometry ----------
let S = 60, M = 34, W = 300, H = 300;
function size() {
  const b = $("board"), w = b.clientWidth, h = b.clientHeight, pad = 0.52; if (!c || !w) return;
  S = Math.min(w / (c.cols - 1 + 2 * pad), h / (c.rows - 1 + 2 * pad), 118); M = S * pad;
  W = Math.round(S * (c.cols - 1) + 2 * M); H = Math.round(S * (c.rows - 1) + 2 * M);
  const d = Math.min(3, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; cv.style.width = W + "px"; cv.style.height = H + "px"; g.setTransform(d, 0, 0, d, 0, 0);
}
const X = k => M + S * (k % c.cols), Y = k => M + S * Math.floor(k / c.cols);
function* edges() { for (let y = 0; y < c.rows; y++) for (let x = 0; x < c.cols; x++) { const k = x + y * c.cols; if (x < c.cols - 1) yield [k, k + 1]; if (y < c.rows - 1) yield [k, k + c.cols]; } }
const legs = p => p.m === undefined ? [[p.a, p.b]] : [[p.a, p.m], [p.m, p.b]]; // the one or two spaces a part covers
const onEdge = (a, b) => c.parts.find(p => legs(p).some(([x, y]) => x === a && y === b || x === b && y === a));
// For a part three pegs long: the straight run of three nearest to a point, as [first, middle, last].
function nearSpan(x, y, far = 0.62, up = true) {
  let best = null, bd = far; for (let k = 0; k < c.cols * c.rows; k++) for (const d of [1, c.cols]) {
    const col = k % c.cols, row = Math.floor(k / c.cols); if (d === 1 ? col < 1 || col > c.cols - 2 : row < 1 || row > c.rows - 2) continue;
    const dx = Math.abs(x - X(k)) / S, dy = Math.abs(y - Y(k)) / S, busy = [[k - d, k], [k, k + d]].filter(e => { const q = onEdge(...e); return q && q !== (drag && drag.part); }).length, v = (d === 1 ? dx + 1.7 * dy : dy + 1.7 * dx) + 0.06 * busy + ((d !== 1) === up ? 0 : 0.03); if (v < bd) { bd = v; best = [k - d, k, k + d]; }
  } return best;
}
const spot = (type, x, y, far, up) => isLong(type) ? nearSpan(x, y, far * 1.15, up) : nearEdge(x, y, far);
const vertical = e => Math.abs(e[0] - e[1]) > 1;
function nearEdge(x, y, far = 0.55) { let best = null, bd = far * S; for (const [a, b] of edges()) { const d = Math.hypot(x - (X(a) + X(b)) / 2, y - (Y(a) + Y(b)) / 2); if (d < bd) { bd = d; best = [a, b]; } } return best; }
function nearPeg(x, y, far = 0.5) { const cx = Math.round((x - M) / S), cy = Math.round((y - M) / S); if (cx < 0 || cy < 0 || cx >= c.cols || cy >= c.rows) return -1; const k = cx + cy * c.cols; return Math.hypot(x - X(k), y - Y(k)) < far * S ? k : -1; }
function hit(x, y) { let best = null, bd = 0.32 * S; for (const p of c.parts) { const n = p.m === undefined ? 1 : 2, ax = X(p.a), ay = Y(p.a), dx = (X(p.b) - ax) / n, dy = (Y(p.b) - ay) / n, t = ((x - ax) * dx + (y - ay) * dy) / (S * S), d = Math.hypot(x - ax - t * dx, y - ay - t * dy); if (t < 0.15 || t > n - 0.15 || n === 2 && Math.abs(t - 1) < 0.17) continue; if (d < bd) { bd = d; best = p; } } return best; }

// ---------- changing the circuit ----------
const facing = (type, a, b) => type === "transistor" ? valueOf(type) === "PNP" ? [Math.max(a, b), Math.min(a, b)] : [Math.min(a, b), Math.max(a, b)] : type === "battery" && Math.abs(a - b) > 1 ? [Math.max(a, b), Math.min(a, b)] : [Math.min(a, b), Math.max(a, b)]; // new batteries point up or right
const valueOf = type => VALUES[type] ? pick[type] || (type === "resistor" ? 100 : type === "led" ? "red" : type === "transistor" ? "NPN" : type === "gate" ? "AND" : 1000) : undefined;
const stuck = (run, keep) => run.some((k, i) => { const q = i && onEdge(run[i - 1], k); return q && q !== keep && q.fixed; }); // named switches and lights stay where they are
function put(type, run, keep) { // run is the pegs it will cover, two or three of them
  if (stuck(run, keep)) return false;
  for (let k = 1; k < run.length; k++) { const old = onEdge(run[k - 1], run[k]); if (old && old !== keep) c.parts = c.parts.filter(p => p !== old); }
  const a = run[0], b = run[run.length - 1], [p, q] = keep ? [a, b] : facing(type, a, b), m = run.length > 2 ? { m: run[1] } : {};
  if (keep) Object.assign(keep, { a, b, ...m }); else c.parts.push({ id: nextId++, type, a: p, b: q, ...m, value: valueOf(type), closed: false, broken: false, vc: 0, heat: 0 });
}
function place(type, run) { if (stuck(run)) return snd("tick"); mark(); put(type, run); if (sel && !c.parts.some(p => p.id === sel)) sel = null; snd("snap"); touched(); }
function remove(p) { if (p.fixed) return; mark(); c.parts = c.parts.filter(q => q !== p); if (sel === p.id) sel = null; snd("lift"); touched(); }
function turn(p) { if (p.fixed || p.type === "gate" || p.type === "bridge") return; mark(); [p.a, p.b] = [p.b, p.a]; p.vc = -(p.vc || 0); snd("snap"); touched(); }
function toggle(p) { mark(); p.closed = !p.closed; snd("click"); touched(); }
function renew(p) { mark(); p.broken = false; p.heat = 0; p.why = null; snd("snap"); touched(); }
function setVal(p, d) { const L = VALUES[p.type], i = L.indexOf(p.value) + d; if (i < 0 || i >= L.length) return; mark(); p.value = pick[p.type] = L[i]; if (p.type === "capacitor") { p.vc = 0; trace = []; } if (p.type === "transistor") [p.a, p.b] = [p.b, p.a]; snd("click"); touched(); }
function empty(p) { mark(); p.vc = 0; trace = []; snd("lift"); touched(); }
function release() { if (!press) return; const p = c.parts.find(q => q.id === press); press = null; if (p) { p.closed = false; E.reset(c); loud(); dirty = true; idle = false; snd("click"); } }
function hold(p) { pressSnap = snap(); press = p.id; p.closed = true; E.reset(c); loud(); dirty = true; idle = false; snd("click"); }
function setTool(t) { tool = t; for (const b of $("tray").children) b.setAttribute("aria-pressed", b.dataset.t === t); }
$("undo").onclick = () => { if (undo.length) { redo.push(snap()); restore(undo.pop()); mem = keepMem(); } };
$("redo").onclick = () => { if (redo.length) { undo.push(snap()); restore(redo.pop()); mem = keepMem(); } };
$("fix").onclick = () => $("undo").onclick();
const keepMem = () => mem;
function buttons() { $("undo").disabled = !undo.length; $("redo").disabled = !redo.length; }

// ---------- pointer ----------
let finger = false; cv.addEventListener("focus", () => { if (!finger) cur = [3, 2]; });
const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
cv.addEventListener("pointerdown", e => {
  if (drag) return; e.preventDefault(); finger = true; cv.focus({ preventScroll: true }); finger = false; cur = null; audio();
  const [x, y] = at(e), p = hit(x, y); drag = { id: e.pointerId, x, y, part: p, kind: "tap", touch: e.pointerType !== "mouse" }; cv.setPointerCapture(e.pointerId);
  if (p && p.type === "button" && !p.broken) { drag.t = e.timeStamp; hold(p); }
});
cv.addEventListener("pointermove", e => {
  if (!drag || e.pointerId !== drag.id) return; const [x, y] = at(e);
  if (drag.kind === "tap" && Math.hypot(x - drag.x, y - drag.y) > (drag.part && drag.part.type === "button" ? 22 : 11)) {
    if (drag.part) { if (drag.part.fixed) return; release(); drag.kind = "move"; drag.type = drag.part.type; }
    else if (tool === "wire") { drag.kind = "wire"; drag.last = nearPeg(drag.x, drag.y, 0.75); drag.snap = snap(); drag.laid = []; }
    else { drag.kind = "new"; drag.type = tool; }
  }
  if (drag.kind === "wire") {
    const k = nearPeg(x, y, 0.42); if (k < 0) return; if (drag.last < 0) { drag.last = k; return; }
    let guard = 20; while (drag.last !== k && guard--) { // walk peg by peg toward the finger
      const dx = k % c.cols - drag.last % c.cols, dy = Math.floor(k / c.cols) - Math.floor(drag.last / c.cols), n = drag.last + (Math.abs(dx) >= Math.abs(dy) ? Math.sign(dx) : Math.sign(dy) * c.cols), top = drag.laid[drag.laid.length - 1], old = onEdge(drag.last, n);
      if (top && old && old.id === top) { c.parts = c.parts.filter(p => p !== old); drag.laid.pop(); snd("lift"); touched(); }
      else if (!old) { put("wire", [drag.last, n]); drag.laid.push(nextId - 1); snd("snap"); touched(); }
      drag.last = n;
    }
  } else if (drag.kind === "move" || drag.kind === "new") carry(e, drag);
});
function carry(e, d) {
  const [x, y] = at(e), lift = d.touch ? 46 : 0; const was = d.part ? vertical(legs(d.part)[0]) : isLong(d.type); d.edge = spot(d.type, x, y - lift, 0.62, was);
  const G = $("ghost") || document.body.appendChild(Object.assign(document.createElement("canvas"), { id: "ghost" })), long = isLong(d.type) ? 2 : 1, n = S * 1.3 * long, q = Math.min(3, devicePixelRatio || 1);
  if (!d.g) { d.g = true; G.width = G.height = n * q; G.style.width = G.style.height = n + "px"; G.hidden = false; }
  const up = d.edge ? vertical(d.edge) : was, k = G.getContext("2d"); k.setTransform(q, 0, 0, q, 0, 0); k.clearRect(0, 0, n, n);
  const [fa, fb] = d.part ? [d.part.a, d.part.b] : up ? facing(d.type, c.cols, 0) : [0, 1], sg = Math.sign(fb - fa) || 1; k.globalAlpha = 0.9;
  part(k, d.part || { type: d.type, value: valueOf(d.type), vc: 0 }, up ? n / 2 : n / 2 - sg * S * long / 2, up ? n / 2 - sg * S * long / 2 : n / 2, up ? 0 : sg, up ? sg : 0, S, {});
  G.style.transform = `translate(${e.clientX - n / 2}px,${e.clientY - lift - n / 2}px)`;
}
function drop(d) {
  const G = $("ghost"); if (G) G.hidden = true;
  if (d.kind === "new") { if (d.edge) place(d.type, d.edge); }
  else if (d.kind === "move") {
    const p = d.part; if (!c.parts.includes(p)) return;
    if (!d.edge) return remove(p); const run = p.b > p.a ? d.edge : d.edge.slice().reverse(); if (run[0] === p.a && run[run.length - 1] === p.b || stuck(run, p)) return;
    mark(); put(p.type, run, p); snd("snap"); touched();
  }
}
const end = e => {
  if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; const was = press; release();
  if (e.type === "pointercancel") { const G = $("ghost"); if (G) G.hidden = true; return; }
  if (d.kind === "tap") {
    if (was) { if (e.timeStamp - d.t < 260) { sel = was; trace = []; } return; } if (d.part) return tap(d.part);
    const ed = spot(tool, d.x, d.y, 0.5, true); if (ed && !(ed.length === 2 && onEdge(...ed))) place(tool, ed); else if (!ed) sel = null;
  } else if (d.kind === "wire") { if (d.laid.length) { undo.push(d.snap); redo = []; buttons(); } }
  else drop(d);
};
cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
function tap(p) { loud(); if (sel !== p.id) trace = []; sel = p.id; ui.picked = true; if (p.type === "switch" && !p.broken) toggle(p); else snd("tick"); }

$("tray").innerHTML = PARTS.map(([t, n]) => `<button data-t="${t}" aria-pressed="false"><canvas></canvas>${n}</button>`).join("");
let tdrag = null;
for (const b of $("tray").children) {
  b.addEventListener("click", () => { setTool(b.dataset.t); snd("tick"); });
  b.addEventListener("pointerdown", e => { audio(); if (!tdrag) { tdrag = { id: e.pointerId, x: e.clientX, y: e.clientY, type: b.dataset.t, touch: e.pointerType !== "mouse" }; b.setPointerCapture(e.pointerId); } });
  b.addEventListener("pointermove", e => { if (!tdrag || e.pointerId !== tdrag.id) return; if (!tdrag.kind && Math.hypot(e.clientX - tdrag.x, e.clientY - tdrag.y) > 9) { tdrag.kind = "new"; setTool(tdrag.type); } if (tdrag.kind) { carry(e, tdrag); drag = drag || null; } });
  const fin = e => { if (!tdrag || e.pointerId !== tdrag.id) return; const d = tdrag; tdrag = null; if (d.kind) { if (e.type === "pointercancel") d.edge = null; drop(d); } };
  b.addEventListener("pointerup", fin); b.addEventListener("pointercancel", fin);
}

// ---------- keyboard ----------
cv.addEventListener("keydown", e => {
  const k = e.key, mv = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
  if (!cur) cur = [3, 2];
  const ed = () => { const [x, y] = cur, a = (x >> 1) + (y >> 1) * c.cols; return x & 1 ? [a, a + 1] : [a, a + c.cols]; }, p = onEdge(...ed());
  if (mv) { let [x, y] = cur; const mx = 2 * c.cols - 2, my = 2 * c.rows - 2; x += mv[0]; y += mv[1]; if (!((x + y) & 1)) { if (mv[1]) x += x & 1 ? (x > 1 ? -1 : 1) : 0, (x & 1) || (y & 1) ? 0 : x += x < mx ? 1 : -1; else y += y & 1 ? (y > 1 ? -1 : 1) : 0, (x & 1) || (y & 1) ? 0 : y += y < my ? 1 : -1; } if (x >= 0 && y >= 0 && x <= mx && y <= my && (x + y) & 1) cur = [x, y]; const q = onEdge(...ed()); sel = q ? q.id : null; $("live").textContent = q ? E.NAME[q.type] : "empty"; }
  else if (k === "Enter" || k === " ") { if (e.repeat) { e.preventDefault(); return; } if (!p) { const [x, y] = cur, run = spot(tool, M + x * S / 2, M + y * S / 2, 0.7, !(x & 1)); if (run) place(tool, run); } else if (p.type === "button") { if (!press) hold(p); sel = p.id; } else tap(p); }
  else if ((k === "Delete" || k === "Backspace") && p) remove(p); else if (k.toLowerCase() === "t" && p) turn(p); else return;
  e.preventDefault();
});
cv.addEventListener("keyup", e => { if (e.key === "Enter" || e.key === " ") release(); });
cv.addEventListener("blur", () => { cur = null; if (!drag) release(); });
addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); $(e.shiftKey ? "redo" : "undo").click(); } if (e.key === "Escape") hide(); });

// ---------- drawing ----------
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const LO = [75, 147, 168], MI = [201, 185, 107], HI = [240, 131, 90];
let vmax = 3;
const vcol = v => { if (v === undefined) return "rgb(116,94,74)"; const t = Math.max(0, Math.min(1, v / vmax)), q = t < 0.5 ? mix(LO, MI, t * 2) : mix(MI, HI, t * 2 - 1); return `rgb(${q})`; };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); };
const disc = (k, x, y, r, f) => { k.beginPath(); k.arc(x, y, r, 0, 7); k.fillStyle = f; k.fill(); };
function word(k, t, x, y, px, col, wt = 700) { k.font = `${wt} ${px}px Inter,system-ui,sans-serif`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillStyle = col; k.fillText(t, x, y); }

// The main current's way through a transistor: round the middle peg, not through it. u runs from 0 to 1, L is one space.
const BOW = 0.25, LONG = 2 * (1 - BOW) + Math.PI * BOW;
function through(u) { const d = u * LONG, q = 1 - BOW; if (d < q) return [d, 0]; if (d < q + Math.PI * BOW) { const a = Math.PI - (d - q) / BOW; return [1 + BOW * Math.cos(a), -BOW * Math.sin(a)]; } return [d - Math.PI * BOW + 2 * BOW, 0]; }
function transistor(k, p, x, y, dx, dy, L, o) {
  const u = L / 72, ca = o.ca || "rgb(116,94,74)", cb = o.cb || ca, flow = Math.min(1, Math.sqrt(Math.abs(o.amps || 0) / 0.09)), pnp = p.value === "PNP";
  k.save(); k.translate(x, y); k.rotate(Math.atan2(dy, dx)); k.lineCap = "round"; k.strokeStyle = "#0007"; k.lineWidth = 19 * u; k.beginPath(); k.moveTo(0, 2 * u); k.lineTo(2 * L, 2 * u); k.stroke();
  k.lineWidth = 15 * u; for (const [a, b, f] of [[0, 0.4, ca], [1.6, 2, cb]]) { k.strokeStyle = f; k.beginPath(); k.moveTo(a * L, 0); k.lineTo(b * L, 0); k.stroke(); }
  const shape = (e, g) => { k.beginPath(); k.roundRect(0.28 * L - g, -19 * u - g + e, 1.44 * L + 2 * g, 38 * u + 2 * g, 13 * u); k.moveTo(L + 28 * u, e); k.arc(L, e, 28 * u + g, 0, 7); };
  shape(3 * u, 1.5 * u); k.fillStyle = "#0008"; k.fill(); shape(0, 0); k.fillStyle = p.broken ? "#5a5060" : "#b7a0e6"; k.fill(); k.strokeStyle = "#ffffff40"; k.lineWidth = 1.5 * u; k.beginPath(); k.roundRect(0.28 * L + 2 * u, -17 * u, 1.44 * L - 4 * u, 34 * u, 11 * u); k.stroke();
  k.lineWidth = 11 * u; k.strokeStyle = "#4b3c6b"; k.beginPath(); for (let n = 0; n <= 40; n++) { const [a, b] = through(0.12 + 0.76 * n / 40); n ? k.lineTo(a * L, b * L) : k.moveTo(a * L, b * L); } k.stroke();
  if (flow > 0.04) { k.lineWidth = (2 + 6 * flow) * u; k.strokeStyle = "#ffe08a"; k.stroke(); }
  // arrow: the way the main current goes
  const ax = 1.52 * L, w = pnp ? -1 : 1; k.fillStyle = "#241a38"; k.beginPath(); k.moveTo(ax + 9 * u * w, 0); k.lineTo(ax - 7 * u * w, -10 * u); k.lineTo(ax - 7 * u * w, 10 * u); k.closePath(); k.fill(); k.restore();
  const lx = x + dx * 0.5 * L - dy * 0, ly = y + dy * 0.5 * L; rr(k, lx - 17 * u, ly - 8.5 * u, 34 * u, 17 * u, 6 * u); k.fillStyle = p.broken ? "#5a5060" : "#d8caf5"; k.fill(); word(k, p.value, lx, ly + 0.5 * u, 13 * u, "#241a38");
  if (p.broken) { const cx = x + dx * L, cy = y + dy * L; k.strokeStyle = "#f09a88"; k.lineWidth = 4 * u; k.lineCap = "round"; k.beginPath(); k.moveTo(cx + 15 * u, cy - 24 * u); k.lineTo(cx + 26 * u, cy - 13 * u); k.moveTo(cx + 26 * u, cy - 24 * u); k.lineTo(cx + 15 * u, cy - 13 * u); k.stroke(); }
}

// A wire that goes round the middle peg without touching it.
function hop(k, x, y, dx, dy, L, o) {
  const u = L / 72; k.save(); k.translate(x, y); k.rotate(Math.atan2(dy, dx)); k.lineCap = k.lineJoin = "round"; const run = e => { k.beginPath(); for (let n = 0; n <= 40; n++) { const [a, b] = through(n / 40); n ? k.lineTo(a * L, b * L + e) : k.moveTo(a * L, b * L + e); } k.stroke(); };
  k.strokeStyle = "#1a110c"; k.lineWidth = 19 * u; run(1.5 * u); k.strokeStyle = o.ca || "rgb(116,94,74)"; k.lineWidth = 13 * u; run(0); k.strokeStyle = "#fff3"; k.lineWidth = 2 * u; run(-3 * u); k.restore();
}
// A logic chip: inputs at both ends, output at the middle peg. The small window shows whether the output is on.
function chip(k, p, x, y, dx, dy, L, o) {
  const u = L / 72, ca = o.ca || "rgb(116,94,74)", cb = o.cb || ca, h = 24 * u, up = dy !== 0, on = !!p.on;
  k.save(); k.translate(x, y); k.rotate(Math.atan2(dy, dx)); k.lineCap = "round"; k.lineWidth = 15 * u; for (const [a, b, f] of [[0, 0.3, ca], [1.7, 2, cb]]) { k.strokeStyle = f; k.beginPath(); k.moveTo(a * L, 0); k.lineTo(b * L, 0); k.stroke(); }
  rr(k, 0.17 * L, -h + 3 * u, 1.66 * L, 2 * h, 6 * u); k.fillStyle = "#0009"; k.fill(); rr(k, 0.17 * L, -h, 1.66 * L, 2 * h, 6 * u); k.fillStyle = "#dfe3ea"; k.fill(); k.strokeStyle = "#fff"; k.lineWidth = 1.5 * u; k.stroke();
  k.restore(); const [ax, ay] = [x + dx * L * 0.5, y + dy * L * 0.5], [bx, by] = [x + dx * L * 1.5, y + dy * L * 1.5], first = up ? dy > 0 : dx > 0, [tx, ty, wx, wy] = first ? [ax, ay, bx, by] : [bx, by, ax, ay], n = p.value.length; // the name always sits left or on top
  word(k, p.value, tx, ty + u, (n > 3 ? 15.5 : 18.5) * u, "#1b2430", 750); rr(k, wx - 16 * u, wy - 9 * u, 32 * u, 18 * u, 5 * u); k.fillStyle = on ? "#ffd36b" : "#39424f"; k.fill(); word(k, on ? "on" : "off", wx, wy + 0.5 * u, 13 * u, on ? "#3a2a08" : "#c3cad5");
}

// Draw one part from (x,y) toward direction (dx,dy), L pixels long.
function part(k, p, x, y, dx, dy, L, o) {
  if (p.type === "transistor") return transistor(k, p, x, y, dx, dy, L, o); if (p.type === "gate") return chip(k, p, x, y, dx, dy, L, o); if (p.type === "bridge") return hop(k, x, y, dx, dy, L, o);
  const ca = o.ca || "rgb(116,94,74)", cb = o.cb || ca, cx = x + dx * L / 2, cy = y + dy * L / 2, u = L / 72, th = 15 * u;
  k.save(); k.translate(x, y); k.rotate(Math.atan2(dy, dx)); k.lineCap = "round";
  // leads, colored by voltage
  k.strokeStyle = "#0007"; k.lineWidth = th + 4 * u; k.beginPath(); k.moveTo(0, 2 * u); k.lineTo(L, 2 * u); k.stroke();
  const wire = (x0, x1, col) => { k.strokeStyle = col; k.lineWidth = th; k.beginPath(); k.moveTo(x0, 0); k.lineTo(x1, 0); k.stroke(); k.strokeStyle = "#fff3"; k.lineWidth = 2 * u; k.beginPath(); k.moveTo(x0, -th * 0.27); k.lineTo(x1, -th * 0.27); k.stroke(); };
  if (p.type === "wire") wire(0, L, ca); else { wire(0, L * 0.24, ca); wire(L * 0.76, L, cb); }
  const w = L * 0.68, x0 = L * 0.16, hh = 19 * u;
  const body = (f, r = 9 * u, h = hh) => { rr(k, x0, -h + 3 * u, w, 2 * h, r); k.fillStyle = "#0008"; k.fill(); rr(k, x0, -h, w, 2 * h, r); k.fillStyle = f; k.fill(); rr(k, x0 + 1.5 * u, -h + 1.5 * u, w - 3 * u, 2 * h - 3 * u, r - 1.5 * u); k.strokeStyle = "#fff4"; k.lineWidth = 1.5 * u; k.stroke(); };
  if (p.type === "battery") { body(INK, 7 * u); k.save(); rr(k, x0, -hh, w, 2 * hh, 7 * u); k.clip(); k.fillStyle = "#e8826f"; k.fillRect(L * 0.65, -hh, L * 0.3, 2 * hh); k.fillStyle = "#4a3626"; k.fillRect(x0, -hh, L * 0.15, 2 * hh); k.restore(); }
  if (p.type === "resistor") { body(ACC, 16 * u); }
  if (p.type === "switch") {
    body("#6b4e35"); disc(k, L * 0.29, 0, 6 * u, BRASS); disc(k, L * 0.71, 0, 6 * u, BRASS); k.save(); k.translate(L * 0.29, 0); k.rotate(p.closed ? 0 : -0.62); k.strokeStyle = DARK; k.lineWidth = 11 * u; k.beginPath(); k.moveTo(0, 0); k.lineTo(L * 0.42, 0); k.stroke(); k.strokeStyle = p.closed ? "#ffd36b" : INK; k.lineWidth = 7 * u; k.stroke(); k.restore();
  }
  if (p.type === "button") { body("#6b4e35"); disc(k, L / 2, 2.5 * u, 15.5 * u, "#0009"); disc(k, L / 2, p.closed ? 1.5 * u : -1.5 * u, (p.closed ? 13.5 : 15) * u, p.closed ? "#c9604e" : "#ef8a76"); if (!p.closed) { k.strokeStyle = "#fff6"; k.lineWidth = 2 * u; k.beginPath(); k.arc(L / 2, -1.5 * u, 11 * u, 3.5, 5.6); k.stroke(); } }
  k.restore(); k.save(); k.translate(cx, cy);
  if (p.type === "battery") { word(k, "3V", 0, 0.5 * u, 13.5 * u, DARK); word(k, "+", dx * L * 0.255, dy * L * 0.255, 19 * u, DARK); word(k, "−", -dx * L * 0.265, -dy * L * 0.265, 17 * u, INK); }
  if (p.type === "resistor") { word(k, short(p.value), 0, -5.5 * u, (p.value === 10000 ? 11.5 : 13.5) * u, "#10201d"); word(k, "Ω", 0, 8.5 * u, 13 * u, "#10201d"); }
  if (p.type === "lamp") {
    const b = o.glow || 0, r = 20 * u; disc(k, 0, 3 * u, r + 3 * u, "#0008"); disc(k, 0, 0, r + 3 * u, BRASS); disc(k, 0, 0, r, p.broken ? "#2a2320" : b ? `rgb(${mix([88, 66, 40], [255, 226, 140], Math.min(1, b))})` : "#4b3a2b");
    k.strokeStyle = p.broken ? "#8b7a63" : b ? "#fffbe6" : "#c9b98f"; k.lineWidth = 2.4 * u; k.lineJoin = "round"; k.beginPath(); k.moveTo(-dx * 15 * u - dy * 0, -dy * 15 * u); for (const [a, q] of p.broken ? [[-7, 0], [-4, -6], [-2, 1]] : [[-8, 0], [-5, -7], [0, 7], [5, -7], [8, 0], [15, 0]]) k.lineTo((dx * a - dy * q) * u, (dy * a + dx * q) * u); k.stroke();
    if (p.broken) { k.beginPath(); k.moveTo((dx * 5 + dy * 5) * u, (dy * 5 - dx * 5) * u); k.lineTo(dx * 15 * u, dy * 15 * u); k.stroke(); }
    k.strokeStyle = "#fff5"; k.lineWidth = 2.5 * u; k.beginPath(); k.arc(0, 0, r - 4 * u, 3.6, 4.6); k.stroke();
  }
  if (p.type === "led") {
    const b = Math.min(1, o.glow || 0), col = LEDC[p.value] || LEDC.red, rgb = [1, 3, 5].map(i => parseInt(col.slice(i, i + 2), 16)); disc(k, 0, 3 * u, 22 * u, "#0008"); disc(k, 0, 0, 22 * u, "#5a4432"); disc(k, 0, 0, 18.5 * u, p.broken ? "#241c18" : `rgb(${mix(mix([30, 20, 14], rgb, 0.38), mix(rgb, [255, 255, 255], 0.25), b)})`);
    k.rotate(Math.atan2(dy, dx)); k.fillStyle = k.strokeStyle = p.broken ? "#7d6a58" : b > 0.5 ? DARK : INK; k.beginPath(); k.moveTo(-9 * u, -9 * u); k.lineTo(6 * u, 0); k.lineTo(-9 * u, 9 * u); k.closePath(); k.fill(); k.lineWidth = 3 * u; k.beginPath(); k.moveTo(8 * u, -9 * u); k.lineTo(8 * u, 9 * u); k.stroke(); k.rotate(-Math.atan2(dy, dx));
  }
  if (p.type === "speaker") {
    const m = o.push || 0; disc(k, 0, 3 * u, 23 * u, "#0008"); disc(k, 0, 0, 23 * u, "#7d5a3c"); disc(k, 0, 0, 19 * u, "#2a1e15"); disc(k, 0, 0, (15.5 + 2.5 * m) * u, "#d9c08d"); disc(k, 0, 0, (7 + 1.6 * m) * u, "#5a4432"); k.strokeStyle = "#5a443288"; k.lineWidth = 1.5 * u; k.beginPath(); k.arc(0, 0, (11.5 + 2 * m) * u, 0, 7); k.stroke();
    if (o.ring) { k.strokeStyle = `rgba(255,240,190,${0.75 * o.ring})`; k.lineWidth = 3 * u; for (const q of [27, 34]) for (const a of [0, Math.PI]) { k.beginPath(); k.arc(0, 0, (q + 5 * (1 - o.ring)) * u, a - 0.55, a + 0.55); k.stroke(); } }
  }
  if (p.type === "capacitor") {
    const a = dx ? 24 * u : 20 * u, h = dx ? 20 * u : 24 * u, f = Math.min(1, Math.abs(p.vc || 0) / (o.full || 3)); rr(k, -a, -h + 3 * u, 2 * a, 2 * h, 7 * u); k.fillStyle = "#0008"; k.fill(); rr(k, -a, -h, 2 * a, 2 * h, 7 * u); k.fillStyle = "#33475e"; k.fill(); k.save(); k.clip(); k.fillStyle = "#8fbcf5"; k.fillRect(-a, h - 2 * h * f, 2 * a, 2 * h); if (f > 0.02) { k.fillStyle = "#dcebff"; k.fillRect(-a, h - 2 * h * f, 2 * a, 2 * u); } k.restore(); rr(k, -a, -h, 2 * a, 2 * h, 7 * u); k.strokeStyle = "#cfe0f7"; k.lineWidth = 2 * u; k.stroke();
    k.lineJoin = "round"; k.strokeStyle = f > 0.45 ? "#dcebffaa" : "#33475e"; const cw = f > 0.45 ? "#101a26" : "#f2f7ff"; word(k, p.value, 0, -6 * u, 13.5 * u, cw); word(k, "µF", 0, 8 * u, 12.5 * u, cw);
  }
  if (p.broken) { k.strokeStyle = "#f09a88"; k.lineWidth = 4 * u; k.lineCap = "round"; k.beginPath(); k.moveTo(13 * u, -21 * u); k.lineTo(23 * u, -11 * u); k.moveTo(23 * u, -21 * u); k.lineTo(13 * u, -11 * u); k.stroke(); }
  k.restore();
}
function light(x, y, r, rgb, a) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(0.35, `rgba(${rgb},${a * 0.38})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
const pace = i => Math.min(4.2, 0.62 * Math.pow(Math.abs(i) * 1000, 0.4)); // spacings per second: squeezed, so 1 mA and 1 A both read

const layer = p => p.type === "gate" ? 0 : p.type === "bridge" ? 2 : 1; // chips lie under wires, hop wires go over them
function draw(dt) {
  if (!sol) return; const u = S / 72, t = tNow; vmax = Math.max(3, ...sol.volts.filter(v => v !== undefined)); const slow = speed === 3 ? 0 : [1, 0.4, 0.15][speed];
  g.clearRect(0, 0, W, H); rr(g, 0, 0, W, H, 20); g.fillStyle = "#33241a"; g.fill(); g.save(); g.clip();
  g.strokeStyle = "#4d3929"; g.lineWidth = 3 * u; g.lineCap = "round"; for (const [a, b] of edges()) { const h = b - a === 1; g.beginPath(); g.moveTo(X(a) + (h ? S * 0.24 : 0), Y(a) + (h ? 0 : S * 0.24)); g.lineTo(X(b) - (h ? S * 0.24 : 0), Y(b) - (h ? 0 : S * 0.24)); g.stroke(); }
  for (let k = 0; k < c.cols * c.rows; k++) { disc(g, X(k), Y(k) + 1.5 * u, 6.5 * u, "#0007"); disc(g, X(k), Y(k), 6 * u, "#7a6038"); disc(g, X(k) - u, Y(k) - u, 3.4 * u, "#a5834a"); }
  const D = drag && drag.edge ? drag : tdrag && tdrag.edge ? tdrag : null, volt = k => sol.powered(k) ? sol.volts[k] : undefined, moving = drag && drag.kind === "move" ? drag.part : null;
  // the guided gap in the very first mission
  if (mission && mission.id === "loop" && !latched[0] && info.pegs.length === 2 && Math.abs(X(info.pegs[0]) - X(info.pegs[1])) + Math.abs(Y(info.pegs[0]) - Y(info.pegs[1])) < S * 1.1) { const [a, b] = info.pegs; g.setLineDash([8 * u, 8 * u]); g.strokeStyle = ACC; g.lineWidth = 4 * u; const h = Y(a) === Y(b); const cx = (X(a) + X(b)) / 2, cy = (Y(a) + Y(b)) / 2; rr(g, cx - (h ? 25 : 15) * u, cy - (h ? 15 : 25) * u, (h ? 50 : 30) * u, (h ? 30 : 50) * u, 12 * u); g.stroke(); g.setLineDash([]); }
  const glows = [];
  for (const p of c.parts.slice().sort((a, b) => layer(a) - layer(b))) {
    const x = X(p.a), y = Y(p.a), dx = Math.sign(X(p.b) - x), dy = Math.sign(Y(p.b) - y), b = E.glow(p, sol), len = p.m === undefined ? S : 2 * S; g.globalAlpha = p === moving ? 0.25 : 1;
    if (sel === p.id) { const h = 27 * u; rr(g, Math.min(x, X(p.b)) + (dx ? S * 0.08 : -h), Math.min(y, Y(p.b)) + (dy ? S * 0.08 : -h), dx ? len - S * 0.16 : 2 * h, dy ? len - S * 0.16 : 2 * h, 15 * u); g.strokeStyle = INK; g.lineWidth = 3 * u; g.stroke(); }
    part(g, p, x, y, dx, dy, S, { ca: vcol(volt(p.a)), cb: vcol(volt(p.b)), glow: b, full: Math.max(vmax, 3), amps: sol.I[p.id], push: Math.min(1, Math.abs(sol.I[p.id] || 0) / 0.09), ring: p.type === "speaker" ? ringing() : 0 }); g.globalAlpha = 1;
    if (b > 0) glows.push([(x + X(p.b)) / 2, (y + Y(p.b)) / 2, p.type === "lamp" ? "255,205,110" : { red: "255,80,60", green: "100,235,100", blue: "95,155,255" }[p.value], b]);
  }
  for (const k of new Set(c.parts.flatMap(p => p.m === undefined ? [p.a, p.b] : [p.a, p.m, p.b]))) { disc(g, X(k), Y(k) + 2 * u, 11 * u, "#0007"); disc(g, X(k), Y(k), 10.5 * u, BRASS); disc(g, X(k), Y(k), 6.5 * u, "#8f6f33"); disc(g, X(k) - 1.5 * u, Y(k) - 1.5 * u, 3 * u, "#f3dc9b"); }
  for (const p of c.parts) if (p.tag) { const h = p.b - p.a, up = Math.abs(h) > 1, x = (X(p.a) + X(p.b)) / 2 - (up ? 0.43 * S : 0), y = (Y(p.a) + Y(p.b)) / 2 - (up ? 0 : 0.44 * S), px = Math.max(12, 19 * u); g.font = `750 ${px}px Inter,system-ui,sans-serif`; const w = Math.max(px * 1.45, g.measureText(p.tag).width + px * 0.6); if (p.tag !== "L") { rr(g, x - w / 2, y - px * 0.72, w, px * 1.44, px * 0.4); g.fillStyle = "#1a110c"; g.fill(); word(g, p.tag, x, y + 0.5, px, E.isContact(p) ? ACC : INK, 750); } }
  g.globalCompositeOperation = "lighter"; for (const [x, y, rgb, b] of glows) light(x, y, S * (0.5 + 1.15 * b), rgb, Math.min(0.85, 0.25 + 0.5 * b)); g.globalCompositeOperation = "source-over";
  // moving dots: conventional current, from + round to −
  for (const p of c.parts) {
    const i = sol.I[p.id] || 0; if (Math.abs(i) < 5e-5 || p === moving) continue; const f = i > 0, x0 = X(f ? p.a : p.b), y0 = Y(f ? p.a : p.b), dx = Math.sign(X(f ? p.b : p.a) - x0), dy = Math.sign(Y(f ? p.b : p.a) - y0);
    phase[p.id] = still.matches ? 0.5 : ((phase[p.id] || 0) + pace(i) * dt * slow) % 1; const r = (2.5 + Math.min(1.4, Math.abs(i) * 6)) * u;
    if (p.type === "gate") continue;
    if (p.type === "transistor" || p.type === "bridge") { for (let n = 0; n < 7; n++) { const q = (n + phase[p.id]) / 7, [d, w] = through(q); if (p.type === "transistor" && (f ? d > 0.27 && d < 0.73 : d > 1.27 && d < 1.73)) continue; /* keep the label clear */ const z = f ? 1 : -1, x = x0 + S * (dx * d - dy * w * z), y = y0 + S * (dy * d + dx * w * z); disc(g, x, y, r + 1.4 * u, "#1a110cb0"); disc(g, x, y, r, "#fffbe6"); } continue; }
    for (let n = 0; n < 3; n++) { const s = (n + phase[p.id]) / 3, body = p.type !== "wire" && s > 0.17 && s < 0.83; if (body && p.type !== "led" && p.type !== "lamp" && !(E.isContact(p))) { if (p.type === "capacitor" || p.type === "resistor" || p.type === "battery" || p.type === "speaker") continue; } const x = x0 + dx * S * s, y = y0 + dy * S * s; if (still.matches) { g.save(); g.translate(x, y); g.rotate(Math.atan2(dy, dx)); g.strokeStyle = "#fffbe6"; g.lineWidth = 2.5 * u; g.beginPath(); g.moveTo(-3 * u, -4 * u); g.lineTo(3 * u, 0); g.lineTo(-3 * u, 4 * u); g.stroke(); g.restore(); } else { disc(g, x, y, r + 1.4 * u, "#1a110cb0"); disc(g, x, y, r, "#fffbe6"); } }
  }
  const beat = still.matches ? 1 : 0.5 + 0.5 * Math.sin(t * 6), show = info.kind === "bad" || told || !info.answer;
  if (show) { for (const k of info.pegs) { g.beginPath(); g.arc(X(k), Y(k), (14 + 5 * beat) * u, 0, 7); g.strokeStyle = `rgba(134,201,189,${0.45 + 0.55 * beat})`; g.lineWidth = 4 * u; g.stroke(); }
    for (const id of info.parts) { const p = c.parts.find(q => q.id === id); if (!p || info.kind === "good" || info.kind === "idle") continue; g.strokeStyle = info.kind === "bad" ? `rgba(255,110,85,${0.25 + 0.6 * beat})` : `rgba(134,201,189,${0.3 + 0.7 * beat})`; g.lineWidth = 4 * u; const x = Math.min(X(p.a), X(p.b)), y = Math.min(Y(p.a), Y(p.b)), h = X(p.a) !== X(p.b), len = p.m === undefined ? S : 2 * S, q = p.type === "wire" ? 13 * u : 28 * u; rr(g, x + (h ? S * 0.1 : -q), y + (h ? -q : S * 0.1), h ? len - S * 0.2 : 2 * q, h ? 2 * q : len - S * 0.2, 13 * u); g.stroke(); } }
  if (D) { const a = D.edge[0], h = D.edge[1] - a === 1, len = S * (D.edge.length - 1), x = X(a), y = Y(a), q = 26 * u; rr(g, x + (h ? S * 0.12 : -q), y + (h ? -q : S * 0.12), h ? len - S * 0.24 : 2 * q, h ? 2 * q : len - S * 0.24, 13 * u); g.fillStyle = "#86c9bd44"; g.fill(); g.strokeStyle = ACC; g.lineWidth = 3 * u; g.stroke(); }
  if (cur) { const [x, y] = [M + cur[0] * S / 2, M + cur[1] * S / 2]; rr(g, x - 30 * u, y - 30 * u, 60 * u, 60 * u, 14 * u); g.strokeStyle = ACC; g.lineWidth = 3 * u; g.stroke(); }
  if (st.volts) for (const k of new Set(c.parts.flatMap(p => p.m === undefined ? [p.a, p.b] : [p.a, p.m, p.b]))) { const v = volt(k); if (v === undefined) continue; const s = v.toFixed(1); g.font = `650 ${Math.max(11, 12 * u)}px Inter,system-ui,sans-serif`; const w = g.measureText(s).width + 8 * u, x = X(k) + 17 * u, y = Y(k) - 17 * u; rr(g, x - w / 2, y - 9 * u, w, 18 * u, 6 * u); g.fillStyle = DARK; g.fill(); word(g, s, x, y + 0.5, Math.max(11, 12 * u), INK, 650); }
  puffs = puffs.filter(q => (q.t += dt) < q.life); for (const q of puffs) { const f = q.t / q.life; if (q.flash) { g.globalCompositeOperation = "lighter"; light(q.x, q.y, S * 1.6 * (1 - f * 0.4), "255,230,190", 0.9 * (1 - f)); g.globalCompositeOperation = "source-over"; } else disc(g, q.x + q.vx * f, q.y - 46 * u * f, (5 + 13 * f) * u, `rgba(190,175,160,${0.38 * (1 - f)})`); }
  g.restore();
}

// ---------- words under the board ----------
let sayKey = "";
function speak() {
  let q = info; const rh = rhythm(); if (rh && q.kind !== "bad") q = { kind: "good", text: rh, pegs: [], parts: [] };
  const co = mission && mission.coach && q.kind !== "bad" ? mission.coach(E, c, sol, mem) : null; if (co) q = { kind: "warn", text: co, pegs: [], parts: [] };
  const tr = tabNow(); if (tr && info.kind !== "bad" && !(told && info.answer && !tr.row.right)) { const [t, good] = tellRow(tr); q = { kind: good ? "good" : "dark", text: t, pegs: [], parts: [], why: !good && info.answer }; }
  const quiet = q.answer && !told, L = E.lights(c).filter(p => !E.lit(p, sol)), text = quiet ? (L.length > 1 && L.length < E.lights(c).length ? "Something here is still dark." : L.length ? `The ${E.NAME[L[0].type]} is dark.` : "Nothing is flowing.") + " Want to know why?" : q.text;
  const canUndo = q.kind === "bad" && undo.length > 0;
  if ($("saytext").textContent !== text) $("saytext").textContent = text; $("say").className = q.kind; $("why").hidden = !(quiet || q.why); $("fix").hidden = !canUndo;
  const key = text.replace(/[\d.]+/g, ""); if (key !== sayKey) { sayKey = key; $("live").textContent = text; }
}
// Something going on and off by itself needs its own words.
function rhythm() {
  if (hz && speed === 0) return `The speaker is playing a note: ${Math.round(hz)} Hz, which means ${Math.round(hz)} ticks a second. ${st.sound && !press && performance.now() > loudUntil ? "I turned it down. Tap the speaker to hear it again." : "That is far too fast to see, so the picture is slowed down."}`;
  for (const p of c.parts) { const t = E.pace(p); if (!t || p.clock - p.ups[2] > t * 1.6) continue; const n = E.NAME[p.type]; if (p.type === "speaker" && t < 0.013) return `The speaker is playing a note: about ${Math.round(1 / t)} Hz, which means that many ticks a second.`; return t < 0.5 ? `The ${n} is ${p.type === "speaker" ? "ticking" : "blinking"} by itself, about ${Math.round(1 / t)} times a second.` : `The ${n} is ${p.type === "speaker" ? "ticking" : "blinking"} by itself, once every ${t.toFixed(1)} seconds.`; }
  return "";
}
// ---------- the table of every setting ----------
const tabs = () => mission && mission.tabs ? mission.tabs[Math.min(mission.tabs.length - 1, done() ? 99 : Math.max(0, latched.length ? mission.goals.findIndex((x, i) => !latched[i]) : 0))] : null;
function tabNow() { const t = tabs(); if (!t) return null; const rows = E.table(c, t), k = t.in.reduce((a, n, i) => { const p = c.parts.find(q => q.tag === n); return a + (p && p.closed ? 1 << i : 0); }, 0); return { t, rows, k, row: rows[k] }; }
const nameRow = (t, r) => t.label ? t.label(r.set) : r.names.length === 0 ? "none" : r.names.length === t.in.length && t.in.length === 2 ? "both" : r.names.join(" ");
function tellRow({ t, row, rows }) {
  const rest = rows.every(r => r.right) ? "That's right." : "Next, fix the settings marked ✗.";
  const live = t.out.map(n => { const p = c.parts.find(q => q.tag === n); return !!p && E.lit(p, sol); }), good = row.right && live.every((v, i) => v === row.want[i]); if (t.tell) return [t.tell(row.set, live, row.want) + (good && rest !== "That's right." ? " " + rest : ""), good];
  const on = row.names.length ? row.names.join(" and ") + (row.names.length > 1 ? " are on" : " is on") : t.in.length > 1 ? "Every switch is off" : `${t.in[0]} is off`, w = row.want[0];
  return [good ? `${on}, and the light is ${w ? "on" : "dark"}. ${rest}` : `${on}. The light should be ${w ? "on" : "dark"}, but it's ${live[0] ? "on" : "dark"}.`, good];
}
let tabKey = "";
function drawTab() {
  const T = $("tab"), n = tabNow(); T.hidden = !n; if (!n) { tabKey = ""; return; } const key = mission.id + n.rows.map(r => +r.right).join("") + n.k + mission.tabs.indexOf(n.t); if (key === tabKey) return; tabKey = key;
  if (T.children.length !== n.rows.length) { T.replaceChildren(...n.rows.map((r, k) => { const b = document.createElement("button"); b.onclick = () => setRow(k); b.append(document.createElement("span"), document.createElement("i")); return b; })); T.dataset.n = n.rows.length; }
  n.rows.forEach((r, k) => { const b = T.children[k]; b.className = r.right ? "ok" : "no"; b.setAttribute("aria-pressed", k === n.k); b.firstChild.textContent = nameRow(n.t, r); b.setAttribute("aria-label", `${nameRow(n.t, r)}: ${r.right ? "right" : "not right yet"}. Set the switches this way.`); });
}
function setRow(k) { const t = tabs(); mark(); t.in.forEach((n, i) => { const p = c.parts.find(q => q.tag === n); if (p) p.closed = !!(k >> i & 1); }); snd("click"); touched(); }
$("why").onclick = () => { told = true; speak(); };
let readKey = "";
function readout() {
  const p = c.parts.find(q => q.id === sel), R = $("read"), key = p ? [p.id, p.type, p.broken, p.value].join() : "none" + Math.round(vmax);
  if (key !== readKey) {
    readKey = key;
    if (!p) R.innerHTML = `<div class="legend">Wire color is push: 0 V<span class="bar"></span>${Math.round(vmax)} V. Moving dots are current. Tap a part to measure it.</div>`;
    else {
      const v = VALUES[p.type], i = v ? v.indexOf(p.value) : 0;
      R.innerHTML = `<div class="txt"><b></b><span></span></div>` + (p.type === "capacitor" ? `<canvas id="trace" width="192" height="114" aria-hidden="true"></canvas>` : "") + (p.broken ? `<button data-a="new" class="main">Put in a new one</button>` : (v ? `<div class="step"><button data-a="less" aria-label="Previous size" ${i ? "" : "disabled"}>‹</button><span>${show(p)}</span><button data-a="more" aria-label="Next size" ${i < v.length - 1 ? "" : "disabled"}>›</button></div>` : "") + (["led", "battery", "transistor"].includes(p.type) && !p.fixed ? `<button data-a="turn">Turn</button>` : "") + (p.type === "capacitor" ? `<button data-a="empty">Empty it</button>` : "")) + (p.broken || p.fixed || p.type === "capacitor" ? "" : `<button data-a="remove">Remove</button>`);
      for (const b of R.querySelectorAll("[data-a]")) b.onclick = () => { const q = c.parts.find(z => z.id === sel); if (q) ({ new: () => renew(q), less: () => setVal(q, -1), more: () => setVal(q, 1), turn: () => turn(q), empty: () => empty(q), remove: () => remove(q) })[b.dataset.a](); readout(); };
    }
  }
  if (p) {
    const v = Math.abs(E.across(p, sol)), i = Math.abs(sol.I[p.id] || 0), T = R.querySelector(".txt"); T.firstChild.textContent = p.type === "led" ? p.value[0].toUpperCase() + p.value.slice(1) + " LED" : p.type === "gate" ? p.value + " chip" : PARTS.find(q => q[0] === p.type)[1];
    T.lastChild.textContent = p.broken ? "Burned out" : p.type === "gate" ? `In: ${p.x ? "on" : "off"}, ${p.y ? "on" : "off"}. Out: ${p.on ? "on" : "off"}` : p.type === "transistor" ? `Middle ${E.A(sol.IB[p.id] || 0)}, main ${E.A(i)}` : p.type === "capacitor" ? E.VV(v) : `${E.VV(v)}, ${E.A(i)}`;
    if (p.type === "capacitor" && $("trace")) { const k = $("trace").getContext("2d"); k.clearRect(0, 0, 192, 114); k.fillStyle = DARK; k.fillRect(0, 0, 192, 114); k.strokeStyle = "#8fbcf5"; k.lineWidth = 5; k.beginPath(); trace.forEach((z, n) => { const y = 106 - 98 * Math.min(1, z / vmax); n ? k.lineTo(n / 119 * 192, y) : k.moveTo(0, y); }); k.stroke(); }
  }
}
function draw_goals() {
  $("name").textContent = mission ? `${st.at + 1}. ${mission.title}` : "Free build"; $("goals").hidden = !mission; $("freenote").hidden = !!mission; $("freenote").textContent = exNote || "Build anything. Pick a part, then tap or drag it onto the board.";
  $("hintbtn").hidden = !mission || done(); $("again").textContent = mission ? "Start over" : "Clear the board"; $("recap").hidden = !done(); $("next").hidden = !done(); $("next").textContent = st.at < MISSIONS.length - 1 ? "Next mission" : "Free build";
  $("goals").className = done() ? "" : "busy"; $("count").textContent = mission && !done() ? `Step ${1 + mission.goals.findIndex((x, i) => !latched[i])} of ${mission.goals.length}` : "";
  if (!mission) return; let now = false;
  const G = mission.goals.concat(done() && mission.extra ? ["Extra: " + mission.extra[0].toLowerCase() + mission.extra.slice(1)] : []);
  $("goals").replaceChildren(...G.map((t, i) => { const li = document.createElement("li"), cl = latched[i] ? "done" : now ? "later" : (now = true, "now"); li.className = cl; li.append(document.createElement("i"), Object.assign(document.createElement("span"), { textContent: t })); return li; }));
}
$("hintbtn").onclick = () => { if (!mission) return; const h = $("hint"); h.hidden = false; h.textContent = mission.hints[Math.max(0, mission.goals.findIndex((x, i) => !latched[i]))]; };
$("again").onclick = () => { if (mission) open(st.at, true); else { mark(); c.parts = []; sel = null; exNote = ""; touched(); draw_goals(); } };
$("recap").onclick = () => finish(); $("next").onclick = () => step_on();
const step_on = () => st.at < MISSIONS.length - 1 ? open(st.at + 1) : open(-1);

// ---------- panels ----------
const hide = () => { for (const k of ["win", "sheet", "shade"]) $(k).hidden = true; };
$("shade").onclick = hide;
function finish() {
  const m = mission, w = $("win"); w.replaceChildren(); const el = (t, x, k) => { const n = document.createElement(t); n.textContent = x; if (k) n.className = k; w.append(n); return n; };
  el("h2", m.idea).id = "wint"; el("p", m.learned); el("p", "To explain it: " + m.say[0].toLowerCase() + m.say.slice(1), "say"); if (m.extra && !latched[m.goals.length]) el("p", "Something extra: " + m.extra[0].toLowerCase() + m.extra.slice(1) + "."); if (m.kit) el("p", "If you have a real kit: " + m.kit[0].toLowerCase() + m.kit.slice(1), "kit"); if (m.warn) el("p", m.warn, "kit");
  const r = el("div", "", "row"), a = Object.assign(document.createElement("button"), { textContent: "Keep playing" }), b = Object.assign(document.createElement("button"), { textContent: st.at < MISSIONS.length - 1 ? "Next mission" : "Open free build", className: "main" }); a.onclick = hide; b.onclick = step_on; r.append(a, b); w.hidden = false; b.focus({ preventScroll: true });
}
$("menu").onclick = () => {
  const s = $("sheet"), n = MISSIONS.filter(m => st.seen[m.id]).length;
  const home = document.documentElement.dataset.home;
  s.innerHTML = `${home ? `<a class="home" href="${home}">← Atlas</a>` : ""}<h2>Loopboard</h2><p>Snap parts together and see the electricity run. ${n ? n + " of " + MISSIONS.length + " missions done." : "Thirty short missions, or build what you like."}</p>
  <div class="row"><button data-free class="${mission ? "" : "main"}">Free build</button><button data-x="volts" aria-pressed="${st.volts}">Volts on pegs: ${st.volts ? "on" : "off"}</button><button data-x="sound" aria-pressed="${st.sound}">Sound: ${st.sound ? "on" : "off"}</button></div>
  <ul id="list">${MISSIONS.map((m, i) => `${m.part ? `<li class="part">${m.part}</li>` : ""}<li><button data-m="${i}" class="${st.seen[m.id] ? "ok" : ""} ${mission === m ? "on" : ""}"><span>${st.seen[m.id] ? "✓" : i + 1}</span><b>${m.title}</b><small>${m.idea}</small></button></li>`).join("")}</ul>
  <h3>Ready-made boards for free build</h3><div class="row">${EXAMPLES.map((x, i) => `<button data-e="${i}">${x.name}</button>`).join("")}</div>
  <details><summary>What is simplified here</summary><ul><li>Dots show the usual textbook direction, from + to −. The electrons themselves drift the other way.</li><li>Dot speed is squeezed, so tiny and huge currents both fit. Faster always means more.</li><li>A lamp here always holds current back by 30 Ω. A real one starts lower and rises as it heats up.</li><li>Batteries never run down, and resistors and wires never burn.</li><li>A speaker here holds back 30 Ω, and the notes come from the circuit's own current, cleaned up a little.</li><li>A chip gets its power through the board. Real ones have separate pegs for + and −.</li><li>A chip here takes about three thousandths of a second to answer, so you can watch it in slow time. A real one takes a few billionths.</li><li>Real large capacitors have a + side and must go in the right way round. These don't mind.</li></ul></details>
  <div class="row" style="margin-top:12px"><button data-close>Close</button></div>`;
  s.onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.m) open(+b.dataset.m); else if ("free" in b.dataset) open(-1); else if (b.dataset.e) { const x = EXAMPLES[b.dataset.e]; open(-1); mark(); const w = x.cols || 5, mv = k => k % w + (k / w | 0) * FREE.cols; c.parts = E.build(x.start, w, x.rows).parts.map(p => ({ ...p, a: mv(p.a), b: mv(p.b), ...(p.m === undefined ? {} : { m: mv(p.m) }) })); nextId = c.parts.length + 1; exNote = x.note; touched(); draw_goals(); } else if (b.dataset.x) { st[b.dataset.x] = !st[b.dataset.x]; save(); $("menu").onclick(); } else hide(); };
  $("shade").hidden = false; s.hidden = false; s.querySelector("button").focus({ preventScroll: true });
};
$("speed").onclick = () => { speed = (speed + 1) % 4; $("speed").textContent = SPEEDS[speed][1]; idle = false; };

// ---------- sound ----------
let ac; const audio = () => { if (!st.sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); } catch (e) {} };
function snd(k) {
  if (!st.sound || !ac) return; const t = ac.currentTime, tone = (f, d, v, type = "sine", w = 0, to) => { const o = ac.createOscillator(), a = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + w); if (to) o.frequency.exponentialRampToValueAtTime(to, t + w + d); a.gain.setValueAtTime(v, t + w); a.gain.exponentialRampToValueAtTime(0.0001, t + w + d); o.connect(a).connect(ac.destination); o.start(t + w); o.stop(t + w + d); };
  if (k === "snap") { tone(420, 0.05, 0.16, "triangle", 0, 180); tone(1500, 0.02, 0.05, "square"); } if (k === "lift") tone(260, 0.07, 0.1, "triangle", 0, 420); if (k === "click") tone(900, 0.025, 0.08, "square", 0, 500); if (k === "tick") tone(700, 0.02, 0.05, "triangle");
  if (k === "pop") { tone(190, 0.22, 0.3, "sawtooth", 0, 45); tone(2400, 0.05, 0.1, "square", 0, 300); } if (k === "goal") { tone(587, 0.16, 0.11, "sine"); tone(880, 0.3, 0.11, "sine", 0.1); } if (k === "win") [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.34, 0.1, "sine", i * 0.09));
}

// Real sound from the circuit: single clicks when the speaker's current jumps, or its own wave, looped, when it is a note.
let hz = 0, ear = null, queue = [], notes = new Map(), tune = null, loudUntil = 0, lastClick = -9;
function loud() { loudUntil = performance.now() + 9000; }
const sign = q => q.parts.map(p => [p.type, p.a, p.m, p.b, p.value, p.closed, p.broken].join()).sort().join("|");
function hark() { // called when the circuit changes: look up its note, or work it out over the next few frames
  const half = ear; ear = null; queue = []; if (!E.ofType(c, "speaker").length || !E.ofType(c, "transistor").length) { hz = 0; return; }
  const now = sign(c), keys = E.ofType(c, "button"); hz = notes.has(now) ? notes.get(now).hz : 0; if (!notes.has(now)) { if (half && half.k === now) ear = half; else queue.push([now, E.clone(c)]); }
  if (!press) for (const b of keys) { const d = E.change(c, p => { if (p.id === b.id) p.closed = true; }), k = sign(d); if (!notes.has(k)) queue.push([k, d]); } // get each key ready before it is pressed
}
function listenOn() {
  if (!ear && queue.length) { const [k, d] = queue.shift(); ear = { k, e: E.listen(d) }; } if (!ear) return; const t = performance.now(); while (performance.now() - t < (press ? 11 : 5)) if (ear.e.run(12)) { if (notes.size > 60) notes.clear(); notes.set(ear.k, ear.e); if (ear.k === sign(c)) { hz = ear.e.hz; idle = false; } ear = null; break; }
}
function playNote() {
  const want = st.sound && ac && hz && speed === 0 && !document.hidden && (press || performance.now() < loudUntil) ? sign(c) : null; if (tune && tune.k !== want) { tune.g.gain.setTargetAtTime(0, ac.currentTime, 0.02); tune.o.stop(ac.currentTime + 0.15); tune = null; }
  if (!want || tune || !notes.has(want)) return; const w = notes.get(want).wave, mid = w.reduce((a, b) => a + b) / w.length, top = Math.max(...w.map(v => Math.abs(v - mid))) || 1, b = ac.createBuffer(1, w.length, 25000), d = b.getChannelData(0); w.forEach((v, i) => d[i] = (v - mid) / top);
  const o = ac.createBufferSource(), a = ac.createGain(), f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 3200; o.buffer = b; o.loop = true; a.gain.value = 0; a.gain.setTargetAtTime(0.13, ac.currentTime, 0.008); o.connect(f).connect(a).connect(ac.destination); o.start(); tune = { k: want, o, g: a };
}
function tick(when, amp) { if (!st.sound || !ac || !(press || performance.now() < loudUntil + 12000)) return; const t = ac.currentTime + when, o = ac.createOscillator(), a = ac.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(330, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.03); a.gain.setValueAtTime(Math.min(0.35, amp * 4), t); a.gain.exponentialRampToValueAtTime(0.0001, t + 0.045); o.connect(a).connect(ac.destination); o.start(t); o.stop(t + 0.05); }
const ringing = () => hz && speed === 0 ? 0.6 + 0.4 * Math.sin(tNow * 30) : Math.max(0, 1 - (tNow - lastClick) / 0.18);
document.addEventListener("visibilitychange", playNote);

// ---------- the clock ----------
let last = 0, lastJudge = 0, checkT = 0, lastTrace = 0, slowT = 0;
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; tNow += dt; const sim = dt * SPEEDS[speed][0];
  if (dirty) hark(); listenOn(); playNote();
  if (dirty || !idle) {
    const prev = sol, ev = [], note = hz && speed === 0; let clicks = 0, flips = false; if (sim > 0) {
      const spk = E.ofType(c, "speaker")[0], fine = hz ? 1 / hz / 60 : spk || E.ofType(c, "transistor").length ? 0.001 : 0.002, n = note ? 1 : Math.min(60, Math.max(1, Math.ceil(sim / fine))), h = note ? 1 / hz / 72 : sim / n;
      for (let k = 0; k < n; k++) { const was = spk && sol ? sol.I[spk.id] || 0 : 0; sol = E.step(c, h, sol); flips = flips || !!sol.flipped; if (spk && !note) { const j = Math.abs((sol.I[spk.id] || 0) - was); if (j > 0.012) { lastClick = tNow; if (clicks++ < 4) tick(k / n * dt, j); } } ev.push(...sol.events); if (sol.events.length) sol = E.step(c, 1e-6, sol); } } else sol = E.step(c, 1e-7, prev);
    for (const x of ev) { const p = c.parts.find(q => q.id === x.id), px = (X(p.a) + X(p.b)) / 2, py = (Y(p.a) + Y(p.b)) / 2; snd("pop"); if (!still.matches) { puffs.push({ x: px, y: py, t: 0, life: 0.35, flash: true }); for (let k = 0; k < 6; k++) puffs.push({ x: px, y: py, vx: (k - 2.5) * 9, t: -k * 0.06, life: 1.1 }); } if (press && pressSnap) mark(pressSnap); sel = p.id; dirty = true; }
    checkT += sim; const moving = flips || c.parts.some(p => p.type === "capacitor" || p.heat > 0 || p.wait > 0);
    if (dirty || now - lastExplain > 220) { if (dirty || !rhythm()) info = E.explain(c, sol); else info = { kind: "good", text: "", pegs: [], parts: [] }; lastExplain = now; speak(); }
    if (mission && (dirty || checkT >= 0.03 || ev.length || flips || now - lastJudge > 120)) judge(Math.max(checkT, 0)), checkT = 0, lastJudge = now;
    if (dirty) { save(); buttons(); } idle = !moving && !dirty && !timed(); dirty = false; if (flips) lastExplain = 0; // say what the lights show once the chips have settled
  } else if (mission && mission.id === "share" && !latched[1]) judge(0);
  const w = c.parts.find(p => p.id === sel); if (w && w.type === "capacitor") { lastTrace += sim || 0; const every = SPEEDS[speed][0] * 0.06; if (every && lastTrace >= every) { lastTrace = 0; trace.push(Math.abs(w.vc)); if (trace.length > 120) trace.shift(); } }
  if (hz || queue.length || ear) idle = false; readout(); drawTab(); draw(dt);
}
const timed = () => mission && !done();
function judge(dt) {
  const p = c.parts.find(q => q.id === sel); ui.selected = p ? p.type : null; ui.speed = SPEEDS[speed][0]; ui.got = latched; ui.hz = hz; ui.listening = !!ear || queue.length > 0; const r = mission.check(E, c, sol, mem, dt, ui), n = mission.goals.length; let got = false;
  for (let i = 0; i < r.length; i++) if (r[i] && !latched[i] && (i === 0 || latched[i - 1])) { latched[i] = true; got = true; if (i === 0) ui.picked = false; if (i < n - 1) break; }
  if (!got) return; const all = done(); st.goals[mission.id] = latched.slice(); draw_goals(); $("hint").hidden = true;
  if (all && !mem.finished) { mem.finished = true; st.seen[mission.id] = true; snd("win"); const m = mission; setTimeout(() => { if (mission === m && $("sheet").hidden) finish(); }, 1500); } else snd("goal"); save();
}

// ---------- start ----------
function icons() { const d = Math.min(3, devicePixelRatio || 1); for (const b of $("tray").children) { if (b.hidden) continue; const k = b.firstChild, w = k.clientWidth || 58, h = k.clientHeight || 32; k.width = w * d; k.height = h * d; const q = k.getContext("2d"); q.setTransform(d, 0, 0, d, 0, 0); const two = isLong(b.dataset.t), L = two ? w / 2.05 : Math.min(w, h / 0.69); q.save(); part(q, { type: b.dataset.t, value: valueOf(b.dataset.t), vc: 1.2 }, (w - L * (two ? 2 : 1)) / 2, h / 2 + 1, 1, 0, L, { ca: "rgb(201,185,107)" }); q.restore(); } }
function start(data) {
  let s = data && data.boards ? data : null; if (!s) try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (s && s.boards) st = { ...st, ...s }; $("speed").textContent = SPEEDS[0][1]; open(st.free ? -1 : Math.min(st.at || 0, MISSIONS.length - 1)); icons(); requestAnimationFrame(frame);
}
const ro = new ResizeObserver(() => { size(); icons(); }); ro.observe($("board"));
if (document.fonts) document.fonts.ready.then(() => icons());
window.Loopboard = { get c() { return c; }, get sol() { return sol; }, get latched() { return latched; }, get mission() { return mission; }, X, Y, open }; // for tests
window.claude?.hot?.snapshot?.(() => state());
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}
