// Two facts about two numbers, drawn as lines. Used on: systems-of-equations.
LW.widget("two-lines", function(el, lw, args){
  const C = PhysSim.C, sol = S => S.kind === "diff" ? [(S.sum+S.b)/2,(S.sum-S.b)/2] : null;
  PhysSim(el, args, {
    title: "Tap a pair that fits both facts", height: w => w*.86,
    controls: [
      {id:"sum", type:"range", label:"Fact 1: they add to", min:4, max:12, step:1, value:10},
      {id:"kind", type:"choice", label:"Fact 2", options:[["diff","They differ by"],["sum","They also add to"]], value:"diff"},
      {id:"b", type:"range", label:"Fact 2's number", min:0, max:12, step:1, value:2}
    ],
    goals: [
      {text:"Add to 10 and differ by 2: tap the one pair that fits both", test:S => S.sum === 10 && S.kind === "diff" && S.b === 2 && S.p && S.p[0] === 6 && S.p[1] === 4},
      {text:"Tap a pair that fits only one fact", test:S => S.p && (S.p[0]+S.p[1] === S.sum) !== (S.kind === "diff" ? S.p[0]-S.p[1] === S.b : S.p[0]+S.p[1] === S.b)},
      {text:"Choose two facts that can never both be true", test:S => S.kind === "sum" && S.b !== S.sum}
    ],
    init(S){ S.p = null; },
    tap(x,y,S,w,h){ S.p = [Math.max(0,Math.min(12,Math.round((x-32)/(w-46)*12))), Math.max(0,Math.min(12,Math.round((24+h-58-y)/(h-58)*12)))]; },
    draw(d,S){
      const {w,h} = d, g = d.graph({x:32,y:24,w:w-46,h:h-58,xr:[0,12],yr:[0,12],xl:"first number, x",yl:"second number, y"}); for(let i=0;i<=12;i+=2){ d.text(i,g.X(i),g.Y(0)+13,i > 8 ? C.sky : C.muted,"center",10); if(i) d.text(i,27,g.Y(i)+4,C.muted,"right",10); } for(let i=1;i<=12;i++) for(let j=1;j<=12;j++) d.disc(g.X(i),g.Y(j),1,C.line);
      g.curve(x => S.sum-x,C.accent,3); g.curve(x => S.kind === "diff" ? x-S.b : S.b-x,C.warn,3); const q = sol(S);
      if(!S.p) return `<span style="color:var(--accent)">x + y = ${S.sum}</span> and <span style="color:var(--warn)">${S.kind === "diff" ? "x − y" : "x + y"} = ${S.b}</span>.<br>Every point on a line fits that fact. Tap a pair.`;
      const [x,y] = S.p, f1 = x+y === S.sum, v2 = S.kind === "diff" ? x-y : x+y, f2 = v2 === S.b; d.disc(g.X(x),g.Y(y),7,f1 && f2 ? C.good : C.ink); d.text(`(${x}, ${y})`,g.X(x)+(x > 9 ? -11 : 11),g.Y(y)-9,C.ink,x > 9 ? "right" : "left",12,600);
      const no = S.kind === "sum" && S.b !== S.sum ? "The lines never cross, so <b>no pair can fit both</b>." : f1 && f2 ? "<b>Fits both facts!</b>" : f1 || f2 ? "Fits one fact, not the other." : "Fits neither.";
      return `${x} + ${y} = ${x+y} ${f1 ? "✓" : "✗"} &nbsp; ${x} ${S.kind === "diff" ? "−" : "+"} ${y} = ${String(v2).replace("-","−")} ${f2 ? "✓" : "✗"}<br>${no}${q && q[0]%1 ? " (The lines cross between whole numbers this time.)" : ""}`;
    }
  });
});
