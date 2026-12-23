// Two masses joined by a rope. Used on: connected-objects.
LW.widget("pulley", function(el, lw, args){
  const C = PhysSim.C, G = 9.8, calc = S => { const a = S.kind === "hang" ? (S.m2-S.m1)*G/(S.m1+S.m2) : S.m2*G/(S.m1+S.m2); return [a, S.kind === "hang" ? S.m1*(G+a) : S.m1*a]; }, reset = S => { S.s = 0; S.v = 0; S.go = false; };
  PhysSim(el, args, {
    title: "Let the masses go", animate: true, height: w => w*.8,
    controls: [
      {id:"kind", type:"choice", label:"Set up", options:[["hang","Both hanging"],["table","One on a smooth table"]], value:"hang", change:reset},
      {id:"m1", type:"range", label:"Teal mass", min:1, max:10, step:.5, value:3, fmt:v => v.toFixed(1) + " kg", change:reset},
      {id:"m2", type:"range", label:"Orange mass", min:1, max:10, step:.5, value:5, fmt:v => v.toFixed(1) + " kg", change:reset},
      {type:"button", label:"Let go", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Copy the worked example: 2.45 m/s²", test:S => S.kind === "hang" && S.go && Math.abs(calc(S)[0]-2.45) < .005},
      {text:"Make them hang without moving", test:S => S.kind === "hang" && S.go && S.m1 === S.m2},
      {text:"Get close to free fall: over 7.5 m/s²", test:S => S.go && Math.abs(calc(S)[0]) > 7.5}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, [a,T] = calc(S); if(S.go){ S.v += a*dt*.5; S.s += S.v*dt*.5; if(Math.abs(S.s) > 1){ S.s = Math.sign(S.s); S.v = 0; } } const k = h*.24, z = m => 16+m*3, box = (x,y,m,c) => { const q = z(m); d.rect(x-q/2,y,q,q,c); d.text(m+" kg",x,y+q/2+4,C.sky,"center",11,700); };
      if(S.kind === "hang"){ const cx = w*.36, r = 26, y0 = 42; d.rect(cx-40,8,80,6,"#6a5136"); d.line(cx,14,cx,y0,C.muted,4); d.ring(cx,y0,r,C.muted,5); const y1 = h*.46-S.s*k, y2 = h*.46+S.s*k; d.line(cx-r,y0,cx-r,y1,C.ink,2); d.line(cx+r,y0,cx+r,y2,C.ink,2); box(cx-r,y1,S.m1,C.accent); box(cx+r,y2,S.m2,C.warn); }
      else { const y = h*.38, ex = w*.52; d.rect(0,y,ex,8,"#6a5136"); d.rect(18,y+8,8,h,"#6a5136"); d.ring(ex+10,y-4,12,C.muted,4); const x1 = w*.14+Math.max(0,S.s)*k*1.2, q = z(S.m1), y2 = h*.44+Math.max(0,S.s)*k*1.2; d.line(x1+q/2,y-16,ex+10,y-16,C.ink,2); d.line(ex+22,y-4,ex+22,y2,C.ink,2); box(x1,y-q,S.m1,C.accent); box(ex+22,y2,S.m2,C.warn); }
      const x = w*.7; d.text("tension",x,h*.24,C.muted,"left",12); d.text(T.toFixed(1)+" N",x,h*.24+20,C.ink,"left",17,600); d.text("weights",x,h*.46,C.muted,"left",12); d.text((S.m1*G).toFixed(0)+" N",x,h*.46+18,C.accent,"left",14,600); d.text((S.m2*G).toFixed(0)+" N",x,h*.46+36,C.warn,"left",14,600);
      const rule = S.kind === "hang" ? `(${S.m2} − ${S.m1}) × 9.8 ÷ (${S.m1} + ${S.m2})` : `${S.m2} × 9.8 ÷ (${S.m1} + ${S.m2})`; return `a = ${rule} = <b>${PhysSim.fmt(a,2)} m/s²</b>, the same for both.<br>${S.kind === "hang" ? (a === 0 ? "Balanced: the rope holds each one's full weight." : "The tension sits between the two weights.") : "The tension is less than orange's weight, or orange could not speed up."}`;
    }
  });
});
