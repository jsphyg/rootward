// Space stretches between galaxies; pick any one as home and the same law appears. Used on: hubble-law.
LW.widget("expansion", function(el, lw, args){
  const C = AstroSim.C, rnd = AstroSim.rand(23), gals = [];
  for(let i=-4;i<=4;i++) for(let j=-4;j<=4;j++) gals.push([i + (rnd()-.5)*.6, j + (rnd()-.5)*.6]);
  const MIDDLE = 40;
  AstroSim(el, args, {
    title: "Stretch the universe",
    animate: true,
    height: w => w*1.42,
    controls: [{id:"a", type:"range", label:"Size of space", min:1, max:2, step:.01, value:1, fmt:v => v.toFixed(2) + "×", change:(S, api) => api.pause()}],
    goals: [
      {text:"Stretch space to double its size", test:S => S.a >= 2},
      {text:"Tap a galaxy near the edge to live there. Does the law change?", test:S => Math.hypot(gals[S.home][0], gals[S.home][1]) > 2}
    ],
    init: (S, api) => { S.home = MIDDLE; S.real = 1; api.pause(); },
    onPlay: S => { if(S.a >= 2) S.a = 1; S.real = S.a; },
    tap(x, y, S, w){ if(y > w) return;                                  // taps on the graph do nothing
      const k = w/13, hm = gals[S.home]; let best = -1, bd = 1e9;
      gals.forEach((g,i) => { const d2 = Math.hypot(x - (w/2 + (g[0]-hm[0])*S.a*k), y - (w/2 + (g[1]-hm[1])*S.a*k)); if(d2 < bd){ bd = d2; best = i; } });
      if(best >= 0) S.home = best; },
    draw(d, S, dt, api){
      const {w,h} = d, k = w/13, hm = gals[S.home];
      if(dt && api && api.playing()){ S.real = (S.real || S.a) + dt*.22; if(S.real >= 2){ S.real = 2; api.pause(); } api.set("a", Math.round(S.real*100)/100); }
      d.ctx.save(); d.ctx.beginPath(); d.ctx.rect(0,0,w,w); d.ctx.clip();
      gals.forEach((g,i) => { if(i === S.home) return; const rx = (g[0]-hm[0])*k, ry = (g[1]-hm[1])*k, x = w/2 + rx*S.a, y = w/2 + ry*S.a;
        if(S.a > 1.01) d.line(w/2 + rx, w/2 + ry, x, y, "#86c9bd66", 1);
        d.disc(x, y, 3.2, C.accent); });
      d.glow(w/2,w/2,16,"#ffd36baa"); d.disc(w/2,w/2,5,C.warn); d.text("home", w/2, w/2+19, C.warn, "center", 11);
      d.ctx.restore();
      // Speed against distance, measured from home. The rate here is one "size" per step of time.
      const gx = 30, gw = w-40, gy = h-24, gh = h - w - 46, maxD = 16, X = v => gx + gw*v/maxD, Y = v => gy - gh*v/(maxD);
      d.rect(0, w, w, 1, C.line);
      d.text("Speed away from home, against distance", 10, w+18, C.muted);
      d.line(gx,gy,gx+gw,gy,C.muted,1); d.line(gx,gy,gx,gy-gh,C.muted,1);
      d.text("distance →", gx+gw, gy+16, C.muted, "right", 11); d.text("speed", gx+4, gy-gh+8, C.muted, "left", 11);
      gals.forEach((g,i) => { if(i === S.home) return; const dist = Math.hypot(g[0]-hm[0], g[1]-hm[1])*S.a; if(dist <= maxD) d.disc(X(dist), Y(dist/S.a), 2, C.accent); });
      d.line(X(0), Y(0), X(maxD), Y(maxD/S.a), "#eda25e", 1.2);
      return `Every galaxy recedes, and <b>twice as far means twice as fast</b>.<br>The teal line behind each one shows how far it has moved.`;
    }
  });
});
