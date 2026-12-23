// A jiggled charge sends out linked E and B waves. Used on: em-waves.
LW.widget("light-wave", function(el, lw, args){
  const C = PhysSim.C, N = 200;
  PhysSim(el, args, {
    title: "Shake a charge, send out light", animate: true, height: w => w*.74,
    controls: [
      {id:"on", type:"choice", label:"The charge", options:[[1,"Keeps jiggling"],[0,"Is held still"]], value:1},
      {id:"f", type:"range", label:"How fast it jiggles", min:.5, max:2, step:.1, value:1, fmt:v => "× " + v.toFixed(1)},
      {id:"see", type:"choice", label:"Show", options:[["both","Both fields"],["E","Electric only"],["B","Magnetic only"]], value:"both"}
    ],
    goals: [
      {text:"Hold the charge still. What happens to the wave already sent?", test:S => S.on === 0 && S.still > 1.5},
      {text:"Jiggle twice as fast. What happens to the wavelength?", test:S => S.f === 2},
      {text:"Spot the direction each field points in", test:S => S.see !== "both"}
    ],
    init(S){ S.q = Array(N).fill(0); S.ph = 0; S.acc = 0; S.still = 0; S.amp = 1; for(let i=0;i<N;i++){ S.ph += .012*6.283*.55*2; S.q.unshift(Math.sin(S.ph)); S.q.pop(); } },
    draw(d,S,dt){
      const {w,h} = d; S.acc += dt; S.still = S.on ? 0 : S.still+dt; while(S.acc > .012){ S.acc -= .012; S.ph += S.on ? .012*6.283*.55*S.f*2 : 0; S.amp += ((S.on ? 1 : 0)-S.amp)*.12; S.q.unshift(Math.sin(S.ph)*S.amp); S.q.pop(); }
      const x0 = 34, y0 = h*.47, L = w-54, A = h*.27, P = i => x0+L*i/N, bx = .62, by = .42; d.arrow(x0,y0,w-8,y0,C.line,2); d.text("travels this way at c",w-10,h-10,C.muted,"right",11);
      const E = i => [P(i),y0-S.q[i]*A], B = i => [P(i)-S.q[i]*A*bx*.6,y0+S.q[i]*A*by*1.1]; const idx = Array.from({length:N},(_,i) => i);
      if(S.see !== "E"){ for(let i=5;i<N;i+=5){ const b = B(i); d.line(P(i),y0,b[0],b[1],"#eda25e88",1.5); } d.path(idx.map(B),C.warn,2.5); } if(S.see !== "B"){ for(let i=5;i<N;i+=5) d.line(P(i),y0,P(i),E(i)[1],"#86c9bd88",1.5); d.path(idx.map(E),C.accent,2.5); }
      d.line(x0,y0-A,x0,y0+A,C.line,1,[3,4]); d.disc(x0,y0-S.q[0]*A,8,"#9cc4ff"); d.text("−",x0,y0-S.q[0]*A+4,C.sky,"center",13,700); d.text("electric field",14,18,S.see === "B" ? C.line : C.accent,"left",12); d.text("magnetic field",w-14,18,S.see === "E" ? C.line : C.warn,"right",12);
      return S.on ? `Wave speed: always 300 million m/s. Wavelength: <b>${(1/S.f).toFixed(2)}</b> of what it was at × 1.<br>Teal goes up and down. Orange goes in and out of the page. Both cross zero together.` : `The charge has stopped, so no new wave starts.<br>But the part already sent <b>keeps going on its own</b>. It no longer needs the charge.`;
    }
  });
});
