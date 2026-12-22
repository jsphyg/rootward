// Drag the Moon round the Earth and see the phase from the ground. Used on: moon-phases.
LW.widget("moon-phases", function(el, lw, args){
  const C = AstroSim.C, R = Math.PI/180;
  const name = e => e < 6 || e > 354 ? "New moon" : e < 84 ? "Waxing crescent" : e <= 96 ? "First quarter" : e < 174 ? "Waxing gibbous" : e <= 186 ? "Full moon" : e < 264 ? "Waning gibbous" : e <= 276 ? "Last quarter" : "Waning crescent";
  const clock = hr => { const t = Math.round(((hr % 24) + 24) % 24) % 24; return t === 0 ? "midnight" : t === 12 ? "noon" : (t % 12) + (t < 12 ? " am" : " pm"); };
  // The lit part of a moon disc at angle e (degrees) from the Sun, as seen from the north.
  function face(d, x, y, r, e){
    d.disc(x,y,r,"#3b332a");
    const k = Math.cos(e*R), wax = e <= 180, right = [], left = [];
    for(let i=0;i<=40;i++){ const yy = -r + 2*r*i/40, half = Math.sqrt(Math.max(0, r*r - yy*yy));
      right.push([x + (wax ? half : -half), y+yy]); left.push([x + (wax ? k*half : -k*half), y+yy]); }
    d.fill([...right, ...left.reverse()], "#f1ead0");
  }
  AstroSim(el, args, {
    title: "Move the Moon",
    animate: true,
    height: w => w*1.12,
    controls: [{id:"e", type:"range", label:"Moon's place in its orbit (drag it, or use this)", min:0, max:360, step:1, value:45, fmt:v => "day " + (v/360*29.5).toFixed(1) + " of 29.5", change:(S, api) => api.pause()}],
    goals: [
      {text:"Make a full moon", test:S => Math.abs(S.e-180) <= 4},
      {text:"Make a waning crescent", test:S => S.e > 285 && S.e < 345},
      {text:"Find the Moon that rises at noon", test:S => Math.abs(S.e-90) <= 6}
    ],
    init: (S, api) => { S.real = S.e; api.pause(); },
    onPlay: S => { S.real = S.e; },
    tap(x, y, S, w, h, api){ const cx = w*.43, cy = h*.3, e = (Math.atan2(cy-y, x-cx)/R + 360) % 360; if(y < h*.6){ api.pause(); api.set("e", Math.round(e)); } },
    draw(d, S, dt, api){
      const {w,h} = d;
      if(dt && api && api.playing()){ S.real = ((S.real === undefined ? S.e : S.real) + dt*30) % 360; api.set("e", Math.round(S.real)); }
      const cx = w*.43, cy = h*.3, orbit = Math.min(w*.31, h*.23), e = S.e;
      d.stars(50, 11, 0, 0, w, h);
      for(let i=-2;i<=2;i++) d.arrow(w-6, cy+i*34, w-44, cy+i*34, C.sun, 1.5);
      d.text("Sunlight", w-8, cy-84, C.sun, "right");
      d.text("Seen from above the North Pole", 10, 16, C.muted);
      d.ring(cx,cy,orbit,C.line,1.2,[3,5]);
      d.disc(cx,cy,19,"#33506b"); d.ctx.fillStyle = C.blue; d.ctx.beginPath(); d.ctx.arc(cx,cy,19,-Math.PI/2,Math.PI/2); d.ctx.fill();
      d.text("Earth", cx, cy+34, C.muted, "center", 11);
      const mx = cx + orbit*Math.cos(e*R), my = cy - orbit*Math.sin(e*R);
      d.line(cx,cy,mx,my,"#f4e7b833",1,[2,4]);
      d.disc(mx,my,13,"#3b332a"); d.ctx.fillStyle = "#f1ead0"; d.ctx.beginPath(); d.ctx.arc(mx,my,13,-Math.PI/2,Math.PI/2); d.ctx.fill();
      // What you see.
      d.text("What you see from the ground", w/2, h*.65, C.muted, "center");
      face(d, w/2, h*.83, Math.min(w*.17, h*.14), e);
      const lit = Math.round((1-Math.cos(e*R))/2*100);
      return `<b>${name(e)}</b>: ${lit}% of the face we see is lit.<br>It rises about <b>${clock(6 + e/15)}</b> and sets about <b>${clock(18 + e/15)}</b>.`;
    }
  });
});
