// Turn a stiff bolt. Used on: torque.
LW.widget("spanner", function(el, lw, args){
  const C = PhysSim.C, D = 180/Math.PI, NEED = 30, tq = S => S.r*S.F*Math.sin(S.a/D);
  PhysSim(el, args, {
    title: "Loosen a stiff bolt", animate: true, height: w => w*.72,
    controls: [
      {id:"r", type:"range", label:"Where you hold it", min:.05, max:.6, step:.05, value:.2, fmt:v => (v*100).toFixed(0) + " cm from the bolt"},
      {id:"F", type:"range", label:"Your push", min:0, max:100, step:5, value:50, fmt:v => v + " N"},
      {id:"a", type:"range", label:"Angle to the handle", min:0, max:180, step:5, value:90, fmt:v => v + "°"}
    ],
    goals: [
      {text:"Turn the bolt. It gives way at 30 N·m", test:S => tq(S) >= NEED},
      {text:"Turn it with only 50 N", test:S => S.F === 50 && tq(S) >= NEED-1e-9},
      {text:"Push with 100 N and get no turning at all", test:S => S.F === 100 && Math.abs(tq(S)) < 1e-9}
    ],
    init(S){ S.th = 0; },
    draw(d,S,dt){
      const {w,h} = d, T = tq(S), ok = T >= NEED-1e-9; if(ok) S.th += dt*(T/NEED)*.5; else if(S.th > 0) S.th = S.th%(2*Math.PI);
      const cx = w*.34, cy = h*.56, k = Math.min(w*.62,h*.95)/.72, base = .15-(S.th%(Math.PI*2)), U = [Math.cos(base),Math.sin(base)], P = r => [cx+U[0]*r*k,cy+U[1]*r*k]; const e = P(.62), p = P(S.r); d.line(cx,cy,e[0],e[1],"#8d9296",14); d.disc(cx,cy,22,"#8d9296"); const hex = Array.from({length:6},(_,i) => [cx+13*Math.cos(base+i*Math.PI/3),cy+13*Math.sin(base+i*Math.PI/3)]); d.fill(hex,"#4a3526");
      const f = base-S.a/D, L = 18+S.F*.6; if(S.F){ d.arrow(p[0],p[1],p[0]+Math.cos(f)*L,p[1]+Math.sin(f)*L,C.accent,5); } d.disc(p[0],p[1],6,C.sun);
      const q = S.r*Math.sin(S.a/D); if(S.a !== 90 && S.a%180){ const t = -S.r*Math.cos(S.a/D), g = [p[0]+Math.cos(f)*t*k,p[1]+Math.sin(f)*t*k]; d.line(p[0],p[1],g[0],g[1],C.accent,1,[4,4]); d.line(cx,cy,g[0],g[1],C.warn,2,[5,4]); }
      d.bar(12,18,w-24,Math.min(1,T/60),ok ? C.good : C.warn,"turning effect","" + PhysSim.fmt(T,1)+" N·m"); d.line(12+(w-24)*.5,14,12+(w-24)*.5,32,C.ink,2);
      return `τ = ${S.r.toFixed(2)} × ${S.F} × sin ${S.a}° = <b>${PhysSim.fmt(T,1)} N·m</b>.<br>${ok ? "<b>The bolt turns.</b>" : T < 1e-9 && S.F ? "You are pushing straight along the handle, so nothing turns." : `Stuck. It needs ${NEED} N·m.`}${S.a%180 && S.a !== 90 ? ` The orange line shows the distance that counts: ${(q*100).toFixed(0)} cm.` : ""}`;
    }
  });
});
