// Walk out from a 1-metre Sun, with sizes and distances on the same scale. Used on: planets.
LW.widget("solar-walk", function(el, lw, args){
  const C = AstroSim.C, AU = 107.4, VIEW = 4, END = 3300;      // metres: 1 AU at this scale, width of the window, end of the walk
  // name, distance in AU, real diameter in km, colour, an everyday thing that size
  const P = [["Mercury",.387,4879,"#b9a58c","a peppercorn"],["Venus",.723,12104,"#f0d9a0","a chickpea"],["Earth",1,12742,"#7fb4ff","a chickpea"],["Mars",1.524,6779,"#e8826f","a lentil"],
    ["Jupiter",5.203,139820,"#e0b98a","a grapefruit"],["Saturn",9.54,116460,"#ecd49a","an orange"],["Uranus",19.2,50724,"#a5e0dc","a walnut"],["Neptune",30.1,49244,"#7c9cf0","a walnut"]]
    .map(([name,au,km,color,like]) => ({name, x:au*AU, size:km/1392700, color, like}));
  const near = x => P.find(p => Math.abs(p.x - x) < VIEW*.55);
  const next = x => P.find(p => p.x > x + .5);
  const size = m => m < .01 ? (m*1000).toFixed(m < .0095 && m > .0085 ? 0 : 1).replace(".0","") + " mm" : (m*100).toFixed(1).replace(".0","") + " cm";
  AstroSim(el, args, {
    title: "Walk the solar system",
    animate: true,
    height: w => w*.86,
    controls: [
      {id:"pace", type:"choice", label:"Go", options:[[0,"Stop"],[1.4,"Walk"],[8,"Cycle"],[30,"Drive"]], value:0, change:(S, api) => { S.to = null; S.crossed = 0; if(S.pace) api.play(); }},
      {type:"button", label:"Skip to next planet", click:(S, api) => { const n = next(S.x); if(!n) return; S.skipped = true; S.from = S.x; S.to = n.x; S.p = 0; api.set("pace", 0); api.play(); }},
      {type:"button", label:"Back to the Sun", click:(S, api) => { S.x = 0; S.to = null; S.crossed = 0; S.skipped = false; api.set("pace", 0); }}
    ],
    goals: [
      {text:"Get to the Earth without skipping, and spot it", test:S => !S.skipped && S.x >= P[2].x - .3 && S.x < P[2].x + 60},
      {text:"Cross the gap from Mars to Jupiter", test:S => S.x >= P[4].x - .3},
      {text:"Reach Neptune", test:S => S.x >= P[7].x - .3}
    ],
    init: S => { S.x = 0; S.to = null; S.crossed = 0; S.skipped = false; },
    // The window drags like a map; the strip at the bottom jumps.
    tap(x, y, S, w, h, api, fresh){
      S.to = null; S.crossed = 0; api.set("pace", 0);
      if(fresh) S.grab = y > h - 62 ? "strip" : "window";
      if(S.grab === "strip"){ S.x = Math.max(0, Math.min(END, (x - 12)/(w - 24)*END)); S.skipped = true; }
      else if(!fresh) S.x = Math.max(0, Math.min(END, S.x - (x - S.lx)*VIEW/w));
      S.lx = x;
    },
    draw(d, S, dt, api){
      const {w,h} = d, k = w/VIEW, top = h - 62, cy = top*.5;
      if(S.to !== null && dt){
        S.p = Math.min(1, S.p + dt/2.6); const e = S.p*S.p*(3 - 2*S.p); S.x = S.from + (S.to - S.from)*e;
        if(S.p >= 1){ S.crossed = Math.round((S.to - S.from)/VIEW); S.to = null; }
      } else if(S.pace && dt){
        const n = P.find(p => p.x > S.x), was = S.x; S.x = Math.min(END, S.x + S.pace*dt);
        if(n && was < n.x && S.x >= n.x){ S.x = n.x; api.set("pace", 0); }        // stop at each planet, or you would miss it
        if(S.x >= END) api.set("pace", 0);
      }
      // Ground markers every metre, so you can feel the movement.
      const X = m => w/2 + (m - S.x)*k, blur = S.to !== null && S.p > .08 && S.p < .92;
      const r = AstroSim.rand(5); for(let i=0;i<46;i++){ const q = r()*(w+40), y = r()*top, s = ((q - S.x*k*.02) % (w+40) + w + 40) % (w+40) - 20; d.disc(s, y, .8, "#f4e7b855"); }
      if(blur) for(let i=0;i<9;i++){ const y = top*(i+.5)/9; d.line(0, y, w, y, "#f4e7b81c", 1); }
      else for(let m=Math.ceil(S.x - VIEW/2); m<=S.x + VIEW/2; m++){ if(m < 0) continue; d.line(X(m), top-8, X(m), top, C.muted, 1); if(m % 2 === 0) d.text(AstroSim.fmt(m) + " m", X(m), top-13, C.muted, "center", 11); }
      if(X(0) > -k){ d.glow(X(0), cy, k*.85, "#ffd36b66"); d.disc(X(0), cy, k*.5, C.sun); d.text("the Sun, 1 metre wide", X(0), cy + k*.5 + 18, C.ink, "center"); }
      if(!blur) P.forEach(p => { const x = X(p.x); if(x < -30 || x > w+30) return; const pr = p.size*k/2;
        d.disc(x, cy, Math.max(1.1, pr), p.color); d.ring(x, cy, Math.max(13, pr + 7), C.warn, 1.2, [3,4]);
        const tx = Math.max(74, Math.min(w-74, x)); d.text(`${p.name}, ${size(p.size)}`, tx, cy - 24, C.ink, "center", 13, 600); d.text("about " + p.like, tx, cy + 34, C.muted, "center"); });
      // The whole walk, squeezed into one strip.
      d.rect(0, top, w, h-top, "#140d09"); d.rect(0, top, w, 1, C.line);
      const sx = m => 12 + (w-24)*m/END, sy = h - 22;
      d.line(sx(0), sy, sx(END), sy, C.line, 2); d.disc(sx(0), sy, 4, C.sun);
      P.forEach((p,i) => { d.disc(sx(p.x), sy, i < 4 ? 2 : 3.4, p.color); if(i > 3) d.text(p.name, Math.min(sx(p.x), w-28), sy + 17, C.muted, "center", 10); });
      d.text("first four", sx(0) - 4, sy + 17, C.muted, "left", 10);
      d.text("The whole walk, squeezed. Tap to jump.", 12, top + 15, C.muted, "left", 11);
      d.fill([[sx(S.x),sy-6],[sx(S.x)-5,sy-14],[sx(S.x)+5,sy-14]], C.warn);
      const here = near(S.x), n = next(S.x), km = S.x*1392700, dist = `<b>${AstroSim.fmt(S.x)} m</b> from the Sun, standing for ${km < 1e6 ? "0" : km < 1e9 ? AstroSim.sig(km/1e6, 3) + " million" : AstroSim.sig(km/1e9, 2) + " billion"} km.`;
      if(S.to !== null) return `${dist}<br>Crossing empty space…`;
      if(here) return `${dist}<br>${S.crossed ? `You crossed <b>${AstroSim.fmt(S.crossed)}</b> empty windows to reach ${here.name}.` : `Here is <b>${here.name}</b>.`}${n ? "" : " The Sun is over 3 km behind you."}`;
      if(S.x < 3) return `${dist}<br>Everything here is shrunk by the same amount: sizes and distances.`;
      if(S.x > 2.2*AU && S.x < 3.3*AU) return `${dist}<br><b>You are inside the asteroid belt.</b> It still looks empty.`;
      return `${dist}<br>${n ? `Nothing here. ${n.name} is <b>${AstroSim.fmt(n.x - S.x)} m</b> further on.` : "Past the last planet. Even at this size, the nearest star is about <b>29,000 km</b> away."}`;
    }
  });
});
