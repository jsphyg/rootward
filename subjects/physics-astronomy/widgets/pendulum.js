// Race two pendulums. Used on: pendulum.
LW.widget("pendulum", function(el, lw, args){
  const C = PhysSim.C, G = {earth:9.8, moon:1.6, jupiter:25};
  const agm = (a,b) => { for(let i=0;i<12;i++){ const m = (a+b)/2; b = Math.sqrt(a*b); a = m; } return a; };
  const T = (L,g,deg) => 2*Math.PI*Math.sqrt(L/g)/agm(1,Math.cos(deg*Math.PI/360));
  const reset = S => { S.a = [S.degA||10,0]; S.degA = 10; S.a = [10*Math.PI/180,0]; S.b = [S.deg*Math.PI/180,0]; S.na = S.nb = 0; S.c = 0; };
  PhysSim(el, args, {
    title: "Race two pendulums", animate: true, height: w => w*.86,
    controls: [
      {id:"L", type:"range", label:"Orange: length", min:.2, max:2, step:.05, value:.5, fmt:v => v.toFixed(2) + " m", change:reset},
      {id:"deg", type:"range", label:"Orange: starting swing", min:5, max:80, step:5, value:10, fmt:v => v + "°", change:reset},
      {id:"m", type:"choice", label:"Orange: mass", options:[[1,"1 kg"],[5,"5 kg"]], value:1, change:reset},
      {id:"on", type:"choice", label:"Both on", options:[["earth","Earth"],["moon","Moon"],["jupiter","Jupiter"]], value:"earth", change:reset}
    ],
    goals: [
      {text:"Swap in the 5 kg mass. Do they stay in step?", test:S => S.m === 5 && S.L === .5 && S.deg === 10 && S.nb >= 3},
      {text:"Make orange take twice as long per swing", test:S => S.deg <= 15 && Math.abs(S.L - 2) < .01},
      {text:"Build a clock: one full swing in 2.0 seconds on Earth", test:S => S.on === "earth" && Math.abs(T(S.L,9.8,S.deg) - 2) < .012},
      {text:"Same length, but swing so wide that orange falls behind", test:S => S.L === .5 && S.deg >= 60 && S.na > S.nb}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, g = G[S.on], f = (y,L) => [y[1], -g/L*Math.sin(y[0])];
      PhysSim.steps(S, dt, .002, s => { S.c += s; [["a",.5,"na"],["b",S.L,"nb"]].forEach(([n,L,c]) => { const y = S[n], k1 = f(y,L), k2 = f([y[0]+k1[0]*s/2,y[1]+k1[1]*s/2],L), k3 = f([y[0]+k2[0]*s/2,y[1]+k2[1]*s/2],L), k4 = f([y[0]+k3[0]*s,y[1]+k3[1]*s],L), z = [0,1].map(i => y[i]+s/6*(k1[i]+2*k2[i]+2*k3[i]+k4[i])); if(y[1] > 0 && z[1] <= 0) S[c]++; S[n] = z; }); });
      const k = (h-60)/2, bob = (px,L,th,color,r) => { const x = px+L*k*Math.sin(th), y = 22+L*k*Math.cos(th); d.line(px,22,x,y,C.muted,2); d.disc(px,22,3,C.ink); d.disc(x,y,r,color); };
      d.rect(0,14,w,6,C.line); bob(w*.24,.5,S.a[0],C.accent,10); bob(w*.62,S.L,S.b[0],C.warn,S.m === 5 ? 16 : 10);
      d.text("0.50 m, 10°, 1 kg",w*.24,h-26,C.accent,"center",11); d.text(S.na+(S.na === 1 ? " swing" : " swings"),w*.24,h-8,C.accent,"center",14,600); d.text(S.nb+(S.nb === 1 ? " swing" : " swings"),w*.62,h-8,C.warn,"center",14,600);
      const Tb = T(S.L,g,S.deg), Ts = 2*Math.PI*Math.sqrt(S.L/g);
      return `One full swing: <b style="color:var(--accent)">${T(.5,g,10).toFixed(2)} s</b> and <b style="color:var(--warn)">${Tb.toFixed(2)} s</b>.<br>${S.deg > 15 ? `The small-swing formula says ${Ts.toFixed(2)} s: a ${S.deg}° swing takes ${((Tb/Ts-1)*100).toFixed(0)}% longer.` : "The formula 2π√(L/g) fits both."}`;
    }
  });
});
