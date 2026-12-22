// A spinning galaxy and its rotation curve, with and without a dark halo. Used on: dark-matter.
LW.widget("dark-matter", function(el, lw, args){
  const C = AstroSim.C, TAU = AstroSim.TAU, G = 4.30e-6; // kpc (km/s)² per solar mass
  // Visible matter: 60 billion Suns in a disc, treated as if spread in a ball. Halo: a simple round model.
  const visMass = r => 6e10*(1 - (1 + r/3)*Math.exp(-r/3));
  const v2vis = r => G*visMass(r)/r;
  const v2halo = r => 200*200*(1 - (5/r)*Math.atan(r/5));
  const speed = (r, dm) => Math.sqrt(v2vis(r) + dm*v2halo(r));
  const DATA = [[3,168],[5,178],[8,203],[11,195],[14,204],[17,196],[20,203],[23,195],[26,200],[29,197]];
  const rnd = AstroSim.rand(12), stars = [];
  for(let i=0;i<260;i++){ const r = i < 60 ? .3 + rnd()*3 : 1 + Math.pow(rnd(), 1.3)*14, arm = i % 2 ? Math.PI : 0; stars.push([r, arm + r*.42 + (rnd()-.5)*1.1, rnd() < .12 ? 2 : 1.2]); }
  AstroSim(el, args, {
    title: "Spin a galaxy",
    animate: true,
    height: w => w*1.25,
    controls: [{id:"dm", type:"range", label:"Amount of dark matter", min:0, max:2, step:.05, value:0, fmt:v => v.toFixed(2) + "×"}],
    goals: [
      {text:"Add dark matter until the line runs through the dots", test:S => Math.abs(S.dm - 1) <= .1},
      {text:"Take it all away and watch the outer stars fall behind", test:S => S.dm === 0 && S.added}
    ],
    init: S => { S.turn = stars.map(() => 0); },
    draw(d, S, dt){
      const {w,h} = d, cx = w/2, cy = h*.28, k = w*.46/15;
      if(S.dm > .5) S.added = true;
      stars.forEach(([r], i) => { S.turn[i] += speed(Math.max(r,.8), S.dm)/r*.012*dt; });
      d.stars(40, 61, 0, 0, w, h*.56);
      if(S.dm > 0){ const g = d.ctx.createRadialGradient(cx,cy,0,cx,cy,w*.5); g.addColorStop(0, `rgba(134,201,189,${Math.min(.32, .18*S.dm)})`); g.addColorStop(1,"rgba(134,201,189,0)"); d.disc(cx,cy,w*.5,g); }
      d.glow(cx,cy,26,"#ffe6a899");
      stars.forEach(([r,a0,sz], i) => { const a = a0 - S.turn[i]; d.disc(cx + r*k*Math.cos(a), cy + r*k*Math.sin(a)*.62, sz, r < 3 ? "#ffe0a0" : "#cfe0ff"); });
      // Rotation curve.
      const gx = 34, gw = w-44, gy = h-34, gh = h*.33, X = r => gx + gw*r/30, Y = v => gy - gh*v/260;
      d.text("Orbit speed (km/s) at each distance", 10, gy-gh-10, C.muted);
      d.line(gx,gy,gx+gw,gy,C.muted,1); d.line(gx,gy,gx,gy-gh,C.muted,1);
      [100,200].forEach(v => { d.text(v, gx-5, Y(v)+4, C.muted, "right", 11); d.line(gx,Y(v),gx+gw,Y(v),C.line,1); });
      [0,10,20,30].forEach(r => d.text(r + (r === 30 ? " kpc" : ""), X(r), gy+16, C.muted, r === 30 ? "right" : "center", 11));
      const vis = [], tot = []; for(let r=.6;r<=30;r+=.3){ vis.push([X(r), Y(speed(r,0))]); tot.push([X(r), Y(speed(r,S.dm))]); }
      d.path(vis, C.warn, 1.5, [4,4]); d.path(tot, C.accent, 2.5);
      DATA.forEach(([r,v]) => d.disc(X(r), Y(v), 3.5, C.ink));
      d.text("• sample measurements", gx+gw, gy-12, C.ink, "right", 11); d.text("- - visible matter only", gx+gw, gy-26, C.warn, "right", 11);
      const vis30 = visMass(30), tot30 = speed(30,S.dm)**2*30/G;
      return `At 30 kpc the speed is <b>${speed(30,S.dm).toFixed(0)} km/s</b> (real galaxies like ours: about 200).<br>Inside that circle, dark mass is <b>${((tot30 - vis30)/vis30).toFixed(1)}×</b> the visible mass.`;
    }
  });
});
