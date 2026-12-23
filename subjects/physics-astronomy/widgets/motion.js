// One walker or car on a line, seen four ways. Modes: place, velocity, accel, graphs.
// Used on: position-displacement, velocity, acceleration, motion-graphs.
LW.widget("motion", function(el, lw, args){
  const C = PhysSim.C, mode = args.lines[0], sg = (v,n) => (v > 0 ? "+" : "") + PhysSim.fmt(v,n);
  const person = (d,x,y,color) => { d.disc(x,y-27,5,color); d.line(x,y-22,x,y-9,color,3); d.line(x,y-9,x-5,y,color,3); d.line(x,y-9,x+5,y,color,3); d.line(x-6,y-17,x+6,y-17,color,2); };
  if(mode === "place") return PhysSim(el, args, {
    title: "Tap the road to walk there", animate: true, height: w => w*.5,
    controls: [{type:"button", label:"Start again at the lamp post", click:S => { S.x = S.to = 0; S.dist = 0; S.path = [0]; }}],
    goals: [
      {text:"End with a negative displacement", test:S => S.x === S.to && S.x < 0},
      {text:"Cover 10 m of ground, but end with a displacement of 0", test:S => S.x === S.to && S.dist >= 10 && S.x === 0},
      {text:"Cover 11 m of ground and end at the bench", test:S => S.x === S.to && Math.round(S.dist) === 11 && S.x === 5}
    ],
    init: (S, api) => { S.x = S.to = 0; S.dist = 0; S.path = [0]; },
    tap(x,y,S,w,h,api){ const t = Math.max(-8, Math.min(8, Math.round((x - w/2)/(w/18)))); if(S.x === S.to && t !== S.x){ S.to = t; S.path.push(t); if(S.path.length > 9) S.path.splice(1,1); } api.play(); },
    draw(d,S,dt){
      const {w,h} = d, u = w/18, X = v => w/2 + v*u, y = h*.55;
      if(S.x !== S.to){ const s = Math.min(Math.abs(S.to - S.x), dt*5); S.x += Math.sign(S.to - S.x)*s; S.dist += s; if(Math.abs(S.to - S.x) < 1e-6){ S.x = S.to; S.dist = Math.round(S.dist); } }
      d.line(0,y,w,y,C.line,3);
      for(let i=-8;i<=8;i++){ d.line(X(i),y,X(i),y+5,C.muted,1); if(i%2 === 0) d.text(i > 0 ? "+"+i : String(i).replace("-","−"), X(i), y+18, C.muted, "center", 11); }
      d.line(X(0),y,X(0),y-62,C.muted,3); d.glow(X(0),y-64,16,"#ffd36baa"); d.disc(X(0),y-64,4,C.sun); d.text("0", X(0)+6, y-46, C.muted, "left", 11);
      d.line(X(-3),y,X(-3),y-22,"#8a6a45",4); d.disc(X(-3),y-32,14,"#5f7f4a"); d.text("tree",X(-3),y-52,C.muted,"center",11);
      d.rect(X(5)-12,y-13,24,4,"#a9824f"); d.rect(X(5)-10,y-9,3,9,"#a9824f"); d.rect(X(5)+7,y-9,3,9,"#a9824f"); d.text("bench",X(5),y-20,C.muted,"center",11);
      person(d, X(S.x), y, C.ink);
      S.path.forEach((p,i) => { const q = i+1 < S.path.length ? S.path[i+1] : S.x, a = i+1 === S.path.length-1 ? S.x : q; if(i+1 < S.path.length) d.line(X(p), y+28+i*3, X(a), y+28+i*3, C.warn, 2); });
      if(Math.abs(S.x) > .05) d.arrow(X(0), h-12, X(S.x), h-12, C.accent, 3);
      d.text("displacement", S.x > 0 ? X(0)-6 : X(0)+6, h-8, C.accent, S.x > 0 ? "right" : "left", 11);
      return `<b style="color:var(--warn)">Distance walked: ${PhysSim.fmt(S.dist,1)} m.</b><br><b style="color:var(--accent)">Displacement: ${sg(S.x,1)} m</b>${Math.abs(S.x) < .05 ? ", back at the post" : S.x > 0 ? " (east)" : " (west)"}.`;
    }
  });
  if(mode === "velocity") return PhysSim(el, args, {
    title: "Draw the graph by running", animate: true, height: w => w*.86,
    controls: [
      {id:"v", type:"range", label:"Velocity", min:-2, max:3, step:.5, value:1, fmt:v => sg(v,1) + " m/s"},
      {type:"button", label:"Run again", click:(S,api) => { S.x = 2; S.c = 0; S.log = [[0,2]]; S.used = new Set(); api.play(); }}
    ],
    goals: [
      {text:"Match the dashed line, x = 2 + 3t, all the way", test:S => S.c >= 4 && S.used.size === 1 && S.used.has(3)},
      {text:"Draw a flat piece, then a piece that goes down", test:S => S.used.has(0) && S.v < 0 && S.c > .5}
    ],
    init(S){ S.x = 2; S.c = 0; S.log = [[0,2]]; S.used = new Set(); },
    draw(d,S,dt,api){
      const {w,h} = d;
      if(dt && S.c < 6){ const s = Math.min(dt, 6 - S.c); S.c += s; S.x += S.v*s; S.log.push([S.c, S.x]); S.used.add(S.v); }
      const g = d.graph({x:34,y:24,w:w-50,h:h*.58,xr:[0,6],yr:[-10,20],xl:"time t (s)",yl:"position x (m)"});
      [-10,0,10,20].forEach(v => d.text(String(v).replace("-","−"), 28, g.Y(v)+4, C.muted, "right", 10)); [1,2,3,4,5,6].forEach(v => d.text(v, g.X(v), g.Y(0)+13, C.muted, "center", 10));
      g.curve(t => 2+3*t, C.muted, 1.5, [5,5]); g.curve(S.log, C.accent, 3); d.disc(g.X(S.c), g.Y(S.x), 5, C.warn);
      const y = h-24, X = v => 14 + (v+10)/30*(w-28); d.line(0,y,w,y,C.line,3); d.text("0",X(0),y+15,C.muted,"center",10); d.line(X(0),y,X(0),y+4,C.muted); d.text("10",X(10),y+15,C.muted,"center",10); d.line(X(10),y,X(10),y+4,C.muted);
      person(d, X(S.x), y, C.ink); if(S.v) d.arrow(X(S.x), y-40, X(S.x) + S.v*13, y-40, C.warn, 3);
      const mean = S.c > .05 ? (S.x-2)/S.c : S.v;
      return `Right now the line's slope is <b>${sg(S.v,1)} m/s</b>: ${S.v > 0 ? "climbing" : S.v < 0 ? "falling" : "flat, standing still"}.<br>Average so far: ${sg(S.x-2,1)} m ÷ ${S.c.toFixed(1)} s = <b>${sg(mean,2)} m/s</b>.`;
    }
  });
  if(mode === "accel") return PhysSim(el, args, {
    title: "Two arrows on a car", animate: true, height: w => w*.62,
    controls: [{id:"a", type:"range", label:"Acceleration", min:-5, max:5, step:1, value:2, fmt:v => sg(v) + " m/s²"}],
    goals: [
      {text:"Slow down while moving right", test:S => S.v > 1 && S.a < 0},
      {text:"Speed up while moving left", test:S => S.v < -1 && S.a < 0 && Math.abs(S.v) < 19.9},
      {text:"Move fast with no acceleration at all", test:S => S.a === 0 && Math.abs(S.v) > 8}
    ],
    init(S){ S.v = 0; S.x = 0; S.log = []; },
    draw(d,S,dt){
      const {w,h} = d; S.now = (S.now||0) + dt;
      const v0 = S.v; S.v = Math.max(-20, Math.min(20, S.v + S.a*dt)); S.x += (v0+S.v)/2*dt; if(dt) S.log.push([S.now, S.v]); while(S.log.length && S.log[0][0] < S.now-8) S.log.shift();
      const y = h*.42, cx = w/2, lim = Math.abs(S.v) >= 20 && S.a*S.v > 0;
      d.rect(0,y,w,16,"#2b1f17"); for(let i=-1;i<12;i++){ const p = ((i*40 - S.x*9) % 440 + 440) % 440 - 20; d.rect(p,y+7,18,2,C.muted); }
      d.rect(cx-26,y-16,52,12,"#7f9fb0"); d.rect(cx-14,y-26,27,11,"#7f9fb0"); d.disc(cx-15,y-3,6,C.ink); d.disc(cx+15,y-3,6,C.ink);
      if(Math.abs(S.v) > .3) d.arrow(cx,y-38,cx+S.v*6,y-38,C.accent,4); d.text("velocity", 8, y-34, C.accent, "left", 11);
      if(S.a && !lim) d.arrow(cx,y-54,cx+S.a*14,y-54,C.warn,4); d.text("acceleration", 8, y-50, C.warn, "left", 11);
      const g = d.graph({x:28,y:h*.62,w:w-40,h:h*.32,xr:[S.now-8,S.now],yr:[-20,20],yl:"velocity, last 8 s (m/s)"}); g.curve(S.log, C.accent, 2); d.text("20",24,g.Y(20)+8,C.muted,"right",10); d.text("−20",24,g.Y(-20),C.muted,"right",10);
      const say = lim ? "At its top speed, so the acceleration is now 0." : !S.a ? (Math.abs(S.v) < .05 ? "Standing still." : "Steady velocity.") : Math.abs(S.v) < .3 ? "Just starting to move." : S.a*S.v > 0 ? "Same direction: <b>speeding up</b>." : "Opposite directions: <b>slowing down</b>.";
      return `v = <b>${sg(S.v,1)} m/s</b>. ${say}<br>Each second, v changes by ${lim ? "0" : sg(S.a)} m/s.`;
    }
  });
  PhysSim(el, args, {
    title: "Watch the area pile up", animate: true, height: w => w*1.02,
    controls: [
      {id:"a", type:"choice", label:"Acceleration (m/s²)", options:[[-2,"−2"],[-1,"−1"],[0,"0"],[1,"+1"],[2,"+2"]], value:2, change:(S,api) => { if(S.c < 12) api.play(); }},
      {type:"button", label:"Start again", click:(S,api) => { S.c = S.v = S.x = S.far = 0; S.log = [[0,0,0]]; api.play(); }}
    ],
    goals: [
      {text:"Collect an area of 16 m", test:S => S.x >= 16},
      {text:"Make the velocity cross the axis, so the car turns round", test:S => S.far > 2 && S.v < -.5},
      {text:"Get back to the start: equal area above and below", test:S => S.far > 4 && Math.abs(S.x) < .5}
    ],
    init(S){ S.c = S.v = S.x = S.far = 0; S.log = [[0,0,0]]; },
    draw(d,S,dt,api){
      const {w,h} = d;
      if(dt && S.c < 12){ const s = Math.min(dt, 12-S.c), v0 = S.v; S.v = Math.max(-8, Math.min(8, S.v + S.a*s)); S.x += (v0+S.v)/2*s; S.c += s; S.far = Math.max(S.far, Math.abs(S.x)); S.log.push([S.c,S.v,S.x]); }
      const top = {x:34,y:24,w:w-48,h:h*.33,xr:[0,12],yr:[-9,9],yl:"velocity v (m/s): shaded area = displacement"}, X = t => top.x + t/12*top.w, Y = v => top.y + top.h/2 - v/18*top.h;
      for(let i=1;i<S.log.length;i++){ const a = S.log[i-1], b = S.log[i]; d.fill([[X(a[0]),Y(0)],[X(a[0]),Y(a[1])],[X(b[0])+.5,Y(b[1])],[X(b[0])+.5,Y(0)]], b[1]+a[1] >= 0 ? "#86c9bd55" : "#eda25e66"); }
      const g = d.graph(top); g.curve(S.log.map(p => [p[0],p[1]]), C.accent, 3); [8,-8].forEach(v => d.text(String(v).replace("-","−"),28,g.Y(v)+4,C.muted,"right",10));
      const m = Math.max(20, Math.ceil(S.far/20)*20), q = d.graph({x:34,y:h*.5,w:w-48,h:h*.33,xr:[0,12],yr:[-m,m],xl:"time (s)",yl:"position x (m)"}); q.curve(S.log.map(p => [p[0],p[2]]), C.warn, 3); [m,-m].forEach(v => d.text(String(v).replace("-","−"),28,q.Y(v)+4,C.muted,"right",10));
      const y = h-14, cx = 14 + (S.x+m)/(2*m)*(w-28); d.line(0,y+6,w,y+6,C.line,2); d.line(w/2,y,w/2,y+10,C.muted,1); d.rect(cx-10,y-6,20,8,"#7f9fb0"); d.disc(cx-6,y+3,3,C.ink); d.disc(cx+6,y+3,3,C.ink);
      return `Slope of the top graph: <b>${Math.abs(S.v) >= 8 && S.a*S.v > 0 ? "0 (top speed)" : sg(S.a) + " m/s²"}</b>. Its height: ${sg(S.v,1)} m/s.<br>Area so far = displacement = <b>${sg(S.x,1)} m</b>.${S.c >= 12 ? " Time is up." : ""}`;
    }
  });
});
