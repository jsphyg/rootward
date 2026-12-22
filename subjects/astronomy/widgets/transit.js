// A planet crosses its star: the dip gives its size, the wobble its mass. Used on: exoplanets.
LW.widget("transit", function(el, lw, args){
  const C = AstroSim.C, TAU = AstroSim.TAU;
  const rs = R => R*.009158;                                     // planet radius / Sun radius, R in Earth radii
  const depth = S => Math.pow(rs(S.R), 2);
  const wobble = (M, P) => 28.4*(M/317.8)*Math.pow(P/365.25, -1/3);   // m/s, star of one solar mass
  const density = S => 5.51*S.M/Math.pow(S.R, 3);
  const SECRETS = [[13,150,4],[1.6,4.5,12],[11,900,30],[4,17,8],[1,1,20],[15,95,5]];
  const solved = S => Math.abs(depth(S)/depth(S.secret) - 1) < .12 && Math.abs(wobble(S.M, S.P)/wobble(S.secret.M, S.secret.P) - 1) < .12;
  let which = Math.floor(Math.random()*SECRETS.length);
  const secret = () => { const s = SECRETS[which++ % SECRETS.length]; return {R:s[0], M:s[1], P:s[2]}; };
  function dip(x, r){ // share of the star's disc hidden by a planet of radius r (star radius 1) at x
    const dist = Math.abs(x); if(dist >= 1 + r) return 0; if(dist <= 1 - r) return r*r;
    const a = Math.acos((dist*dist + 1 - r*r)/(2*dist)), b = Math.acos((dist*dist + r*r - 1)/(2*dist*r));
    return (a - Math.sin(2*a)/2 + r*r*(b - Math.sin(2*b)/2))/Math.PI;
  }
  AstroSim(el, args, {
    title: "Hunt a hidden planet",
    animate: true,
    height: w => w*1.2,
    controls: [
      {id:"R", type:"range", label:"Planet's width (Earth = 1)", min:.8, max:22, log:true, value:6, round:v => Math.round(v*10)/10, fmt:v => v.toFixed(1)},
      {id:"M", type:"range", label:"Planet's mass (Earth = 1)", min:.8, max:3000, log:true, value:60, round:v => Math.round(v*10)/10, fmt:v => AstroSim.sig(v,3)},
      {type:"button", label:"New mystery planet", click:S => { S.secret = secret(); S.P = S.secret.P; S.solved = false; }}
    ],
    goals: [
      {text:"Match the mystery planet's dip in light", test:S => Math.abs(depth(S)/depth(S.secret) - 1) < .12},
      {text:"Match its wobble too, and learn what it is made of", test:S => solved(S)}
    ],
    init: S => { S.secret = secret(); S.P = S.secret.P; },
    draw(d, S){
      const {w,h} = d, r = rs(S.R), cx = w/2, cy = h*.17, Rs = Math.min(w*.19, h*.135);
      const cycle = (S.t/6 + .32) % 1, ang = TAU*cycle;           // one orbit drawn every 6 seconds
      const reach = 2.2, px = reach*Math.sin(ang), front = Math.cos(ang) > 0, wob = Math.min(12, wobble(S.M,S.P)/8 + (S.M > 30 ? 2 : .5));
      const sx = cx - wob*Math.sin(ang);
      d.stars(40, 6, 0, 0, w, h*.33);
      if(!front) d.disc(sx + px*Rs, cy, r*Rs, "#4a6178");
      d.glow(sx,cy,Rs*1.5,"#ffd36b44"); d.disc(sx,cy,Rs,C.sun);
      if(front){ d.disc(sx + px*Rs, cy, Math.max(.8,r*Rs), "#120c08"); }
      // Light curve: one orbit, with the dip in the middle of the transit.
      const gx = 12, gw = w-24, top = h*.4, gh = h*.17, td = depth(S.secret), full = Math.max(depth(S), td)*1.25;
      const curve = (rr, color, width, dash) => { const pts = []; for(let i=0;i<=240;i++){ const x = (i/240 - .5)*reach*2; pts.push([gx + gw*i/240, top + gh*dip(x, rr)/full]); } d.path(pts, color, width, dash); };
      d.text("Star's brightness as the planet crosses", gx, top-10, C.muted);
      curve(rs(S.secret.R), C.warn, 2.5, [5,4]); curve(r, C.accent, 2);
      if(front && Math.abs(px) <= reach) d.disc(gx + gw*(px/reach/2 + .5), top + gh*dip(px, r)/full, 4, C.ink);
      // Wobble: the star's speed toward and away from us.
      const vy = h*.76, va = h*.085, vmax = Math.max(wobble(S.M,S.P), wobble(S.secret.M,S.P))*1.1;
      const wave = (amp, color, width, dash) => { const pts = []; for(let i=0;i<=160;i++) pts.push([gx + gw*i/160, vy - va*amp/vmax*Math.sin(TAU*i/160)]); d.path(pts, color, width, dash); };
      d.text("Star's wobble speed over one orbit", gx, vy - va - 10, C.muted);
      d.line(gx,vy,gx+gw,vy,C.line,1);
      wave(wobble(S.secret.M,S.P), C.warn, 2.5, [5,4]); wave(wobble(S.M,S.P), C.accent, 2);
      d.text("- - mystery", gx, h-10, C.warn); d.text("— your planet", gx+gw, h-10, C.accent, "right");
      const pct = v => AstroSim.sig(v*100, 2) + "%";
      if(S.touched && solved(S)) S.solved = true;
      const rho = density(S.secret), what = S.secret.M > 100 ? "a gas giant like Jupiter" : rho > 4 ? "a rocky world" : rho < 2 ? "mostly gas and ices, not solid rock" : "something in between rock and gas";
      return `Dip: <b>${pct(depth(S))}</b> (mystery ${pct(td)}). Wobble: <b>${AstroSim.sig(wobble(S.M,S.P),2)} m/s</b> (mystery ${AstroSim.sig(wobble(S.secret.M,S.P),2)}). Orbit: ${S.P} days.<br>${S.solved && solved(S) ? `<b>Found it.</b> Density about ${rho.toFixed(1)} g/cm³: ${what}.` : "Make both solid lines sit on the dashed ones."}`;
    }
  });
});
