// Stand on a scale in a lift. Used on: contact-forces.
LW.widget("lift", function(el, lw, args){
  const C = PhysSim.C, G = 9.8, M = 60;
  PhysSim(el, args, {
    title: "Stand on the scale", animate: true, height: w => w*.86,
    controls: [{id:"a", type:"choice", label:"Lift motor", options:[[2,"Accelerate up (+2)"],[0,"Hold this speed"],[-2,"Accelerate down (−2)"],[-9.8,"Cut the cable"]], value:0}],
    goals: [
      {text:"Make the scale read 708 N", test:S => S.now === 2},
      {text:"Move upward while the scale reads your true weight", test:S => S.now === 0 && S.v > .5},
      {text:"Feel heavier while moving down", test:S => S.v < -.5 && S.now > 0 && S.a === 2},
      {text:"Feel weightless", test:S => S.now === -9.8}
    ],
    init(S){ S.v = 0; S.y = 0; S.now = 0; S.brake = false; },
    draw(d,S,dt,api){
      const {w,h} = d;
      if(S.brake){ S.now = 5; S.v += 5*dt; if(S.v >= 0){ S.v = 0; S.now = 0; S.brake = false; api.set("a",0); } }
      else if(dt){ S.now = S.a; const v = S.v + S.a*dt; if(S.a === -9.8){ S.v = v; if(v < -14) S.brake = true; } else if(Math.abs(v) > 8 && v*S.a > 0){ S.v = Math.sign(v)*8; S.now = 0; api.set("a",0); } else S.v = v; } else S.now = S.a;
      S.y += S.v*dt;
      const N = M*(G+S.now), cx = w*.36, top = h*.12, bw = w*.42, bh = h*.76, gap = 74;
      for(let i=-1;i<8;i++){ const y = ((i*gap + S.y*22) % (gap*7) + gap*7) % (gap*7) - gap; d.line(0,y,cx-bw/2-6,y,C.line,3); d.line(cx+bw/2+6,y,cx+bw/2+26,y,C.line,3); }
      d.line(cx,0,cx,top,S.a === -9.8 && !S.brake ? C.sky : C.muted,2); d.rect(cx-bw/2,top,bw,bh,"#2b1f17"); d.path([[cx-bw/2,top],[cx+bw/2,top],[cx+bw/2,top+bh],[cx-bw/2,top+bh],[cx-bw/2,top]],C.muted,2);
      const fl = top+bh-10, free = N < 1, hy = fl-(free ? 16 : 6); d.rect(cx-26,fl-6,52,6,"#7f9fb0");
      d.disc(cx,hy-76,10,C.ink); d.line(cx,hy-66,cx,hy-28,C.ink,5); d.line(cx,hy-28,cx-10,hy,C.ink,5); d.line(cx,hy-28,cx+10,hy,C.ink,5); const lift = free ? -20 : 14; d.line(cx,hy-58,cx-16,hy-58+lift,C.ink,4); d.line(cx,hy-58,cx+16,hy-58+lift,C.ink,4);
      const k = .13, sx = cx+34; d.arrow(cx-34,hy-46,cx-34,hy-46+588*k,C.warn,4); if(N > 5) d.arrow(sx,fl-6,sx,fl-6-N*k,C.good,4);
      const rx = w*.66; d.text("Scale",rx,h*.2,C.muted,"left",12); d.text(N.toFixed(0)+" N",rx,h*.2+26,C.ink,"left",24,600); d.text("weight 588 N",rx,h*.42,C.warn,"left",12); d.text("floor's push "+N.toFixed(0)+" N",rx,h*.42+18,C.good,"left",12);
      d.text("speed "+Math.abs(S.v).toFixed(1)+" m/s "+(S.v > .05 ? "up" : S.v < -.05 ? "down" : ""),rx,h*.58,C.accent,"left",12); if(Math.abs(S.v) > .3) d.arrow(rx+8,h*.74,rx+8,h*.74-S.v*7,C.accent,3);
      const say = S.brake ? "Emergency brakes! You feel very heavy." : S.now === 0 ? (Math.abs(S.v) < .05 ? "Standing still: your true weight." : "Steady speed: <b>your true weight</b>, just as if standing still.") : S.now === -9.8 ? "<b>Free fall: the scale reads zero.</b> Gravity still pulls you; nothing pushes back." : S.now > 0 ? "Accelerating up: <b>you feel heavier</b>." : "Accelerating down: <b>you feel lighter</b>.";
      return `N = 60 × (9.8 ${S.now < 0 ? "−" : "+"} ${Math.abs(S.now)}) = <b>${N.toFixed(0)} N</b>.<br>${say}`;
    }
  });
});
