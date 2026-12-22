// The night sky turning around the pole, seen looking north. Used on: sky-motions.
LW.widget("sky-turn", function(el, lw, args){
  const C = AstroSim.C, R = Math.PI/180;
  const rnd = AstroSim.rand(7), stars = [];
  for(let i=0;i<260;i++){ const dec = Math.asin(rnd()*1.5 - .5)/R; stars.push([rnd()*360, dec, rnd() < .1 ? 1.6 : .8]); }
  // The Big Dipper: right ascension and declination in degrees (rounded).
  const dipper = [[165.9,61.8],[165.5,56.4],[178.5,53.7],[183.9,57.0],[193.5,56.0],[201.0,54.9],[206.9,49.3]];
  const POLARIS = [38, 89.3];
  AstroSim(el, args, {
    title: "Watch the sky turn",
    animate: true,
    height: w => w*.95,
    controls: [
      {id:"lat", type:"range", label:"Your latitude", min:0, max:90, step:1, value:40, fmt:v => v + "° N"},
      {id:"trails", type:"choice", label:"Star trails", options:[[0,"Off"],[1,"On"]], value:1},
      {type:"button", label:"Start the night again", click:S => { S.hours = 0; }}
    ],
    goals: [
      {text:"Stand where Polaris is straight overhead", test:S => S.lat >= 89},
      {text:"Put Polaris right on the horizon", test:S => S.lat <= 1},
      {text:"Watch 6 hours pass: a quarter turn", test:S => S.hours >= 6}
    ],
    init: S => { S.hours = 0; },
    draw(d, S, dt){
      S.hours += dt*.9;
      const {w,h} = d, lat = S.lat*R;
      // Look north, 45 degrees up. Stereographic projection keeps circles round.
      const c = [0, Math.cos(45*R), Math.sin(45*R)], up = [0, -Math.sin(45*R), Math.cos(45*R)];
      const k = w/2.05, cx = w/2, cy = h*.47;
      const proj = v => { const dn = v[1]*c[1] + v[2]*c[2]; if(dn < -.35) return null; const s = k*2/(1+dn)*.95;
        return [cx + v[0]*s*.92, cy - (v[1]*up[1] + v[2]*up[2])*s*.92]; };
      // Local east, north, up for a star at hour angle H and declination dec.
      const local = (H, dec) => [-Math.cos(dec)*Math.sin(H), Math.cos(lat)*Math.sin(dec) - Math.sin(lat)*Math.cos(dec)*Math.cos(H), Math.sin(lat)*Math.sin(dec) + Math.cos(lat)*Math.cos(dec)*Math.cos(H)];
      const sidereal = 180 + S.hours*15.04;
      const hourAngle = ra => (sidereal - ra)*R;
      const trail = Math.min(S.hours*15.04, 90);
      const drawStar = (ra, dec, r, color, long) => {
        const H = hourAngle(ra), v = local(H, dec*R); if(v[2] < 0) return;
        if(S.trails && trail > 1){ let pts = [];                 // broken wherever the star was below the horizon
          const flush = () => { if(pts.length > 1) d.path(pts, long ? color+"aa" : "#f4e7b84d", long ? 1.4 : .8); pts = []; };
          for(let a=trail; a>0; a-=2){ const q = local(H - a*R, dec*R), p = q[2] >= 0 && proj(q); if(p) pts.push(p); else flush(); }
          const p0 = proj(v); if(p0) pts.push(p0); flush(); }
        const p = proj(v); if(p) d.disc(p[0], p[1], r, color);
      };
      stars.forEach(s => drawStar(s[0], s[1], s[2], "#f4e7b8"));
      dipper.forEach(s => drawStar(s[0], s[1], 3, C.blue, true));
      const dp = dipper.map(s => local(hourAngle(s[0]), s[1]*R));
      [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]].forEach(([i,j]) => { const a = dp[i][2] >= 0 && proj(dp[i]), b = dp[j][2] >= 0 && proj(dp[j]); if(a && b) d.line(a[0],a[1],b[0],b[1],"#9cc4ff88",1); });
      const pol = proj(local(hourAngle(POLARIS[0]), POLARIS[1]*R));
      if(pol){ d.disc(pol[0], pol[1], 4, C.warn); d.text("Polaris", pol[0]+8, pol[1]-6, C.warn); }
      // Ground: everything below the horizon.
      const hz = []; for(let az=-180; az<=180; az+=3){ const p = proj([Math.sin(az*R), Math.cos(az*R), 0]); if(p && p[0] > -60 && p[0] < w+60) hz.push(p); }
      hz.sort((a,b) => a[0]-b[0]);
      if(hz.length){ d.fill([[-60,h+60], [-60,hz[0][1]], ...hz, [w+60,hz[hz.length-1][1]], [w+60,h+60]], "#2f2117"); }
      [["North",0],["NW",-45],["NE",45]].forEach(([n,az]) => { const p = proj([Math.sin(az*R), Math.cos(az*R), 0]); if(p && p[0] > 16 && p[0] < w-16) d.text(n, p[0], Math.min(p[1]+18, h-8), C.muted, "center"); });
      return `Polaris is <b>${S.lat}°</b> above the horizon, the same as your latitude.<br>Time passed: <b>${S.hours.toFixed(1)} h</b>. The sky has turned <b>${AstroSim.fmt(S.hours*15.04)}°</b>.`;
    }
  });
});
