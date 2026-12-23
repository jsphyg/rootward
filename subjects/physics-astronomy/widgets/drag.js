// Pull a sled with a rope at an angle and count the joules. Used on: work.
LW.widget("drag", function(el, lw, args){
  const C = PhysSim.C, F = 50, L = 10, D = 180/Math.PI, reset = S => { S.d = 0; S.go = false; };
  PhysSim(el, args, {
    title: "Pull a sled 10 metres", animate: true, height: w => w*.7,
    controls: [
      {id:"deg", type:"range", label:"Angle of your pull", min:0, max:180, step:5, value:30, fmt:v => v + "°", change:reset},
      {type:"button", label:"Move the sled", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Pull with all 50 N and still do no work", test:S => S.d === L && S.deg === 90},
      {text:"Do exactly half the most work you can", test:S => S.d === L && S.deg === 60},
      {text:"Do negative work", test:S => S.d === L && S.deg > 90}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, a = S.deg/D, W = F*Math.cos(a)*S.d; if(S.go){ S.d = Math.min(L,S.d+dt*3.2); if(S.d === L) S.go = false; } const y = h*.52, x = 60+S.d/L*(w-130); d.rect(0,y,w,6,"#9cc4ff55"); d.line(60,y+14,60+(w-130),y+14,C.line,2); [0,5,10].forEach(m => d.text(m+" m",60+m/L*(w-130),y+28,C.muted,"center",10));
      d.rect(x-26,y-18,44,12,"#8a6a45"); d.line(x-30,y-3,x+22,y-3,C.ink,3); const px = x+18*Math.sign(Math.cos(a)||1)*(S.deg === 90 ? 0 : 1)-4, py = y-14, q = 62; d.line(px,py,px+q*Math.cos(a),py,C.accent,5); if(S.deg !== 90) d.arrow(px,py,px+q*Math.cos(a),py,C.accent,5); d.arrow(px,py,px+q*Math.cos(a),py-q*Math.sin(a),C.ink,3); d.text("50 N",px+q*Math.cos(a)*1.1,py-q*Math.sin(a)-6,C.ink,"center",12); d.line(px+q*Math.cos(a),py-q*Math.sin(a),px+q*Math.cos(a),py,C.muted,1,[3,3]);
      const bx = w/2, by = h*.8, k = (w/2-20)/500; d.line(bx,by-12,bx,by+18,C.muted,1.5); d.rect(Math.min(bx,bx+W*k),by-6,Math.abs(W*k),16,W >= 0 ? C.accent : C.bad); d.text("work done by your pull",12,by-14,C.muted,"left",11); d.text(PhysSim.fmt(W)+" J",w-12,by-14,C.ink,"right",14,600);
      const along = F*Math.cos(a); return `Only the part along the motion counts: 50 × cos ${S.deg}° = <b>${PhysSim.fmt(along,1)} N</b>.<br>${S.deg === 90 ? "Straight up: <b>no work</b>, however hard you pull." : along < 0 ? "You pull against the motion, so you <b>take energy away</b>." : `× ${S.d.toFixed(1)} m = <b>${PhysSim.fmt(W)} J</b>.`}${S.deg >= 90 ? " Something else keeps the sled moving." : ""}`;
    }
  });
});
