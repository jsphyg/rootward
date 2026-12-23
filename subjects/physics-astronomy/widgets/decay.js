// A tray of unstable nuclei. Used on: radioactive-decay.
LW.widget("decay", function(el, lw, args){
  const C = PhysSim.C, HL = 4, reset = S => { S.c = 0; S.n = Array(S.N).fill(0); S.log = [[0,S.N]]; S.pick = -1; S.left = S.N; };
  PhysSim(el, args, {
    title: "Watch nuclei decay", animate: true, height: w => w*1.08,
    controls: [
      {id:"N", type:"choice", label:"Nuclei", options:[[16,"16"],[100,"100"],[400,"400"]], value:100, change:(S,api) => { reset(S); api.play(); }},
      {type:"button", label:"New sample", click:(S,api) => { reset(S); api.play(); }}
    ],
    goals: [
      {text:"Tap one nucleus and wait for it to go. Could you have guessed when?", test:S => S.pick >= 0 && S.n[S.pick] > 0},
      {text:"Run 400 nuclei for 3 half-lives. How close is it to one eighth, 50?", test:S => S.N === 400 && S.c >= 3*HL},
      {text:"Run 16. Is the curve still smooth?", test:S => S.N === 16 && S.c >= 2*HL}
    ],
    init: reset,
    tap(x,y,S,w,h){ const s = Math.sqrt(S.N), z = side(w,h)/s, i = Math.floor((x-(w-side(w,h))/2)/z), j = Math.floor((y-6)/z); if(i >= 0 && i < s && j >= 0 && j < s && !S.n[j*s+i]) S.pick = j*s+i; },
    draw(d,S,dt){
      const {w,h} = d, s = Math.sqrt(S.N), sd = side(w,h), z = sd/s, x0 = (w-sd)/2;
      if(dt && S.c < 6*HL){ S.c += dt; const p = 1-Math.pow(.5,dt/HL); S.n.forEach((v,i) => { if(!v && Math.random() < p) S.n[i] = S.c; }); S.left = S.n.filter(v => !v).length; S.log.push([S.c/HL,S.left]); }
      S.n.forEach((v,i) => { const x = x0+(i%s+.5)*z, y = 6+(Math.floor(i/s)+.5)*z, age = S.c-v; if(v && age < .35) d.disc(x,y,z*(.5+age),"#ffd36b77"); d.disc(x,y,z*.36,v ? C.line : C.accent); if(i === S.pick) d.ring(x,y,z*.48+2,C.warn,3); });
      const g = d.graph({x:34,y:sd+38,w:w-48,h:h-sd-76,xr:[0,6],yr:[0,S.N],xl:"half-lives",yl:"nuclei left",low:true}); [1,2,3,4,5,6].forEach(v => { d.text(v,g.X(v),g.Y(0)+13,C.muted,"center",10); }); [S.N,S.N/2].forEach(v => { d.text(v,29,g.Y(v)+4,C.muted,"right",10); });
      g.curve(t => S.N*Math.pow(.5,t),C.muted,1.5,[5,5]); g.curve(S.log,C.accent,2.5);
      const t = S.c/HL, ex = S.N*Math.pow(.5,t), pk = S.pick < 0 ? "Tap one to watch it." : S.n[S.pick] ? `Yours went after <b>${(S.n[S.pick]/HL).toFixed(2)} half-lives</b>.` : "Yours is still there.";
      return `After ${t.toFixed(1)} half-lives: <b>${S.left} left</b>. The rule predicts ${PhysSim.fmt(ex, ex < 10 ? 1 : 0)}.<br>${pk}`;
    }
  });
  function side(w,h){ return Math.min(w*.62, h*.56); }
});
