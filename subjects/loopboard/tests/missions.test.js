// Plays every mission with a correct build, a differently shaped correct build, and wrong builds.
const { Loop: E } = require("../site/engine.js"), { MISSIONS, EXAMPLES } = require("../site/missions.js"); let bad = 0, n = 0;
const M = Object.fromEntries(MISSIONS.map(m => [m.id, m]));
function play(id, acts) { // acts: a layout string, or a function(circuit, ui), or seconds to wait
  const m = M[id], mem = {}, done = m.goals.concat(m.extra || []).map(() => false), ui = { got: done, hz: 0 }; let c = E.build(m.start, m.cols, m.rows), s, coach = null; const hear = () => { const h = E.listen(c); while (!h.run(400)); ui.hz = h.hz; };
  const run = t => { for (let k = 0; k < Math.max(1, t / 0.002); k++) { s = E.step(c, 0.002, s); if (k % 8 === 0 || t < 0.01) { const r = m.check(E, c, s, mem, t < 0.01 ? 0.002 : 0.016, ui); r.forEach((v, i) => { if (v && (i === 0 || i >= m.goals.length || done[i - 1])) done[i] = true; }); } } if (m.coach) coach = m.coach(E, c, s, mem); };
  if (m.cols) hear(); run(0.05); for (const a of acts) { if (typeof a === "number") run(a); else { if (typeof a === "string") c = E.build(a); else a(c, ui); s = m.cols ? { ...s, V: s.V, J: s.J } : undefined; E.reset(c); if (m.cols) hear(); run(0.05); } }
  return { done, coach, text: E.explain(c, s).text, c, s };
}
const T = (name, r, want) => { n++; const g = r.done.slice(0, want.length).map(Number).join(""), w = want.map(Number).join(""); if (g !== w) bad++; console.log((g === w ? "ok   " : "FAIL ") + name + "  goals " + g + (g !== w ? " want " + w : "") + (r.coach ? "\n       coach: " + r.coach : "")); };
const near = (c, type, k = 0) => E.ofType(c, type)[k];
const press = v => c => E.ofType(c, "switch", "button").forEach(p => p.closed = v);
const swap = (k, type, value) => c => { const p = c.parts[k]; Object.assign(p, { type, value, closed: false, broken: false, vc: 0 }); };
const add = t => c => E.build(t, c.cols, c.rows).parts.forEach(p => c.parts.push({ ...p, id: p.id + 100 + c.parts.length }));
const cut = f => c => { c.parts = c.parts.filter(p => !f(p)); };
const flip = (type, k = 0) => c => { const p = near(c, type, k); [p.a, p.b] = [p.b, p.a]; };

T("loop: untouched", play("loop", []), [0, 0]);
T("loop: fill the gap", play("loop", [add("wire 3,2 S")]), [1, 0]);
T("loop: fill, break, mend", play("loop", [add("wire 3,2 S"), swap(1, "switch"), press(true)]), [1, 1]);
T("loop: fill with a switch instead", play("loop", [add("switch 3,2 S on")]), [1, 0]);
T("loop: detour round the outside", play("loop", [add("wire 3,2 E; wire 4,2 S; wire 4,3 W")]), [1, 0]);
T("loop: gap filled with a loose end", play("loop", [add("wire 3,2 E")]), [0, 0]);

T("switch: untouched", play("switch", []), [0, 0]);
T("switch: in place of a wire", play("switch", [swap(5, "switch"), press(true), press(false)]), [1, 1]);
T("switch: push button works too", play("switch", [swap(1, "button"), press(true), press(false)]), [1, 1]);
T("switch: only turned on", play("switch", [swap(5, "switch"), press(true)]), [1, 0]);
T("switch: just remove a wire", play("switch", [cut(p => p.id === 2)]), [0, 0]);
T("switch: across the lamp (shorting)", play("switch", ["battery 1,3 N; wire 1,2 N; wire 1,1 E; lamp 2,1 S; wire 2,2 S; wire 2,3 W; wire 2,1 E; switch 3,1 S; wire 3,2 S; wire 3,3 W", press(true), press(false)]), [0, 0]);

T("push: untouched", play("push", []), [0, 0]);
T("push: two in a line", play("push", [swap(1, "battery"), 1]), [1, 0]);
T("push: second one backward", play("push", ["battery 1,3 N; battery 1,1 S; wire 1,1 E; lamp 2,1 E; wire 3,1 S; wire 3,2 S; wire 3,3 W; wire 2,3 W", 1]), [0, 0]);
T("push: side by side", play("push", [add("wire 1,2 W; battery 0,3 N; wire 0,3 E"), 1]), [0, 0]);
T("push: three pops the lamp", play("push", [swap(1, "battery"), 0.5, c => { c.parts[7].type = "battery"; [c.parts[7].a, c.parts[7].b] = [c.parts[7].a, c.parts[7].b]; }, 2]), [1, 1]);

T("share: untouched", play("share", []), [0, 0]);
T("share: two in a line, tapped", play("share", [swap(5, "lamp"), (c, u) => { u.selected = "lamp"; u.picked = true; }]), [1, 1]);
T("share: side by side", play("share", ["battery 1,3 N; wire 1,2 N; wire 1,1 E; lamp 2,1 S; wire 2,2 S; wire 2,3 W; wire 2,1 E; lamp 3,1 S; wire 3,2 S; wire 3,3 W"]), [0, 0]);
T("branch: untouched", play("branch", []), [0, 0]);
T("branch: own path, then take one out", play("branch", [add("lamp 2,1 S; wire 2,2 S"), cut(p => p.id === 5)]), [1, 1]);
T("branch: two batteries, other shape", play("branch", ["battery 0,4 N; wire 0,3 N; wire 0,2 E; wire 1,2 E; lamp 1,2 S; wire 1,3 S; lamp 2,2 S; wire 2,3 S; wire 2,4 W; wire 1,4 W", cut(p => p.id === 5)]), [1, 1]);
T("branch: one shared path", play("branch", [swap(5, "lamp"), cut(p => p.id === 5)]), [0, 0]);
T("branch: second lamp directly across the first", play("branch", [add("wire 3,1 E; lamp 4,1 S; wire 4,2 W"), cut(p => p.id === 5)]), [1, 1]);

T("short: untouched", play("short", []), [0, 0]);
T("short: bypass then mend", play("short", [add("wire 2,1 S; wire 2,2 S"), cut(p => p.id > 100)]), [1, 1]);
T("short: straight across the battery", play("short", [add("wire 1,2 E; wire 2,2 S"), cut(p => p.id > 100)]), [1, 1]);
T("short: cheat by breaking the loop", play("short", [cut(p => p.id === 2), add("wire 1,2 N")]), [0, 0]);

T("oneway: untouched", play("oneway", []), [0, 0]);
T("oneway: turn LED, then battery", play("oneway", [flip("led"), flip("battery")]), [1, 1]);
T("oneway: turn battery, then turn it back", play("oneway", [flip("battery"), flip("battery")]), [1, 1]);
T("oneway: just cut the loop after", play("oneway", [flip("led"), cut(p => p.id === 2)]), [1, 0]);

T("guard: switch left open", play("guard", [1]), [0, 0, 0]);
const newLed = c => { const p = near(c, "led"); p.broken = false; p.heat = 0; };
T("guard: burn, protect, dim", play("guard", [press(true), 1, press(false), newLed, swap(1, "resistor", 100), press(true), 1.2, c => { c.parts[1].value = 1000; }, 0.2]), [1, 1, 1]);
T("guard: burn, new LED, no resistor", play("guard", [press(true), 1, newLed, 1]), [1, 0, 0]);
T("guard: protected by a lamp instead", play("guard", [press(true), 1, press(false), newLed, swap(1, "lamp"), press(true), 1.2]), [1, 1, 0]);
T("guard: straight to 10 kilohm is too dim to count as safely lit", play("guard", [press(true), 1, press(false), newLed, swap(1, "resistor", 10000), press(true), 1.2]), [1, 0, 0]);

const empty = c => E.ofType(c, "capacitor").forEach(p => p.vc = 0);
T("bucket: untouched, button held", play("bucket", [press(true), 3]), [0, 0, 0]);
T("bucket: fill, hold, slower", play("bucket", [add("resistor 2,1 E 1000"), press(true), 3, press(false), 1.5, empty, c => { near(c, "capacitor").value = 2200; }, press(true), 7]), [1, 1, 1]);
T("bucket: never let go", play("bucket", [add("resistor 2,1 E 1000"), press(true), 14]), [1, 0, 0]);
T("bucket: a wire fills it in a flash", play("bucket", [add("wire 2,1 E"), press(true), 1, press(false), 2]), [0, 0, 0]);
T("bucket: a bigger resistor for the slow one", play("bucket", [add("resistor 2,1 E 1000"), press(true), 3, press(false), 1.5, empty, c => { near(c, "resistor").value = 3300; }, press(true), 9]), [1, 1, 1]);

T("afterglow: untouched, press and let go", play("afterglow", [press(true), 1, press(false), 3]), [0, 0]);
T("afterglow: capacitor on the battery side", play("afterglow", [add("capacitor 2,1 S 1000; wire 2,2 S"), press(true), 1, press(false), 3]), [1, 0]);
T("afterglow: with 1000 ohm", play("afterglow", [add("capacitor 2,1 S 1000; wire 2,2 S"), c => { near(c, "resistor").value = 1000; }, press(true), 1, press(false), 5]), [1, 1]);
T("afterglow: with 330 ohm and a big capacitor", play("afterglow", [add("capacitor 2,1 S 2200; wire 2,2 S"), c => { near(c, "resistor").value = 330; }, press(true), 1, press(false), 5]), [1, 1]);
T("afterglow: capacitor right across the LED", play("afterglow", [add("wire 3,1 E; capacitor 4,1 S 1000; wire 4,2 W"), press(true), 1, press(false), 5]), [1, 0]);
T("afterglow: just keep holding", play("afterglow", [add("capacitor 2,1 S 1000; wire 2,2 S"), press(true), 5]), [0, 0]);
const only = (k, v = true) => c => E.ofType(c, "switch", "button").forEach((p, i) => p.closed = i === k && v), pick = t => (c, u) => { u.selected = t; u.picked = true; }, val = (t, v, k = 0) => c => { const p = near(c, t, k); p.value = v; if (t === "capacitor") p.vc = 0; };
T("valve: untouched, switch closed", play("valve", [press(true)]), [0, 0]);
T("valve: 1000 ohm, then compare", play("valve", [add("resistor 1,2 E 1000"), press(true), pick("resistor"), pick("lamp")]), [1, 1]);
T("valve: a plain wire burns it", play("valve", [add("wire 1,2 E"), press(true), 1]), [0, 0]);
T("valve: skipping the transistor", play("valve", [cut(p => p.type === "transistor"), add("wire 3,1 S; wire 3,2 S"), press(true), pick("resistor"), pick("lamp")]), [0, 0]);
T("feeble: one transistor", play("feeble", [add("transistor 3,1 S NPN"), 0.2]), [1, 0]);
T("feeble: plain wires in the gap", play("feeble", [add("wire 3,1 S; wire 3,2 S"), 0.2]), [0, 0]);
T("feeble: 1 million ohm, still one", play("feeble", [add("transistor 3,1 S NPN"), 0.1, val("resistor", 1e6, 1), 0.2]), [1, 0]);
T("feeble: two in a chain", play("feeble", [add("transistor 3,1 S NPN"), 0.1, val("resistor", 1e6, 1), cut(p => p.type === "wire" && p.a === 11), add("wire 1,2 N; wire 1,1 E; transistor 2,0 S NPN"), 0.3]), [1, 1]);
T("feeble: cheat with a small resistor", play("feeble", [val("resistor", 1000, 1), add("transistor 3,1 S NPN"), 0.2]), [0, 0]);
T("not: button from the middle line to minus", play("not", [add("button 2,2 S; wire 2,3 S"), 0.1, only(0), 0.1]), [1, 0]);
T("not: two buttons, each held", play("not", [add("button 2,2 S; wire 2,3 S"), only(0), 0.1, only(0, false), add("button 1,2 S; wire 1,3 S"), only(0), 0.1, only(1), 0.1]), [1, 1]);
T("not: an ordinary button in line", play("not", [swap(6, "button"), press(true), press(false)]), [0, 0]);
T("mirror: small path to minus, then a switch", play("mirror", [add("resistor 2,1 S 1000; wire 2,2 S; wire 2,3 S"), 0.1, cut(p => p.type === "wire" && p.a === 17), add("switch 2,3 S"), 0.1, press(true), 0.1]), [1, 1]);
T("mirror: pulled toward plus instead", play("mirror", [add("resistor 2,1 N 1000"), 0.2]), [0, 0]);
T("mirror: no resistor burns it", play("mirror", [add("wire 2,1 S; wire 2,2 S; wire 2,3 S"), 1]), [0, 0]);
T("late: untouched, switched on", play("late", [press(true), 5]), [0, 0]);
T("late: 1000 uF, then 2200 uF", play("late", [add("capacitor 2,2 S 1000; wire 2,3 S"), press(true), 4, press(false), 0.2, val("capacitor", 2200), 0.1, press(true), 7]), [1, 1]);
T("late: second run without emptying", play("late", [add("capacitor 2,2 S 1000; wire 2,3 S"), press(true), 4, press(false), 0.2, press(true), 4]), [1, 0]);
T("late: 100,000 ohm and a smaller capacitor", play("late", [add("capacitor 2,2 S 470; wire 2,3 S"), val("resistor", 100000, 1), press(true), 14]), [1, 1]);
T("stairs: untouched", play("stairs", [press(true), 0.5, press(false), 3]), [0, 0]);
T("stairs: 1000 uF", play("stairs", [add("capacitor 1,2 S 1000; wire 1,3 S"), press(true), 0.5, press(false), 8]), [1, 0]);
T("stairs: 3300 ohm", play("stairs", [add("capacitor 1,2 S 1000; wire 1,3 S"), val("resistor", 3300), press(true), 0.5, press(false), 8]), [1, 1]);
T("stairs: 2200 uF", play("stairs", [add("capacitor 1,2 S 2200; wire 1,3 S"), val("resistor", 1000), press(true), 0.5, press(false), 10]), [1, 1]);
T("stairs: a wire that never goes out", play("stairs", [add("wire 1,1 W; wire 1,1 S"), 5]), [0, 0]);
const taps = Array.from({ length: 5 }, () => [press(true), 0.1, press(false), 0.1]).flat();
T("click: hold, then tap fast", play("click", [add("speaker 3,1 S"), press(true), 1, press(false), 0.3, ...taps]), [1, 1]);
T("click: tap slowly", play("click", [add("speaker 3,1 S"), press(true), 1, press(false), 1, press(true), 1, press(false), 1]), [1, 0]);
T("click: a lamp instead", play("click", [add("lamp 3,1 S"), press(true), 1, press(false), ...taps]), [0, 0]);
T("blink: 1 uF, then 10 uF", play("blink", [add("capacitor 3,3 W 1"), 2, val("capacitor", 10), 10]), [1, 1]);
T("blink: slower with a bigger resistor", play("blink", [add("capacitor 3,3 W 1"), 2, val("resistor", 1e6, 1), val("capacitor", 10), 25]), [1, 1]);
T("blink: a wire in the gap", play("blink", [add("wire 3,3 W"), 3]), [0, 0]);
T("blink: 100,000 ohm locks up", play("blink", [val("resistor", 100000, 1), add("capacitor 3,3 W 1"), 3]), [0, 0]);
T("note: untouched ticking", play("note", [2]), [0, 0]);
T("note: 0.1 uF, then 0.01 uF", play("note", [val("capacitor", 0.1), 0.5, val("capacitor", 0.01), 0.2]), [1, 1]);
T("organ: one key", play("organ", [add("button 1,0 S"), 0.3, press(true), 0.2]), [1, 0]);
T("organ: two keys", play("organ", [add("button 1,0 S; button 0,0 S; resistor 0,1 S 470000; wire 0,2 S; wire 0,3 E; wire 1,0 W"), 0.3, only(0), 0.2, only(0, false), 0.3, only(1), 0.2]), [1, 1]);
T("organ: two keys, same resistor", play("organ", [add("button 1,0 S; button 0,0 S; resistor 0,1 S 330000; wire 0,2 S; wire 0,3 E; wire 1,0 W"), 0.3, only(0), 0.2, only(0, false), 0.3, only(1), 0.2]), [1, 0]);
T("organ: a wire, so it never stops", play("organ", [add("wire 1,0 S"), 0.5]), [0, 0]);
// Logic. set(n) puts the named switches in setting n; gate(k, v) changes the kind of the k-th chip.
const set = n => c => { const t = E.ofType(c, "switch").filter(p => p.tag).sort((a, b) => ({ B1: 0, B2: 1, A1: 2, A2: 3 }[a.tag] ?? a.tag.charCodeAt(0)) - ({ B1: 0, B2: 1, A1: 2, A2: 3 }[b.tag] ?? b.tag.charCodeAt(0))); t.forEach((p, i) => p.closed = !!(n >> i & 1)); }, gate = (k, v) => c => { near(c, "gate", k).value = v; }, W = (x, y, d, cols = 5) => cut(p => p.a === x + y * cols && p.b === p.a + { E: 1, W: -1, S: cols, N: -cols }[d]);
const hold1 = n => [c => { c.parts.find(p => p.tag === n).closed = true; }, 0.2, c => { c.parts.find(p => p.tag === n).closed = false; }, 0.6];
T("both: untouched", play("both", []), [0, 0]);
T("both: one line, then side by side", play("both", [add("wire 2,1 S"), W(2, 1, "S"), add("wire 2,1 E; wire 1,1 S; wire 1,2 E")]), [1, 1]);
T("both: only A joined", play("both", [add("wire 2,1 E")]), [0, 0]);
T("gate: untouched, all settings", play("gate", [set(0), set(1), set(2), set(3)]), [0, 0]);
T("gate: second transistor, all settings", play("gate", [add("transistor 3,3 S NPN"), 0.1, set(0), set(1), set(2), set(3)]), [1, 1]);
T("gate: plain wires in the gap", play("gate", [add("wire 3,3 S; wire 3,4 S"), 0.1, set(0), set(1), set(2), set(3)]), [0, 0]);
T("gate: tried only two settings", play("gate", [add("transistor 3,3 S NPN"), 0.1, set(1), set(2)]), [1, 0]);
T("chip: AND, then OR", play("chip", [add("gate 1,2 E AND"), gate(0, "OR")]), [1, 1]);
T("chip: NAND", play("chip", [add("gate 1,2 E NAND")]), [0, 0]);
T("chip: plain wires", play("chip", [add("wire 1,2 E; wire 2,2 E")]), [0, 0]);
T("nand: untouched", play("nand", []), [0, 0]);
T("nand: NAND, then both ends on A", play("nand", [gate(0, "NAND"), W(3, 1, "S"), add("wire 1,2 S; bridge 1,3 E; wire 3,3 N"), 0.1]), [1, 1]);
T("nand: the other way round, along the edge", play("nand", [gate(0, "NAND"), W(3, 1, "S"), add("wire 1,1 E; bridge 2,1 E; wire 4,1 S; wire 4,2 W"), 0.1]), [1, 1]);
T("nand: NOR works as a NOT as well", play("nand", [gate(0, "NAND"), gate(0, "NOR"), W(3, 1, "S"), add("wire 1,2 S; bridge 1,3 E; wire 3,3 N"), 0.1]), [1, 1]);
T("nand: B left in", play("nand", [gate(0, "NAND"), add("wire 1,2 S; bridge 1,3 E; wire 3,3 N"), 0.1]), [1, 0]);
T("nand: B just switched on", play("nand", [gate(0, "NAND"), set(2), 0.1]), [1, 0]);
T("xor: XOR and four flips", play("xor", [gate(0, "XOR"), set(0), 0.1, set(1), 0.1, set(3), 0.1, set(2), 0.1, set(0), 0.1]), [1, 1]);
T("xor: OR, four flips", play("xor", [set(1), 0.1, set(3), 0.1, set(2), 0.1, set(0), 0.1]), [0, 0]);
T("ownxor: OR, NAND, AND", play("ownxor", [add("gate 1,3 E NAND; gate 2,4 E AND"), 0.1, set(1), 0.1, set(2), 0.1, set(3), 0.1]), [1, 1]);
T("ownxor: with an XOR chip", play("ownxor", [add("gate 1,3 E NAND; gate 2,4 E AND"), gate(0, "XOR"), 0.1]), [1, 0]);
T("ownxor: XOR chip from the start", play("ownxor", [gate(0, "XOR"), add("gate 1,3 E NAND; gate 2,4 E AND"), 0.1, set(1), 0.1]), [0, 0]);
T("ownxor: another way, OR AND NAND swapped", play("ownxor", [add("gate 1,3 E AND; gate 2,4 E NAND"), 0.1]), [0, 0]);
T("memory: untouched, press both", play("memory", [0.3, ...hold1("ON"), ...hold1("OFF")]), [0, 0]);
T("memory: one wire, ON, OFF", play("memory", [add("wire 4,3 W"), 0.3, ...hold1("ON"), ...hold1("OFF")]), [1, 1]);
T("memory: ON only", play("memory", [add("wire 4,3 W"), 0.3, ...hold1("ON"), ...hold1("ON")]), [1, 0]);
{ const r = play("memory", [add("wire 4,3 W"), 1]); T("memory: starts dark, nothing pressed" + (E.lit(r.c.parts.find(p => p.tag === "L"), r.s) ? " (LIT!)" : ""), r, [0, 0]); }
T("half: XOR, AND, 1 + 1", play("half", [add("gate 1,2 E XOR"), add("gate 1,3 E AND"), set(3), 0.1]), [1, 1, 1]);
T("half: chips swapped", play("half", [add("gate 1,2 E AND"), add("gate 1,3 E XOR"), set(3), 0.1]), [0, 0, 0]);
T("half: OR for the ones", play("half", [add("gate 1,2 E OR"), add("gate 1,3 E AND"), set(3), 0.1]), [0, 0, 0]);
T("full: untouched", play("full", [set(7), 0.1]), [0, 0, 0]);
T("full: XOR, OR, all on", play("full", [add("gate 4,6 E XOR"), add("gate 1,5 E OR"), set(7), 0.1]), [1, 1, 1]);
T("full: XOR for the carry works too", play("full", [add("gate 4,6 E XOR"), add("gate 1,5 E XOR"), set(7), 0.1]), [1, 1, 1]);
T("full: AND for the carry", play("full", [add("gate 4,6 E XOR"), add("gate 1,5 E AND"), set(7), 0.1]), [1, 0, 0]);
T("adder: untouched", play("adder", [set(15), 0.1]), [0, 0, 0]);
T("adder: XOR, AND, 2 + 3, 3 + 3", play("adder", [add("gate 5,2 E XOR"), add("gate 5,3 E AND"), set(11), 0.1, set(15), 0.1]), [1, 1, 1]);
T("adder: OR for the carry", play("adder", [add("gate 5,2 E XOR"), add("gate 5,3 E OR"), set(11), 0.1, set(15), 0.1]), [1, 0, 0]);
T("adder: only 3 + 3 shown", play("adder", [add("gate 5,2 E XOR"), add("gate 5,3 E AND"), set(15), 0.1]), [1, 1, 0]);
{ const m = M.adder, c = E.build(m.start + "; gate 5,2 E XOR; gate 5,3 E AND", m.cols, m.rows), t0 = Date.now(), rows = E.table(c, m.tabs[1]); console.log("     all 16 sums tried in " + (Date.now() - t0) + " ms: " + rows.map(r => m.tabs[1].label(r.set) + "=" + r.got.reduce((a, v, i) => a + (v ? [4, 2, 1][i] : 0), 0)).join(" ")); if (!rows.every(r => r.right)) bad++; let s; const t1 = Date.now(); for (let k = 0; k < 40; k++) s = E.step(c, 0.002, s); console.log("     one step of the big board: " + ((Date.now() - t1) / 40).toFixed(2) + " ms"); }
for (const m of MISSIONS.slice(20)) { const c = E.build(m.start, m.cols, m.rows), at = {}; for (const p of c.parts) { const r = p.m === undefined ? [[p.a, p.b]] : [[p.a, p.m], [p.m, p.b]]; for (const e of r) { const k = e.sort((a, b) => a - b).join(); if (at[k]) { bad++; console.log("FAIL " + m.id + ": two parts on one space " + k); } at[k] = 1; } } if (m.hints.length !== m.goals.length) { bad++; console.log("FAIL hints " + m.id); } }
for (const id of ["blink", "note", "organ"]) { const m = M[id]; if (!m.cols) bad++; }
for (const m of MISSIONS) { const r = play(m.id, []); console.log("     " + m.id + " opens with: " + r.text); }
for (const x of EXAMPLES) { const c = E.build(x.start, x.cols, x.rows); E.ofType(c, "switch", "button").forEach(p => p.closed = true); const s = E.solve(c); console.log("     example " + x.name + ": " + E.lights(c).map(p => (p.value || p.type) + " " + E.A(s.I[p.id])).join(", ") + (E.shorted(c, s) ? "  SHORT" : "") + " | " + E.explain(c, s).text); }
console.log(bad ? `${bad} of ${n} FAILED` : `all ${n} passed`); process.exit(bad ? 1 : 0);
