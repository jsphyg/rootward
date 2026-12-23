// Squash a spring and fire a ball. Used on: spring-energy.
LW.widget("popper", function(el, lw, args){
  const C = PhysSim.C, K = 800, M = .02, reset = S => { S.go = false; S.c = 0; S.end = false; }, E = S => .5*K*S.x*S.x/1e4, V = S => Math.sqrt(2*E(S)/M);
  PhysSim(el, args, {
    title: "Squash the spring, fire the ball", animate: true, height: w => w*.86,
    controls: [
      {id:"x", type:"range", label:"Squash", min:1, max:10, step:.5, value:5, fmt:v => v.toFixed(1) + " cm", change:reset},
      {type:"button", label:"Fire", click:(S,api) => { if(S.end) S.old = S.top; reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Copy the worked example: the ball leaves at 10 m/s", test:S => S.end && S.x === 5},
      {text:"Double that squash. How many times higher?", test:S => S.end && S.x === 10},
      {text:"Store 9 times the energy of a 1 cm squash", test:S => S.x === 3}
    ],
    init(S){ reset(S); },
    draw(d,S,dt){
      const {w,h} = d, v = V(S), T = 2*v/9.8, top = v*v/19.6; if(S.go){ S.c += dt*Math.max(1,T/3); if(S.c >= T/2){ S.top = top; } if(S.c >= T){ S.c = 0; S.go = false; S.end = true; } } const H = v*S.c-4.9*S.c*S.c, cx = w*.18, y0 = h-16, L = 62, sq = S.go ? 0 : S.x*4.2, yt = y0-L+sq, k = (h-L-40)/21, Y = m => y0-L-m*k; d.line(cx-22,y0,cx+22,y0,C.muted,4); const p = []; for(let i=0;i<=14;i++) p.push([cx+(i%2 ? 13 : -13),y0-(y0-yt)*i/14]); d.path(p,C.muted,2.5); d.line(cx-16,yt,cx+16,yt,C.ink,3); d.disc(cx,(S.go ? Y(H) : yt)-7,7,C.sun);
      for(let m=0;m<=20;m+=5){ d.line(cx+34,Y(m),cx+40,Y(m),C.muted,1); d.text(m+" m",cx+44,Y(m)+4,C.muted,"left",10); } if(S.top) d.line(cx-24,Y(S.top),cx+32,Y(S.top),C.sun,1.5,[4,3]); if(S.old) d.line(cx-24,Y(S.old),cx+32,Y(S.old),C.muted,1,[2,4]);
      const g = d.graph({x:w*.5,y:34,w:w*.45,h:h*.6,xr:[0,10],yr:[0,80],xl:"squash (cm)",yl:"force (N): area = energy"}); d.fill([[g.X(0),g.Y(0)],[g.X(S.x),g.Y(0)],[g.X(S.x),g.Y(8*S.x)]],"#86c9bd66"); g.curve(x => 8*x,C.accent,2.5); d.disc(g.X(S.x),g.Y(8*S.x),4,C.warn); d.text(E(S).toFixed(2)+" J",g.X(S.x*.68),g.Y(S.x*1.6)+4,C.ink,"center",12,600);
      return `Energy: ½ × 800 × ${(S.x/100).toFixed(3)}² = <b>${E(S).toFixed(2)} J</b>.<br>It leaves at <b>${v.toFixed(1)} m/s</b> and climbs ${top.toFixed(1)} m, with no air.`;
    }
  });
});
