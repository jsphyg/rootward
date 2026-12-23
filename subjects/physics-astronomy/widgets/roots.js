// When is the ball at this height? Two, one or no answers. Used on: quadratic-formula.
LW.widget("roots", function(el, lw, args){
  const C = PhysSim.C;
  PhysSim(el, args, {
    title: "When is the ball at the line?", height: w => w*.76,
    controls: [
      {id:"H", type:"range", label:"Height of the line", min:0, max:40, step:1, value:10, fmt:v => v + " m"},
      {id:"u", type:"range", label:"Throwing speed", min:10, max:28, step:1, value:20, fmt:v => v + " m/s"}
    ],
    goals: [
      {text:"Copy the worked example: answers of 1 s and 3 s", test:S => S.u === 20 && S.H === 15},
      {text:"Make the two answers become one", test:S => Math.abs(S.u*S.u-20*S.H) < 1e-9},
      {text:"Ask for a height the ball never reaches", test:S => S.u*S.u < 20*S.H}
    ],
    draw(d,S){
      const {w,h} = d, D = S.u*S.u-20*S.H, g = d.graph({x:32,y:24,w:w-46,h:h-58,xr:[0,6],yr:[0,40],xl:"time t (s)",yl:"height h (m)"}); [10,20,30,40].forEach(v => d.text(v,27,g.Y(v)+4,C.muted,"right",10)); [1,2,3,4].forEach(v => d.text(v,g.X(v),g.Y(0)+13,C.muted,"center",10));
      g.curve(t => S.u*t-5*t*t,C.accent,3); d.line(g.X(0),g.Y(S.H),g.X(6),g.Y(S.H),C.warn,2,[6,4]); const ts = D < 0 ? [] : D === 0 ? [S.u/10] : [(S.u-Math.sqrt(D))/10,(S.u+Math.sqrt(D))/10];
      ts.forEach(t => { d.line(g.X(t),g.Y(S.H),g.X(t),g.Y(0),C.muted,1,[3,3]); d.disc(g.X(t),g.Y(S.H),6,C.sun); const L = ts.length > 1 && t === ts[0], R = ts.length > 1 && !L; d.text(t.toFixed(2)+" s",Math.max(L ? 62 : 0,g.X(t)+(L ? -8 : R ? 9 : 0)),g.Y(S.H)-11,C.ink,L ? "right" : R ? "left" : "center",12,600); });
      return `5t² − ${S.u}t + ${S.H} = 0. Under the root: b² − 4ac = ${S.u*S.u} − ${20*S.H} = <b>${PhysSim.fmt(D)}</b>.<br>${D > 0 ? "Positive: <b>two answers</b>, going up and coming down." : D === 0 ? "Zero: <b>one answer</b>, just at the top." : "Negative: <b>no answer</b>. The ball never gets that high."}`;
    }
  });
});
