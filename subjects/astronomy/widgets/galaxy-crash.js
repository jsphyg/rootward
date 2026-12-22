// Two galaxies pass each other. Stars feel the two heavy centres only (Toomre and Toomre, 1972). Used on: galaxies.
LW.widget("galaxy-crash", function(el, lw, args){
  const C = AstroSim.C, EPS = .04;
  function setup(S){
    const M1 = 1, M2 = S.ratio, M = M1 + M2, rp = S.near, r0 = 7;
    // A parabolic pass: relative position and speed at distance r0, closest approach rp (G = 1).
    const vt = Math.sqrt(2*M*rp)/r0, vr = -Math.sqrt(Math.max(0, 2*M/r0 - vt*vt));
    const rel = [-r0, 0], rv = [-vr, -vt];
    const c1 = {x:-rel[0]*M2/M, y:-rel[1]*M2/M, vx:-rv[0]*M2/M, vy:-rv[1]*M2/M, m:M1, col:"#ffd9a0"},
          c2 = {x:rel[0]*M1/M, y:rel[1]*M1/M, vx:rv[0]*M1/M, vy:rv[1]*M1/M, m:M2, col:"#a9c6ff"};
    // Which way round the pass itself goes.
    const way = Math.sign(rel[0]*rv[1] - rel[1]*rv[0]) || 1;
    const stars = [], rnd = AstroSim.rand(4);
    [c1,c2].forEach(c => { const size = 1.6*Math.sqrt(c.m), turn = way*S.spin;
      for(let i=0;i<550;i++){ const r = .25 + (size - .25)*Math.sqrt(rnd()), a = rnd()*AstroSim.TAU, v = Math.sqrt(c.m*r*r/Math.pow(r*r + EPS, 1.5));
        stars.push({x:c.x + r*Math.cos(a), y:c.y + r*Math.sin(a), vx:c.vx - turn*v*Math.sin(a), vy:c.vy + turn*v*Math.cos(a), col:c.col}); } });
    S.cores = [c1,c2]; S.stars = stars; S.time = 0; S.closest = 99;
  }
  function step(S, h){
    const [a,b] = S.cores;
    const pull = (p, c) => { const dx = c.x - p.x, dy = c.y - p.y, r2 = dx*dx + dy*dy + EPS, f = c.m/(r2*Math.sqrt(r2)); p.vx += dx*f*h; p.vy += dy*f*h; };
    const dx = b.x - a.x, dy = b.y - a.y, r2 = dx*dx + dy*dy + EPS, f = 1/(r2*Math.sqrt(r2));
    a.vx += b.m*dx*f*h; a.vy += b.m*dy*f*h; b.vx -= a.m*dx*f*h; b.vy -= a.m*dy*f*h;
    for(const s of S.stars){ pull(s,a); pull(s,b); s.x += s.vx*h; s.y += s.vy*h; }
    for(const c of S.cores){ c.x += c.vx*h; c.y += c.vy*h; }
    S.time += h; S.closest = Math.min(S.closest, Math.sqrt(r2));
  }
  const END = 13;
  const restart = (S, api) => { setup(S); api.play(); };
  AstroSim(el, args, {
    title: "Crash two galaxies",
    animate: true,
    height: w => w,
    controls: [
      {id:"near", type:"range", label:"Closest pass", min:1, max:3.5, step:.25, value:1.25, fmt:v => v < 1.75 ? "very close" : v < 2.75 ? "close" : "wide", change:restart},
      {id:"ratio", type:"range", label:"Blue galaxy's mass", min:.2, max:1, step:.1, value:1, fmt:v => v.toFixed(1) + "× the yellow", change:restart},
      {id:"spin", type:"choice", label:"Galaxies spin", options:[[1,"With the pass"],[-1,"Against it"]], value:1, change:restart},
      {type:"button", label:"Run it again", click:restart}
    ],
    goals: [
      {text:"Pull long tails out of the discs", test:S => S.spin === 1 && S.near <= 1.5 && S.time > 10},
      {text:"Try the same pass spinning against it: where are the tails?", test:S => S.spin === -1 && S.near <= 1.5 && S.time > 10}
    ],
    init: (S, api) => { setup(S); api.pause(); },
    draw(d, S, dt){
      const {w,h} = d, k = w/14;
      if(dt && S.time < END){ const n = 6; for(let i=0;i<n;i++) step(S, dt*2.2/n); }
      d.stars(60, 71, 0, 0, w, h);
      for(const s of S.stars){ const x = w/2 + s.x*k, y = h/2 - s.y*k; if(x > -2 && x < w+2 && y > -2 && y < h+2) d.rect(x-.8, y-.8, 1.7, 1.7, s.col); }
      S.cores.forEach(c => d.glow(w/2 + c.x*k, h/2 - c.y*k, 12*Math.sqrt(c.m), c.col + "cc"));
      d.text(`about ${AstroSim.fmt(S.time*60)} million years`, 10, h-10, C.muted);
      if(S.time === 0) d.text("Press Play", w/2, 24, C.ink, "center", 13);
      return S.time >= END ? "The pass is over. Run it again with different settings." : S.time < 3 ? "Two discs of stars fall toward each other." : "Watch the near and far sides of each disc get stretched.";
    }
  });
});
