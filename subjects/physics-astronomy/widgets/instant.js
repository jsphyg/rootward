// Shrink the time gap until an average becomes a speed right now. Used on: motion-calculus.
LW.widget("instant", function(el, lw, args){
  const C = PhysSim.C;
  PhysSim(el, args, {
    title: "Shrink the time gap", height: w => w*.86,
    controls: [
      {id:"dt", type:"range", label:"Time gap Δt", min:.001, max:2, log:true, round:v => Number(v.toPrecision(2)), value:2, fmt:v => v + " s"},
      {id:"t", type:"range", label:"Moment t", min:0, max:4, step:.5, value:3, fmt:v => v.toFixed(1) + " s"}
    ],
    goals: [
      {text:"At 3 s, get the average within 0.01 of 6 m/s", test:S => S.t === 3 && S.dt <= .01},
      {text:"Find the moment when the car moves at 4 m/s", test:S => S.t === 2 && S.dt <= .05},
      {text:"Find when it is standing still", test:S => S.t === 0 && S.dt <= .05}
    ],
    draw(d,S){
      const {w,h} = d, {t,dt} = S, avg = 2*t+dt, z = Math.min(1,Math.max(dt*1.6/6.2,.0007)), g = d.graph({x:32,y:24,w:w-46,h:h-58,xr:[0,6],yr:[0,36],xl:"time (s)",yl:"position x = t² (m)"}); [1,2,3,4,5].forEach(v => d.text(v,g.X(v),g.Y(0)+13,C.muted,"center",10)); [10,20,30].forEach(v => d.text(v,27,g.Y(v)+4,C.muted,"right",10));
      g.curve(x => x*x,C.accent,3); g.curve(x => t*t+avg*(x-t),C.warn,2); d.disc(g.X(t),g.Y(t*t),5,C.sun); d.disc(g.X(t+dt),g.Y((t+dt)*(t+dt)),5,C.sun); if(dt > .4){ d.line(g.X(t),g.Y(t*t),g.X(t+dt),g.Y(t*t),C.muted,1,[3,3]); d.line(g.X(t+dt),g.Y(t*t),g.X(t+dt),g.Y((t+dt)*(t+dt)),C.muted,1,[3,3]); }
      const dx = (t+dt)*(t+dt)-t*t; return `From ${t.toFixed(1)} s: ${PhysSim.sig(dx,4)} m ÷ ${dt} s = <b>${PhysSim.fmt(avg,3)} m/s</b> on average.<br>${dt < .02 ? `The line now just touches the curve. Right now: <b>${2*t} m/s</b>, which is 2t.` : "Shrink the gap: the orange line swings until it just touches the curve."}`;
    }
  });
});
