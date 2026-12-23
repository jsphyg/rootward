// Balance a seesaw. Used on: equilibrium.
LW.widget("seesaw", function(el, lw, args){
  const C = PhysSim.C, bal = S => Math.abs(S.m*S.d - 60) < .01;
  PhysSim(el, args, {
    title: "Balance the seesaw", animate: true, height: w => w*.62,
    controls: [
      {id:"m", type:"choice", label:"Child on the right", options:[[20,"20 kg"],[30,"30 kg"],[40,"40 kg"],[60,"60 kg"]], value:30},
      {id:"d", type:"range", label:"Their distance from the middle", min:.5, max:3, step:.1, value:3, fmt:v => v.toFixed(1) + " m"}
    ],
    goals: [
      {text:"Balance the 40 kg child", test:S => S.m === 40 && bal(S)},
      {text:"Balance the 60 kg child", test:S => S.m === 60 && bal(S)},
      {text:"Balance the 20 kg child", test:S => S.m === 20 && bal(S)}
    ],
    init(S){ S.tilt = .2; S.w = 0; },
    draw(d,S,dt){
      const {w,h} = d, max = .24, net = S.m*S.d - 60; // clockwise positive
      if(dt){ S.w += (net*.05 - S.tilt*(Math.abs(net) < .01 ? 9 : 0))*dt; S.w *= Math.exp(-dt*(Math.abs(net) < .01 ? 3 : 1)); S.tilt += S.w*dt; if(Math.abs(S.tilt) > max){ S.tilt = Math.sign(S.tilt)*max; S.w = 0; } }
      const cx = w/2, cy = h*.62, k = (w/2-26)/3, c = Math.cos(S.tilt), s = Math.sin(S.tilt), P = (r,up) => [cx + r*k*c + up*s, cy + r*k*s - up*c];
      d.line(0,h-16,w,h-16,C.line,3); d.fill([[cx,cy+2],[cx-20,h-16],[cx+20,h-16]],"#6a5136"); const a = P(-3.15,0), b = P(3.15,0); d.path([a,b],"#a9824f",7);
      for(let r=-3;r<=3;r++){ const p = P(r,4), q = P(r,-4); d.line(p[0],p[1],q[0],q[1],C.sky,1); }
      const kid = (r,m,color) => { const z = 9 + m*.17, p = P(r,z*.9+4), q = P(r,z*2+8); d.disc(p[0],p[1],z*.75,color); d.disc(q[0],q[1],z*.5,color); d.text(m+" kg",q[0],q[1]-z*.5-6,C.ink,"center",12); const o = P(r,0); d.arrow(o[0],o[1]+6,o[0],o[1]+6+m*.9,color,3); };
      kid(-2,30,C.accent); kid(S.d,S.m,C.warn); d.text("2.0 m",(P(-1,0)[0]),h-2,C.accent,"center",11); d.text(S.d.toFixed(1)+" m",P(S.d/2,0)[0]+(S.d<1.2?26:0),h-2,C.warn,"center",11);
      return `Left: 30 × 2.0 = <b>60</b>. Right: ${S.m} × ${S.d.toFixed(1)} = <b>${(S.m*S.d).toFixed(0)}</b>.<br>${bal(S) ? "<b>Balanced:</b> the turning effects are equal." : net > 0 ? "The right side turns it harder, so it goes down." : "The left side turns it harder, so it goes down."}`;
    }
  });
});
