// Light's zigzag out of the Sun, as a random walk. Used on: the-sun.
LW.widget("sun-walk", function(el, lw, args){
  const C = AstroSim.C, TAU = AstroSim.TAU;
  const fresh = S => { S.x = 0; S.y = 0; S.n = 0; S.pts = [[0,0]]; };
  AstroSim(el, args, {
    title: "Escape from the Sun",
    animate: true,
    height: w => w,
    controls: [
      {id:"len", type:"choice", label:"Step length (Sun's radius ÷)", options:[[10,"10"],[20,"20"],[40,"40"]], value:10, change:S => { fresh(S); S.log = []; }},
      {type:"button", label:"New photon", click:S => fresh(S)}
    ],
    goals: [
      {text:"Send a new photon and get it out of the Sun", test:S => S.log.length >= 1},
      {text:"Halve the step length and get one out again", test:S => S.len >= 20 && S.log.length >= 1}
    ],
    init: S => { fresh(S); S.log = []; S.rnd = AstroSim.rand(Date.now() % 100000); S.wait = 0; },
    draw(d, S, dt){
      const {w,h} = d, cx = w/2, cy = h/2, R = w*.43, step = 1/S.len;
      if(dt){
        if(S.wait > 0){ S.wait -= dt; if(S.wait <= 0) fresh(S); }
        else {
          const per = Math.max(1, Math.round(S.len*S.len/600));          // a few seconds per escape
          for(let i=0;i<per && Math.hypot(S.x,S.y) < 1;i++){ const a = S.rnd()*TAU; S.x += step*Math.cos(a); S.y += step*Math.sin(a); S.n++; S.pts.push([S.x,S.y]); }
          if(Math.hypot(S.x,S.y) >= 1){ S.log.push(S.n); S.wait = 1.6; }
        }
      }
      d.disc(cx,cy,R,"#3a2410"); d.disc(cx,cy,R*.7,"#4a2c10"); d.disc(cx,cy,R*.25,"#6b4012");
      d.ring(cx,cy,R,C.warn,1.5);
      d.text("core", cx, cy + R*.25 - 6, C.sun, "center", 11);
      d.path(S.pts.map(p => [cx+p[0]*R, cy-p[1]*R]), "#f4e7b8aa", 1);
      d.disc(cx+S.x*R, cy-S.y*R, 4, "#fff");
      const out = Math.hypot(S.x,S.y) >= 1, mean = S.log.length ? S.log.reduce((a,b) => a+b, 0)/S.log.length : 0;
      return `${out ? "<b>Out!</b>" : "Steps so far:"} <b>${AstroSim.fmt(S.n)}</b> ${out ? "steps" : ""}. Straight line: ${S.len}.<br>${S.log.length ? `Average of ${S.log.length} escape${S.log.length > 1 ? "s" : ""}: ${AstroSim.fmt(mean)} steps (theory: about ${S.len*S.len}).` : `Theory: about ${S.len} × ${S.len} = ${S.len*S.len} steps.`}`;
    }
  });
});
