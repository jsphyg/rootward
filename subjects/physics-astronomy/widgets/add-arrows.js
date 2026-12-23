// Add two arrows. Modes: walk (vectors), tip (vector-addition), ring (force).
LW.widget("add-arrows", function(el, lw, args){
  const C = PhysSim.C, D = 180/Math.PI, mode = args.lines[0], f = v => PhysSim.fmt(Math.abs(v) < .05 ? 0 : v,1), dir = a => ((a%360)+360)%360, vec = (m,a) => [m*Math.cos(a/D),m*Math.sin(a/D)];
  if(mode === "walk") return PhysSim(el, args, {
    title: "Walk 4 m, turn, walk 4 m", height: w => w*.62,
    controls: [{id:"turn", type:"range", label:"Turn before the second walk", min:0, max:180, step:1, value:45, fmt:v => v + "°"}],
    goals: [
      {text:"End up as far away as you can", test:S => S.turn === 0},
      {text:"End up exactly where you started", test:S => S.turn === 180},
      {text:"End up 4 m away, though you walked 8 m", test:S => S.turn === 120}
    ],
    draw(d,S){
      const {w,h} = d, k = (w-60)/9, x0 = 30, y0 = h-30, a = S.turn/D, p = [x0+4*k,y0], q = [p[0]+4*k*Math.cos(a),y0-4*k*Math.sin(a)], r = 8*Math.cos(a/2); d.ring(x0,y0,4*k,C.line,1,[3,5]); d.arrow(x0,y0,p[0],p[1],C.warn,4); d.arrow(p[0],p[1],q[0],q[1],C.warn,4); if(r > .1) d.arrow(x0,y0,q[0],q[1],C.accent,4); d.disc(x0,y0,5,C.ink); d.text("start",x0,y0+20,C.muted,"center",11); d.disc(q[0],q[1],4,C.ink);
      return `You always walk 8 m. You end up <b>${r.toFixed(1)} m</b> from the start.<br>The two sizes never changed, only the direction.`;
    }
  });
  if(mode === "ring") return PhysSim(el, args, {
    title: "Hold the ring still", animate: true, height: w => w*.92,
    controls: [
      {id:"m", type:"range", label:"Your pull", min:0, max:80, step:1, value:20, fmt:v => v + " N"},
      {id:"a", type:"range", label:"Your direction", min:180, max:270, step:1, value:200, fmt:v => v - 180 + "° south of west"}
    ],
    goals: [
      {text:"Balance the two ropes so the ring stops drifting", test:S => S.net < 1.2},
      {text:"Pull with 70 N, the plain sum of 30 and 40. Does it balance?", test:S => S.m === 70},
    ],
    init(S){ S.p = [0,0]; S.net = 99; },
    draw(d,S,dt){
      const {w,h} = d, k = Math.min(w,h)*.0088, me = vec(S.m,S.a), n = [30+me[0],40+me[1]]; S.net = Math.hypot(...n); const to = n.map(v => v*.3), u = Math.min(1,dt*2.5); S.p = S.p.map((v,i) => v+(to[i]-v)*u); const cx = w*.5, cy = h*.54, X = cx+S.p[0]*k, Y = cy-S.p[1]*k;
      d.ring(cx,cy,20,C.line,1.5,[4,4]); d.text("keep it here",cx,cy+36,C.muted,"center",11); d.arrow(X,Y,X+30*k,Y,C.accent,4); d.arrow(X,Y,X,Y-40*k,C.good,4); if(S.m) d.arrow(X,Y,X+me[0]*k,Y-me[1]*k,C.warn,4); if(S.net > 1.2) d.arrow(X,Y,X+n[0]*k,Y-n[1]*k,C.ink,2.5); d.disc(X,Y,11,"#8d9296"); d.disc(X,Y,6,C.sky);
      d.text("30 N east",w-8,Math.min(h-6,Y+20),C.accent,"right",12); d.text("40 N north",X-8,Y-26*k,C.good,"right",12); d.text("you",Math.max(14,X+me[0]*k-8),Math.min(h-6,Y-me[1]*k+16),C.warn,"center",12);
      return `Net force: <b>${S.net.toFixed(0)} N</b>${S.net < 1.2 ? ". <b>Balanced:</b> the ring stays put." : " (white arrow), so the ring moves that way."}<br>Your ${S.m} N has parts ${f(me[0])} east and ${f(me[1])} north.`;
    }
  });
  PhysSim(el, args, {
    title: "Join arrows tip to tail", height: w => w*.86,
    controls: [
      {id:"m1", type:"range", label:"Teal size", min:0, max:10, step:1, value:3, fmt:v => v + " N"}, {id:"a1", type:"range", label:"Teal direction", min:0, max:345, step:15, value:0, fmt:v => v + "°"},
      {id:"m2", type:"range", label:"Orange size", min:0, max:10, step:1, value:4, fmt:v => v + " N"}, {id:"a2", type:"range", label:"Orange direction", min:0, max:345, step:15, value:90, fmt:v => v + "°"},
      {id:"o", type:"choice", label:"Draw first", options:[[0,"Teal"],[1,"Orange"]], value:0}
    ],
    goals: [
      {text:"Copy the worked example: 10 at 0° plus 10 at 60°", test:S => (S.m1 === 10 && S.m2 === 10) && Math.abs(S.a1-S.a2) === 60},
      {text:"Make two arrows add up to nothing", test:S => S.m1 > 0 && S.m1 === S.m2 && Math.abs(S.a1-S.a2) === 180},
      {text:"Swap the order. Does the total change?", test:S => S.o === 1}
    ],
    draw(d,S){
      const {w,h} = d, p = vec(S.m1,S.a1), q = vec(S.m2,S.a2), r = [p[0]+q[0],p[1]+q[1]], xs = [0,p[0],q[0],r[0]], ys = [0,p[1],q[1],r[1]], k = Math.min(w,h)*.8/Math.max(5,S.m1+S.m2), cx = w/2-(Math.min(...xs)+Math.max(...xs))/2*k, cy = h/2+(Math.min(...ys)+Math.max(...ys))/2*k, X = v => [cx+v[0]*k,cy-v[1]*k], O = X([0,0]), first = S.o ? q : p, m = X(first), e = X(r), c1 = S.o ? C.warn : C.accent, c2 = S.o ? C.accent : C.warn;
      for(let i=-40;i<=40;i++){ const [gx,gy] = X([i,i]); if(gx > 0 && gx < w) d.line(gx,0,gx,h,"#4a362666",1); if(gy > 0 && gy < h) d.line(0,gy,w,gy,"#4a362666",1); }
      const g = X(S.o ? p : q); d.path([O,g,e],C.muted,1.5,[4,4]); d.arrow(O[0],O[1],m[0],m[1],c1,4); d.arrow(m[0],m[1],e[0],e[1],c2,4); const R = Math.hypot(...r); if(R > .05) d.arrow(O[0],O[1],e[0],e[1],C.ink,4); d.disc(O[0],O[1],4,C.ink);
      return `Across: ${f(p[0])} and ${f(q[0])} make <b>${f(r[0])}</b>. Up: ${f(p[1])} and ${f(q[1])} make <b>${f(r[1])}</b>.<br>Total (white): <b>${R.toFixed(1)} N</b>${R > .05 ? " at " + dir(Math.atan2(r[1],r[0])*D).toFixed(0) + "°" : ""}. The sizes alone add to ${S.m1+S.m2}.`;
    }
  });
});
