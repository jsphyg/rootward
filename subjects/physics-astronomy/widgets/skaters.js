// Two skaters push off. Modes: forces (third law), momentum. Used on: newtons-third-law, conservation-of-momentum.
LW.widget("skaters", function(el, lw, args){
  const C = PhysSim.C, forces = args.lines[0] === "forces", F = forces ? 120 : 240, T = .5, reset = S => { S.c = 0; S.go = S.end = false; };
  PhysSim(el, args, {
    title: forces ? "Who gets pushed?" : "Push apart", animate: true, height: w => w*(forces ? .62 : .78),
    controls: [
      {id:"a", type:"range", label:"Left skater", min:20, max:120, step:10, value:60, fmt:v => v + " kg", change:reset},
      {id:"b", type:"range", label:"Right skater", min:20, max:120, step:10, value:forces ? 30 : 40, fmt:v => v + " kg", change:reset},
      ...(forces ? [{id:"who", type:"choice", label:"Who pushes", options:[["L","Left"],["R","Right"],["B","Both"]], value:"L", change:reset}] : []),
      {type:"button", label:"Push", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: forces ? [
      {text:"Try it with a different skater pushing. What changes?", test:S => S.end && S.tried.size > 1},
      {text:"Make both move apart equally fast", test:S => S.end && S.a === S.b},
      {text:"Make the left skater hardly move", test:S => S.end && S.a/S.b >= 5}
    ] : [
      {text:"Make the right skater go exactly twice as fast as the left", test:S => S.end && S.a === 2*S.b},
      {text:"Give the left skater more speed than the right", test:S => S.end && S.a < S.b}
    ],
    init(S){ reset(S); S.tried = new Set(); },
    draw(d,S,dt){
      const {w,h} = d; if(S.go){ S.c += dt; if(S.c > T && !S.end){ S.end = true; if(S.who) S.tried.add(S.who); } if(S.c > 4) S.go = false; }
      const aA = F/S.a, aB = F/S.b, t = S.c, dis = a => t < T ? .5*a*t*t : .5*a*T*T + a*T*(t-T), vel = a => a*Math.min(t,T), k = 26, y = h*(forces ? .72 : .5), mid = w/2;
      const xa = mid - 22 - dis(aA)*k, xb = mid + 22 + dis(aB)*k, push = S.go && t < T;
      d.rect(0,y,w,h-y,"#26343c"); d.line(0,y,w,y,"#9cc4ff88",2);
      const man = (x,m,color,face,arm) => { const s = .75 + m/200; d.disc(x,y-58*s,8*s,color); d.line(x,y-50*s,x,y-22*s,color,6*s); d.line(x,y-22*s,x-7,y-3,color,5*s); d.line(x,y-22*s,x+7,y-3,color,5*s); d.line(x-13,y-1,x+13,y-1,C.ink,2); d.line(x,y-42*s,x+face*(arm ? 20 : 9),y-(arm ? 42 : 30)*s,color,4*s); d.text(m+" kg",x,y+16,C.ink,"center",12); };
      man(xa,S.a,C.accent,1,t < T && (S.who !== "R")); man(xb,S.b,C.warn,-1,t < T && (S.who !== "L"));
      if(forces){
        if(push || (!S.go && !S.end)){ const g = push ? 1 : .35; d.ctx.globalAlpha = g; d.arrow(xa-4,y-92,xa-74,y-92,C.accent,4); d.arrow(xb+4,y-92,xb+74,y-92,C.warn,4); d.ctx.globalAlpha = 1; d.text("120 N",xa-38,y-100,C.accent,"center",12); d.text("120 N",xb+38,y-100,C.warn,"center",12); }
        else { d.text(vel(aA).toFixed(1)+" m/s",Math.max(30,xa),y-92,C.accent,"center",12); d.text(vel(aB).toFixed(1)+" m/s",Math.min(w-30,xb),y-92,C.warn,"center",12); }
        return `Force on each: <b>120 N</b>, whoever pushes.<br>Accelerations: 120 ÷ ${S.a} = <b>${aA.toFixed(1)}</b> and 120 ÷ ${S.b} = <b>${aB.toFixed(1)} m/s²</b> while they push.`;
      }
      const p = F*Math.min(t,T), pk = (w*.42)/130, c0 = w/2, py = h*.78; d.text("Momentum",8,py-22,C.ink,"left",12); d.line(c0,py-14,c0,py+30,C.line,1);
      if(p > 1){ d.arrow(c0,py-4,c0-p*pk,py-4,C.accent,5); d.arrow(c0,py+10,c0+p*pk,py+10,C.warn,5); } d.disc(c0,py+24,4,C.ink); d.text("total: 0",c0+10,py+28,C.ink,"left",12);
      return `Left: ${S.a} × −${vel(aA).toFixed(1)} = <b>−${p.toFixed(0)}</b>. Right: ${S.b} × ${vel(aB).toFixed(1)} = <b>+${p.toFixed(0)} kg·m/s</b>.<br>Total: <b>0</b>, as before the push.${S.end && S.a !== S.b ? " The lighter one is faster." : ""}`;
    }
  });
});
