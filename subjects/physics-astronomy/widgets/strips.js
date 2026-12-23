// Add up thin strips of force. Used on: work-integral.
LW.widget("strips", function(el, lw, args){
  const C = PhysSim.C, K = {curve:["F = 3x²",x => 3*x*x,0,2,13,"m",.5], spring:["spring, F = 200x",x => 200*x,.1,.3,65,"m",.1]};
  const sum = S => { const [,f,a,b] = K[S.on], s = (b-a)/S.n; let t = 0; for(let i=0;i<S.n;i++) t += f(a+i*s)*s; return t; };
  PhysSim(el, args, {
    title: "Slice the motion into steps", height: w => w*.76,
    controls: [
      {id:"n", type:"range", label:"Number of steps", min:1, max:200, log:true, round:v => Math.round(v), value:4, fmt:v => String(v)},
      {id:"on", type:"choice", label:"Force", options:[["curve","F = 3x²"],["spring","Stretched spring"]], value:"curve"}
    ],
    goals: [
      {text:"Get within 0.1 J of the true 8 J", test:S => Math.abs(sum(S)-8) < .1},
      {text:"Pretend the force never changes: use one step", test:S => S.n === 1},
      {text:"Do it for the worked example's spring too", test:S => S.on === "spring" && Math.abs(sum(S)-8) < .1}
    ],
    draw(d,S){
      const {w,h} = d, [t,f,a,b,ym,,tk] = K[S.on], xm = S.on === "curve" ? 2.2 : .33, g = d.graph({x:34,y:24,w:w-48,h:h-58,xr:[0,xm],yr:[0,ym],xl:"",yl:"force F (N)"}), s = (b-a)/S.n; for(let i=0;i<S.n;i++){ const x = a+i*s, y = f(x), X = g.X(x), W = g.X(x+s)-X; d.rect(X,g.Y(y),W-(S.n < 60 ? 1 : 0),g.Y(0)-g.Y(y),"#86c9bd77"); }
      g.curve(f,C.accent,3); [a,b].forEach(v => d.text(v,g.X(v),g.Y(0)+13,C.muted,"center",11)); d.text(PhysSim.fmt(f(b)),29,g.Y(f(b))+4,C.muted,"right",10); d.text("position x (m)",g.X((a+b)/2),g.Y(0)+15,C.muted,"center",11); const T = sum(S); d.text(T.toFixed(2)+" J",g.X(a)+14,48,C.ink,"left",20,600);
      return `${S.n} step${S.n === 1 ? "" : "s"}, each with the force it starts with: <b>${T.toFixed(2)} J</b>. True work: 8 J.<br>${S.n < 10 ? "The gaps under the curve are work you missed." : S.n < 80 ? "The gaps are shrinking." : "Thin enough strips fill the whole area. That is the integral."}`;
    }
  });
});
