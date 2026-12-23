// Two riders on one merry-go-round. Used on: rotational-motion.
LW.widget("riders", function(el, lw, args){
  const C = PhysSim.C, TAU = PhysSim.TAU;
  PhysSim(el, args, {
    title: "Ride the merry-go-round", animate: true, height: w => w*.82,
    controls: [
      {id:"r", type:"range", label:"Orange rider's distance from the middle", min:0, max:3, step:.25, value:1, fmt:v => v.toFixed(2) + " m"},
      {id:"rpm", type:"range", label:"Turns per minute", min:3, max:30, step:1, value:10}
    ],
    goals: [
      {text:"Give orange half the speed of teal, who sits at 3 m", test:S => S.r === 1.5},
      {text:"Find the seat where the speed is zero", test:S => S.r === 0},
      {text:"Get orange above 5 m/s", test:S => S.rpm*TAU/60*S.r > 5}
    ],
    init(S){ S.th = 0; S.tr = []; },
    draw(d,S,dt){
      const {w,h} = d, om = S.rpm*TAU/60; S.th += om*dt; const cx = w*.5, cy = h*.47, R = h*.4, k = R/3.3, P = (r,a) => [cx+Math.cos(a)*r*k,cy-Math.sin(a)*r*k]; d.disc(cx,cy,R,"#4a3526"); d.ring(cx,cy,R,C.muted,2); for(let i=0;i<8;i++){ const q = P(3.3,S.th+i*TAU/8); d.line(cx,cy,q[0],q[1],"#5b4331",1.5); } d.disc(cx,cy,5,C.ink);
      const arc = Math.min(1.2,om*.9); [[3,C.accent],[S.r,C.warn]].forEach(([r,c]) => { const pts = Array.from({length:20},(_,i) => P(r,S.th-arc*i/19)); d.path(pts,c,4); const p = P(r,S.th), v = om*r; if(v > .05) d.arrow(p[0],p[1],p[0]-Math.sin(S.th)*v*9,p[1]-Math.cos(S.th)*v*9,c,3); d.disc(p[0],p[1],8,c); });
      return `Both turn ${S.rpm} times a minute: ω = <b>${om.toFixed(2)} rad/s</b> for each.<br>v = ωr. Teal: ${om.toFixed(2)} × 3 = <b>${(om*3).toFixed(1)} m/s</b>. Orange: ${om.toFixed(2)} × ${S.r.toFixed(2)} = <b>${(om*S.r).toFixed(1)} m/s</b>.`;
    }
  });
});
