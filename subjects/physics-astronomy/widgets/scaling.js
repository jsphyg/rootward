// Four ways y can follow x. Used on: proportional-reasoning.
LW.widget("scaling", function(el, lw, args){
  const C = PhysSim.C, L = [["direct: y = kx",x => x,C.accent],["square: y = kx²",x => x*x,C.good],["inverse: y = k/x",x => 1/x,C.warn],["inverse-square: y = k/x²",x => 1/(x*x),"#9cc4ff"]], frac = v => v === 1 ? "same as before" : v >= 1 ? PhysSim.fmt(v,2)+" times" : [1/2,1/3,1/4,1/5,1/9,1/16,1/25].some(q => Math.abs(q-v) < 1e-9) ? "1/"+Math.round(1/v) : v.toFixed(2);
  PhysSim(el, args, {
    title: "Stretch x and watch four laws", height: w => w*.72,
    controls: [{id:"x", type:"range", label:"Make x this many times bigger", min:1, max:5, step:.5, value:1, fmt:v => "× " + v}],
    goals: [
      {text:"Cut the inverse-square law to a quarter", test:S => S.x === 2},
      {text:"Make the square law 9 times as big", test:S => S.x === 3},
      {text:"Copy the worked example: 2 m to 5 m, so × 2.5", test:S => S.x === 2.5}
    ],
    draw(d,S){
      const {w,h} = d, bw = w-28; L.forEach(([t,f,col],i) => { const y = 28+i*(h-30)/4, v = f(S.x), k = v > 1 ? bw*.2 : bw*.2; d.text(t,14,y-8,C.muted,"left",12); d.text(frac(v),w-14,y-8,C.ink,"right",14,600); d.rect(14,y,k*Math.min(v,5),20,col); if(v > 5) d.text("runs off the edge →",w-18,y+15,C.sky,"right",11,600); d.line(14+k,y-3,14+k,y+24,C.ink,1.5,[3,3]); });
      return S.x === 1 ? "All four start at the dashed line. Now make x bigger." : `x is ${S.x} times bigger. Direct: ×${S.x}. Square: ×${PhysSim.fmt(S.x*S.x,2)}.<br>Inverse: ÷${S.x}. Inverse-square: <b>÷${PhysSim.fmt(S.x*S.x,2)}</b>.`;
    }
  });
});
