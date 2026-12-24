const { Loop: E } = require("../site/engine.js"); let bad = 0, n = 0;
const ok = (name, got, want, tol = 0.01) => { n++; const pass = typeof want === "boolean" ? got === want : Math.abs(got - want) <= Math.abs(want) * tol + 1e-9; if (!pass) bad++; console.log((pass ? "ok   " : "FAIL ") + name + "  got " + got + "  want " + want); };
let id; const C = 5, D = { E: 1, W: -1, S: C, N: -C };
const mk = s => { id = 0; return { cols: C, rows: 5, parts: s.trim().split(/\s*;\s*/).filter(Boolean).map(t => { const [type, xy, dir, val] = t.split(/\s+/), [x, y] = xy.split(",").map(Number), a = x + y * C; const v = val === undefined ? undefined : isNaN(+val) ? val : +val; return { id: ++id, type, a, b: a + D[dir], value: v, closed: v === "on", vc: 0 }; }) }; };
module.exports = { mk, ok, E };
const I = (c, t, k = 0) => { const s = E.solve(c); return s.I[E.ofType(c, t)[k].id]; };
// Loop: battery on left going up (minus bottom, plus top), wire on top, lamp on right going down, wire on bottom.
let c = mk("battery 0,1 N; wire 0,0 E; lamp 1,0 S; wire 1,1 W");
ok("one lamp: 3/(0.3+30+0.02)", I(c, "lamp"), 3 / 30.32, 1e-6);
c = mk("battery 0,1 N; lamp 0,0 E; wire 1,0 E; lamp 2,0 S; wire 2,1 W; wire 1,1 W");
ok("two lamps in series: 3/60.33", I(c, "lamp"), 3 / 60.33, 1e-6);
c = mk("battery 0,1 N; wire 0,0 E; wire 1,0 E; lamp 1,0 S; lamp 2,0 S; wire 2,1 W; wire 1,1 W");
{ const R2 = 30.02, Rp = 1 / (1 / 30 + 1 / R2), It = 3 / (0.3 + 0.02 + Rp); ok("two lamps in parallel, battery total", I(c, "battery"), It, 1e-6); ok("  near lamp", I(c, "lamp", 0), It * Rp / 30, 1e-6); }
c = mk("battery 0,1 N; wire 0,0 E; wire 1,0 S; wire 1,1 W"); ok("short circuit: 3/0.33", I(c, "battery"), 3 / 0.33, 1e-6); ok("  flagged as short", E.shorted(c, E.solve(c)), true);
c = mk("battery 0,1 N; wire 0,0 E; lamp 1,0 S"); ok("open circuit: no current", I(c, "lamp"), 0); ok("  explained as gap", E.explain(c, E.solve(c)).pegs.length, 2);
c = mk("battery 0,1 N; battery 0,2 N; wire 0,0 E; lamp 1,0 S; wire 1,1 S; wire 1,2 W"); ok("two batteries in line: 6/30.63", I(c, "lamp"), 6 / 30.63, 1e-6);
c = mk("battery 0,1 N; battery 0,1 S; wire 0,0 E; lamp 1,0 S; wire 1,1 S; wire 1,2 W"); ok("batteries opposed: nothing", Math.abs(I(c, "lamp")) < 1e-9, true);
// LED: independent bisection on the whole loop
const loopLed = (R, Vf, V = 3, r = 0.3) => { const nvt = 0.0517, Is = 0.01 / (Math.exp((Vf - 0.1) / nvt) - 1); let lo = 0, hi = 1; for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; (nvt * Math.log(m / Is + 1) + m * (10 + R + r) > V) ? hi = m : lo = m; } return lo; };
c = mk("battery 0,1 N; resistor 0,0 E 100; led 1,0 S red; wire 1,1 W"); ok("LED with 100 ohm", I(c, "led"), loopLed(100.01, 1.8), 1e-5);
c = mk("battery 0,1 N; wire 0,0 E; led 1,0 S red; wire 1,1 W"); ok("LED with no resistor", I(c, "led"), loopLed(0.02, 1.8), 1e-5);
{ let s, t = 0; const d = E.clone(c); while (t < 2 && !E.ofType(d, "led")[0].broken) { s = E.step(d, 0.002, s); t += 0.002; } ok("  burns out, seconds", t, 0.145, 0.15); }
c = mk("battery 0,1 N; resistor 0,0 E 100; led 1,1 N red; wire 1,1 W"); ok("LED backward: no current", Math.abs(I(c, "led")) < 1e-7, true); ok("  explained", /backward/.test(E.explain(c, E.solve(c)).text), true);
c = mk("battery 0,1 N; resistor 0,0 E 100; led 1,0 S green; led 1,1 S green; wire 1,2 W; wire 0,2 N"); ok("two greens on 3 V: not enough push", /enough push/.test(E.explain(c, E.solve(c)).text), true);
// Capacitor charging, compared with 3(1-e^-t/RC)
c = mk("battery 0,1 N; resistor 0,0 E 1000; capacitor 1,0 S 1000; wire 1,1 W");
{ const tau = (1000 + 0.3 + 0.01 + 0.05) * 1e-3; let s; for (let k = 1; k <= 2500; k++) { s = E.step(c, 0.002, s); if (k === 500 || k === 1500 || k === 2500) ok("capacitor at " + k * 0.002 + " s", c.parts[2].vc, 3 * (1 - Math.exp(-k * 0.002 / tau)), 0.002); } }
c = mk("battery 0,1 N; wire 0,0 E; capacitor 1,0 S 1000; wire 1,1 W"); { let s, big = 0; for (let k = 0; k < 50; k++) { s = E.step(c, 0.002, s); big = Math.max(big, Math.abs(s.I[1])); } ok("capacitor straight on a battery settles at 3 V", c.parts[2].vc, 3, 1e-3); }
// Unbalanced bridge (not series or parallel): five resistors, solved by hand through the matrix below
// top T=(1,0)...: A(1,0) feeds B(1,1)?? layout: A=1,0  L=0,1 via wire  see parts
c = mk(`battery 4,2 N; battery 4,1 N; wire 1,0 E; wire 2,0 E; wire 3,0 E; wire 4,3 N;
 wire 1,0 S; wire 2,0 S; resistor 1,1 S 100; resistor 2,1 S 330; resistor 1,2 E 1000; resistor 1,2 S 2200; resistor 2,2 S 100; wire 1,3 E; wire 2,3 E; wire 3,3 E`);
{ // ideal wires: x = left mid, y = right mid, supply 6 V through 0.6 ohm
  // (T-x)/100=(x-y)/1000+x/2200 ; (T-y)/330+(x-y)/1000=y/100 ; T=6-0.6*I, I=(T-x)/100+(T-y)/330
  let T = 6, x, y; for (let k = 0; k < 100; k++) { const a = 1 / 100 + 1 / 1000 + 1 / 2200, b = -1 / 1000, d = 1 / 330 + 1 / 1000 + 1 / 100, e = T / 100, f = T / 330, det = a * d - b * b; x = (e * d - b * f) / det; y = (a * f - b * e) / det; T = 6 - 0.6 * ((T - x) / 100 + (T - y) / 330); }
  ok("bridge: current through the middle resistor", I(c, "resistor", 2), (x - y) / 1000, 0.002); ok("bridge: battery current", I(c, "battery"), (T - x) / 100 + (T - y) / 330, 0.002); }
// Loose parts and separate pieces
c = mk("battery 0,1 N; wire 0,0 E; lamp 1,0 S; wire 1,1 W; led 3,3 E red; resistor 3,1 S 100; capacitor 4,1 S 1000"); { const s = E.solve(c); ok("loose parts do not disturb the lamp", s.I[3], 3 / 30.32, 1e-6); ok("  solved cleanly", s.ok && Object.values(s.I).every(Number.isFinite), true); }
// Current in = current out at every peg, on 3000 random boards, none may hang or give NaN
{ let worst = 0, fails = 0, slow = 0, r = 7; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647; const T = ["battery", "wire", "wire", "wire", "switch", "lamp", "resistor", "led", "led", "capacitor"], vals = { resistor: [100, 330, 1000, 10000], led: ["red", "green", "blue"], capacitor: [470, 1000, 2200] };
  for (let k = 0; k < 3000; k++) { const c = { cols: 5, rows: 5, parts: [] }; let id = 0; for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) for (const [dx, dy] of [[1, 0], [0, 1]]) if (x + dx < 5 && y + dy < 5 && rnd() < 0.75) { const type = T[rnd() * T.length | 0]; let a = x + y * 5, b = a + dx + dy * 5; if (rnd() < 0.5) [a, b] = [b, a]; c.parts.push({ id: ++id, type, a, b, closed: rnd() < 0.7, vc: 0, value: vals[type] && vals[type][rnd() * vals[type].length | 0] }); }
    const t0 = performance.now(); let s; for (const dt of [0, 0.002, 0.002]) { s = dt ? E.step(c, dt, s) : E.solve(c); if (!s.ok) fails++; if (dt && s.events.length) continue; const net = new Float64Array(25); let big = 1e-3; for (const p of c.parts) { net[p.a] -= s.I[p.id]; net[p.b] += s.I[p.id]; big = Math.max(big, Math.abs(s.I[p.id])); } worst = Math.max(worst, ...[...net].map(x => Math.abs(x) / big)); if (!Object.values(s.I).every(Number.isFinite)) fails++; } const e = E.explain(c, s); if (!e || !e.text) fails++; slow = Math.max(slow, performance.now() - t0); }
  ok("3000 random boards: failures", fails, 0); ok("  worst leftover current is tiny", worst < 1e-5, true); console.log("     worst relative leftover", worst.toExponential(1), " slowest board", slow.toFixed(1), "ms for 3 solves"); }
// Transistors: hand-worked with the same diode law, then the base current checked with a separate bisection
const B = (t, x, y) => E.build(t, x, y);
c = B("battery 0,3 N; wire 0,2 N; wire 0,1 E; lamp 1,1 E; transistor 2,1 S; resistor 0,2 E 100000; wire 1,2 E; wire 2,3 W; wire 1,3 W");
{ const s = E.solve(c), Vt = 0.02585; let lo = 0, hi = 1e-3; for (let k = 0; k < 100; k++) { const m = (lo + hi) / 2, ic = 100 * m; Vt * Math.log(ic / 1e-14 + 1) + m * (100000 + 10 + 0.01) + (ic + m) * 0.31 > 3 ? hi = m : lo = m; }
  ok("transistor, weak base: base current", s.IB[5], lo, 0.003); ok("  main current is 100 times that", s.I[5] / s.IB[5], 100, 0.002); }
c = B("battery 0,3 N; wire 0,2 N; wire 0,1 E; lamp 1,1 E; transistor 2,1 S; resistor 0,2 E 1000; wire 1,2 E; wire 2,3 W; wire 1,3 W");
{ const s = E.solve(c); ok("transistor fully on: lamp gets nearly everything, 2.87 V / 30", s.I[4], 2.87 / 30, 0.01); ok("  its own drop is about 0.1 V", s.V[7] - s.V[17] > 0.03 && s.V[7] - s.V[17] < 0.2, true); }
c = B("battery 0,3 N; wire 0,2 N; wire 0,1 E; lamp 1,1 E; transistor 2,1 S; wire 2,3 W; wire 1,3 W"); { const s = E.solve(c); ok("nothing on the middle peg: off", Math.abs(s.I[4]) < 1e-5, true); ok("  explained", /middle peg/.test(E.explain(c, s).text), true); }
c = B("battery 0,3 N; wire 0,2 N; wire 0,1 E; lamp 1,1 E; transistor 2,1 S; wire 0,2 E; wire 1,2 E; wire 2,3 W; wire 1,3 W"); { let s, t = 0; for (; t < 2 && !c.parts[4].broken; t += 0.002) s = E.step(c, 0.002, s); ok("no resistor on the middle peg: burns out", c.parts[4].broken && /middle peg/.test(E.explain(c, s).text), true); }
// PNP is the mirror image of NPN
c = B("battery 0,3 N; wire 0,2 N; wire 0,1 E; transistor 1,3 N PNP; resistor 1,2 E 1000; wire 2,2 S; wire 2,3 S; wire 2,4 W; lamp 1,3 S; wire 1,4 W; wire 0,4 N"); { const s = E.solve(c); ok("PNP fully on", Math.abs(s.I[9]), 2.87 / 30, 0.01); }
// The two-transistor blinker: time to recharge through 330k is R C ln((Vc + 3 - ...)/...), roughly 0.8 R C
const osc = (C, load, R = 330000) => `battery 5,3 N; wire 5,2 N; wire 5,1 N; wire 5,0 W; wire 3,0 E; wire 2,0 E; wire 1,0 E; transistor 4,2 N PNP; wire 4,2 S; ${load} 4,3 S; wire 4,4 S; wire 5,3 S; wire 5,4 S; wire 5,5 W; wire 4,5 W; wire 3,5 W; transistor 2,2 S; wire 2,4 S; wire 2,2 N; wire 2,1 E; resistor 3,1 E 1000; resistor 1,0 S ${R}; wire 1,1 S; wire 1,2 S; wire 1,3 E; resistor 4,3 W 10000; capacitor 3,3 W ${C}`;
module.exports.osc = osc;
const rate = (C, dt, T, R) => { const c = B(osc(C, "lamp", R), 6, 6), L = E.ofType(c, "lamp")[0]; let s, on = false, t = 0; const ups = []; for (; t < T; t += dt) { s = E.step(c, dt, s); const o = Math.abs(s.I[L.id]) > 0.03; if (o && !on) ups.push(t); on = o; } return { p: ups.length > 2 ? (ups[ups.length - 1] - ups[1]) / (ups.length - 2) : 0, burnt: c.parts.some(p => p.broken) }; };
{ const a = rate(1, 0.002, 3), b = rate(1, 0.0005, 3), d = rate(10, 0.002, 12); ok("blinker period, 1 uF, coarse against fine steps", a.p, b.p, 0.05); ok("  ten times the capacitor, ten times slower", d.p / b.p, 10, 0.06); ok("  nothing burns", a.burnt || b.burnt || d.burnt, false); console.log("     period 1 uF", b.p.toFixed(3), "s, 10 uF", d.p.toFixed(2), "s"); }
{ const t0 = performance.now(), h = E.listen(B(osc(0.01, "speaker"), 6, 6)); while (!h.run(200)); ok("note at 0.01 uF, Hz", h.hz, 1 / (rate(1, 0.0005, 3).p / 100), 0.08); console.log("     " + h.hz.toFixed(0) + " Hz, found in", (performance.now() - t0).toFixed(0), "ms"); const q = E.listen(B(osc(1, "speaker"), 6, 6)); while (!q.run(500)); ok("slow ticking is not called a note", q.hz, 0); }
// Random boards with transistors: current in = current out, no hangs
{ let worst = 0, rough = 0, steps = 0, slow = 0, nan = 0, r = 11; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647, T = ["battery", "wire", "wire", "wire", "lamp", "resistor", "resistor", "led", "capacitor", "speaker"], vals = { resistor: [100, 1000, 10000, 330000], led: ["red", "blue"], capacitor: [0.01, 1, 1000] };
  for (let k = 0; k < 400; k++) { const c = { cols: 5, rows: 5, parts: [] }, taken = new Set(); let id = 0; for (let j = 0; j < 3; j++) { const v = rnd() < 0.5, x = rnd() * (v ? 5 : 3) | 0, y = rnd() * (v ? 3 : 5) | 0, d = v ? 5 : 1, a = x + y * 5; if (taken.has(a + "," + d) || taken.has(a + d + "," + d)) continue; taken.add(a + "," + d); taken.add(a + d + "," + d); const f = rnd() < 0.5; c.parts.push({ id: ++id, type: "transistor", a: f ? a : a + 2 * d, m: a + d, b: f ? a + 2 * d : a, value: rnd() < 0.5 ? "NPN" : "PNP" }); }
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) for (const d of [1, 5]) if ((d === 1 ? x < 4 : y < 4) && !taken.has(x + y * 5 + "," + d) && rnd() < 0.7) { const type = T[rnd() * T.length | 0], a = x + y * 5, f = rnd() < 0.5; c.parts.push({ id: ++id, type, a: f ? a : a + d, b: f ? a + d : a, vc: 0, value: vals[type] && vals[type][rnd() * vals[type].length | 0] }); }
    const t0 = performance.now(); let s; for (let j = 0; j < 4; j++) { s = E.step(c, 0.002, s); steps++; if (s.rough) { rough++; continue; } if (s.events.length) continue; const net = new Float64Array(25); let big = 1e-3; for (const p of c.parts) { const i = s.I[p.id] || 0, b = s.IB[p.id] || 0; net[p.a] -= i; net[p.b] += i + b; if (p.m !== undefined) net[p.m] -= b; big = Math.max(big, Math.abs(i)); } worst = Math.max(worst, ...[...net].map(x => Math.abs(x) / big)); if (!Object.values(s.I).every(Number.isFinite)) nan++; } if (!E.explain(c, s).text) nan++; slow = Math.max(slow, performance.now() - t0); }
  ok("400 random transistor boards: bad numbers", nan, 0); ok("  leftover current is tiny", worst < 0.02, true); console.log("     worst leftover", worst.toExponential(1), " unsettled moments", rough, "of", steps, " slowest board", slow.toFixed(0), "ms for 4 steps and the words"); }
console.log(bad ? `${bad} of ${n} FAILED` : `all ${n} passed`); process.exit(bad ? 1 : 0);
