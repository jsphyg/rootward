// Loopboard engine: works out the electricity for any arrangement of parts on a peg grid.
// No drawing in here, so it can be tested on its own with Node.
//
// A circuit is {cols, rows, parts:[...]}. Each part joins two neighbouring pegs, a and b
// (peg number = column + row * cols). Direction matters for two parts:
//   battery: a is minus, b is plus.     led: current may only go from a to b.
// A transistor covers three pegs in a row: a is the collector, m (the middle) the base, b the emitter.
// A gate chip also covers three pegs: a and b are its inputs, m (the middle) is its output. It is powered from the battery through the board.
// A bridge is a wire that hops over its middle peg without touching it.
// Method: nodal analysis. Every peg gets one unknown voltage and "current in = current out"
// gives one equation each. LEDs are curved, so they are solved by Newton's method.
// Transistors use the Ebers-Moll equations.
// Capacitors are stepped through time with the backward Euler method.
(function (root) {
  const WIRE_R = 0.01, CONTACT_R = 0.02, CELL_V = 3, CELL_R = 0.3, LAMP_R = 30, LED_RS = 10, NVT = 0.0517, GMIN = 1e-8, CAP_ESR = 0.05, SPK_R = 30;
  const BETA = 100, BETA_R = 2, BJT_IS = 1e-14, VT = 0.02585, BASE_R = 10, BASE_MAX = 0.06, BJT_W = 1, CBE = 5e-10, CBC = 5e-11, VCRIT = VT * Math.log(VT / (Math.SQRT2 * BJT_IS));
  const LED_V = { red: 1.8, green: 2.1, blue: 2.9 };           // volts across each colour at 10 mA
  const LED_MAX = 0.045, LED_HOT = 0.03, LAMP_MAX = 2, SHORT_A = 1.5;
  const LED_LIT = 0.0002, LAMP_LIT = 0.02;                     // amps and watts where a glow becomes visible
  const LED_IS = {};
  for (const k in LED_V) LED_IS[k] = 0.01 / (Math.exp((LED_V[k] - 0.01 * LED_RS) / NVT) - 1);

  const GATES = { AND: (x, y) => x && y, OR: (x, y) => x || y, NAND: (x, y) => !(x && y), NOR: (x, y) => !(x || y), XOR: (x, y) => x !== y };
  const GATE_IN = 1e-6, GATE_OUT = 1 / 100, GATE_DELAY = 0.003; // a weak pull to minus on each input, 100 ohm behind the output
  const isContact = p => p.type === "switch" || p.type === "button";
  const clone = c => ({ cols: c.cols, rows: c.rows, parts: c.parts.map(p => ({ ...p })) });

  // Current through an LED at voltage v, and how fast it changes with v.
  function led(v, color) {
    const Is = LED_IS[color] || LED_IS.red;
    if (v <= 0) return { i: v * GMIN, g: GMIN };
    let x = Math.min(v, NVT * Math.log(v / (LED_RS * Is) + 1));
    for (let n = 0; n < 60; n++) {
      const e = Math.exp(x / NVT), f = x + LED_RS * Is * (e - 1) - v, d = 1 + LED_RS * Is * e / NVT, s = f / d;
      x -= s; if (Math.abs(s) < 1e-13) break;
    }
    const e = Math.exp(x / NVT), gj = Is * e / NVT;
    return { i: Is * (e - 1) + v * GMIN, g: gj / (1 + LED_RS * gj) + GMIN };
  }

  // Keep an exponential from running away between two Newton rounds.
  function calm(v, old) {
    if (v <= VCRIT || Math.abs(v - old) <= 2 * VT) return v;
    if (old <= 0) return VT * Math.log(Math.max(v, VT) / VT);
    const x = 1 + (v - old) / VT; return x > 0 ? old + VT * Math.log(x) : VCRIT;
  }
  const jn = v => { v = Math.min(v, 1); const e = Math.exp(Math.min(v / VT, 80)); return { i: BJT_IS * (e - 1) + v * GMIN, g: BJT_IS * e / VT + GMIN }; };

  const room = new Map(); // reuse the same tables for every round, because making new ones is slow
  function blank(n) {
    let q = room.get(n); if (!q) room.set(n, q = { rows: Array.from({ length: n }, () => new Float64Array(n)), A: new Array(n), b: new Float64Array(n) });
    for (let k = 0; k < n; k++) { q.rows[k].fill(0); q.A[k] = q.rows[k]; } q.b.fill(0); return [q.A, q.b];
  }

  function gauss(A, b, n) {
    for (let k = 0; k < n; k++) {
      let p = k; for (let r = k + 1; r < n; r++) if (Math.abs(A[r][k]) > Math.abs(A[p][k])) p = r;
      if (p !== k) { const t = A[p]; A[p] = A[k]; A[k] = t; const u = b[p]; b[p] = b[k]; b[k] = u; }
      const d = A[k][k]; if (!d) continue;
      for (let r = k + 1; r < n; r++) { const m = A[r][k] / d; if (!m) continue; for (let c = k; c < n; c++) A[r][c] -= m * A[k][c]; b[r] -= m * b[k]; }
    }
    for (let k = n - 1; k >= 0; k--) { let s = b[k]; for (let c = k + 1; c < n; c++) s -= A[k][c] * b[c]; b[k] = A[k][k] ? s / A[k][k] : 0; }
    return b;
  }

  // Which parts can carry current right now. dt = 0 means "after everything settles", when a capacitor blocks.
  function conducts(p, dt) { return !p.broken && !(isContact(p) && !p.closed) && !(p.type === "capacitor" && !dt); }

  // Solve one moment. Returns volts per peg (undefined where nothing is connected) and amps per part, a to b.
  const pegs = p => p.type === "transistor" || p.type === "gate" ? [p.a, p.m, p.b] : [p.a, p.b];
  // What a chip reads on its inputs. Between the two levels it keeps its last reading.
  const reads = (v, was) => v > 1.7 ? true : v < 1.3 ? false : !!was;
  function wants(p, s, supply) { const z = s.V[supply.a], x = reads(s.V[p.a] - z, p.x), y = reads(s.V[p.b] - z, p.y); return { x, y, on: GATES[p.value](x, y) }; }

  // After everything settles, chips included. dt = 0 only.
  function solve(c, dt = 0, prev) {
    const chips = c.parts.filter(p => p.type === "gate"); if (dt || !chips.length) return once(c, dt, prev);
    const d = clone(c), mine = d.parts.filter(p => p.type === "gate"), supply = d.parts.find(p => p.type === "battery" && !p.broken); let s = once(d, 0, prev); if (!supply) return s;
    for (let n = 0; n < 60; n++) { const off = mine.filter(p => { const w = wants(p, s, supply); p.x = w.x; p.y = w.y; p.next = w.on; return w.on !== !!p.on; }); if (!off.length) break; for (const p of n > 16 ? off.slice(0, 1) : off) p.on = p.next; s = once(d, 0, s); }
    s.chips = Object.fromEntries(mine.map(p => [p.id, { x: p.x, y: p.y, on: !!p.on }])); return s;
  }

  function once(c, dt = 0, prev) {
    const guess = prev && prev.V;
    const N = c.cols * c.rows, up = Array.from({ length: N }, (_, i) => i);
    const find = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
    const supply = c.parts.find(p => p.type === "battery" && !p.broken), live = c.parts.filter(p => conducts(p, dt) && (p.type !== "gate" || supply)), used = new Set();
    for (const p of c.parts) for (const k of pegs(p)) used.add(k);
    for (const p of live) { up[find(p.a)] = find(p.b); if (p.type === "transistor" || p.type === "gate") up[find(p.m)] = find(p.b); if (p.type === "gate") up[find(p.b)] = find(supply.a); }
    // One reference peg per separate piece: the minus end of its first battery, or any peg.
    const ref = {};
    for (const p of c.parts) if (p.type === "battery" && !p.broken && ref[find(p.a)] === undefined) ref[find(p.a)] = p.a;
    const powered = { ...ref };
    for (const i of used) if (ref[find(i)] === undefined) ref[find(i)] = i;
    const ix = new Map(); let n = 0;
    for (const i of used) if (ref[find(i)] !== i) ix.set(i, n++);
    const V = new Float64Array(N); if (guess) for (let i = 0; i < N; i++) V[i] = guess[i] || 0;
    const at = i => ix.has(i) ? ix.get(i) : -1;
    const leds = live.filter(p => p.type === "led"), bjt = live.filter(p => p.type === "transistor"), J = {}, base = new Map();
    for (const p of bjt) { base.set(p.id, n++); J[p.id] = prev && prev.J && prev.J[p.id] ? { ...prev.J[p.id] } : { be: 0, bc: 0, v: 0 }; }
    let iter = 0, ok = true; const most = bjt.length ? 70 : 120;
    for (; iter < most; iter++) {
      const [A, b] = blank(n);
      const stamp = (p, g, j) => { // current a to b = g * (Va - Vb) + j
        const a = at(p.a), d = at(p.b);
        if (a >= 0) { A[a][a] += g; b[a] -= j; if (d >= 0) A[a][d] -= g; }
        if (d >= 0) { A[d][d] += g; b[d] += j; if (a >= 0) A[d][a] -= g; }
      };
      for (const p of live) {
        if (p.type === "led") { const v = V[p.a] - V[p.b], q = led(v, p.value); stamp(p, q.g, q.i - q.g * v); }
        else if (p.type === "gate") { const G = supply.a; stamp({ a: p.a, b: G }, GATE_IN, 0); stamp({ a: p.b, b: G }, GATE_IN, 0); stamp({ a: p.m, b: p.on ? supply.b : G }, GATE_OUT, 0); }
        else if (p.type === "transistor") {
          const q = J[p.id], s = p.value === "PNP" ? -1 : 1, B = base.get(p.id), C = at(p.a), M = at(p.m), Em = at(p.b), f = jn(q.be), k = jn(q.bc), old = dt && prev && prev.J && prev.J[p.id], gx = k.g * (1 + 1 / BETA_R);
          const into = (r, x, y, g) => { if (r < 0) return; if (x >= 0) A[r][x] += g; if (y >= 0) A[r][y] -= g; }, push = (r, i) => { if (r >= 0) b[r] -= i; };
          const ic = s * (f.i - f.g * q.be - k.i * (1 + 1 / BETA_R) + gx * q.bc), ib = s * ((f.i - f.g * q.be) / BETA + (k.i - k.g * q.bc) / BETA_R);
          into(C, B, Em, f.g); into(C, B, C, -gx); push(C, ic);
          into(B, B, Em, f.g / BETA); into(B, B, C, k.g / BETA_R); push(B, ib);
          into(Em, B, Em, -f.g * (1 + 1 / BETA)); into(Em, B, C, gx - k.g / BETA_R); push(Em, -ic - ib);
          if (old) { // a trace of stored charge, as in a real transistor, so that it flips fast but not instantly
            const e = CBE / dt, h = CBC / dt; into(B, B, Em, e); into(Em, Em, B, e); push(B, -s * e * old.be); push(Em, s * e * old.be);
            into(B, B, C, h); into(C, C, B, h); push(B, -s * h * old.bc); push(C, s * h * old.bc);
          }
          into(M, M, B, 1 / BASE_R); into(B, B, M, 1 / BASE_R);
        }
        else { const [g, j] = linear(p, dt); stamp(p, g, j); }
      }
      gauss(A, b, n);
      let worst = 0; const damp = iter > 40 ? 0.4 : 1;
      for (const [peg, k] of ix) { const d = b[k] - V[peg]; worst = Math.max(worst, Math.abs(d)); V[peg] += d * damp; }
      for (const r in ref) V[ref[r]] = 0;
      for (const p of bjt) { const q = J[p.id], s = p.value === "PNP" ? -1 : 1, v = b[base.get(p.id)]; let be = calm(s * (v - V[p.b]), q.be), bc = calm(s * (v - V[p.a]), q.bc); if (iter > 30) { be = q.be + (be - q.be) * 0.4; bc = q.bc + (bc - q.bc) * 0.4; } worst = Math.max(worst, Math.abs(be - q.be), Math.abs(bc - q.bc)); q.be = be; q.bc = bc; q.v = v; }
      if (!leds.length && !bjt.length || worst < 1e-9 || iter > 7 && worst < 2e-5 || iter > 14 && worst < 2e-4) break; // beyond that it is only rounding
    }
    if (iter >= most) ok = false;
    const I = {}, IB = {}, volts = new Array(N);
    for (const p of c.parts) {
      if (!conducts(p, dt) || p.type === "gate" && !supply) { I[p.id] = 0; continue; }
      const v = V[p.a] - V[p.b];
      if (p.type === "gate") { I[p.id] = ((p.on ? V[supply.b] : V[supply.a]) - V[p.m]) * GATE_OUT; continue; }
      if (p.type === "transistor") { const q = J[p.id], s = p.value === "PNP" ? -1 : 1, f = jn(q.be), k = jn(q.bc); I[p.id] = s * (f.i - k.i * (1 + 1 / BETA_R)); IB[p.id] = s * (f.i / BETA + k.i / BETA_R); }
      else if (p.type === "led") I[p.id] = led(v, p.value).i; else { const [g, j] = linear(p, dt); I[p.id] = g * v + j; }
    }
    for (const i of used) volts[i] = V[i];
    // Measure from the lowest battery minus in each piece, or from its lowest peg when it has no battery.
    const low = {}, zero = {}; for (const i of used) { const r = find(i); low[r] = Math.min(low[r] ?? Infinity, V[i]); }
    for (const p of c.parts) if (p.type === "battery" && !p.broken) { const r = find(p.a); zero[r] = Math.min(zero[r] ?? Infinity, V[p.a]); }
    for (const i of used) volts[i] = V[i] - (zero[find(i)] ?? low[find(i)]);
    return { V, volts, I, IB, J, ok, iter, powered: i => powered[find(i)] !== undefined, joined: (i, j) => find(i) === find(j) };
  }

  function linear(p, dt) { // [conductance, extra current], both for a to b
    switch (p.type) {
      case "battery": return [1 / CELL_R, CELL_V / CELL_R];
      case "wire": case "bridge": return [1 / WIRE_R, 0];
      case "switch": case "button": return [1 / CONTACT_R, 0];
      case "lamp": return [1 / LAMP_R, 0];
      case "speaker": return [1 / SPK_R, 0];
      case "resistor": return [1 / p.value, 0];
      case "capacitor": { const r = CAP_ESR + dt / (p.value * 1e-6); return [1 / r, -(p.vc || 0) / r]; }
    }
    return [0, 0];
  }

  // Move time forward by dt seconds. Fills capacitors and burns out parts that carry too much.
  function step(c, dt, prev) {
    const s = solve(c, dt, prev); if (s.ok || !c.parts.some(p => p.type === "transistor")) return settle(c, dt, s);
    // A sudden flip: walk through it in finer steps, as fine as it takes, but never for long.
    let left = dt, h = dt / 8, now = prev, tries = 0; const events = [];
    while (left > dt * 1e-9 && tries++ < 60) {
      h = Math.min(h, left); const k = solve(c, h, now);
      if (k.ok) { now = settle(c, h, k); events.push(...k.events); left -= h; h *= 3; } else if (h > 1e-8) h /= 8; else break;
    }
    if (!now || now === prev) { now = prev || { ...s, I: Object.fromEntries(Object.keys(s.I).map(k => [k, 0])), IB: {} }; }
    now.events = events; now.rough = left > dt * 1e-9; return now;
  }
  function settle(c, dt, s) { // book the results of one good moment
    let first = null; s.events = []; const supply = c.parts.find(p => p.type === "battery" && !p.broken);
    for (const p of c.parts) if (p.type === "gate") { // each chip takes about three milliseconds to answer, and no two are exactly alike
      if (!supply) { p.on = p.x = p.y = false; p.wait = 0; continue; } const w = wants(p, s, supply); p.x = w.x; p.y = w.y;
      if (w.on === !!p.on) p.wait = 0; else { p.wait = (p.wait || 0) + dt; const due = p.wait / (GATE_DELAY * (1 + (p.id * 5 % 11) * 0.03)); if (due >= 1 && (!first || due > first.due)) first = { p, due, on: w.on }; }
    }
    if (first) { first.p.on = first.on; first.p.wait = 0; s.flipped = true; } // one at a time, so two chips can never answer in the same instant
    for (const p of c.parts) {
      const i = s.I[p.id] || 0;
      if (p.type === "capacitor") p.vc = (p.vc || 0) + i * dt / (p.value * 1e-6);
      if (p.type === "lamp" || p.type === "led" || p.type === "speaker") { // remember the last three times it came on
        p.clock = (p.clock || 0) + dt; const on = Math.abs(i) > (p.type === "led" ? 0.001 : 0.026); if (on && p.on === false) p.ups = (p.ups || []).slice(-2).concat(p.clock); p.on = on;
      }
      if (p.broken) continue;
      if (p.type === "led") p.heat = i > LED_MAX ? (p.heat || 0) + dt * (i / LED_MAX) / 0.35 : Math.max(0, (p.heat || 0) - dt * 2);
      if (p.type === "lamp") { const w = i * i * LAMP_R; p.heat = w > LAMP_MAX ? (p.heat || 0) + dt * (w / LAMP_MAX) ** 2 / 0.9 : Math.max(0, (p.heat || 0) - dt * 2); }
      if (p.type === "transistor") { const b = Math.abs(s.IB[p.id] || 0), w = Math.abs(i * (s.V[p.a] - s.V[p.b])), f = Math.max(b / BASE_MAX, w / BJT_W); p.heat = f > 1 ? (p.heat || 0) + dt * f / 0.4 : Math.max(0, (p.heat || 0) - dt * 2); }
      if (p.heat >= 1) { p.broken = true; p.heat = 0; p.why = { ib: s.IB[p.id] || 0, i, w: i * i * LAMP_R, v: Math.abs(s.V[p.a] - s.V[p.b]) }; s.events.push({ type: "broke", id: p.id }); }
    }
    return s;
  }

  const watts = (p, s) => { const i = s.I[p.id] || 0; return p.type === "lamp" ? i * i * LAMP_R : Math.abs(i * (s.V[p.a] - s.V[p.b])); };
  const across = (p, s) => p.type === "capacitor" ? (p.vc || 0) : s.volts[p.a] === undefined || s.volts[p.b] === undefined || !s.joined(p.a, p.b) ? 0 : s.V[p.a] - s.V[p.b];
  function lit(p, s) { if (p.broken) return false; const i = s.I[p.id] || 0; return p.type === "lamp" ? i * i * LAMP_R >= LAMP_LIT : p.type === "led" ? i >= LED_LIT : false; }
  function glow(p, s) { // 0 to about 1.3, squeezed the way eyes squeeze brightness
    if (p.broken || p.type !== "lamp" && p.type !== "led") return 0; const i = s.I[p.id] || 0;
    return p.type === "lamp" ? Math.min(1.4, Math.sqrt(i * i * LAMP_R / 1.2)) * (i * i * LAMP_R >= LAMP_LIT / 4 ? 1 : 0) : i > LED_LIT / 2 ? Math.min(1.4, Math.pow(i / 0.02, 0.4)) : 0;
  }
  const ofType = (c, ...t) => c.parts.filter(p => t.includes(p.type));
  const lights = c => ofType(c, "lamp", "led");
  const without = (c, id) => { const d = clone(c); d.parts = d.parts.filter(p => p.id !== id); return d; };
  const change = (c, f) => { const d = clone(c); d.parts.forEach(f); return d; };
  const shorted = (c, s) => ofType(c, "battery").some(p => Math.abs(s.I[p.id] || 0) > SHORT_A);

  // Every on/off combination of the switches, solved after things settle.
  function combos(c) {
    const k = ofType(c, "switch", "button").map(p => p.id).slice(0, 6), out = [];
    for (let m = 0; m < 1 << k.length; m++) { const d = change(c, p => { const j = k.indexOf(p.id); if (j >= 0) p.closed = !!(m >> j & 1); }); out.push({ c: d, s: solve(d) }); }
    return out;
  }

  const OHM = v => v >= 1e6 ? v / 1e6 + " million Ω" : v.toLocaleString("en-US") + " Ω";
  const A = i => { i = Math.abs(i); return i >= 1 ? i.toFixed(1) + " A" : i >= 0.01 ? Math.round(i * 1000) + " mA" : i >= 0.0001 ? (i * 1000).toFixed(1) + " mA" : i >= 1e-6 ? (i * 1000).toFixed(2) + " mA" : "0 mA"; };
  const VV = v => { v = Math.abs(v); return (v < 0.05 ? "0" : v.toFixed(1)) + " V"; };
  const NAME = { battery: "battery", wire: "wire", switch: "switch", button: "push button", lamp: "lamp", resistor: "resistor", led: "LED", capacitor: "capacitor", transistor: "transistor", speaker: "speaker", gate: "chip", bridge: "hop wire" };

  // Say in plain words what is going on. kind: idle, dark, warn, bad, good. "answer" means it gives away a puzzle.
  function explain(c, s) {
    const say = (kind, text, pegs = [], parts = [], answer = false) => ({ kind, text, pegs, parts, answer });
    const L = lights(c), bat = ofType(c, "battery");
    if (!c.parts.length) return say("idle", "Empty board. Start with a battery, then build a loop from its + end back to its − end.");
    const dead = c.parts.find(p => p.broken);
    if (dead && dead.type === "led") return say("bad", `The LED burned out. ${A(dead.why ? dead.why.i : 0.1)} rushed through it, and it can only take about 20 to 30 mA. An LED barely holds current back, so it needs a resistor in its path.`, [], [dead.id]);
    if (dead && dead.type === "transistor") return say("bad", dead.why && Math.abs(dead.why.ib) > BASE_MAX ? `The transistor burned out. ${A(dead.why.ib)} rushed through its middle peg, which only needs a milliamp or two. Always put a resistor, such as 1000 Ω, on the way to the middle peg.` : "The transistor burned out. It was only half on while a lot of current went through it, and that made it too hot.", [], [dead.id]);
    if (dead) return say("bad", `The lamp burned out. It got ${VV(dead.why ? dead.why.v : 9)}, and it is made for 6 V. Too much push makes the thin wire inside melt.`, [], [dead.id]);
    if (shorted(c, s)) return say("bad", `Short circuit! ${A(Math.max(...bat.map(p => Math.abs(s.I[p.id]))))} is rushing round a path with nothing to hold it back. Real wires and batteries would get dangerously hot. Take out a wire, or put a part in that path.`, [], c.parts.filter(p => Math.abs(s.I[p.id]) > SHORT_A).map(p => p.id));
    const clash = ofType(c, "gate").find(p => conducts(p, 1) && bat.length && Math.abs(s.I[p.id]) > 0.0135);
    if (clash) return say("bad", "Two parts are fighting over one wire. A chip says one thing there, and something else says the opposite. Give each output its own wire.", [clash.m], [clash.id]);
    const cap = ofType(c, "capacitor").filter(p => Math.abs(p.vc || 0) > 0.3), on = L.filter(p => lit(p, s)), batI = Math.max(0, ...bat.map(p => Math.abs(s.I[p.id] || 0)));
    const hot = on.find(p => p.type === "led" && s.I[p.id] > LED_HOT);
    if (hot) return say("warn", `The LED is lit but running hot at ${A(s.I[hot.id])}. A bigger resistor would keep it safe.`, [], [hot.id]);
    const over = on.find(p => p.type === "lamp" && s.I[p.id] ** 2 * LAMP_R > LAMP_MAX);
    if (over) return say("warn", `The lamp is getting ${VV(Math.abs(s.V[over.a] - s.V[over.b]))}, but it is made for 6 V. It is about to burn out!`, [], [over.id]);
    if (L.length && on.length === L.length || on.length && !bat.length) {
      if (on.length && batI < 5e-5 && cap.length) return say("good", "The battery is cut off, and the capacitor is feeding the light with the charge it saved up.", [], cap.map(p => p.id));
      return say("good", on.length > 1 ? `Working. The battery is sending out ${A(batI)} in total.` : `Working. ${A(s.I[on[0].id])} is flowing through the ${NAME[on[0].type]}.`);
    }
    if (!bat.length && !cap.length) return say("dark", "Nothing is flowing: there is no battery, so nothing pushes the current.");
    const off = L.filter(p => !lit(p, s));
    if (!off.length) {
      const spk = ofType(c, "speaker").find(p => Math.abs(s.I[p.id]) > 1e-3);
      if (spk) return say("idle", `${A(s.I[spk.id])} is flowing steadily through the speaker, so it is silent. A speaker only makes a sound when the current changes.`);
      if (ofType(c, "speaker").length) { const g2 = batI < 1e-7 && gap(c, ofType(c, "speaker")[0], say); return g2 || say("idle", "The speaker is silent. Almost nothing is flowing through it right now."); }
      if (batI > 1e-5) return say("idle", `Current is flowing (${A(batI)}), but there is no light in the circuit to show it.`);
      if (cap.length) return say("idle", `The capacitor is holding ${VV(cap[0].vc)}. Nothing is flowing now.`);
      return Object.assign(gap(c, null, say) || say("dark", "Nothing is flowing yet."), {});
    }
    const chips = ofType(c, "gate");
    if (chips.length) {
      const q = off[0], near = squash({ ...c, parts: c.parts }), me = near.parts.find(x => x.id === q.id), from = me && near.parts.find(x => x.type === "gate" && (x.m === me.a || x.m === me.b)), some = on.length ? "Part of it works. " : "";
      if (from) { const g = chips.find(x => x.id === from.id), n = (g.x ? 1 : 0) + (g.y ? 1 : 0), need = { AND: "It needs both inputs on", OR: "It needs at least one input on", NAND: "It turns off only when both inputs are on", NOR: "It turns on only when both inputs are off", XOR: "It needs exactly one input on" }[g.value];
        if (g.on) return say("dark", `${some}The ${g.value} chip is trying to light the ${NAME[q.type]}, but the ${NAME[q.type]} may be backward or have no way back to −.`, [], [q.id], true);
        return say("dark", `${some}The ${NAME[q.type]} is dark because the ${g.value} chip feeding it is off. ${need}, and right now ${n === 2 ? "both are" : n === 1 ? "one is" : "neither is"}.`, [g.m], [g.id], true); }
      return say("dark", some + `No chip's output reaches the dark ${NAME[q.type]}. A chip's output is its middle peg.`, [], [q.id], true);
    }
    const p = off[0], who = L.length > 1 ? `One ${NAME[p.type]}` : `The ${NAME[p.type]}`, some = on.length ? "Part of it works. " : "";
    const w = t => some + who + " " + t, me = [p.id];
    const wiresOnly = { ...c, parts: c.parts.filter(q => q.type === "wire" || q.type === "bridge" || isContact(q) && q.closed) }, wired = solve(wiresOnly, 0);
    if (wiresOnly.parts.some(q => q.a === p.a || q.b === p.a) && wiresOnly.parts.some(q => q.a === p.b || q.b === p.b) && wired.joined(p.a, p.b))
      return say("dark", w("is dark because a plain wire joins its two ends. The current takes that easy way round and skips it."), [p.a, p.b], me, true);
    const plain = d => change(d, q => { if (isContact(q)) q.closed = true; if (q.type !== "battery" && q.type !== "wire" && q.type !== "bridge" && !isContact(q)) { q.type = "resistor"; q.value = 100 + (q.id * 7) % 13; } });
    const loopy = plain(c); for (const q of ofType(c, "transistor")) loopy.parts.push({ id: 1e6 + q.id, type: "resistor", a: q.m, b: q.b, value: 150 });
    const ls = solve(loopy);
    if (Math.abs(ls.I[p.id]) < 1e-7) return gap(c, p, (k, t, pg, pt) => say(k, some + t, pg, pt && pt.length ? pt : me, true)) || say("dark", w("isn't in a loop with the battery."), [], me, true);
    const closed = change(c, q => { if (isContact(q)) q.closed = true; }), openOnes = ofType(c, "switch", "button").filter(q => !q.closed);
    const test = d => { const t = solve(d); const q = d.parts.find(x => x.id === p.id); return lit(q, t); };
    if (openOnes.length && test(closed)) { const o = openOnes[0]; return say("dark", w(o.type === "button" ? "is dark because the push button is up. Press and hold it to join the gap." : "is dark because the switch is open. An open switch is a gap in the loop. Tap it to close it."), [], [o.id], true); }
    const also = openOnes.length ? " The switch is open too." : "";
    const flip = (d, id) => change(d, q => { if (q.id === id) { const t = q.a; q.a = q.b; q.b = t; } });
    for (const q of [p, ...ofType(c, "led").filter(x => x !== p)]) if (q.type === "led" && test(flip(closed, q.id))) return say("dark", `${some}The LED is in backward. It only lets current through in the direction its arrow points. Turn it around.${also}`, [], [q.id], true);
    if (bat.length > 1) for (const q of bat) if (test(flip(closed, q.id))) return say("dark", `${some}Two batteries are pushing against each other, so they cancel out. Turn one around, so that one's + meets the other's −.${also}`, [], [q.id], true);
    const capShort = change(closed, q => { if (q.type === "capacitor") { q.type = "resistor"; q.value = 0.1; } });
    if (ofType(c, "capacitor").length && test(capShort)) return say("dark", w("only gets current while the capacitor in its path is filling. Once that is full, nothing more gets through."), [], ofType(c, "capacitor").map(q => q.id), true);
    const T = ofType(c, "transistor"), used = k => c.parts.some(q => q.type === "transistor" ? q.a === k || q.b === k : q.a === k || q.b === k);
    const bridged = q => change(closed, x => { if (x.id === q.id) { x.type = "resistor"; x.value = 0.1; } });
    for (const q of T) if (test(bridged(q))) {
      const up = q.value === "PNP" ? "− side of the battery" : "+ side of the battery", isOff = say2 => say("dark", `${some}${say2}`, [q.m], [q.id], true);
      if (!used(q.m)) return isOff("The transistor is off, because nothing is connected to its middle peg. It needs a small current there, through a resistor from the " + up + ", before it lets the big current through.");
      if (test(flip(closed, q.id))) return isOff("The transistor is in backward. The arrow on it shows which way the main current must go. Turn it around.");
      return isOff(`The transistor is off, because no current is getting through its middle peg. ${q.value === "PNP" ? "This is a PNP, so its middle peg needs a path to the " : "This is an NPN, so its middle peg must be fed, through a resistor, from the "}${up}.`);
    }
    if (T.length > 1 && test(change(closed, x => { if (x.type === "transistor") { x.type = "resistor"; x.value = 0.1; } }))) return say("dark", some + "More than one transistor is off. Follow each middle peg back and check that a small current can reach it.", T.map(q => q.m), T.map(q => q.id), true);
    const st = solve(closed), v = Math.abs(st.V[p.a] - st.V[p.b]), i = Math.abs(st.I[p.id]);
    if (p.type === "led") { const need = LED_V[p.value]; if (v < need - 0.15) return say("dark", w(`isn't getting enough push. A ${p.value} LED needs about ${need} V, and this one gets ${VV(v)}. Try another battery in line, or fewer parts sharing the push.`), [], me, true); }
    return say("dark", w(`only gets ${A(i)}, which is too little to make it glow. Something in its path is holding back most of the current.`), [], me, true);
  }

  // Find loose ends: pegs where the path just stops.
  function gap(c, p, say) {
    const deg = {}; for (const q of c.parts) { deg[q.a] = (deg[q.a] || 0) + 1; deg[q.b] = (deg[q.b] || 0) + 1; }
    const joined = solve(change(c, q => { if (isContact(q)) q.closed = true; if (q.type === "capacitor") { q.type = "resistor"; q.value = 1; } q.broken = false; }));
    const mid = new Set(ofType(c, "transistor").map(q => q.m)), ends = Object.keys(deg).map(Number).filter(k => deg[k] === 1 && !mid.has(k)), bat = ofType(c, "battery")[0];
    const near = ends.filter(k => bat && joined.joined(k, bat.a) || p && joined.joined(k, p.a));
    if (near.length) return say("dark", "There is a gap. Current needs an unbroken loop from the battery's + all the way back to its −, and the path stops at the flashing " + (near.length > 1 ? "pegs." : "peg."), near);
    if (p && bat && !joined.joined(p.a, bat.a)) return say("dark", `The ${NAME[p.type]} isn't joined to the battery at all.`, [], [p.id, bat.id]);
    return null;
  }

  // Read a layout written as text, such as "battery 1,3 N; wire 1,2 N; lamp 2,1 E". N, E, S, W is the way from a to b.
  const LONG = ["transistor", "gate", "bridge"]; // parts that cover three pegs
  function build(text, cols = 5, rows = 5) {
    const D = { E: 1, W: -1, S: cols, N: -cols }, base = { gate: "AND", resistor: 100, led: "red", capacitor: 1000, transistor: "NPN" };
    return { cols, rows, parts: text.split(";").map(t => t.trim()).filter(Boolean).map((t, k) => { const w = t.split(/\s+/), mark = w.find(q => q[0] === "#"), [type, xy, dir, v] = w.filter(q => q !== mark), [x, y] = xy.split(",").map(Number), a = x + y * cols; return { id: k + 1, type, a, b: a + D[dir] * (LONG.includes(type) ? 2 : 1), ...(LONG.includes(type) ? { m: a + D[dir] } : {}), ...(mark ? { tag: mark.slice(1).replace("!", ""), fixed: mark.endsWith("!") } : {}), value: type in base ? (v === undefined ? base[type] : isNaN(+v) ? v : +v) : undefined, closed: v === "on", broken: false, vc: 0, heat: 0 }; }) };
  }

  // Wires only join pegs, so treat every wired group as one peg. That makes a copy that is many times faster to solve.
  function squash(c) {
    const d = clone(c), up = Array.from({ length: c.cols * c.rows }, (_, i) => i), find = i => { while (up[i] !== i) i = up[i]; return i; }, joins = q => q.type === "wire" || q.type === "bridge" || isContact(q) && q.closed;
    for (const q of d.parts) if (joins(q)) up[find(q.a)] = find(q.b);
    d.parts = d.parts.filter(q => !joins(q) && !isContact(q)); for (const q of d.parts) { q.a = find(q.a); q.b = find(q.b); if (q.m !== undefined) q.m = find(q.m); }
    d.parts = d.parts.filter(q => q.a !== q.b || q.type === "gate"); return d;
  }

  // Try every setting of the named switches and see which named lights come on.
  // t is {in: names, out: names, want: (a, b, ...) => [true or false for each light]}. Each row: which are on, the lights, what was wanted.
  const kept = new Map(); let tables = 0;
  function table(c, t) {
    t.key = t.key || ++tables; const key = t.key + "|" + c.parts.map(p => [p.type, p.a, p.m, p.b, p.value, p.tag, p.broken, t.in.includes(p.tag) ? "" : p.closed].join()).join(";"); if (kept.has(key)) return kept.get(key); if (kept.size > 12) kept.clear();
    const rows = [], sw = t.in.map(n => c.parts.find(p => p.tag === n && isContact(p))), lamp = t.out.map(n => c.parts.find(p => p.tag === n));
    for (let k = 0; k < 1 << t.in.length; k++) {
      const set = t.in.map((n, i) => !!(k >> i & 1)), d = change(c, p => { const i = t.in.indexOf(p.tag); if (i >= 0) p.closed = set[i]; p.on = p.x = p.y = false; }), q = squash(d), s = solve(q);
      const got = lamp.map(l => { const p = l && q.parts.find(x => x.id === l.id); return !!p && lit(p, s); }), want = t.want(...set).map(Boolean), short = shorted(q, s) || shorted(d, { I: {} });
      rows.push({ set, names: t.in.filter((n, i) => set[i]), got, want, short, right: sw.every(Boolean) && lamp.every(Boolean) && !short && got.every((g, i) => g === want[i]) });
    }
    kept.set(key, rows); return rows;
  }

  // Listen closely to a speaker: run a copy of the circuit in very fine steps and look for a repeating pattern.
  // Call run() until it returns true. Then hz is the pitch (0 if there is none) and wave holds one full cycle.
  function listen(c, dt = 4e-5, span = 0.044) {
    const d = squash(c);
    const p = ofType(d, "speaker").find(q => !q.broken), out = { hz: 0, wave: null, done: false };
    if (!p || !ofType(d, "transistor").length || !ofType(d, "capacitor").length) { out.done = true; out.run = () => true; return out; }
    const I = [], N = Math.round(span / dt); let s;
    out.run = steps => {
      for (let k = 0; k < steps && I.length < N; k++) { s = step(d, dt, s); I.push(s.I[p.id] || 0); }
      if (I.length < N) return false; if (out.done) return true; out.done = true;
      const half = I.slice(N * 0.3 | 0), hi = Math.max(...half), lo = Math.min(...half), mid = (hi + lo) / 2; if (hi - lo < 0.003) return true;
      const ups = []; for (let k = 1; k < half.length; k++) if (half[k - 1] < mid && half[k] >= mid) ups.push(k - 1 + (mid - half[k - 1]) / (half[k] - half[k - 1]));
      if (ups.length < 3) return true; const gaps = ups.slice(1).map((u, k) => u - ups[k]), avg = gaps.reduce((a, b) => a + b) / gaps.length;
      if (gaps.some(x => Math.abs(x - avg) > avg * 0.12)) return true;
      out.hz = 1 / (avg * dt); const from = Math.floor(ups[ups.length - 2]); out.wave = half.slice(from, from + Math.round(avg)); return true;
    };
    return out;
  }

  const reset = c => { for (const p of c.parts) { if (p.type === "gate") continue; p.ups = []; p.on = undefined; p.clock = 0; } };
  // Seconds from one start to the next, once something has come on three times at an even pace.
  function pace(p) { const u = p.ups || []; if (u.length < 3) return 0; const a = u[1] - u[0], b = u[2] - u[1]; return Math.abs(a - b) < 0.3 * Math.max(a, b) + 0.004 ? (a + b) / 2 : 0; }

  root.Loop = { LONG, GATES, pegs, table, squash, reset, pace, build, listen, solve, step, explain, lit, glow, watts, across, ofType, lights, OHM, without, change, clone, combos, shorted, isContact, led, A, VV, NAME, LED_V, K: { WIRE_R, CELL_V, CELL_R, LAMP_R, LED_RS, SHORT_A, LED_HOT, LED_MAX, CONTACT_R, SPK_R, BETA } };
})(typeof module !== "undefined" ? module.exports : window);
