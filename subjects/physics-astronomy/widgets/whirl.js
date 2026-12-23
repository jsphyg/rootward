// Whirl a ball on a string, then let go. Used on: circular-motion.
LW.widget("whirl", function(el, lw, args){
  const C = PhysSim.C, M = .5, SNAP = 25;
  PhysSim(el, args, {
    title: "Whirl a ball, then let go", animate: true, height: w => w*.8,
    controls: [
      {id:"v", type:"range", label:"Speed", min:1, max:8, step:.1, value:3, fmt:v => v.toFixed(1) + " m/s"},
      {id:"r", type:"range", label:"String length", min:.5, max:1.5, step:.1, value:1, fmt:v => v.toFixed(1) + " m"},
      {type:"button", label:"Let go", click:(S,api) => { if(!S.free) S.free = {t:0, th:S.th, r:S.r, v:S.v}; api.play(); }},
      {type:"button", label:"Whirl again", click:(S,api) => { S.free = null; S.snap = false; if(M*S.v*S.v/S.r > SNAP) api.set("v",3); api.play(); }}
    ],
    goals: [
      {text:"Let go so the ball hits the target", test:S => S.hit},
      {text:"Need 4 times the 4.5 N pull, on a 1 m string", test:S => S.r === 1 && Math.abs(S.v - 6) < .05 && !S.free},
      {text:"Go so fast that the string snaps (over 25 N)", test:S => S.snap}
    ],
    init(S){ S.th = 0; S.free = null; },
    draw(d,S,dt){
      const {w,h} = d, k = h*.27, cx = w*.4, cy = h*.55, F = M*S.v*S.v/S.r, tx = w-26, ty = 32;
      if(!S.free){ S.th = (S.th + S.v/S.r*dt*.5) % (2*Math.PI); if(F > SNAP){ S.snap = true; S.free = {t:0, th:S.th, r:S.r, v:S.v}; } S.hit = false; } else S.free.t += dt*.5;
      d.ring(cx,cy,(S.free ? S.free.r : S.r)*k,C.line,1,[3,5]);
      d.disc(tx,ty,15,"#6b2f22"); d.disc(tx,ty,9,C.ink); d.disc(tx,ty,4,"#6b2f22");
      const pos = (th,r) => [cx + r*k*Math.cos(th), cy - r*k*Math.sin(th)];
      let p;
      if(S.free){ const f = S.free, q = pos(f.th,f.r), g = f.v*f.t*k; p = [q[0] - Math.sin(f.th)*g, q[1] - Math.cos(f.th)*g]; d.path([q,p],C.sun,2); d.line(q[0],q[1],q[0]+Math.cos(f.th)*w,q[1]-Math.sin(f.th)*w,C.line,1,[4,5]); d.disc(q[0],q[1],3,C.muted); if(Math.hypot(p[0]-tx,p[1]-ty) < 17) S.hit = true; if(S.hit) d.ring(tx,ty,20,C.good,3); }
      else { p = pos(S.th,S.r); d.line(cx,cy,p[0],p[1],C.muted,1.5); const L = 14 + F*2.2; d.arrow(p[0],p[1],p[0]-Math.cos(S.th)*Math.min(L,S.r*k-6),p[1]+Math.sin(S.th)*Math.min(L,S.r*k-6),C.warn,4); d.arrow(p[0],p[1],p[0]-Math.sin(S.th)*S.v*9,p[1]-Math.cos(S.th)*S.v*9,C.accent,3); }
      d.disc(cx,cy,5,C.ink); d.disc(p[0],p[1],8,C.sun); d.text("velocity",8,16,C.accent,"left",11); d.text("string's pull",8,31,C.warn,"left",11);
      if(S.free) return `${S.snap ? "<b>Snap!</b> The string broke." : "<b>Let go.</b>"} The ball goes straight on, not outward along the dashed line.<br>${S.hit ? "<b>Bullseye.</b>" : "With no pull, nothing bends its path."}`;
      return `Pull needed: mv²/r = 0.5 × ${S.v.toFixed(1)}² ÷ ${S.r.toFixed(1)} = <b>${F.toFixed(1)} N</b>, toward the centre.<br>Shown at half speed, seen from above.`;
    }
  });
});
