// The twenty missions. Each check looks at what the circuit does, never at how it is laid out.
// check(E, circuit, solution, memory, dt, ui) returns one true/false per goal; the page remembers any goal once met.
(function (root) {
  const lamps = (E, c) => E.ofType(c, "lamp"), leds = (E, c) => E.ofType(c, "led");
  const batI = (E, c, s) => Math.max(0, ...E.ofType(c, "battery").map(p => Math.abs(s.I[p.id] || 0)));
  // Can the switches both light and darken this light, without ever causing a short circuit?
  const controlled = (E, c) => { const all = E.combos(c); return all.length > 1 && !all.some(x => E.shorted(x.c, x.s)) && E.lights(c).some(p => all.some(x => E.lit(x.c.parts.find(q => q.id === p.id), x.s)) && all.some(x => !E.lit(x.c.parts.find(q => q.id === p.id), x.s))); };
  const litWithout = (E, c, gone, id) => { const d = E.without(c, gone), s = E.solve(d), p = d.parts.find(q => q.id === id); return E.lit(p, s) ? E.watts(p, s) : 0; };
  const pairs = (E, c, s, ok) => { const L = lamps(E, c).filter(p => E.lit(p, s)); return L.some((p, i) => L.some((q, j) => j > i && ok(p, q))); };

  // Does a transistor, fed by a small current, carry the light's current?
  const viaTransistor = (E, c, s) => { const I = Math.max(0, ...E.lights(c).map(p => E.lit(p, s) ? Math.abs(s.I[p.id]) : 0)); return I > 0 && E.ofType(c, "transistor").some(p => !p.broken && Math.abs(s.I[p.id]) > I * 0.4 && Math.abs(s.IB[p.id]) < 0.02 && Math.abs(s.IB[p.id]) > 1e-6) && E.ofType(c, "switch", "button").filter(p => p.closed).some(p => Math.abs(s.I[p.id]) < I * 0.2); };
  // Has something come on three times at an even pace, with nobody touching the board?
  const beat = (E, list, ok1, ok2) => { const p = Math.max(0, ...list.map(E.pace)); return [p > 0 && ok1(p), p > 0 && ok2(p)]; };
  // The blinker, with the plus rail along the top, the minus rail along the bottom and the battery on the right.
  const BLINK = (load, key, extra) => `battery 5,3 N; wire 5,2 N; wire 5,1 N; wire 5,0 W; wire 3,0 E; wire 2,0 E; wire 1,0 E; transistor 4,2 N PNP; wire 4,2 S; ${load} 4,3 S; wire 4,4 S; wire 5,3 S; wire 5,4 S; wire 5,5 W; wire 4,5 W; wire 3,5 W; transistor 2,2 S NPN; wire 2,4 S; wire 2,2 N; wire 2,1 E; resistor 3,1 E 1000; ${key ? "wire 1,0 S; " : ""}resistor 1,1 S 330000; wire 1,2 S; wire 1,3 E; resistor 4,3 W 10000; ${extra}`;
  const latched = (E, c, s, m) => { const r = E.ofType(c, "resistor").some(p => p.value <= 100000 && p.value > 10000), T = E.ofType(c, "transistor"); return r && T.length > 1 && T.every(p => Math.abs(s.I[p.id]) > 1e-4) && !c.parts.some(p => E.pace(p)) && c.parts.every(p => (p.ups || []).length < 2) ? "It turned on and stayed on. That resistor lets in so much current that the first transistor never lets go. Try 330,000 Ω or more." : null; };

  root.MISSIONS = [
    { id: "loop", part: "First circuits", title: "Close the loop", tool: "wire", idea: "Current needs an unbroken loop.",
      start: "battery 1,3 N; wire 1,2 N; wire 1,1 E; lamp 2,1 E; wire 3,1 S; wire 3,3 W; wire 2,3 W",
      goals: ["Tap the dashed gap to add a wire and light the lamp", "Take out any other piece, then mend it"],
      check(E, c, s, m) { const on = lamps(E, c).some(p => E.lit(p, s)); if (on) { if (m.on && m.off) m.again = true; m.on = true; } else if (m.on) m.off = true; return [on, !!m.again]; },
      hints: ["Pick Wire at the bottom, then tap the dashed gap between the two flashing pegs.", "Tap a wire, press Remove, and watch the lamp. Then pick Wire and tap the gap you made."],
      learned: "Electricity only flows when there is a full loop, from the battery's + end, through everything, and back to its − end. One gap anywhere stops all of it at once.",
      say: "It's like a bike chain. Break one link and the whole chain stops, not just that spot.",
      kit: "Make the same loop with a battery holder, a lamp and a few connectors. Lift any one piece to see the lamp go out." },

    { id: "switch", title: "A gap you control", tool: "switch", idea: "A switch is a gap you can open and close.",
      start: "battery 1,3 N; wire 1,2 N; wire 1,1 E; lamp 2,1 E; wire 3,1 S; wire 3,2 S; wire 3,3 W; wire 2,3 W",
      goals: ["Add a switch, and use it to turn the lamp on", "Use the switch to turn the lamp off"],
      check(E, c, s, m) { const k = controlled(E, c), on = lamps(E, c).some(p => E.lit(p, s)); if (k && on) m.on = true; if (k && !on && m.on) m.off = true; if (!k) m.on = false; return [k && on, !!m.off]; },
      hints: ["The switch has to be part of the loop, so it must take a wire's place. Drag it from the bottom and drop it on a wire, then tap it to flip it.", "Tap the switch again to open it."],
      coach(E, c, s) { if (!E.ofType(c, "switch", "button").length) return null; const a = E.combos(c); return a.some(x => E.shorted(x.c, x.s)) ? "That switch sits beside the loop, so closing it makes a short circuit. Put it in the loop, in place of a wire." : null; },
      learned: "A switch doesn't make electricity. It is just a gap that you can open and close. It works anywhere in the loop, because a gap anywhere stops everything.",
      say: "A switch is a drawbridge. When it's up, nothing gets across, wherever it is on the road.",
      kit: "Swap one connector for the slide switch. Then move the switch to the other side of the lamp. It works just the same." },

    { id: "push", title: "More push", tool: "battery", idea: "Volts are push. Batteries in a line add up.",
      start: "battery 1,3 N; wire 1,2 N; wire 1,1 E; lamp 2,1 E; wire 3,1 S; switch 3,2 S on; wire 3,3 W; wire 2,3 W",
      goals: ["Make the lamp much brighter with a second battery"], extra: "Go too far with a third battery and see what happens",
      check(E, c, s) { return [lamps(E, c).some(p => !p.broken && E.watts(p, s) > 0.9), lamps(E, c).some(p => p.broken)]; },
      coach(E, c, s) { const n = E.ofType(c, "battery").length; return n > 1 && lamps(E, c).some(p => E.lit(p, s) && E.watts(p, s) < 0.4) ? "Two batteries, but the lamp isn't brighter. Side by side they last longer, but they don't push harder. Put both in the same line." : null; },
      hints: ["Both batteries must be in the same loop. Drag a second one onto a wire. If the lamp goes dark, tap the new battery and turn it around."],
      learned: "Voltage is push. Each battery pack here pushes with 3 volts, and two in a line push with 6. Twice the push drives twice the current, so the lamp gets about four times the power. Point them at each other and they cancel.",
      say: "Voltage is water pressure. More pressure pushes more water through the same pipe.",
      kit: "Put two battery holders in a line with a lamp rated for 6 V. Skip the third battery, because it can burn out a real lamp." },

    { id: "share", title: "One shared path", tool: "lamp", idea: "Parts in one line share the push.",
      start: "battery 1,3 N; wire 1,2 N; wire 1,1 E; lamp 2,1 E; wire 3,1 S; wire 3,2 S; wire 3,3 W; wire 2,3 W",
      goals: ["Light two lamps on one single loop", "Tap a lamp to read its volts"],
      check(E, c, s, m, dt, ui) { const one = pairs(E, c, s, (p, q) => !litWithout(E, c, p.id, q.id) && !litWithout(E, c, q.id, p.id)); if (one) m.ok = true; return [one, one && !!m.ok && ui.selected === "lamp" && ui.picked]; },
      coach(E, c, s) { return pairs(E, c, s, (p, q) => litWithout(E, c, p.id, q.id) > 0) ? "Both are lit, but each has its own path. That's the next mission. Here, put both lamps in the same single loop." : null; },
      hints: ["Swap one wire for a second lamp. Drag a lamp from the bottom onto any wire in the loop.", "Tap one of the lamps on the board. Its volts show under the board."],
      learned: "This is called a series circuit. There is one path, so the same current goes through both lamps, and they split the battery's 3 volts between them. Each gets about 1.5 V, so both are dim. If one breaks, both go dark.",
      say: "It's one lane of traffic through two toll booths. Everyone slows down, and one closed booth stops everyone.",
      kit: "Put two lamps in one loop. Unscrew one and the other goes out too." },

    { id: "branch", title: "Two paths", tool: "lamp", idea: "Side by side, each part gets the full push.",
      start: "battery 1,3 N; wire 1,2 N; wire 1,1 E; wire 2,1 E; lamp 3,1 S; wire 3,2 S; wire 3,3 W; wire 2,3 W",
      goals: ["Light two lamps so each has its own path to the battery", "Remove one lamp. The other stays lit"],
      check(E, c, s, m) { const L = lamps(E, c), ok = pairs(E, c, s, (p, q) => litWithout(E, c, p.id, q.id) > 0.25 && litWithout(E, c, q.id, p.id) > 0.25 && E.watts(p, s) > 0.25 && E.watts(q, s) > 0.25); if (ok) m.n = L.length; const left = !!m.n && L.length === m.n - 1 && L.some(p => E.lit(p, s) && E.watts(p, s) > 0.25); return [ok, left]; },
      coach(E, c, s) { return pairs(E, c, s, (p, q) => !litWithout(E, c, p.id, q.id)) ? "Both are lit, but they share one path, so they are dim. Give the second lamp its own way across, from the top of the loop to the bottom." : null; },
      hints: ["Leave the first lamp alone. Build a second bridge from the middle of the top row to the middle of the bottom row: a lamp, then a wire.", "Tap one lamp and press Remove, or drag it off the board."],
      learned: "This is a parallel circuit. Each lamp has its own path, so each gets the full 3 volts and shines as if it were alone. The battery has to supply both, so it sends out twice the current and runs down sooner.",
      say: "It's like opening a second checkout lane. Nobody waits for the other lane, but the store needs more staff. The lights in your house are wired this way.",
      kit: "Put two lamps side by side between the same two rails. Unscrew one and the other stays bright." },

    { id: "short", title: "The easy way", tool: "wire", idea: "Current floods through any path with nothing in it.",
      start: "battery 1,3 N; wire 1,2 N; wire 1,1 E; wire 2,1 E; wire 3,1 S; lamp 3,2 S; wire 3,3 W; wire 2,3 W",
      goals: ["Darken the lamp by only adding wire. Remove nothing", "Undo the damage, so the lamp shines again"],
      check(E, c, s, m, dt, ui) { if (ui.got && ui.got[0]) m.did = true; const L = lamps(E, c).filter(p => !p.broken), dark = E.shorted(c, s) && L.some(p => !E.lit(p, s) && Math.abs(s.I[p.id]) > 1e-4); if (dark) m.did = true; return [dark, !!m.did && !E.shorted(c, s) && L.some(p => E.lit(p, s))]; },
      hints: ["Give the current a path that skips the lamp. Pick Wire and draw a line from the middle of the top row straight down to the middle of the bottom row.", "Press Undo, or take out the wire you added."],
      learned: "That is a short circuit. A bare wire holds back almost nothing, so nearly all the current floods through it and skips the lamp. Here it is about 9 amps, roughly 90 times more than before. In real life the wire and battery get hot enough to burn you or start a fire. That is what a fuse is for.",
      say: "Water takes the open door, not the straw. Open a door and nothing goes through the straw any more.",
      kit: null, warn: "Don't try this one with real batteries." },

    { id: "oneway", part: "Lights and storage", title: "One-way light", tool: "led", idea: "An LED only works in one direction.",
      start: "battery 1,3 N; wire 1,2 N; resistor 1,1 E 100; wire 2,1 E; led 3,2 N red; wire 3,2 S; wire 3,3 W; wire 2,3 W",
      goals: ["The loop is complete, but the LED is dark. Get it to light", "Now turn the battery around and see what the LED does"],
      check(E, c, s, m) { const on = leds(E, c).some(p => E.lit(p, s)); const face = E.ofType(c, "battery").map(p => p.id + ":" + p.a).join(); if (on) m.face = face; const back = !!m.face && !on && face !== m.face && leds(E, c).some(p => { const d = E.change(c, q => { if (q.id === p.id) { const t = q.a; q.a = q.b; q.b = t; } if (E.isContact(q)) q.closed = true; }); return E.lit(d.parts.find(q => q.id === p.id), E.solve(d)); }); return [on, back]; },
      hints: ["Compare the arrow on the LED with the way current leaves the battery's + end. Then tap the LED and press Turn.", "Tap the battery and press Turn."],
      learned: "An LED is a one-way door for current. It lets current through in the direction of its arrow and blocks it the other way. The lamp from before didn't care which way round it was. An LED also needs a certain push, about 1.8 V for red, before it opens at all.",
      say: "It's a turnstile. Push it the right way and you walk through. Push the wrong way and it doesn't move.",
      kit: "Put the LED and the 100 Ω resistor in one loop. Flip the LED piece and see that it only works one way. Always keep the resistor in." },

    { id: "guard", title: "Save the LED", tool: "resistor", idea: "A resistor holds current back.",
      start: "battery 1,3 N; wire 1,2 N; wire 1,1 E; wire 2,1 E; led 3,1 S red; switch 3,2 S; wire 3,3 W; wire 2,3 W",
      goals: ["There's no resistor here. Close the switch and watch", "Put in a new LED, and make it stay lit safely", "Now make it dimmer, with a bigger resistor"],
      check(E, c, s, m, dt, ui) { if (ui.got && ui.got[1]) m.safe = true; const burnt = leds(E, c).some(p => p.broken), safe = leds(E, c).filter(p => E.lit(p, s) && s.I[p.id] <= 0.032 && s.I[p.id] > 0.004); m.t = safe.length ? (m.t || 0) + dt : 0; if (m.t > 0.8) m.safe = true; return [burnt, m.t > 0.8, !!m.safe && leds(E, c).some(p => E.lit(p, s) && s.I[p.id] < 0.003)]; },
      hints: ["Tap the switch to close it.", "Open the switch first, or the new LED burns too. Tap the burnt LED and press Put in a new one. Then drag a 100 Ω resistor onto any wire, and close the switch.", "Tap the resistor on the board and step it up to 1000 Ω."],
      learned: "A resistor holds current back. Its size is measured in ohms (Ω). An LED barely holds anything back once it opens, so without help it lets through far too much and burns. With 100 Ω it gets about 12 mA, which is comfortable. With 1000 Ω it gets about a tenth of that, so it is dim.",
      say: "A resistor is a narrow part of the pipe. The narrower it is, the less gets through, everywhere in that loop.",
      kit: "Build the safe version, with the 100 Ω resistor. Then swap in the 1 kΩ one and compare. Don't burn out a real LED." },

    { id: "bucket", title: "Fill a capacitor", tool: "resistor", idea: "A capacitor stores charge, and takes time to fill.",
      start: "battery 1,3 N; button 1,2 N; wire 1,1 E; wire 3,1 S; capacitor 3,2 S 1000; wire 3,3 W; wire 2,3 W", watch: "capacitor",
      goals: ["Put a 1000 Ω resistor in the gap, then hold the button until the capacitor is full", "Let go, and see that it stays full", "Empty it, then make it take at least 4 seconds to fill"],
      preset: { resistor: 1000 },
      check(E, c, s, m, dt, ui) { if (ui.got && ui.got[0]) m.full = true; const out = [false, false, false]; m.t = m.t || {}; for (const p of E.ofType(c, "capacitor")) { const v = Math.abs(p.vc), k = p.id; if (v < 0.3) { m.t[k] = 0; } else if (v < 2.7) { if (m.t[k] !== undefined && s.I[p.id] && batI(E, c, s) > 1e-6) m.t[k] += dt; } else if (m.t[k] !== undefined) { if (m.t[k] > 0.3) { out[0] = m.full = true; if (m.t[k] >= 3.4) m.slow = true; } else m.fast = true; } if (v >= 2.5 && m.full && batI(E, c, s) < 1e-7 && E.ofType(c, "button", "switch").some(q => !q.closed)) { m.hold = (m.hold || 0) + dt; } else if (v < 2.5) m.hold = 0; } out[1] = (m.hold || 0) > 1; out[2] = !!m.slow; return out; },
      coach(E, c, s, m) { return m.fast && !m.full ? "It filled in a flash, because nothing slowed the current down. Put a resistor in the path." : null; },
      hints: ["Drag the resistor into the gap at the top. Then press and hold the red button.", "Take your finger off the button and wait a second.", "Tap the capacitor and press Empty it. A bigger resistor lets charge in more slowly, and a bigger capacitor needs more charge. Change one, then hold the button again."],
      learned: "A capacitor is a small tank for electric charge. It fills fast at first, then slower and slower as it pushes back against the battery. A bigger resistor or a bigger capacitor means a longer wait. When it is full, no more current flows. Cut the battery off and it keeps its charge.",
      say: "It's a bucket filled through a straw. A thinner straw or a bigger bucket takes longer. (1000 Ω × 1000 µF is 1 second. It is nearly full after about 3 of those.)",
      kit: "Use the largest capacitor you have, with its + side toward the battery's +. You can't see it fill, but the next mission shows a way." },

    { id: "afterglow", title: "Lingering light", tool: "capacitor", idea: "Stored charge can run a light on its own.",
      start: "battery 0,3 N; button 0,2 N; wire 0,1 E; wire 1,1 E; resistor 2,1 E 100; led 3,1 S red; wire 3,2 S; wire 3,3 W; wire 2,3 W; wire 1,3 W",
      goals: ["Hold the red button: the LED lights. Now make it keep glowing after you let go", "Make the glow last 2 seconds or more"],
      check(E, c, s, m, dt) { const cut = E.ofType(c, "button", "switch").some(p => !p.closed) && batI(E, c, s) < 1e-6, on = leds(E, c).some(p => E.lit(p, s)); m.t = cut && on ? (m.t || 0) + dt : 0; if (!cut && on) m.was = true; return [!!m.was && m.t > 0.25, !!m.was && m.t >= 2]; },
      coach(E, c, s, m) { return null; },
      hints: ["The capacitor must fill while you hold the button and empty through the LED after you let go. Bridge the top row to the bottom row, before the resistor, with a capacitor and a wire.", "Slow down the emptying. It is the same trick as in the last mission: a bigger resistor or a bigger capacitor."],
      learned: "While you hold the button, the battery lights the LED and fills the capacitor. When you let go, the capacitor takes over as a small battery and runs down. A bigger resistor lets the charge out more slowly, so the glow lasts longer but is dimmer. That is how a timer starts, and timers come next.",
      say: "It's a water tower. The pump can stop and the taps still run, until the tower is empty.",
      kit: "Push button, 1 kΩ resistor, LED, and your largest capacitor across the battery side. Mind the capacitor's + side." }
  ];

  // ---- transistors ----
  root.MISSIONS.push(
    { id: "valve", title: "A tiny push", tool: "resistor", idea: "A small current can switch a big one.", part: "Transistors",
      start: "battery 0,3 N; wire 0,2 N; wire 0,1 N; wire 0,0 E; wire 1,0 E; wire 2,0 E; lamp 3,0 S; transistor 3,1 S NPN; wire 3,3 S; wire 3,4 W; wire 2,4 W; wire 1,4 W; wire 0,4 N; switch 0,2 E; wire 2,2 E", preset: { resistor: 1000 },
      goals: ["The purple part is a transistor. Join the switch to its middle peg with a 1000 Ω resistor, then light the lamp", "With the lamp lit, tap the resistor, then the lamp. Compare their milliamps"],
      check(E, c, s, m, dt, ui) { const on = viaTransistor(E, c, s) && E.lights(c).some(p => E.lit(p, s)) && controlled(E, c); if (!on) return [false, false]; if (ui.got && ui.got[0] && ui.picked) { if (ui.selected === "resistor") m.r = true; if (ui.selected === "lamp" && m.r) m.l = true; } return [true, !!m.l]; },
      hints: ["The gap is between the switch and the short wire on the left of the transistor. Drop the resistor there and close the switch.", "Tap the resistor on the board and read the amps under it. Then tap the lamp."],
      learned: "A transistor is a switch with no moving parts. The big current wants to go through it from top to bottom, but it is shut. Send a small current into the middle peg and it opens. Here about 2 mA in the resistor controls about 96 mA in the lamp. This kind of transistor, called NPN, can pass up to about 100 times its middle current.",
      say: "It's a water main with a small tap on its valve. A trickle on the tap opens the main pipe. A phone has billions of these.",
      kit: "Use the NPN transistor, the 1 kΩ resistor and a lamp. Never join the middle to + without a resistor." },

    { id: "feeble", title: "Weak to strong", tool: "transistor", idea: "Transistors amplify. Two in a chain amplify far more.",
      start: "battery 0,3 N; wire 0,2 N; wire 0,1 N; wire 0,0 E; wire 1,0 E; wire 2,0 E; led 3,0 S green; resistor 3,3 S 100; wire 3,4 W; wire 2,4 W; wire 1,4 W; wire 0,4 N; resistor 0,2 E 100000; wire 1,2 E; wire 2,2 E", preset: { resistor: 1000000 },
      goals: ["That 100,000 Ω resistor passes almost nothing. Drop a transistor in the gap and let it light the LED", "Now use 1,000,000 Ω instead, and add a second transistor to get the LED bright: 5 mA or more"],
      check(E, c, s) { const T = E.ofType(c, "transistor").filter(p => !p.broken), feed = leds(E, c).map(p => E.lit(p, s) ? s.I[p.id] : 0), I = Math.max(0, ...feed), weak = n => E.ofType(c, "resistor").some(r => r.value >= n && Math.abs(s.I[r.id]) > 1e-7), helps = I > 0 && T.some(t => !E.lights(c).some(p => litWithout(E, c, t.id, p.id))); const small = n => { const src = E.ofType(c, "resistor").filter(r => r.value < n && Math.abs(s.I[r.id]) > 3e-5); return src.every(r => Math.abs(s.I[r.id]) > I * 0.5); }; return [helps && I > 0.001 && weak(1e5) && small(1e5), helps && T.length > 1 && I >= 0.005 && weak(1e6) && small(1e6)]; },
      coach(E, c, s) { const r = E.ofType(c, "resistor"), T = E.ofType(c, "transistor").length; return T === 1 && r.some(q => q.value >= 1e6) && leds(E, c).some(p => s.I[p.id] < 0.005 && s.I[p.id] > 5e-5) ? "One transistor makes it about 100 times stronger, and that still isn't enough. Let a second one boost the first." : null; },
      hints: ["The gap is in the LED's line, two spaces long. Pick Transistor and tap the peg in the middle of the gap.", "Move the weak current to the first transistor's middle peg. Join that transistor's top to the top row, and its bottom to the second transistor's middle peg."],
      learned: "The 100,000 Ω resistor passes about 20 millionths of an amp. That is far too little to see, but the transistor turns it into about 2 mA. With 1,000,000 Ω the trickle is ten times weaker, so you need two in a chain: 100 times, then 100 times again. That is how a faint signal from a microphone ends up moving a loudspeaker.",
      say: "One person whispers to a second, who says it aloud to a third, who has a megaphone.",
      kit: "Your own skin is roughly this kind of resistor. With two transistors, touching two bare contacts with a damp finger can light an LED." },

    { id: "not", title: "The NOT button", tool: "button", idea: "A transistor can turn yes into no.",
      start: "battery 0,3 N; wire 0,2 N; wire 0,1 N; wire 0,0 E; wire 1,0 E; wire 2,0 E; led 3,0 S green; transistor 3,1 S NPN; resistor 3,3 S 100; wire 3,4 W; wire 2,4 W; wire 1,4 W; wire 0,4 N; resistor 0,2 E 10000; wire 1,2 E; wire 2,2 E",
      goals: ["Add a button that makes the LED go dark while you hold it", "Add a second button, so that holding either one makes it dark"],
      check(E, c, s, m) { const k = E.ofType(c, "button", "switch"), all = E.combos(c), L = leds(E, c)[0], lit = x => x.c.parts.some(p => p.type === "led" && E.lit(p, x.s)), up = all.filter(x => E.ofType(x.c, "button", "switch").every(p => !p.closed)), easy = all.every(x => !E.shorted(x.c, x.s) && E.ofType(x.c, "button", "switch").every(p => Math.abs(x.s.I[p.id]) < 0.005)); const inv = L && k.length > 0 && easy && up.every(lit) && E.ofType(c, "transistor").length > 0, one = inv && all.some(x => !lit(x)), nor = inv && k.length > 1 && all.every(x => E.ofType(x.c, "button", "switch").some(p => p.closed) ? !lit(x) : true); const dark = !leds(E, c).some(p => E.lit(p, s)) && k.some(p => p.closed); if (one && dark) m.a = true; if (nor && dark) m.b = m.b || new Set(k.filter(p => p.closed).map(p => p.id)); if (nor && dark) k.filter(p => p.closed).forEach(p => m.b.add(p.id)); return [!!m.a && one, !!m.b && nor && m.b.size > 1]; },
      hints: ["The middle peg keeps the transistor on. Give that small current an easier way out: a button from its line straight down to the bottom row.", "Put another button the same way, next to the first one: from the same line down to the bottom row. Then hold each one in turn."],
      learned: "The 10,000 Ω resistor feeds the middle peg, so the transistor is on. The button gives that small current an easier path to −, so the middle peg gets nothing and the transistor shuts. Pressed means off, and not pressed means on. That is called a NOT. With two buttons the light says NOR: lit only when neither one is pressed. Every computer chip can be built from NORs.",
      say: "It's the light in a fridge. The closed door presses a button, and that turns the light out.",
      kit: "Use the 10 kΩ resistor for the middle peg and the push button from there to −." },

    { id: "mirror", title: "The mirror twin", tool: "resistor", idea: "A PNP turns on when its middle is pulled toward minus.",
      start: "battery 0,3 N; wire 0,2 N; wire 0,1 N; wire 0,0 E; wire 1,0 E; wire 2,0 E; transistor 3,2 N PNP; lamp 3,2 S; wire 3,3 S; wire 3,4 W; wire 2,4 W; wire 1,4 W; wire 0,4 N; wire 3,1 W", preset: { resistor: 1000 },
      goals: ["This transistor is a PNP. Light the lamp by giving its middle peg a path to −, through 1000 Ω", "Put a switch in that small path. Turn the lamp off, then on"],
      check(E, c, s, m) { const L = lamps(E, c), on = L.some(p => E.lit(p, s)), pnp = E.ofType(c, "transistor").some(p => p.value === "PNP" && !p.broken && Math.abs(s.I[p.id]) > 0.02 && Math.abs(s.IB[p.id]) < 0.02), k = E.ofType(c, "switch", "button"), good = k.length && controlled(E, c) && E.combos(c).every(x => E.ofType(x.c, "switch", "button").every(p => Math.abs(x.s.I[p.id]) < 0.01)); if (on && pnp) m.on = true; if (good && !on) m.off = true; if (!good) m.off = false; return [on && pnp, !!m.off && on && pnp]; },
      hints: ["The short wire already comes out of the middle peg. Go from its end straight down to the bottom row: the resistor, then wires.", "Drop a switch on one of those wires. Tap it to turn the lamp off and on."],
      learned: "There are two kinds of transistor, and they are mirror images. An NPN opens when current flows into its middle from +. A PNP opens when current flows out of its middle toward −. The arrow on each one shows which way the main current goes. Put one of each together and they can do something neither can do alone, which is where we go next.",
      say: "One door opens when you push it and the other when you pull it. With both kinds you can build a revolving door.",
      kit: "Swap in the PNP transistor. Its arrow side goes toward the battery's +." },

  // ---- timers ----
    { id: "late", title: "Fashionably late", tool: "capacitor", idea: "Filling a capacitor takes time, so it can be a timer.", part: "Timers",
      start: "battery 0,3 N; switch 0,2 N; wire 0,1 N; wire 0,0 E; wire 1,0 E; wire 2,0 E; led 3,0 S green; transistor 3,1 S NPN; resistor 3,3 S 100; wire 3,4 W; wire 2,4 W; wire 1,4 W; wire 0,4 N; wire 0,1 E; resistor 1,1 S 10000; wire 1,2 E; wire 2,2 E", preset: { capacitor: 1000 }, watch: "capacitor",
      goals: ["Close the switch and the LED lights at once. Add a capacitor so that it lights at least 1 second late", "Empty the capacitor, then make the LED at least 4 seconds late"],
      check(E, c, s, m, dt) { const on = leds(E, c).some(p => E.lit(p, s)), k = E.ofType(c, "switch", "button"), fed = k.length > 0 && k.every(p => p.closed), empty = E.ofType(c, "capacitor").every(p => Math.abs(p.vc) < 0.15); if (!fed) { m.t = undefined; if (empty && !on) m.ready = true; } else if (m.ready && m.t === undefined) { m.t = 0; m.ready = false; } else if (m.t !== undefined && !on) m.t += dt; if (empty && !on && !fed) m.ready = true; const hit = on && fed && m.t !== undefined ? m.t : 0; if (hit >= 0.95) m.one = true; if (hit >= 3.9) m.four = true; return [!!m.one, !!m.four]; },
      coach(E, c, s) { const cap = E.ofType(c, "capacitor"), k = E.ofType(c, "switch"); return cap.length && k.some(p => !p.closed) && cap.some(p => Math.abs(p.vc) > 0.3) ? "The capacitor still holds some charge, so the next run would be too quick. Tap it and press Empty it first." : null; },
      hints: ["Open the switch first. The capacitor goes from the middle peg's line down to the bottom row, so it steals the small current until it has filled a little. Then close the switch.", "Open the switch and press Empty it. Then use a bigger capacitor, or a bigger resistor in its path."],
      learned: "The transistor needs about 0.6 V on its middle peg before it opens. The capacitor has to fill to that level first, and the 10,000 Ω resistor only lets it fill slowly. So the LED waits. A bigger capacitor or a bigger resistor makes a longer wait. This is how a simple timer works.",
      say: "It's a bucket under a slow tap, with a float that rings a bell. The bell can't ring until the water reaches the float.",
      kit: "Use your largest capacitor, + side toward the middle peg's line, and the 10 kΩ resistor." },

    { id: "stairs", title: "The stairway light", tool: "capacitor", idea: "A little stored charge can hold a big lamp on.",
      start: "battery 0,3 N; wire 0,2 N; wire 0,1 N; wire 0,0 E; wire 1,0 E; wire 2,0 E; lamp 3,0 S; transistor 3,1 S NPN; wire 3,3 S; wire 3,4 W; wire 2,4 W; wire 1,4 W; wire 0,4 N; button 0,2 E; resistor 1,2 E 1000; wire 2,2 E", preset: { capacitor: 1000 },
      goals: ["Press the button and let go. Make the lamp stay on for at least 1 second afterward", "Make it stay on 3 seconds or more, then go out by itself"],
      check(E, c, s, m, dt) { const on = lamps(E, c).some(p => E.lit(p, s)), k = E.ofType(c, "button", "switch"), free = k.length > 0 && k.every(p => !p.closed); if (!free) { m.t = 0; if (on) m.was = true; } else if (on && m.was) m.t = (m.t || 0) + dt; else if (!on) { if (m.was && m.t >= 3) m.three = true; m.was = false; } return [free && on && m.t >= 1, !!m.three]; },
      hints: ["Give the button a capacitor to fill. Put it on the button's side of the resistor, from there down to the bottom row.", "The capacitor empties through the resistor. Slow that down: try 3300 Ω, or a bigger capacitor, or both."],
      learned: "The capacitor fills while you press. Afterward it feeds only the transistor's middle peg, which needs very little, while the battery does the hard work of lighting the lamp. On its own, the same capacitor could light this lamp for only a small fraction of a second. As it runs down, the lamp fades and goes out.",
      say: "You don't push the bus yourself. You just keep a foot on the pedal, and the charge in the capacitor is the foot slowly lifting off.",
      kit: "Push button, largest capacitor, 1 kΩ resistor, NPN transistor and lamp. Mind the capacitor's + side." },

  // ---- sound ----
    { id: "click", title: "Make a click", tool: "speaker", idea: "Sound needs change. A steady current is silent.", part: "Sound",
      start: "battery 1,3 N; button 1,2 N; wire 1,1 E; wire 2,1 E; wire 3,2 S; wire 3,3 W; wire 2,3 W",
      goals: ["Put the speaker in the gap. Hold the button for a second and listen: one click, then silence", "Make 8 clicks in 2 seconds, with your finger"],
      check(E, c, s, m, dt) { const p = E.ofType(c, "speaker")[0]; m.now = (m.now || 0) + dt; if (!p) { m.on = false; return [false, false]; } const on = Math.abs(s.I[p.id] || 0) > 0.02; if (on !== !!m.on) { m.on = on; m.since = m.now; m.hits = (m.hits || []).filter(t => m.now - t < 2).concat(m.now); } return [on && m.now - m.since > 0.7, (m.hits || []).length >= 8]; },
      hints: ["Pick Speaker and tap the gap on the right. Then press and hold the red button.", "Every press is one click and every release is another. So tap the button four or five times, fast."],
      learned: "A speaker is a paper cone with a magnet and a coil. Current pushes the cone out, and it stays there. It only moves the air, and makes a sound, at the moment the current changes. So you hear a click when it starts, a click when it stops, and nothing in between.",
      say: "Leaning on a drum makes no sound. You have to hit it.",
      kit: "Touch a speaker to a battery for a moment. You'll hear a click each time you join or part them. Don't leave it joined." },

    { id: "blink", title: "It runs itself", tool: "capacitor", idea: "Feed the output back to the start and the circuit never settles.", cols: 6, rows: 6,
      start: BLINK("lamp", 1, "") , preset: { capacitor: 1, resistor: 330000 },
      goals: ["Drop a 1 µF capacitor in the gap in the middle, and let the lamp blink 3 times on its own", "Slow it down: at least 1 second from blink to blink"],
      check(E, c, s, m, dt, ui) { return beat(E, lamps(E, c), p => p > 0.02, p => p >= 1); },
      coach: latched,
      hints: ["The gap is in the middle, just right of the first transistor's middle peg. Pick Capacitor and tap it.", "Tap the capacitor and step it up to 10 µF. It's the same trick as before: more to fill, longer to wait."],
      learned: "The first transistor turns on the second, and the second lights the lamp. The capacitor passes that jump back to the first, which pushes it on harder, so both snap on. Then the capacitor is full, the push stops, and both snap off. The capacitor slowly recharges the other way through the 330,000 Ω resistor until it all starts again. This is called an oscillator.",
      say: "It's like a baby bouncer. Each bounce sets off the next one, and the spring sets the pace.",
      kit: "Many kits have this circuit as a flashing light or an alarm. Look for one with both transistors and a capacitor between them." },

    { id: "note", title: "Blink to note", tool: "capacitor", idea: "Fast enough clicks become a note.", cols: 6, rows: 6,
      start: BLINK("speaker", 1, "capacitor 3,3 W 1"), preset: { capacitor: 1, resistor: 330000 }, watch: "capacitor",
      goals: ["This is the blinker with a speaker, ticking away. Make it buzz: 20 ticks a second or more", "Go faster, until the ticks melt into a clear note: 200 a second or more"],
      check(E, c, s, m, dt, ui) { const r = beat(E, E.ofType(c, "speaker"), p => p <= 0.05, p => p <= 0.005); return [r[0] || ui.hz >= 20, r[1] || ui.hz >= 200]; },
      coach: latched,
      hints: ["Tap the capacitor in the middle and make it smaller, one step at a time. Listen at each step.", "Go one step smaller again, to 0.01 µF."],
      learned: "Nothing new happened in the circuit. It is still blinking, only faster. Below about 20 a second you hear separate ticks. Above that, your ear joins them into one note. How many there are each second is called the frequency, measured in hertz (Hz). More of them means a higher note.",
      say: "Run a stick along a fence. Walk and it goes tick, tick, tick. Run and it hums.",
      kit: "In a kit's alarm circuit, swap the small capacitor for a larger one and hear the note fall apart into clicks." },

    { id: "organ", title: "Two-key organ", tool: "button", idea: "A resistor can choose the note.", cols: 6, rows: 6,
      start: BLINK("speaker", 0, "capacitor 3,3 W 0.01"), preset: { capacitor: 0.01, resistor: 470000 },
      goals: ["Put a button in the gap at the top left. Hold it to play a note", "Add a second key: another button, with a 470,000 Ω resistor, that plays a different note"],
      check(E, c, s, m, dt, ui) { const k = E.ofType(c, "button", "switch"), sig = c.parts.map(p => [p.id, p.a, p.b, p.value].join()).join("|"), down = k.filter(p => p.closed).map(p => p.id).join(); if (m.sig !== sig) { m.sig = sig; m.notes = {}; m.quiet = false; } if (!down) { m.up = (m.up || 0) + dt; if (m.up > 0.12 && !ui.hz && !ui.listening) m.quiet = true; } else m.up = 0; if (down && ui.hz >= 75 && !ui.listening) m.notes[down] = ui.hz; const n = Object.entries(m.notes || {}).filter(x => !x[0].includes(",")).map(x => x[1]); return [m.quiet && n.length > 0, m.quiet && n.some(a => n.some(b => b > a * 1.12))]; },
      hints: ["Pick Button and tap the gap in the second column, at the very top.", "Use the empty first column, from the top row down to the fourth: a button, the 470,000 Ω resistor and a wire. Then one wire to the right joins it to the first key's line."],
      learned: "The resistor sets how fast the capacitor refills, and that sets the note. 330,000 Ω refills it faster than 470,000 Ω, so it plays higher. Each key simply chooses a different resistor. Early electronic organs and toy keyboards worked much like this.",
      say: "The capacitor is a cup that tips over when it's full, tap, tap, tap. Each key opens a different-sized tap to fill it.",
      kit: "Put two different resistors behind two buttons in a kit's sound circuit, and play them." }
  );


  root.EXAMPLES = [
    { name: "Blinker", cols: 6, rows: 6, note: "Two transistors that switch each other on and off. Change the capacitor to change the speed, or swap the lamp for a speaker.", start: BLINK("lamp", 1, "capacitor 3,3 W 1") },
    { name: "Two-key organ", cols: 6, rows: 6, note: "Hold either button. Change its resistor to tune it. Below 330,000 Ω the circuit can lock up and go silent.", start: BLINK("speaker", 0, "capacitor 3,3 W 0.01") + "; button 1,0 S; button 0,0 S; resistor 0,1 S 470000; wire 0,2 S; wire 0,3 E; wire 1,0 W" },
    { name: "Two switches, one lamp", note: "Close either switch and the lamp lights. This is how a circuit says OR.", start: "battery 0,4 N; wire 0,3 N; wire 0,2 N; wire 0,1 E; wire 1,1 E; switch 2,1 E; wire 1,1 S; wire 1,2 E; switch 2,2 E; wire 3,2 N; lamp 3,1 E; wire 4,1 S; wire 4,2 S; wire 4,3 S; wire 4,4 W; wire 3,4 W; wire 2,4 W; wire 1,4 W" },
    { name: "Three colors, one battery", note: "Blue is the dimmest. It needs about 2.9 V to open, and there are only 3 V to go round. Add a second battery and compare.", start: "battery 0,3 N; wire 0,2 N; wire 0,1 E; wire 1,1 E; wire 2,1 E; wire 3,1 E; led 1,1 S red; led 2,1 S green; led 4,1 S blue; resistor 1,2 S 100; resistor 2,2 S 100; resistor 4,2 S 100; wire 4,3 W; wire 3,3 W; wire 2,3 W; wire 1,3 W" },
    { name: "Fast and slow", note: "Hold the button. Both capacitors are the same size, but one fills through ten times the resistance. Tap each one to watch.", start: "battery 0,3 N; button 0,2 N; wire 0,1 E; wire 1,1 E; wire 2,1 E; resistor 1,1 S 330; resistor 3,1 S 3300; capacitor 1,2 S 1000; capacitor 3,2 S 1000; wire 3,3 W; wire 2,3 W; wire 1,3 W" }
  ];
})(typeof module !== "undefined" ? module.exports : window);
