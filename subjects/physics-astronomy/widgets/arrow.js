// One arrow and its two parts. Modes: parts (vector-components), ramp (inverse-trig).
LW.widget("arrow", function(el, lw, args){
  const C = PhysSim.C, D = 180/Math.PI, f = (v,n) => PhysSim.fmt(Math.abs(v) < 1e-9 ? 0 : v,n === undefined ? 1 : n);
  if(args.lines[0] === "ramp") return PhysSim(el, args, {
    title: "Build a ramp, read its angle", height: w => w*.72,
    controls: [
      {id:"up", type:"range", label:"Rise (opposite)", min:.5, max:10, step:.5, value:3, fmt:v => v.toFixed(1) + " m"},
      {id:"on", type:"range", label:"Run (adjacent)", min:.5, max:10, step:.5, value:6, fmt:v => v.toFixed(1) + " m"}
    ],
    goals: [
      {text:"Make exactly 45°", test:S => S.up === S.on},
      {text:"Build the lesson's gentle ramp: 1 up for every 10 along", test:S => Math.abs(S.up/S.on-.1) < 1e-9},
      {text:"Make a tangent bigger than 5", test:S => S.up/S.on > 5}
    ],
    draw(d,S){
      const {w,h} = d, k = Math.min((w-70)/10,(h-50)/10), x0 = 26, y0 = h-28, th = Math.atan2(S.up,S.on), x1 = x0+S.on*k, y1 = y0-S.up*k; d.fill([[x0,y0],[x1,y0],[x1,y1]],"#35261b"); d.line(x0,y0,x1,y0,C.accent,4); d.line(x1,y0,x1,y1,C.warn,4); d.line(x0,y0,x1,y1,C.ink,3);
      d.ctx.strokeStyle = C.sun; d.ctx.lineWidth = 3; d.ctx.beginPath(); d.ctx.arc(x0,y0,Math.min(34,S.on*k*.6),-th,0); d.ctx.stroke(); d.text((th*D).toFixed(1)+"°",w-16,34,C.sun,"right",26,600); d.text(S.on.toFixed(1)+" m",(x0+x1)/2,y0+18,C.accent,"center",12); d.text(S.up.toFixed(1)+" m",x1+6,(y0+y1)/2+4,C.warn,"left",12);
      const r = S.up/S.on; return `tan θ = ${S.up.toFixed(1)} ÷ ${S.on.toFixed(1)} = <b>${f(r,3)}</b>.<br>Run it backwards: tan⁻¹(${f(r,3)}) = <b>${(th*D).toFixed(1)}°</b>. Double both sides and the angle stays the same.`;
    }
  });
  PhysSim(el, args, {
    title: "Turn the arrow", height: w => w*.9,
    controls: [
      {id:"deg", type:"range", label:"Direction", min:0, max:360, step:1, value:30, fmt:v => v + "°"},
      {id:"A", type:"range", label:"Size", min:2, max:20, step:1, value:20}
    ],
    goals: [
      {text:"Make both parts equal", test:S => S.deg === 45 || S.deg === 225},
      {text:"Copy the lesson: 12 at 120°. Which part turns negative?", test:S => S.A === 12 && S.deg === 120},
      {text:"Make the part across vanish", test:S => S.deg === 90 || S.deg === 270}
    ],
    draw(d,S){
      const {w,h} = d, cx = w/2, cy = h/2, k = (h/2-26)/20, a = S.deg/D, x = S.A*Math.cos(a), y = S.A*Math.sin(a), X = cx+x*k, Y = cy-y*k; d.line(12,cy,w-12,cy,C.line,1.5); d.line(cx,12,cx,h-12,C.line,1.5); d.ring(cx,cy,S.A*k,C.line,1,[3,5]);
      d.line(X,Y,X,cy,C.muted,1,[4,4]); d.line(X,Y,cx,Y,C.muted,1,[4,4]); d.arrow(cx,cy,X,cy,C.accent,5); d.arrow(cx,cy,cx,Y,C.warn,5); d.arrow(cx,cy,X,Y,C.ink,3);
      d.text("across "+f(x),Math.abs(x) > 5 ? (cx+X)/2 : cx+46,cy+(y >= 0 ? 20 : -12),C.accent,"center",13,600); d.text("up "+f(y),cx+(x >= 0 ? -10 : 10),Math.abs(y) > 3 ? (cy+Y)/2+4 : cy-26,C.warn,x >= 0 ? "right" : "left",13,600);
      return `Across: ${S.A} × cos ${S.deg}° = <b>${f(x)}</b>. Up: ${S.A} × sin ${S.deg}° = <b>${f(y)}</b>.<br>Check: √(${f(x)}² + ${f(y)}²) = ${S.A}.`;
    }
  });
});
