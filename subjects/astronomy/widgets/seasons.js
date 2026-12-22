// Tilt, orbit position and latitude decide sun height, day length and sunlight strength. Used on: seasons.
LW.widget("seasons", function(el, lw, args){
  const C = AstroSim.C, R = Math.PI/180;
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], LEN = [31,28,31,30,31,30,31,31,30,31,30,31];
  const date = n => { let m = 0, d = Math.round(n); while(d > LEN[m]){ d -= LEN[m]; m++; } return d + " " + MONTHS[m]; };
  const decl = (n, tilt) => Math.asin(Math.sin(tilt*R)*Math.sin(2*Math.PI*(n-80)/365))/R;
  const calc = S => { const dec = decl(S.day, S.tilt), alt = 90 - Math.abs(S.lat - dec), x = -Math.tan(S.lat*R)*Math.tan(dec*R);
    return {dec, alt, hours: x <= -1 ? 24 : x >= 1 ? 0 : 2*Math.acos(x)/R/15}; };
  AstroSim(el, args, {
    title: "Tilt the Earth",
    animate: true,
    height: w => w*.98,
    controls: [
      {id:"day", type:"range", label:"Date", min:1, max:365, step:1, value:172, fmt:date, change:(S, api) => api.pause()},
      {id:"lat", type:"range", label:"Latitude", min:-90, max:90, step:1, value:40, fmt:v => Math.abs(v) + "°" + (v > 0 ? " N" : v < 0 ? " S" : "")},
      {id:"tilt", type:"range", label:"Tilt of the axis", min:0, max:45, step:.5, value:23.5, fmt:v => v + "°"}
    ],
    goals: [
      {text:"Find a place and date with 24 hours of daylight", test:S => calc(S).hours === 24},
      {text:"Put the noon Sun straight overhead", test:S => calc(S).alt > 89.2},
      {text:"Switch the seasons off (change the tilt)", test:S => S.tilt === 0}
    ],
    init: (S, api) => { S.real = S.day; api.pause(); },
    onPlay: S => { S.real = S.day; },
    draw(d, S, dt, api){
      const {w,h} = d;
      if(dt && api && api.playing()){ S.real = ((S.real || S.day) + dt*30 - 1) % 365 + 1; api.set("day", Math.round(S.real)); }
      const top = h*.5;
      // The orbit, seen at a slant.
      const cx = w/2, cy = top*.52, rx = w*.36, ry = top*.26;
      d.stars(40, 3, 0, 0, w, top);
      d.ctx.strokeStyle = C.line; d.ctx.lineWidth = 1.5; d.ctx.beginPath(); d.ctx.ellipse(cx,cy,rx,ry,0,0,AstroSim.TAU); d.ctx.stroke();
      d.glow(cx,cy,30,"#ffd36b88"); d.disc(cx,cy,11,C.sun);
      const earth = (n, r, faint) => {
        const a = Math.PI + 2*Math.PI*(n-172)/365;   // June on the left; counterclockwise seen from the north
        const x = cx + rx*Math.cos(a), y = cy - ry*Math.sin(a), sun = Math.atan2(cy-y, cx-x);
        d.ctx.globalAlpha = faint ? .35 : 1;
        d.disc(x,y,r,"#33506b"); d.ctx.fillStyle = C.blue; d.ctx.beginPath(); d.ctx.arc(x,y,r,sun-Math.PI/2,sun+Math.PI/2); d.ctx.fill();
        const tx = Math.sin(S.tilt*R), ty = -Math.cos(S.tilt*R);
        d.line(x - tx*r*1.7, y - ty*r*1.7, x + tx*r*1.7, y + ty*r*1.7, C.ink, 1.3);
        d.text("N", x + tx*r*2.3, y + ty*r*2.3 + 3, C.ink, "center", 10);
        d.ctx.globalAlpha = 1;
      };
      [[172,"Jun",-1,0],[355,"Dec",1,0],[264,"Sep",0,1],[80,"Mar",0,-1]].forEach(([n,label,dx,dy]) => {
        earth(n, 6, true); d.text(label, cx + dx*(rx+22), cy + dy*(ry+26) + 4, C.muted, "center", 11); });
      earth(S.day, 10);
      // Noon sunlight hitting one patch of ground.
      const v = calc(S), gy = h - 40, alt = Math.max(0, v.alt), beam = 34;
      d.text("Noon where you are: the same beam of sunlight", 12, top + 16, C.muted);
      d.rect(0, gy, w, h-gy, "#2f2117");
      if(v.alt > 0){
        const s = Math.sin(alt*R), patch = beam/Math.max(s, .06), mid = w*.42, ux = Math.cos(alt*R), uy = -s;
        const L = Math.min(gy - top - 34, 130) / Math.max(s,.25);
        const a = [mid - patch/2, gy], b = [mid + patch/2, gy];
        d.fill([a, b, [b[0]+ux*L, b[1]+uy*L], [a[0]+ux*L, a[1]+uy*L]], "#ffd36b33");
        for(let i=0;i<=4;i++){ const x = a[0] + patch*i/4; d.arrow(x+ux*L, gy+uy*L, x+ux*3, gy+uy*3, C.sun, 1.3); }
        d.line(a[0], gy+2, Math.min(b[0], w-4), gy+2, C.sun, 5);
        d.text(`lights ${(1/Math.max(s,.001) < 20 ? (1/s).toFixed(1) : "20+")} m of ground per 1 m of beam`, 12, gy + 24, C.ink);
      } else d.text("The Sun does not rise today: polar night.", w/2, gy - 30, C.warn, "center", 13);
      const strength = v.alt > 0 ? Math.sin(v.alt*R) : 0;
      return `Noon Sun <b>${v.alt > 0 ? v.alt.toFixed(0) + "° high" : "below the horizon"}</b>, daylight <b>${v.hours.toFixed(1)} h</b>.<br>Sunlight on each square metre at noon: <b>${Math.round(strength*100)}%</b> of an overhead Sun.`;
    }
  });
});
