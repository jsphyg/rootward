// Two cars brake equally hard. Used on: kinetic-energy.
LW.widget("brake", function(el, lw, args){
  const C = PhysSim.C, A = 7, reset = S => { S.c = 0; S.go = S.end = false; }, dist = v => v*v/(2*A);
  PhysSim(el, args, {
    title: "Brake from two speeds", animate: true, height: w => w*.72,
    controls: [
      {id:"v", type:"range", label:"Orange car's speed", min:5, max:35, step:1, value:20, fmt:v => v + " m/s (" + Math.round(v*3.6) + " km/h)", change:reset},
      {type:"button", label:"Both brake now", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Double the speed: how many times the distance?", test:S => S.end && S.v === 20},
      {text:"Give orange 9 times the energy of teal", test:S => S.v === 30},
      {text:"Make orange need half the distance of teal", test:S => S.v === 7}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, k = (w-40)/90; if(S.go){ S.c += dt; if(S.c >= Math.max(10,S.v)/A) { S.go = false; S.end = true; } }
      [[10,C.accent,h*.24],[S.v,C.warn,h*.56]].forEach(([v,col,y]) => { const t = Math.min(S.c,v/A), x = v*t-.5*A*t*t; d.rect(0,y,w,8,"#2b1f17"); d.rect(28,y+2,x*k,4,col); const X = 28+x*k; d.rect(X-24,y-11,24,8,col); d.rect(X-19,y-17,13,7,col); d.disc(X-18,y-2,3.5,C.ink); d.disc(X-6,y-2,3.5,C.ink); d.text(`${v} m/s`,8,y-22,col,"left",12); if(S.c >= v/A) d.text(dist(v).toFixed(0)+" m",Math.min(w-28,X+8),y-5,C.ink,"left",13,600); });
      for(let m=0;m<=80;m+=20) d.text(m+" m",28+m*k,h*.56+24,C.muted,"center",10); const m = .5*35*35, y = h*.8; d.text("kinetic energy (1000 kg cars)",12,y-6,C.muted,"left",11); d.rect(12,y,(w-24)*50/m,11,C.accent); d.rect(12,y+15,(w-24)*.5*S.v*S.v/m,11,C.warn);
      const r = S.v/10; return `Teal: 50 kJ. Orange: ½ × 1000 × ${S.v}² = <b>${PhysSim.fmt(.5*S.v*S.v,1)} kJ</b>.<br>${PhysSim.fmt(r,1)} times the speed means <b>${PhysSim.fmt(r*r,2)} times</b> the energy, and ${PhysSim.fmt(r*r,2)} times the braking distance.`;
    }
  });
});
