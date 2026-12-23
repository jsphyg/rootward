// Gravity against pressure in a clump of gas: drift apart, brown dwarf or star. Used on: star-formation.
LW.widget("star-birth", function(el, lw, args){
  const C = AstroSim.C, TAU = AstroSim.TAU;
  // Smallest mass (in Suns) that gravity can pull together: the Jeans mass, for molecular gas. T in kelvin, n in molecules per cubic centimetre.
  const least = S => 4.9*Math.pow(S.T/10, 1.5)*Math.pow(S.n/1e4, -.5);
  const pull = S => Math.pow(S.m/least(S), 2/3);                 // gravity compared with pressure
  const kind = S => pull(S) < 1 ? "drift" : S.m < .08 ? "dwarf" : "star";
  const lerp = (t, x) => { let i = 0; while(i < t.length-2 && x > t[i+1][0]) i++; const f = Math.log(x/t[i][0])/Math.log(t[i+1][0]/t[i][0]); return t[i][1]*Math.pow(t[i+1][1]/t[i][1], f); };
  const surface = m => lerp([[.08,2600],[.2,3200],[.5,3800],[1,5800],[2,9000],[5,17000],[10,25000],[30,38000],[100,50000]], m);
  const col = T => T > 15000 ? "#a9c6ff" : T > 7500 ? "#dce6ff" : T > 5200 ? "#ffe69a" : T > 3700 ? "#ffbd6f" : "#ff8f5e";
  const word = T => T > 15000 ? "blue" : T > 7500 ? "white" : T > 5200 ? "yellow" : T > 3700 ? "orange" : "red";
  const core = m => m >= .08 ? 10*Math.pow(m/.08, .18) : 10*Math.pow(m/.08, 4/3);        // hottest the middle gets, in million K
  const wait = m => m >= 8 ? "under a million years" : m >= 2.5 ? "a few million years" : m >= .8 ? "tens of millions of years" : "a hundred million years or more";
  const mass = v => (v < .1 ? v.toFixed(3) : v < 10 ? v.toFixed(2) : v.toFixed(0)) + " Suns";
  const rnd = AstroSim.rand(77), gas = []; while(gas.length < 260){ const x = rnd()*2-1, y = rnd()*2-1; if(x*x+y*y < 1) gas.push([Math.hypot(x,y), Math.atan2(y,x), rnd()*TAU, .5 + rnd()]); }
  const stop = S => { S.go = null; };
  AstroSim(el, args, {
    title: "Try to make a star",
    animate: true,
    height: w => w*1.02,
    controls: [
      {id:"m", type:"range", label:"Mass of the clump", min:.02, max:100, log:true, value:1, fmt:mass, round:v => v < .1 ? Math.round(v*1000)/1000 : v < 10 ? Math.round(v*100)/100 : Math.round(v), change:stop},
      {id:"T", type:"range", label:"Temperature", min:8, max:100, step:1, value:60, fmt:v => v + " K", change:stop},
      {id:"n", type:"choice", label:"Squeezed", options:[[1e4,"a little"],[1e6,"a lot"],[1e9,"extremely"]], value:1e6, change:stop},
      {type:"button", label:"Let it go", click:(S, api) => { S.go = 0; api.play(); }}
    ],
    goals: [
      {text:"Watch a clump drift apart because it's too warm", test:S => S.go > 3 && kind(S) === "drift"},
      {text:"Cool it down and make a star like the Sun", test:S => S.go > 4 && kind(S) === "star" && S.m >= .8 && S.m <= 1.25},
      {text:"Make a blue star, over 10 times the Sun's mass", test:S => S.go > 4 && kind(S) === "star" && S.m > 10},
      {text:"Make a failed star: a brown dwarf", test:S => S.go > 4 && kind(S) === "dwarf"}
    ],
    init: stop,
    draw(d, S, dt){
      const {w,h} = d, cx = w/2, floor = h - 66, cy = floor*.52, R = Math.min(w*.3, floor*.31), k = kind(S), q = pull(S);
      if(dt && S.go !== null) S.go += dt;
      const t = S.go || 0, p = Math.min(1, t/4), ease = p*p*(3 - 2*p), n = Math.round(70 + 190*Math.log(S.m/.02)/Math.log(5000));
      d.stars(40, 52, 0, 0, w, floor);
      const spread = k === "drift" ? 1 + t*.42 : 1 - ease*.93, fade = k === "drift" ? Math.max(0, 1 - t/4) : 1, flat = k === "drift" ? 1 : 1 - ease*.72, spin = k === "drift" ? 0 : ease*7 + t*.12;
      const jig = 1.2 + 5.5*Math.sqrt(S.T/100), warm = S.T > 45 ? "#eda25e" : S.T > 22 ? "#c9a27a" : "#8fa9c9";
      const show = S.go === null ? 1 : k === "drift" ? fade : Math.max(0, 1 - Math.max(0, p - .7)/.3*.55);
      const a2 = x => Math.round(Math.max(0, Math.min(1, x))*255).toString(16).padStart(2, "0");
      const br = k === "star" ? Math.max(9, Math.min(44, 17*Math.pow(S.m, .42))) : 8, T = surface(Math.max(.08, S.m)), lit = p >= 1 && k !== "drift";
      const speck = i => { const [r,a,f,s] = gas[i], j = S.go === null || k === "drift" ? jig : jig*(1 - ease), rr = r*R*spread*(lit ? 2.2 : 1);
        return [cx + rr*Math.cos(a + spin/(.4 + r)) + j*Math.cos(S.t*3*s + f), cy + rr*Math.sin(a + spin/(.4 + r))*flat + j*Math.sin(S.t*2.6*s + f*2)]; };
      if(show > 0) for(let i=0;i<n;i++){ const [x,y] = speck(i); if(y < floor) d.disc(x, y, 1.8, warm + a2(show*.85)); }
      if(S.go === null){                                         // the tug of war, before you let go
        const len = v => 8 + 26*Math.min(1, v), L = Math.max(1, q), gi = len(q/L), pr = len(1/L);
        for(let i=0;i<6;i++){ const a = i*TAU/6 + .26, c = Math.cos(a), s = Math.sin(a), r0 = R + 12;
          d.arrow(cx + c*(r0 + gi), cy + s*(r0 + gi), cx + c*r0, cy + s*r0, C.blue, 2.4);
          const b = a + .3, bc = Math.cos(b), bs = Math.sin(b); d.arrow(cx + bc*r0, cy + bs*r0, cx + bc*(r0 + pr), cy + bs*(r0 + pr), C.warn, 2.4); }
        d.text("gravity pulls in", 10, 18, C.blue, "left", 12, 600); d.text("pressure pushes out", w-10, 18, C.warn, "right", 12, 600);
      } else if(k !== "drift"){
        if(!lit){ d.glow(cx, cy, 8 + 40*ease, "#ff8f5e" + a2(.25 + .5*ease)); d.disc(cx, cy, 2 + (br + 4)*ease, "#ff9a5c"); }
        else if(k === "star"){ const on = Math.min(1, (t - 4)/.6), flash = Math.max(0, 1 - (t - 4)/1.2); d.glow(cx, cy, br*2.6 + 60*flash, col(T) + "99"); d.disc(cx, cy, br, on < 1 ? "#ffffff" : col(T)); }
        else { d.glow(cx, cy, 20, "#8a3f2f88"); d.disc(cx, cy, br, "#8f4634"); }
      }
      d.text("Not to scale", 10, floor - 8, C.muted, "left", 11);
      // How hot the middle gets.
      const gx = 12, gw = w - 24, gy = h - 32, MAX = 20, now = k === "drift" || S.go === null ? 0 : core(S.m)*Math.pow(ease, 3);
      d.rect(0, floor, w, h - floor, "#140d09"); d.rect(0, floor, w, 1, C.line);
      d.text("Heat in the middle", gx, floor + 19, C.muted);
      d.rect(gx, gy, gw, 10, C.line); d.rect(gx, gy, gw*Math.min(1, now/MAX), 10, now >= 10 ? C.sun : "#e8826f");
      const mx = gx + gw*10/MAX; d.line(mx, gy - 5, mx, gy + 15, C.ink, 2); d.text("10 million K: fusion starts", mx, gy + 26, C.ink, "center", 11);
      if(S.go === null) return q < 1 ? `Pressure is winning: its push is <b>${AstroSim.fmt(1/q, 1)}×</b> as strong as gravity's pull.<br>To let gravity win, make the gas colder, heavier or more squeezed.` : `Gravity is winning: its pull is <b>${AstroSim.fmt(q, 1)}×</b> as strong as the pressure's push.<br>Press <b>Let it go</b>.`;
      if(k === "drift") return t < 3 ? "The warm gas pushes outward…" : `<b>It drifted apart.</b> The gas was too warm for its weight, so pressure won.<br>At this heat and squeeze you'd need about ${AstroSim.sig(least(S), 2)} Suns of gas.`;
      if(!lit) return now < 1 ? "Falling in, spinning faster, flattening…" : "<b>Protostar.</b> It glows from the heat of falling in. There's no fusion yet.";
      if(k === "dwarf") return `<b>Brown dwarf: a failed star.</b> The middle stopped at about ${AstroSim.fmt(core(S.m), 1)} million K, too cool for hydrogen fusion.<br>It needs at least 0.08 Suns of gas.`;
      return `<b>A star is born.</b> Fusion is on. ${S.m > 100 ? "" : `It's a ${word(T)} star, about ${AstroSim.fmt(Math.round(T/100)*100)} K on the surface.`}<br>Shrinking to this point takes a real star ${wait(S.m)}.`;
    }
  });
});
