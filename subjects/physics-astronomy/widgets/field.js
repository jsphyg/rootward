// The field around charges, with a test charge to place. Used on: electric-field.
LW.widget("field", function(el, lw, args){
  const C = PhysSim.C, K = 8990, SETS = {one:[[0,0,3]], pair:[[-.45,0,3],[.45,0,-3]], same:[[-.45,0,3],[.45,0,3]]}; // metres and microcoulombs; K gives N/C
  const at = (S,x,y) => { if(S.set === "plates") return Math.abs(y) < .5 && Math.abs(x) < .85 ? [0,-100000] : [0,0]; let a = 0, b = 0; SETS[S.set].forEach(([X,Y,q]) => { const u = x-X, v = y-Y, r = Math.max(.05,Math.hypot(u,v)), e = K*q/(r*r*r); a += e*u; b += e*v; }); return [a,b]; };
  function lines(S){ const out = []; SETS[S.set].filter(c => c[2] > 0).forEach(c => { for(let i=0;i<16;i++){ const t = (i+.5)/16*2*Math.PI; let x = c[0]+.06*Math.cos(t), y = c[1]+.06*Math.sin(t); const p = [[x,y]]; for(let n=0;n<500;n++){ const [a,b] = at(S,x,y), m = Math.hypot(a,b); if(m < 500) break; const [e,f] = at(S,x+a/m*.0075,y+b/m*.0075), q = Math.hypot(e,f)||1; x += e/q*.015; y += f/q*.015; p.push([x,y]); if(Math.abs(x) > 1.4 || Math.abs(y) > 1.3 || SETS[S.set].some(z => z[2] < 0 && Math.hypot(x-z[0],y-z[1]) < .06)) break; } out.push(p); } }); return out; }
  PhysSim(el, args, {
    title: "Tap to place a test charge", height: w => w*.8,
    controls: [
      {id:"set", type:"choice", label:"Made by", options:[["one","One +3 µC"],["pair","+ and −"],["same","+ and +"],["plates","Two plates"]], value:"one"},
      {id:"q", type:"choice", label:"Test charge", options:[[1,"+1 µC"],[-1,"−1 µC"]], value:1}
    ],
    goals: [
      {text:"One charge: find where the field is about 108,000 N/C, as in the worked example", test:S => S.set === "one" && Math.abs(S.E-107900) < 9000},
      {text:"Two + charges: find where the field is almost zero", test:S => S.set === "same" && S.E < 12000 && Math.abs(S.x) < .2 && Math.abs(S.y) < .2},
      {text:"Make the force point against the field", test:S => S.q < 0}
    ],
    init(S){ S.x = .7; S.y = .35; S.E = 0; },
    tap(x,y,S,w,h){ const k = w/2; S.x = (x-w/2)/k; S.y = -(y-h/2)/k; },
    draw(d,S){
      const {w,h} = d, k = w/2, X = x => w/2+x*k, Y = y => h/2-y*k, blue = "#9cc4ff";
      if(S.set === "plates"){ d.rect(X(-.85),Y(.5)-8,1.7*k,8,C.bad); d.rect(X(-.85),Y(-.5),1.7*k,8,blue); for(let i=0;i<8;i++) d.arrow(X(-.77+i*.22),Y(.46),X(-.77+i*.22),Y(-.42),"#bfae86aa",1.5); d.text("+ + + +",w/2,Y(.5)-14,C.bad,"center",13); d.text("− − − −",w/2,Y(-.5)+24,blue,"center",13); }
      else { if(S.key !== S.set){ S.lines = lines(S); S.key = S.set; } S.lines.forEach(p => { d.path(p.map(q => [X(q[0]),Y(q[1])]),"#bfae8688",1.3); const i = Math.min(24,p.length-2); if(i > 3) d.arrow(X(p[i-2][0]),Y(p[i-2][1]),X(p[i][0]),Y(p[i][1]),"#bfae86",1.3); });
        SETS[S.set].forEach(([x,y,q]) => { d.disc(X(x),Y(y),13,q > 0 ? C.bad : blue); d.text(q > 0 ? "+" : "−",X(x),Y(y)+6,C.sky,"center",18,700); }); }
      const [a,b] = at(S,S.x,S.y), E = S.E = Math.hypot(a,b), F = E*1e-6, L = E ? Math.min(95,12+F*170) : 0, ux = E ? a/E*S.q : 0, uy = E ? b/E*S.q : 0;
      if(L > 13) d.arrow(X(S.x),Y(S.y),X(S.x)+ux*L,Y(S.y)-uy*L,C.sun,4); d.disc(X(S.x),Y(S.y),8,C.ink); d.text(S.q > 0 ? "+" : "−",X(S.x),Y(S.y)+5,C.sky,"center",14,700);
      const dist = S.set === "one" ? `${Math.hypot(S.x,S.y).toFixed(2)} m away. ` : "";
      return `${dist}Field here: <b>${PhysSim.fmt(Number(E.toPrecision(3)))} N/C</b>.<br>Force on the test charge: <b>${F.toFixed(3)} N</b>, ${S.q > 0 ? "along the field" : "against the field"} (yellow arrow).`;
    }
  });
});
