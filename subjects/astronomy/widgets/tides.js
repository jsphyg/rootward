// Moon and Sun stretch the oceans; a town on the turning Earth records the tide. Used on: tides.
LW.widget("tides", function(el, lw, args){
  const C = AstroSim.C, R = Math.PI/180;
  const P2 = a => (3*Math.cos(a)*Math.cos(a) - 1)/2;
  const moonAt = (day) => day/29.53*2*Math.PI;                   // angle from the Sun
  const townAt = (day) => day*(2*Math.PI) + Math.PI*.5;          // one turn a day, measured from the Sun
  const height = (day, sun) => P2(townAt(day) - moonAt(day)) + (sun ? .46*P2(townAt(day)) : 0);
  const range = S => Math.sqrt(1 + (S.sun ? .46*.46 + 2*.46*Math.cos(2*moonAt(S.day)) : 0));
  AstroSim(el, args, {
    title: "Raise a tide",
    animate: true,
    height: w => w*1.1,
    controls: [
      {id:"day", type:"range", label:"Day of the Moon's cycle", min:0, max:29.5, step:.1, value:0, fmt:v => v.toFixed(1), change:(S, api) => api.pause()},
      {id:"sun", type:"choice", label:"The Sun's tide", options:[[1,"On"],[0,"Off"]], value:1}
    ],
    goals: [
      {text:"Make the biggest tides (spring tides)", test:S => S.sun === 1 && range(S) > 1.43},
      {text:"Make the smallest tides (neap tides)", test:S => S.sun === 1 && range(S) < .57},
      {text:"Switch the Sun off and watch the Moon alone", test:S => S.sun === 0}
    ],
    init: (S, api) => { S.real = 0; api.pause(); },
    onPlay: S => { S.real = S.day; },
    draw(d, S, dt, api){
      const {w,h} = d;
      if(dt && api && api.playing()){ S.real = ((S.real === undefined ? S.day : S.real) + dt*.3) % 29.53; api.set("day", Math.round(S.real*100)/100); }
      const day = S.day, cx = w*.45, cy = h*.33, base = Math.min(w,h)*.15, stretch = base*.2, th = moonAt(day);
      d.stars(40, 21, 0, 0, w, h*.66);
      const ocean = []; for(let i=0;i<=90;i++){ const a = i/90*2*Math.PI, r = base*1.28 + stretch*(P2(a-th) + (S.sun ? .46*P2(a) : 0)); ocean.push([cx + r*Math.cos(a), cy - r*Math.sin(a)]); }
      d.fill(ocean, "#3f6f9c");
      d.disc(cx,cy,base,"#3f5b3a");
      d.disc(cx,cy,3,C.ink); d.text("N Pole", cx, cy+16, C.ink, "center", 10);
      const t = townAt(day), tx = cx + base*Math.cos(t), ty = cy - base*Math.sin(t);
      d.disc(tx,ty,5,C.warn); d.text("town", tx + 14*Math.cos(t), ty - 14*Math.sin(t) + 4, C.warn, "center", 11);
      const far = Math.min(w*.4, h*.27), mx = cx + far*Math.cos(th), my = cy - far*Math.sin(th);
      d.disc(mx,my,10,"#f1ead0"); d.text("Moon", mx, my + (my > cy ? 24 : -16), C.ink, "center", 11);
      if(S.sun){ d.glow(w-4,cy,26,"#ffd36b88"); d.disc(w-4,cy,12,C.sun); d.text("Sun", w-8, cy-20, C.sun, "right", 11); }
      // The town's tide record: the two days around now.
      const gx = 12, gw = w-24, gy = h*.83, amp = h*.085, pts = [];
      d.text("Water level at the town: yesterday, now, tomorrow", gx, h*.69, C.muted);
      d.line(gx,gy,gx+gw,gy,C.line,1);
      for(let i=0;i<=200;i++){ const x = day - 1 + i/100; pts.push([gx + gw*i/200, gy - amp*height(x, S.sun)/1.46*1.5]); }
      d.path(pts, C.accent, 2);
      d.line(gx+gw/2, gy-amp*1.6, gx+gw/2, gy+amp*1.3, C.warn, 1, [3,4]);
      d.disc(gx+gw/2, gy - amp*height(day, S.sun)/1.46*1.5, 4, C.warn);
      const r = range(S), kind = !S.sun ? "Moon only" : r > 1.3 ? "Spring tides: Sun and Moon in line" : r < .7 ? "Neap tides: Sun and Moon at right angles" : "In between";
      return `<b>${kind}</b>.<br>Tide range: <b>${r.toFixed(2)}×</b> what the Moon alone would give.`;
    }
  });
});
