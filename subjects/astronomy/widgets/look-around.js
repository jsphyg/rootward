// Stand inside the galaxy and look around: a flat disc makes a band. Used on: milky-way.
LW.widget("look-around", function(el, lw, args){
  const C = AstroSim.C, R = Math.PI/180;
  // Distances in thousands of light-years. The disc thins out from the middle and up and down; the bulge is a small ball in the centre.
  const RD = 8.5, HZ = 1, EDGE = 50, TOTAL = 2e11, discN = .85*TOTAL/(4*Math.PI*RD*RD*HZ*(1 - (1 + EDGE/RD)*Math.exp(-EDGE/RD))), bulgeN = .15*TOTAL/(8*Math.PI*8), ballN = TOTAL/(4/3*Math.PI*EDGE*EDGE*EDGE);
  const dens = (shape, x, y, z) => { const q = Math.hypot(x, y); if(shape === "ball") return q*q + z*z < EDGE*EDGE ? ballN : 0; return (q < EDGE ? discN*Math.exp(-q/RD - Math.abs(z)/HZ) : 0) + bulgeN*Math.exp(-Math.hypot(q, z)/2); };
  const PLACE = {sun:[-26, 0, 0], middle:[0, 0, 0], above:[-26, 0, 30]};
  const rnd = AstroSim.rand(2024), tiny = 1e-9;
  const gammaR = (s, k) => { let v = 0; for(let i=0;i<k;i++) v -= Math.log(rnd() + tiny); return v*s; };
  const sky = {disc:[], ball:[]};
  while(sky.disc.length < 9500){ const bulge = rnd() < .15; if(bulge){ const r = gammaR(2, 3), c = rnd()*2 - 1, a = rnd()*Math.PI*2, s = Math.sqrt(1 - c*c); sky.disc.push([r*s*Math.cos(a), r*s*Math.sin(a), r*c, rnd()]); }
    else { const r = gammaR(RD, 2); if(r > EDGE) continue; const a = rnd()*Math.PI*2; sky.disc.push([r*Math.cos(a), r*Math.sin(a), -Math.log(rnd() + tiny)*HZ*(rnd() < .5 ? -1 : 1), rnd()]); } }
  while(sky.ball.length < 9500){ const x = rnd()*2-1, y = rnd()*2-1, z = rnd()*2-1; if(x*x + y*y + z*z < 1) sky.ball.push([x*EDGE, y*EDGE, z*EDGE, rnd()]); }
  // Near neighbours: the few hundred stars you could pick out by eye. They surround you in any galaxy.
  const near = []; while(near.length < 420){ const x = rnd()*2-1, y = rnd()*2-1, z = rnd()*2-1; if(x*x + y*y + z*z < 1) near.push([x, y, z, rnd()]); }
  const aim = S => { const l = S.l*R, b = S.b*R; return [Math.cos(b)*Math.cos(l), Math.cos(b)*Math.sin(l), Math.sin(b)]; };
  function count(S){                                             // stars inside the small circle, 5 degrees in radius, out to the edge
    const [x,y,z] = PLACE[S.place], v = aim(S), solid = 2*Math.PI*(1 - Math.cos(5*R)); let n = 0, step = .05;
    for(let r=step/2; r<110; r+=step){ n += dens(S.shape, x + v[0]*r, y + v[1]*r, z + v[2]*r)*r*r*step*solid; }
    return n;
  }
  const say = n => n >= 1e9 ? AstroSim.sig(n/1e9, 2) + " billion" : n >= 1e6 ? AstroSim.sig(n/1e6, 2) + " million" : AstroSim.fmt(Math.round(n/1000)*1000);
  AstroSim(el, args, {
    title: "Look around from inside",
    height: w => w*1.14,
    controls: [
      {id:"l", type:"range", label:"Turn round", min:-180, max:180, step:1, value:70, fmt:v => Math.abs(v) + "°" + (v > 0 ? " left" : v < 0 ? " right" : "")},
      {id:"b", type:"range", label:"Look up or down", min:-90, max:90, step:1, value:35, fmt:v => Math.abs(v) + "°" + (v > 0 ? " up" : v < 0 ? " down" : "")},
      {id:"shape", type:"choice", label:"Our galaxy is", options:[["disc","a flat disc (true)"],["ball","a ball (made up)"]], value:"disc"},
      {id:"place", type:"choice", label:"Stand", options:[["sun","here, by the Sun"],["middle","in the middle"],["above","high above"]], value:"sun", change:(S, api) => { if(S.place === "above"){ api.set("l", 0); api.set("b", -49); } }}
    ],
    goals: [
      {text:"From here, find the direction with the most stars", test:S => S.shape === "disc" && S.place === "sun" && Math.abs(S.l) <= 6 && Math.abs(S.b) <= 5},
      {text:"Look straight up out of the disc", test:S => S.shape === "disc" && S.place === "sun" && Math.abs(S.b) >= 84},
      {text:"Swap the disc for a ball: is there still a band?", test:S => S.shape === "ball" && S.place === "sun"}
    ],
    tap(x, y, S, w, h, api, fresh){ if(fresh) S.grab = y < h*.66; if(S.grab && !fresh){ let l = S.l + (x - S.lx)*.35; if(l > 180) l -= 360; if(l < -180) l += 360; api.set("l", Math.round(l*10)/10); api.set("b", Math.max(-90, Math.min(90, Math.round((S.b + (y - S.ly)*.35)*10)/10))); } S.lx = x; S.ly = y; },
    draw(d, S){
      const {w,h} = d, top = h*.66, cx = w/2, cy = top/2, l = S.l*R, b = S.b*R, f = aim(S), side = [Math.sin(l), -Math.cos(l), 0], up = [-Math.sin(b)*Math.cos(l), -Math.sin(b)*Math.sin(l), Math.cos(b)], k = w*.36, me = PLACE[S.place], c = d.ctx;
      const see = (x, y, z) => { const n = Math.hypot(x, y, z) || 1, u = (x*f[0] + y*f[1] + z*f[2])/n; if(u < -.2) return null; const s = 2*k/(1 + u)/n; return [cx + s*(x*side[0] + y*side[1]), cy - s*(x*up[0] + y*up[1] + z*up[2]), n]; };
      c.save(); c.beginPath(); c.rect(0, 0, w, top); c.clip(); d.rect(0, 0, w, top, "#0d0a0c");
      c.fillStyle = "#fff0cf";
      sky[S.shape].forEach(s => { const p = see(s[0] - me[0], s[1] - me[1], s[2] - me[2]); if(!p || p[0] < -2 || p[0] > w+2 || p[1] < -2 || p[1] > top+2) return; c.globalAlpha = .2 + .3*s[3]; const z = 1 + s[3]*.7; c.fillRect(p[0], p[1], z, z); });
      c.globalAlpha = 1;
      if(S.place !== "above") near.forEach(s => { const p = see(s[0], s[1], s[2]); if(p) d.disc(p[0], p[1], .5 + 1.2*Math.pow(s[3], 6), "#f4e7b8cc"); });
      d.ring(cx, cy, 2*k*Math.tan(2.5*R), C.accent, 1.5);
      const mid = see(-me[0], -me[1], -me[2]); if(S.place !== "middle" && mid && mid[0] > 40 && mid[0] < w-40 && mid[1] > 30 && mid[1] < top-10) { d.rect(mid[0] - 58, mid[1] - 53, 116, 17, "#0d0a0ccc"); d.text("centre of the galaxy", mid[0], mid[1] - 41, C.warn, "center", 11, 600); }
      c.restore();
      d.text("What you see. Drag to look around.", 10, 18, C.muted);
      // Two maps showing where you stand and which way you look.
      d.rect(0, top, w, h - top, "#140d09"); d.rect(0, top, w, 1, C.line);
      const mk = Math.min(w*.2, (h - top)*.36)/EDGE, my = top + (h - top)*.56, m1 = w*.25, m2 = w*.75, wedge = (x, y, vx, vy, n) => { const a = Math.atan2(vy, vx), len = 44*n; if(n > .05) d.fill([[x,y],[x + len*Math.cos(a - .16), y + len*Math.sin(a - .16)],[x + len*Math.cos(a + .16), y + len*Math.sin(a + .16)]], "#86c9bd88"); };
      const r0 = AstroSim.rand(3); c.fillStyle = "#d9c79a"; c.globalAlpha = .5;
      for(let i=0;i<700;i++){ const s = sky[S.shape][Math.floor(r0()*9000)]; if(Math.hypot(s[0], s[1]) > EDGE) continue; c.fillRect(m1 + s[1]*-mk, my - s[0]*mk, 1.2, 1.2); if(Math.abs(s[2]) < 50) c.fillRect(m2 + s[0]*mk, my - s[2]*mk, 1.2, 1.2); }
      c.globalAlpha = 1;
      const ax = m1 - me[1]*mk, ay = my - me[0]*mk, bx = m2 + me[0]*mk, by = my - me[2]*mk;
      wedge(ax, ay, -f[1], -f[0], Math.hypot(f[0], f[1])); wedge(bx, by, f[0], -f[2], Math.hypot(f[0], f[2]));
      d.disc(ax, ay, 3.6, C.warn); d.disc(bx, by, 3.6, C.warn);
      d.text("from above", m1, top + 17, C.muted, "center", 11); d.text("from the side", m2, top + 17, C.muted, "center", 11); d.text("● you", w/2, h - 8, C.warn, "center", 11);
      const n = count(S), lineUp = `In the small circle: about <b>${say(n)}</b> stars.`;
      if(S.shape === "ball") return `${lineUp}<br><b>No band.</b> In a ball you look through many stars in every direction${S.place === "sun" ? ", just more on the side of the middle" : ""}.`;
      if(S.place === "above") return `${lineUp}<br>From up here you would see the disc itself. No spacecraft has ever been this far out, so we have no real photo of it.`;
      if(S.place === "middle") return `${lineUp}<br>${Math.abs(S.b) < 12 ? "From the middle, the band is just as bright all the way round." : "Look level (0°) and turn round: the band is the same all the way."}`;
      return `${lineUp}<br>${Math.abs(S.b) > 60 ? "You're looking out of the thin side of the disc, so there's little in the way." : Math.abs(S.b) <= 8 ? (Math.abs(S.l) < 25 ? "You're looking along the disc, through its crowded middle." : Math.abs(S.l) > 140 ? "Along the disc, but away from the middle. The band is fainter here." : "You're looking along the disc, through layer after layer of stars.") : "Tilt toward the band and watch the number climb."}`;
    }
  });
});
