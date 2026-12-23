// Newton's cannon: fire sideways from a very tall mountain. Used on: orbits.
LW.widget("cannon", function(el, lw, args){
  const C = PhysSim.C, GM = 398, R = 6.37, H = 6.47; // thousand km, thousand s: speeds then come out in km/s
  const fire = S => { S.p = [0,H]; S.q = [S.v,0]; S.go = true; S.end = ""; S.c = 0; S.turn = 0; S.trail = [[0,H]]; };
  PhysSim(el, args, {
    title: "Fire Newton's cannon", animate: true, height: w => w*.92,
    controls: [
      {id:"v", type:"range", label:"Launch speed", min:2, max:12, step:.1, value:5, fmt:v => v.toFixed(1) + " km/s", change:S => { S.go = false; S.end = ""; S.trail = null; }},
      {type:"button", label:"Fire", click:(S,api) => { if(S.trail && S.end) S.old = [...(S.old||[]), S.trail].slice(-4); fire(S); api.play(); }}
    ],
    goals: [
      {text:"Land a ball more than a quarter of the way round", test:S => S.end === "crash" && S.turn > Math.PI/2},
      {text:"Find the slowest speed that never lands", test:S => S.end === "orbit" && S.v === 7.9},
      {text:"Swing out into a long oval that comes back", test:S => S.end === "orbit" && S.v >= 9},
      {text:"Leave the Earth for good", test:S => S.end === "gone"}
    ],
    init(S){ S.old = []; },
    draw(d,S,dt,api){
      const {w,h} = d, a = 1/(2/H - S.v*S.v/GM), far = a > 0 ? 2*a - H : 1e9, want = Math.min(Math.max(H*1.35, a > 0 ? far*1.12 : 0), H*5.2), cx = w/2;
      S.zoom = S.zoom ? S.zoom + (((a > 0 ? want : H*5.2)) - S.zoom)*Math.min(1,dt*3) : want; const k = h*.5/S.zoom, off = Math.max(0, (S.zoom - H*1.35))*k*.62, cy = h/2 - off, X = p => [cx + p[0]*k, cy - p[1]*k];
      if(S.go){
        PhysSim.steps(S, dt*.75*Math.max(1, Math.min(6, S.zoom/9)), .0005, s => { const acc = p => { const r = Math.hypot(p[0],p[1]), g = -GM/(r*r*r); return [g*p[0],g*p[1]]; }; const A = acc(S.p), hx = S.q[0]+A[0]*s/2, hy = S.q[1]+A[1]*s/2, th = Math.atan2(S.p[0],S.p[1]); S.p = [S.p[0]+hx*s, S.p[1]+hy*s]; const B = acc(S.p); S.q = [hx+B[0]*s/2, hy+B[1]*s/2]; let dth = Math.atan2(S.p[0],S.p[1]) - th; if(dth < -Math.PI) dth += 2*Math.PI; S.turn += dth; S.c += s;
          const r = Math.hypot(S.p[0],S.p[1]); if(r <= R){ S.go = false; S.end = "crash"; return false; } if(S.turn >= 2*Math.PI && S.end !== "orbit"){ S.end = "orbit"; S.T = S.c; } if(a <= 0 && r > H*6){ S.go = false; S.end = "gone"; return false; } });
        S.trail.push(S.p.slice()); if(S.trail.length > 1500) S.trail.splice(0,2);
      }
      d.stars(60,6,0,0,w,h); S.old.forEach(t => d.path(t.map(X),"#bfae8644",1.2)); if(S.trail) d.path(S.trail.map(X),C.sun,2);
      d.disc(cx,cy,R*k,"#35566b"); d.disc(cx,cy,R*k*.93,"#3f5b3a"); d.fill([[cx-9,cy-R*k+2],[cx,cy-H*k-1],[cx+9,cy-R*k+2]],"#a08a62"); d.line(cx-5,cy-H*k-3,cx+9,cy-H*k-3,C.ink,5);
      if(S.trail){ const p = X(S.p), r = Math.hypot(S.p[0],S.p[1]), g = Math.min(34, 34*(H/r)*(H/r)); if(S.end !== "crash"){ d.arrow(p[0],p[1],p[0]-S.p[0]/r*g,p[1]+S.p[1]/r*g,C.warn,3); d.arrow(p[0],p[1],p[0]+S.q[0]*4,p[1]-S.q[1]*4,C.accent,3); } d.disc(p[0],p[1],5,C.sun); d.text("pull of gravity",8,h-22,C.warn,"left",11); d.text("velocity",8,h-8,C.accent,"left",11); }
      if(S.end === "crash") return `<b>It landed</b>, ${PhysSim.fmt(Math.round(S.turn*6370/100)*100)} km away round the Earth.<br>The faster it goes, the more the ground curves away under it.`;
      if(S.end === "orbit") return `<b>In orbit.</b> It keeps falling and keeps missing. One lap: ${PhysSim.fmt(S.T*1000/60)} minutes.<br>${S.v < 8.05 ? "Very nearly a circle." : "The faster start makes a stretched oval."}`;
      if(S.end === "gone") return "<b>Gone.</b> It slows as it climbs, but never enough to turn back.";
      return S.go ? `Falling toward the Earth the whole time, at ${Math.hypot(S.q[0],S.q[1]).toFixed(1)} km/s.` : `Fire sideways at <b>${S.v.toFixed(1)} km/s</b>. Where will it land?<br>There is no air. The mountain is 100 km high, a speck at this scale.`;
    }
  });
});
