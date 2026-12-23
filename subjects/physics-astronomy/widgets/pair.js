// An inverse-square force between two bodies. Modes: mass (gravitation), charge (coulombs-law).
LW.widget("pair", function(el, lw, args){
  const C = PhysSim.C, q = args.lines[0] === "charge", K = 8.99e9, G = 6.67e-11, u = v => (v > 0 ? "+" : "−") + Math.abs(v) + " µC";
  const N = S => q ? Math.abs(S.a*S.b)/(S.r*S.r) : S.a*S.b/(S.r*S.r);
  PhysSim(el, args, {
    title: q ? "Move two charges" : "Move two planets", height: w => w*.78,
    controls: [
      q ? {id:"a", type:"choice", label:"Teal charge", options:[[-4,"−4"],[-2,"−2"],[2,"+2"],[4,"+4 µC"]], value:2} : {id:"a", type:"range", label:"Teal mass", min:1, max:4, step:1, value:1, fmt:v => v + (v === 1 ? " Earth" : " Earths")},
      q ? {id:"b", type:"choice", label:"Orange charge", options:[[-4,"−4"],[-2,"−2"],[2,"+2"],[4,"+4 µC"]], value:4} : {id:"b", type:"range", label:"Orange mass", min:1, max:4, step:1, value:1, fmt:v => v + (v === 1 ? " Earth" : " Earths")},
      {id:"r", type:"range", label:"Distance between centres", min:q ? .1 : 1, max:q ? .6 : 6, step:q ? .05 : .5, value:q ? .2 : 2, fmt:q ? v => v.toFixed(2) + " m" : v => v.toFixed(1) + " × the first distance"}
    ],
    goals: q ? [
      {text:"Copy the lesson: +2 and +4 µC, 0.20 m apart: 1.8 N", test:S => Math.abs(S.r-.2) < 1e-9 && S.a*S.b === 8 && S.a > 0},
      {text:"Double that distance. How much weaker?", test:S => Math.abs(S.r-.4) < 1e-9 && Math.abs(S.a*S.b) === 8},
      {text:"Make them pull instead of push", test:S => S.a*S.b < 0}
    ] : [
      {text:"Double the distance from 1 to 2. How much weaker?", test:S => (S.near = S.near||S.r === 1) && S.r === 2},
      {text:"Make one planet 4 times heavier. Which arrow grows?", test:S => S.a*S.b === 4 && S.a !== S.b},
      {text:"Move to twice the distance, then get the force back by adding mass", test:S => S.r === 2 && S.a*S.b === 4}
    ],
    draw(d,S){
      const {w,h} = d, mx = q ? .6 : 6, k = (w-150)/mx, y = h*.24, x1 = w/2-S.r*k/2, x2 = w/2+S.r*k/2, n = N(S), rad = v => q ? 9+Math.abs(v)*2 : 8+Math.cbrt(v)*5, s = q && S.a*S.b > 0 ? -1 : 1, L = Math.min(q ? 62 : 90, 8+Math.sqrt(n)*(q ? 3 : 24)); d.disc(x1,y,rad(S.a),C.accent); d.disc(x2,y,rad(S.b),C.warn); if(q){ d.text(S.a > 0 ? "+" : "−",x1,y+5,C.sky,"center",16,700); d.text(S.b > 0 ? "+" : "−",x2,y+5,C.sky,"center",16,700); } const yy = y+(s > 0 ? 34 : 0), o1 = s > 0 ? x1 : x1-rad(S.a)-2, o2 = s > 0 ? x2 : x2+rad(S.b)+2, l = s > 0 ? Math.min(L,(x2-x1)/2-3) : L; d.arrow(o1,yy,o1+s*l,yy,C.ink,4); d.arrow(o2,yy,o2-s*l,yy,C.ink,4);
      const val = q ? K*Math.abs(S.a*S.b)*1e-12/(S.r*S.r) : n, g = d.graph({x:38,y:h*.52,w:w-52,h:h*.36,xr:[0,mx],yr:q ? [0,8] : [0,4],xl:q ? "distance (m)" : "distance",yl:q ? "force (N)" : "force, compared with the start"}); g.curve(x => x < mx*.02 ? 1e3 : q ? K*Math.abs(S.a*S.b)*1e-12/(x*x) : S.a*S.b/(x*x),C.accent,2.5); d.disc(g.X(S.r),Math.max(g.y+4,g.Y(val)),5,C.sun);
      const lead = q ? `F = 8.99 × 10⁹ × ${Math.abs(S.a)} µC × ${Math.abs(S.b)} µC ÷ ${S.r.toFixed(2)}² = <b>${val >= 10 ? val.toFixed(0) : val.toFixed(2)} N</b>.` : `Force: ${S.a} × ${S.b} ÷ ${S.r}² = <b>${PhysSim.fmt(n,2)}</b> times what 1 Earth and 1 Earth feel at distance 1.`; return `${lead}<br>${q ? (S.a*S.b > 0 ? "Same sign: they push apart." : "Opposite signs: they pull together.") + " Both arrows are always the same length." : "Both arrows are always the same length, even when one planet is much heavier."}`;
    }
  });
});
