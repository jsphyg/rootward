// A skater pulls in two weights and speeds up. Used on: angular-momentum.
LW.widget("spin", function(el, lw, args){
  const C = PhysSim.C, I = r => 2.88 + 8*r*r, L = I(.8)*2; // body 2.88 kg m2, two 4 kg weights; 2 turns a second with arms out
  PhysSim(el, args, {
    title: "Pull your arms in", animate: true, height: w => w*.8,
    controls: [{id:"r", type:"range", label:"Weights held out to", min:.2, max:.8, step:.01, value:.8, fmt:v => (v*100).toFixed(0) + " cm"}],
    goals: [
      {text:"Spin at 5 turns a second", test:S => S.r <= .2001},
      {text:"Spin exactly twice as fast as with arms wide", test:S => Math.abs(L/I(S.r) - 4) < .05}
    ],
    init(S){ S.th = 0; S.at = .8; },
    draw(d,S,dt){
      const {w,h} = d, i = I(S.r), n = L/i; S.th += n*2*Math.PI*dt/4; const cx = w/2, cy = h*.34, k = h*.3/.8, c = Math.cos(S.th), s = Math.sin(S.th), x = S.r*k*c, y = S.r*k*s;
      d.ring(cx,cy,.8*k,C.line,1,[3,5]); d.ring(cx,cy,S.r*k,"#86c9bd66",1);
      d.line(cx-x,cy-y,cx+x,cy+y,C.ink,5); d.disc(cx+x,cy+y,10,C.warn); d.disc(cx-x,cy-y,10,C.warn); d.disc(cx,cy,14,C.accent); d.disc(cx+9*-s,cy+9*c,4,C.ink); d.text("seen from above, quarter speed",8,14,C.muted,"left",11);
      const bw = w-24, y0 = h*.73; d.bar(12,y0,bw,i/8,C.warn,"Hard to turn: moment of inertia, I",i.toFixed(1)+" kg·m²"); d.bar(12,y0+27,bw,n/5,C.accent,"Spin rate",n.toFixed(1)+" turns/s"); d.bar(12,y0+54,bw,.7,C.ink,"Angular momentum, I × ω",(L*2*Math.PI).toFixed(0)+" (never changes)");
      const E = r => .5*I(r)*Math.pow(2*Math.PI*L/I(r),2); S.E = E(S.r);
      if(S.r > .795) return "Arms wide: <b>2.0 turns a second</b>. Now drag the weights in.<br>Nobody pushes. Only the shape changes.";
      return `I went from 8.0 to <b>${i.toFixed(1)}</b>, so the spin went from 2.0 to <b>${n.toFixed(1)} turns a second</b>.<br>Motion energy: ${PhysSim.fmt(E(S.r))} J. ${S.r < .79 ? `The extra ${PhysSim.fmt(E(S.r)-E(.8))} J came from your arms pulling.` : ""}`;
    }
  });
});
