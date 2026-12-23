// Slide four triangles to prove a² + b² = c². Used on: pythagorean-theorem.
LW.widget("squares", function(el, lw, args){
  const C = PhysSim.C, U = "#9cc4ff";
  PhysSim(el, args, {
    title: "Slide the four triangles", height: w => w*.86,
    controls: [
      {id:"t", type:"range", label:"Slide", min:0, max:1, step:.01, value:0, fmt:v => v === 0 ? "way 1" : v === 1 ? "way 2" : "moving"},
      {id:"a", type:"range", label:"Short side a", min:2, max:8, step:1, value:3},
      {id:"b", type:"range", label:"Short side b", min:2, max:8, step:1, value:4}
    ],
    goals: [
      {text:"Turn the one tilted hole into two square holes", test:S => S.t === 1},
      {text:"Find another triangle with a whole number for c", test:S => S.a !== 3 && S.a !== 4 && Math.sqrt(S.a*S.a+S.b*S.b)%1 === 0},
      {text:"Make the two square holes equal", test:S => S.a === S.b}
    ],
    draw(d,S){
      const {w,h} = d, {a,b,t} = S, s = a+b, k = (h-34)/s, x0 = (w-s*k)/2, X = p => [x0+p[0]*k, h-16-p[1]*k], sh = (T,dx,dy) => T.map(p => X([p[0]+dx*t,p[1]+dy*t]));
      const box = [[0,0],[s,0],[s,s],[0,s]].map(X); d.fill(box,"#3a2a1e");
      if(t === 0) d.fill([[a,0],[s,a],[b,s],[0,b]].map(X),U); if(t === 1){ d.fill([[a,0],[s,0],[s,b],[a,b]].map(X),C.good); d.fill([[0,b],[a,b],[a,s],[0,s]].map(X),C.accent); }
      [[[[0,0],[a,0],[0,b]],0,0],[[[s,s],[b,s],[s,a]],-b,-a],[[[s,0],[a,0],[s,a]],0,b],[[[0,s],[b,s],[0,b]],a,0]].forEach(([T,dx,dy]) => { const q = sh(T,dx,dy); d.fill(q,"#c98f4e"); d.path([...q,q[0]],C.sky,1.5); });
      d.path([...box,box[0]],C.muted,2); const c = Math.sqrt(a*a+b*b), mid = X([s/2,s/2]); if(t === 0) d.text("c² = "+(a*a+b*b),mid[0],mid[1]+5,C.sky,"center",15,700);
      if(t === 1){ const p = X([a+b/2,b/2]), q = X([a/2,b+a/2]); d.text("b² = "+b*b,p[0],p[1]+5,C.sky,"center",14,700); d.text("a² = "+a*a,q[0],q[1]+5,C.sky,"center",14,700); }
      return `Same big square, same four triangles, so the holes have the same area.<br>${t === 0 ? `One hole: c² = <b>${a*a+b*b}</b>.` : t === 1 ? `Two holes: ${a*a} + ${b*b} = <b>${a*a+b*b}</b>. So c = √${a*a+b*b} = <b>${PhysSim.fmt(c,2)}</b>.` : "Nothing is cut, only moved."}`;
    }
  });
});
