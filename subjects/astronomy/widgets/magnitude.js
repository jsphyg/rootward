// Two stars, their magnitudes, and how many of one it takes to match the other. Used on: magnitudes.
LW.widget("magnitude", function(el, lw, args){
  const C = AstroSim.C, A = C.warn, B = C.blue;
  const PAIR = {sun:["the Sun",-26.7,"the full Moon",-12.7], venus:["Venus at its brightest",-4.6,"Sirius",-1.46], eye:["Sirius",-1.46,"the faintest star you can see",6], hubble:["the faintest star you can see",6,"the faintest thing Hubble has seen",31]};
  const SHORT = {sun:["Sun","full Moon"], venus:["Venus","Sirius"], eye:["Sirius","eye's limit"], hubble:["eye's limit","Hubble's limit"]};
  const m = v => Number(v.toFixed(2)).toString().replace("-", "−"), ratio = S => Math.pow(10, .4*Math.abs(S.b - S.a));
  const big = v => v < 1e4 ? AstroSim.fmt(v < 10 ? v : v < 100 ? Math.round(v*10)/10 : Math.round(v), v < 10 ? 2 : 1) : v < 999500 ? AstroSim.sig(v, 3) : v < 1e9 ? AstroSim.sig(v/1e6, 2) + " million" : AstroSim.sig(v/1e9, 2) + " billion";
  const own = (S, api) => api.set("pair", "own");
  AstroSim(el, args, {
    title: "How many does it take?",
    height: w => w*1.12,
    controls: [
      {id:"a", type:"range", label:"Star A: magnitude", min:-5, max:8, step:.1, value:4, fmt:m, change:own},
      {id:"b", type:"range", label:"Star B: magnitude", min:-5, max:8, step:.1, value:4, fmt:m, change:own},
      {id:"pair", type:"choice", label:"Compare", options:[["own","Your two stars"],["sun","Sun and Moon"],["venus","Venus and Sirius"],["eye","Sirius and the eye's limit"],["hubble","The eye and Hubble"]], value:"own", change:(S, api) => { const p = PAIR[S.pair]; if(p){ api.set("a", p[1]); api.set("b", p[3]); } }}
    ],
    goals: [
      {text:"Move one star by one step: how many times brighter?", test:S => S.pair === "own" && Math.abs(Math.abs(S.a - S.b) - 1) < .01},
      {text:"Make star A look exactly 100 times brighter than B", test:S => S.pair === "own" && Math.abs(S.b - S.a - 5) < .01},
      {text:"Make one 10,000 times brighter than the other", test:S => S.pair === "own" && Math.abs(Math.abs(S.a - S.b) - 10) < .01}
    ],
    draw(d, S){
      const {w,h} = d, p = PAIR[S.pair], q = ratio(S), aWins = S.a <= S.b, same = Math.abs(S.a - S.b) < .005;
      // The two stars, dot size squeezed so both fit on a screen.
      const top = h*.27, y = top*.5, lo = Math.min(S.a, S.b), spot = (x, v, name, color) => { const s = Math.pow(10, -.4*(v - lo)*.3), r = 2 + 11*s; d.glow(x, y, r*3, "#fff2c8" + Math.round(40 + 120*s).toString(16).padStart(2,"0")); d.disc(x, y, r, "#fff6dc"); d.text(name + ": " + m(v), x, top - 6, color, "center", 13, 600); };
      d.stars(36, 71, 0, 0, w, top); const nm = SHORT[S.pair] || ["A","B"]; spot(w*.27, S.a, nm[0], A); spot(w*.73, S.b, nm[1], B);
      // Counting: this many of the faint one give the light of the bright one.
      const gy = top + 32, side = Math.min(w*.5, h*.83 - gy - 8), cell = side/10, gx = w/2 - side/2, faint = aWins ? B : A;
      d.rect(0, top + 4, w, 1, C.line);
      const boxes = q > 100.5, n = boxes ? q/100 : q, many = n > 100.5;
      d.text(same ? "Equal: one matches one" : p ? `One brighter = this many fainter${boxes ? ", in boxes of 100" : ""}` : `Light of one ${aWins ? "A" : "B"} = this many ${aWins ? "B" : "A"}s${boxes ? ", in boxes of 100" : ""}`, w/2, top + 23, C.muted, "center", Math.min(12, w*.033));
      for(let i=0;i<100;i++){ const x = gx + cell*(i%10 + .5), yy = gy + cell*(Math.floor(i/10) + .5), f = Math.max(0, Math.min(1, n - i));
        if(boxes){ d.rect(x - cell*.38, yy - cell*.38, cell*.76, cell*.76, C.line); if(f > .02){ d.rect(x - cell*.38, yy - cell*.38, cell*.76*f, cell*.76, faint); } }
        else { d.disc(x, yy, cell*.13, C.line); if(f > .02) d.fill([[x,yy], ...Array.from({length:25}, (_, j) => [x + cell*.34*Math.sin(j/24*f*AstroSim.TAU), yy - cell*.34*Math.cos(j/24*f*AstroSim.TAU)])], faint); } }
      if(many){ d.rect(gx - 4, gy + side*.36, side + 8, side*.28, "#1a110ce8"); d.text("far too many to draw", w/2, gy + side*.53, C.ink, "center", 13, 600); }
      // The scale itself, brightest on the left.
      const y1 = h - 34, X = v => 14 + (w - 28)*(v + 28)/60;
      d.text("← brighter", 12, y1 - 24, C.muted, "left", 11); d.text("fainter →", w - 12, y1 - 24, C.muted, "right", 11);
      d.line(X(-28), y1, X(32), y1, C.muted, 1.5);
      [-20,-10,0,10,20,30].forEach(v => { d.line(X(v), y1 - 3, X(v), y1 + 3, C.muted, 1); d.text(m(v), X(v), y1 + 15, C.muted, "center", 10); });
      [["Sun",-26.7],["full Moon",-12.7],["eye's limit",6],["Hubble's limit",31]].forEach(([t,v]) => { d.disc(X(v), y1, 2.5, C.ink); d.text(t, Math.max(26, Math.min(w - 38, X(v))), y1 + 28, C.ink, "center", 10); });
      [[S.a, A, "A", -1], [S.b, B, "B", 1]].forEach(([v,c,t,s]) => { const x = X(v), dx = Math.abs(X(S.a) - X(S.b)) < 12 ? 6*(S.a === S.b ? s : (v === lo ? -1 : 1)) : 0; d.fill([[x, y1 - 3],[x - 4 + dx/2, y1 - 11],[x + 4 + dx/2, y1 - 11]], c); d.text(t, x + dx, y1 - 14, c, "center", 11, 600); });
      if(same) return "Same magnitude, same brightness.<br>Now lower one number. A smaller number means brighter.";
      const gap = Math.abs(S.a - S.b), one = p ? (aWins ? p[0] : p[2]) : aWins ? "Star A" : "Star B", two = p ? (aWins ? p[2] : p[0]) : aWins ? "star B" : "star A", cap = one[0].toUpperCase() + one.slice(1);
      return `<b>${cap}</b> has the smaller number, so it looks brighter: <b>${big(q)}${q < 999500 ? "×" : " times"}</b> as bright as ${two}.<br>${m(gap)} step${gap === 1 ? "" : "s"} apart. Each step multiplies by about 2.5, and 5 steps make exactly 100.`;
    }
  });
});
