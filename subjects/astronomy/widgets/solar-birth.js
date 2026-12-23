// A spinning cloud flattens into a disc, then the frost line decides which planets grow big. Used on: solar-system-formation.
LW.widget("solar-birth", function(el, lw, args){
  const C = AstroSim.C, TAU = AstroSim.TAU, GM = .6, ROCK = "#d9a679", ICE = "#a9d8f5";
  const P = [["Mercury",.39],["Venus",.72],["Earth",1],["Mars",1.52],["Jupiter",5.2],["Saturn",9.54],["Uranus",19.2],["Neptune",30.1]];
  // Solid stuff at each orbit, in round relative amounts: ice adds about three times as much as the rock.
  const rock = a => Math.pow(a,.25), ice = (a, f) => a > f ? 3.2*rock(a) : 0, ENOUGH = 5.6;
  const kind = (a, f) => { const m = rock(a) + ice(a,f); return m >= ENOUGH ? "giant" : a > f ? "icy" : "rocky"; };
  const count = (f, k) => P.filter(p => kind(p[1], f) === k).length;
  const rnd = AstroSim.rand(23), grains = []; for(let i=0;i<620;i++) grains.push([Math.sqrt(.012 + rnd()*.99), rnd()*TAU, rnd()]);
  const turn = S => S.spin ? .1 + .0625*S.spin : 0;           // the cloud's starting spin
  function cloud(S){
    const r = AstroSim.rand(8), w = turn(S); S.q = []; S.sun = 0; S.age = 0;
    while(S.q.length < 420){ const x = r()*2-1, y = r()*2-1, z = r()*2-1; if(x*x+y*y+z*z > 1) continue; const c = Math.hypot(x,y); S.q.push({r:c, z, a:Math.atan2(y,x), l:w*c*c, vr:0, vz:0, in:false}); }
    S.falling = false; S.zoom = 1;
  }
  // Real gravity toward the middle, with each speck keeping its own angular momentum; bumps between specks are a simple drag.
  function fall(S, dt){
    const n = Math.max(1, Math.ceil(dt/.008)), h = dt/n;
    S.q.forEach(p => { for(let i=0;i<n && !p.in;i++){ const s2 = p.r*p.r + p.z*p.z, g = GM/Math.pow(s2 + .004, 1.5), rr = Math.max(p.r,.02);
      p.vr += (p.l*p.l/(rr*rr*rr) - g*p.r - 1.6*p.vr)*h; p.vz += (-g*p.z - 2.4*p.vz)*h; p.r = Math.abs(p.r + p.vr*h); p.z += p.vz*h; p.a += p.l/(rr*rr)*h;
      if(Math.hypot(p.r,p.z) < .05){ p.in = true; S.sun++; } } });
    S.age += dt;
  }
  const flat = S => { const o = S.q.filter(p => !p.in); if(o.length < 40) return null; const m = f => Math.sqrt(o.reduce((a,p) => a + f(p), 0)/o.length); return m(p => p.z*p.z)/m(p => p.r*p.r); };
  AstroSim(el, args, {
    title: "Build a solar system",
    animate: true,
    height: w => w*1.18,
    controls: [
      {id:"step", type:"choice", label:"Step", options:[[1,"1. The cloud"],[2,"2. The planets"]], value:1, change:(S, api) => { S.grow = 0; if(S.step === 2) api.play(); }},
      {id:"spin", type:"range", label:"Step 1: the cloud's spin", min:0, max:9, step:1, value:6, fmt:v => v === 0 ? "none" : v < 4 ? "slow" : v < 7 ? "medium" : "fast", change:(S, api) => { api.set("step", 1); cloud(S); }},
      {type:"button", label:"Let the cloud collapse", click:(S, api) => { api.set("step", 1); cloud(S); S.falling = true; api.play(); }},
      {id:"frost", type:"range", label:"Step 2: the frost line", min:1.1, max:12, step:.05, log:true, value:8, round:v => Math.round(v*10)/10, fmt:v => v.toFixed(1) + " AU", change:(S, api) => { S.moved = true; if(S.step === 1){ api.set("step", 2); S.grow = 0; api.play(); } }}
    ],
    goals: [
      {text:"Collapse a spinning cloud into a flat disc", test:S => S.falling && S.spin > 3 && S.age > 3 && flat(S) !== null && flat(S) < .12},
      {text:"Collapse one with no spin: is there a disc?", test:S => S.falling && S.spin === 0 && S.age > 3 && S.sun > 400},
      {text:"Put the frost line where ours was, about 3 AU", test:S => S.step === 2 && S.grow >= 1 && Math.abs(S.frost - 3) < .35},
      {text:"Move it so Jupiter stays small and rocky", test:S => S.step === 2 && S.grow >= 1 && kind(5.2, S.frost) === "rocky" && S.moved}
    ],
    init: S => { S.grow = 0; cloud(S); },
    draw(d, S, dt){
      const {w,h} = d, cx = w/2;
      if(S.step === 1){
        if(S.falling && dt && S.age < 9) fall(S, dt); else if(!S.falling) S.q.forEach(p => { p.a += turn(S)*dt*.5; });
        const cy = h*.5, still = S.q.filter(p => !p.in), wide = still.length ? Math.sqrt(still.reduce((a,p) => a + p.r*p.r + p.z*p.z, 0)/still.length) : 1;
        S.zoom += (Math.max(1, Math.min(2.3, .42/wide)) - S.zoom)*Math.min(1, dt*2.5); if(!S.falling) S.zoom = 1;
        const k = w*.44*S.zoom, t = .22;                       // seen from a little above the middle
        d.stars(50, 14, 0, 0, w, h);
        const share = S.sun/S.q.length, pts = S.q.filter(p => !p.in).map(p => [cx + p.r*k*Math.cos(p.a), cy + p.r*k*Math.sin(p.a)*t - p.z*k*Math.sqrt(1-t*t), Math.sin(p.a)*p.r]);
        const dot = p => d.disc(p[0], p[1], 1.5, p[2] > 0 ? "#e8c9a0" : "#a98a6a");
        pts.filter(p => p[2] <= 0).forEach(dot);
        if(share > .02){ d.glow(cx, cy, 12 + 34*Math.sqrt(share), "#ffd36b99"); d.disc(cx, cy, 3 + 11*Math.sqrt(share), C.sun); }
        pts.filter(p => p[2] > 0).forEach(dot);
        if(!S.falling && S.spin){ const a = []; for(let i=0;i<=20;i++){ const u = .5 + 2.1*i/20; a.push([cx + k*1.02*Math.cos(u), cy + k*1.02*Math.sin(u)*t + k*.62]); } d.path(a.slice(1), C.accent, 2); d.arrow(...a[1], ...a[0], C.accent, 2); d.text("slow turn", cx, cy + k*.62 + k*t + 18, C.accent, "center"); }
        d.text(S.falling ? `Seen from the side${S.zoom > 1.15 ? ", zoomed in" : ""} (not to scale)` : "A cold cloud, seen from the side", 10, 18, C.muted);
        if(!S.falling) return S.spin ? "Gravity wants to pull it all to the middle. The cloud is also turning a little.<br>Press <b>Let the cloud collapse</b>." : "This cloud isn't turning at all.<br>Press <b>Let the cloud collapse</b>.";
        const f = flat(S), out = S.q.filter(p => !p.in), o = out.length ? out.reduce((a,p) => a + p.l/Math.max(.0025, p.r*p.r), 0)/out.length : 0, up = S.spin ? o/turn(S) : 0;
        if(S.age < 3) return `Falling in…${up > 1.2 ? ` It's spinning <b>${AstroSim.fmt(up, 1)}×</b> faster now.` : ""}<br>Up and down, nothing resists. Round the middle, the spin does.`;
        if(f === null) return "<b>No disc.</b> Everything fell into the middle, so you get a star with nothing left to build planets.";
        return `<b>A flat, spinning disc</b>, with a young Sun in the middle. What's left spins about <b>${AstroSim.fmt(up)}×</b> faster than the cloud did.<br>Now try step 2.`;
      }
      // Step 2: the disc from above. Distances use a square-root scale so all eight orbits fit.
      if(dt) S.grow = Math.min(1, S.grow + dt/2.2);
      const cy = w*.445, R = w*.405, X = a => R*Math.sqrt(a/33), f = X(S.frost), g = S.grow, e = g*g*(3 - 2*g);
      d.text("From above (distances squeezed)", 10, 16, C.muted);
      const heat = d.ctx.createRadialGradient(cx,cy,0,cx,cy,f); heat.addColorStop(0,"#ff9a4a66"); heat.addColorStop(1,"#ff9a4a0a"); d.disc(cx,cy,f,heat);
      P.forEach(p => d.ring(cx, cy, X(p[1]), "#4a362688", 1));
      grains.forEach(([r,a,u]) => { const rr = r*R, b = a + S.t*.05/Math.max(.15,r); if(rr < 12) return; const icy = rr > f && u > .24; if(!icy && u > .24) return;
        d.disc(cx + rr*Math.cos(b), cy + rr*Math.sin(b), 1.2, (icy ? ICE : ROCK) + (e > .6 ? "66" : "cc")); });
      d.ring(cx, cy, f, ICE, 2, [5,5]);
      d.glow(cx, cy, 20, "#ffd36bbb"); d.disc(cx, cy, 6.5, C.sun);
      const big = [2.2,3.1,3.2,2.5,12,10.5,7,7], tint = {rocky:ROCK, icy:"#8fc3dd", giant:"#f0cf9a"};
      const look = i => { const a = P[i][1], q = kind(a, S.frost); return [q === "giant" ? Math.max(big[i], i < 4 ? 8 : 0) : q === "icy" ? 5 : i < 4 ? big[i] : 3.4, q === "giant" && i > 5 ? "#9cc4e8" : tint[q]]; };
      P.forEach((p,i) => { const b = i*2.4 + .6 + S.t*.35/Math.pow(1 + p[1], .8), [s,c] = look(i), x = cx + X(p[1])*Math.cos(b), y = cy + X(p[1])*Math.sin(b); d.disc(x, y, s*e + 1.4, C.sky); d.disc(x, y, s*e, c); });
      const fy = cy + f + (f > R*.72 ? -7 : 15); d.text("frost line", cx, fy, ICE, "center", 11, 600);
      // Why: how much solid stuff each orbit has to build with.
      const y1 = h - 20, y0 = w*.92, bw = (w - 20)/8, H = v => (y1 - y0 - 16)*v/10.6;
      d.text("Solid stuff to build with, at each orbit", 10, y0 - 2, C.muted, "left", 11);
      P.forEach((p,i) => { const x = 10 + bw*i + 4, ro = H(rock(p[1])), ic = H(ice(p[1], S.frost)); d.rect(x, y1 - ro, bw - 8, ro, ROCK); if(ic) d.rect(x, y1 - ro - ic, bw - 8, ic, ICE); d.text(p[0], x + bw/2 - 4, y1 + 14, C.muted, "center", Math.min(11, bw*.235)); });
      const ly = y1 - H(ENOUGH); d.line(10, ly, w-10, ly, C.warn, 1.3, [4,4]); d.text("heavy enough to grab gas", 12, ly - 5, C.warn, "left", 11);
      d.disc(w-92, y0-6, 3.5, ROCK); d.text("rock", w-85, y0-2, C.muted, "left", 11); d.disc(w-46, y0-6, 3.5, ICE); d.text("ice", w-39, y0-2, C.muted, "left", 11);
      if(g < 1) return "Specks stick together and grow into planets…";
      const n = count(S.frost,"rocky"), m = count(S.frost,"giant"), y = count(S.frost,"icy"), pl = (a, s) => `<b>${a}</b> ${s}${a === 1 ? "" : "s"}`;
      return `${pl(n, "small rocky planet")}, ${y ? pl(y, "icy planet") + ", " : ""}${pl(m, "giant")}.<br>${kind(5.2, S.frost) === "rocky" ? "Jupiter's spot is too warm for ice, so it never got big enough to grab gas." : y ? "Now ice reaches in this close. It helps, but there still isn't enough here to make a giant." : "That's our solar system. Past the frost line there is ice as well as rock, so planets grew heavy enough to grab gas."}`;
    }
  });
});
