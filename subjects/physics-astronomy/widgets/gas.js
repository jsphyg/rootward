// Zooming particles. Modes: touch (two boxes share energy), piston (squeeze and heat a gas). Used on: temperature, ideal-gas-law.
LW.widget("gas", function(el, lw, args){
  const C = PhysSim.C, SP = T => 95*Math.sqrt(T/300), hue = T => { const u = Math.max(0,Math.min(1,(T-100)/800)); return `rgb(${Math.round(110+145*u)},${Math.round(170-60*Math.abs(u-.4))},${Math.round(255-200*u)})`; };
  const gauss = r => Math.sqrt(-2*Math.log(1-r()*.9999))*Math.cos(2*Math.PI*r());
  const fill = (n,T,r) => { const p = Array.from({length:n},() => [r(),r(),gauss(r),gauss(r)]); const m = p.reduce((a,q) => a+q[2]*q[2]+q[3]*q[3],0)/n, k = SP(T)/Math.sqrt(m); p.forEach(q => { q[2] *= k; q[3] *= k; }); return p; };
  const temp = p => 300*p.reduce((a,q) => a+q[2]*q[2]+q[3]*q[3],0)/p.length/(95*95);
  const heat = (p,T) => { const k = Math.sqrt(T/temp(p)); p.forEach(q => { q[2] *= k; q[3] *= k; }); };
  if(args.lines[0] === "touch"){
    const build = S => { const r = PhysSim.rand(S.seed = (S.seed||4)+1); S.a = fill(80,S.Ta,r); S.b = fill(S.nb,S.Tb,r); S.on = 0; S.same = false; S.sa = S.Ta; S.sb = S.Tb; };
    return PhysSim(el, args, {
      title: "Let hot touch cold", animate: true, height: w => w*.72,
      controls: [
        {id:"Ta", type:"range", label:"Left box", min:100, max:900, step:10, value:800, fmt:v => v + " K", change:S => build(S)},
        {id:"Tb", type:"range", label:"Right box", min:100, max:900, step:10, value:200, fmt:v => v + " K", change:S => build(S)},
        {id:"nb", type:"choice", label:"Particles on the right", options:[[80,"80, like the left"],[240,"240"]], value:80, change:S => build(S)},
        {type:"button", label:"Let them touch", click:(S,api) => { S.on = 1; api.play(); }}, {type:"button", label:"Start again", click:S => build(S)}
      ],
      goals: [
        {text:"Watch both boxes settle at one temperature", test:S => S.on && Math.abs(S.Ta-S.Tb) >= 200 && S.same},
        {text:"Set up a cooler box that holds more energy in total than the hotter one", test:S => !S.on && S.Tb < S.Ta - 90 && S.nb*S.Tb > 80*S.Ta},
        {text:"Now let them touch. Which way does the heat go?", test:S => S.on && S.nb === 240 && S.same}
      ],
      init: build,
      draw(d,S,dt){
        const {w,h} = d, bw = w/2-12, bh = h*.66, y0 = 10, R = PhysSim.rand;
        const move = p => p.forEach(q => { q[0] += q[2]*dt/bw; q[1] += q[3]*dt/bh; if(q[1] < 0){ q[1] = -q[1]; q[3] = Math.abs(q[3]); } if(q[1] > 1){ q[1] = 2-q[1]; q[3] = -Math.abs(q[3]); }
          if(q[0] < 0){ q[0] = -q[0]; q[2] = Math.abs(q[2]); } if(q[0] > 1){ q[0] = 2-q[0]; q[2] = -Math.abs(q[2]); } });
        // Touching: random pairs, one from each side, swap their sideways speeds, as if they had knocked through the wall. Total energy is kept exactly.
        const turn = q => { const v = Math.hypot(q[2],q[3]), a = Math.random()*2*Math.PI; q[2] = v*Math.cos(a); q[3] = v*Math.sin(a); };
        if(S.on) for(S.due = (S.due||0)+dt*(30+S.nb*.6); S.due > 1; S.due--){ const q = S.a[Math.floor(Math.random()*S.a.length)], o = S.b[Math.floor(Math.random()*S.b.length)]; [q[2],o[2]] = [o[2],q[2]]; turn(q); turn(o); }
        if(dt){ move(S.a); move(S.b); const m = Math.min(1,dt*(S.same ? .35 : .9)); S.sa += (temp(S.a)-S.sa)*m; S.sb += (temp(S.b)-S.sb)*m; }
        if(S.on && Math.abs(S.sa-S.sb) < 40) S.same = true;
        S.E = temp(S.a)*S.a.length + temp(S.b)*S.b.length;
        d.rect(8,y0,bw,bh,"#241811"); d.rect(w-8-bw,y0,bw,bh,"#241811"); d.rect(w/2-4,y0,8,bh,S.on ? "#d08a4a" : C.sky); if(!S.on) d.line(w/2,y0,w/2,y0+bh,C.line,2,[4,4]);
        const T1 = hue(S.sa), T2 = hue(S.sb); S.a.forEach(q => d.disc(8+4+q[0]*(bw-8),y0+4+q[1]*(bh-8),2.8,T1)); S.b.forEach(q => d.disc(w-8-bw+4+q[0]*(bw-8),y0+4+q[1]*(bh-8),2.8,T2));
        const y = y0+bh+18, ea = S.sa*80, eb = S.sb*S.nb, m = Math.max(ea,eb,72000); d.text(S.sa.toFixed(0)+" K",8,y+4,T1,"left",18,600); d.text(S.sb.toFixed(0)+" K",w-8,y+4,T2,"right",18,600);
        d.rect(8,y+14,bw*ea/m,8,T1); d.rect(w-8-bw,y+14,bw*eb/m,8,T2); d.text("bars: total energy",w/2,h-4,C.muted,"center",11);
        const gap = S.sa-S.sb; return `${!S.on ? "Kept apart, each stays at its own temperature." : S.same ? "<b>Same temperature:</b> no more heat flows, give or take the jitter." : `Heat is flowing from <b>${gap > 0 ? "left to right" : "right to left"}</b>, hot to cold.`}<br>Average energy sets the temperature. The bars show the totals.`;
      }
    });
  }
  const PR = S => S.n*8.31*S.T/S.V; // n in mol, V in litres: kPa
  PhysSim(el, args, {
    title: "Squeeze it, heat it", animate: true, height: w => w*.8,
    controls: [
      {id:"V", type:"range", label:"Volume", min:10, max:40, step:.5, value:25, fmt:v => v.toFixed(1) + " litres"},
      {id:"T", type:"range", label:"Temperature", min:150, max:900, step:10, value:300, fmt:v => v + " K", change:S => heat(S.p,S.T)},
      {id:"n", type:"choice", label:"Amount of gas", options:[[.5,"½ mole"],[1,"1 mole"],[2,"2 moles"]], value:1, change:S => { S.p = fill(S.n*50,S.T,PhysSim.rand(9)); }}
    ],
    goals: [
      {text:"Halve the volume at 300 K. What happens to the pressure?", test:S => S.V === 12.5 && S.T === 300 && S.n === 1},
      {text:"Double the kelvin temperature at 25 litres", test:S => S.T === 600 && S.V === 25 && S.n === 1},
      {text:"Heat it to 450 K or more, but keep the pressure at 100 kPa", test:S => S.T >= 450 && Math.abs(PR(S)-99.7) < 3.5}
    ],
    init(S){ S.p = fill(50,300,PhysSim.rand(9)); S.push = 99.7; S.hits = []; },
    draw(d,S,dt){
      const {w,h} = d, bw = w*.56, full = h-20, bh = full*S.V/40, x0 = 10, y0 = h-10-bh, kick = [];
      if(dt) S.p.forEach(q => { q[0] += q[2]*dt/bw; q[1] += q[3]*dt/bh; if(q[0] < 0){ q[0] = -q[0]; q[2] = Math.abs(q[2]); S.imp = (S.imp||0)+2*Math.abs(q[2])/bh; } if(q[0] > 1){ q[0] = 2-q[0]; q[2] = -Math.abs(q[2]); S.imp = (S.imp||0)+2*Math.abs(q[2])/bh; } if(q[1] < 0){ q[1] = -q[1]; q[3] = Math.abs(q[3]); S.imp = (S.imp||0)+2*Math.abs(q[3])/bw; kick.push(q[0]); } if(q[1] > 1){ q[1] = 2-q[1]; q[3] = -Math.abs(q[3]); S.imp = (S.imp||0)+2*Math.abs(q[3])/bw; } });
      // Pushes on all four walls, averaged, turned into kPa with one fixed scale: 1 mole at 300 K in 25 litres is 99.7 kPa.
      if(dt){ const cal = 99.7*(bw*full*25/40)/(50*95*95/2)/4; S.push += ((S.imp||0)/dt*cal - S.push)*Math.min(1,dt*1.2); S.imp = 0; }
      const col = hue(S.T); d.path([[x0,8],[x0,h-10],[x0+bw,h-10],[x0+bw,8]],C.muted,3); d.rect(x0+2,y0-10,bw-4,10,"#7f9fb0"); d.rect(x0+bw/2-4,0,8,Math.max(0,y0-10),"#7f9fb0"); kick.forEach(q => d.disc(x0+q*bw,y0,5,C.sun));
      S.p.forEach(q => d.disc(x0+4+q[0]*(bw-8),y0+4+q[1]*(bh-8),3.2,col));
      const gx = w*.81, gy = h*.36, r = Math.min(w*.15,54), P = PR(S), ang = v => Math.PI*(.75+1.5*Math.min(1,v/600)); d.ring(gx,gy,r,C.line,6); d.ctx.strokeStyle = C.warn; d.ctx.lineWidth = 6; d.ctx.beginPath(); d.ctx.arc(gx,gy,r,Math.PI*.75,ang(P)); d.ctx.stroke(); const a = ang(S.push); d.line(gx,gy,gx+Math.cos(a)*(r-8),gy+Math.sin(a)*(r-8),C.ink,3); d.disc(gx,gy,4,C.ink);
      d.text(PhysSim.fmt(P)+" kPa",gx,gy+r+20,C.warn,"center",16,600); d.text("needle: the hits",gx,gy+r+38,C.muted,"center",11); d.text("orange: PV = nRT",gx,gy+r+53,C.warn,"center",11);
      return `P = nRT/V = ${S.n} × 8.31 × ${S.T} ÷ ${S.V.toFixed(1)} = <b>${PhysSim.fmt(P)} kPa</b>.<br>${P > 250 ? "The walls are hit hard and often." : P < 60 ? "Few or gentle hits: low pressure." : "Every hit on a wall is a tiny push."}`;
    }
  });
});
