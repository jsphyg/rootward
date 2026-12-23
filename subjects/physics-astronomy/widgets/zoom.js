// Slide through the powers of ten. Used on: scientific-notation.
LW.widget("zoom", function(el, lw, args){
  const C = PhysSim.C, T = [[-15,"an atom's nucleus"],[-10,"an atom"],[-9,"a strand of DNA, across"],[-6,"a small bacterium"],[-4,"the width of a hair"],[-3,"a grain of sand"],[-2,"a fingertip, across"],[0,"a small child, tall"],[1,"a bus, long"],[2,"a football pitch, long"],[3,"a ten minute walk"],[4,"Mount Everest, tall"],[7,"the Earth, across"],[9,"the Sun, across"],[11,"from here to the Sun"],[13,"the solar system, across"],[16,"a light-year"],[21,"the Milky Way, across"]];
  const sup = n => String(n).replace("-","−"), out = n => n >= 0 ? "1" + "0".repeat(n).replace(/\B(?=(\d{3})+$)/g,"") : "0." + "0".repeat(-n-1) + "1";
  const comma = s => s.includes(".") ? s : s.replace(/\B(?=(\d{3})+(?!\d))/g,",");
  PhysSim(el, args, {
    title: "Zoom by powers of ten", height: w => w*.6,
    controls: [{id:"n", type:"range", label:"Power of ten", min:-15, max:21, step:1, value:0, fmt:sup}],
    goals: [
      {text:"Find an atom", test:S => S.n === -10},
      {text:"Then get to the Earth. How many jumps of ten was that?", test:S => (S.atom = S.atom || S.n === -10) && S.n === 7},
      {text:"Write 0.001 as a power of ten", test:S => S.n === -3}
    ],
    draw(d,S){
      const {w,h} = d, n = S.n, cy = h*.4; d.text("1 × 10",w/2-4,38,C.ink,"center",26,600); d.ctx.font = "600 26px Inter, system-ui, sans-serif"; d.text(sup(n),w/2+37,26,C.warn,"left",17,600);
      d.text("metres",w/2+42+String(n).length*10+8,38,C.muted,"left",13);
      const s = comma(out(n)), z = Math.min(20,(w-24)/(s.length*.58)); d.text(s,w/2,cy+22,C.accent,"center",Math.max(8,z),600);
      const y = h*.78, X = v => 16+(v+15)/36*(w-32); d.line(16,y,w-16,y,C.line,3); T.forEach(t => d.disc(X(t[0]),y,3,C.muted)); d.line(X(n),y-12,X(n),y+12,C.warn,2); d.disc(X(n),y,6,C.warn); [-15,-10,-5,0,5,10,15,20].forEach(v => d.text(sup(v),X(v),y+24,C.muted,"center",10));
      const near = T.reduce((a,b) => Math.abs(b[0]-n) < Math.abs(a[0]-n) ? b : a), gap = n-near[0];
      return `${n === 0 ? "No jumps: just 1." : n > 0 ? `The point jumped <b>${n}</b> place${n === 1 ? "" : "s"} to the right.` : `The point jumped <b>${-n}</b> place${n === -1 ? "" : "s"} to the left.`}<br>${gap ? `${Math.abs(gap) === 1 ? "Ten times" : PhysSim.fmt(Math.pow(10,Math.abs(gap)))+" times"} ${gap > 0 ? "bigger" : "smaller"} than ${near[1]}.` : `About the size of <b>${near[1]}</b>.`}`;
    }
  });
});
