// Two lamps, in series or in parallel. Used on: circuits.
LW.widget("circuit", function(el, lw, args){
  const C = PhysSim.C, V = 12;
  const solve = S => { const {R1,R2} = S; if(S.wire === "s"){ const I = S.in2 ? V/(R1+R2) : 0; return {I, i1:I, i2:I, v1:I*R1, v2:S.in2 ? I*R2 : 0, R:R1+R2}; } const i1 = V/R1, i2 = S.in2 ? V/R2 : 0; return {I:i1+i2, i1, i2, v1:V, v2:S.in2 ? V : 0, R:S.in2 ? R1*R2/(R1+R2) : R1}; };
  PhysSim(el, args, {
    title: "Wire up two lamps", animate: true, height: w => w*.72,
    controls: [
      {id:"wire", type:"choice", label:"Wiring", options:[["s","Series"],["p","Parallel"]], value:"s"},
      {id:"in2", type:"choice", label:"Lamp 2", options:[[true,"Screwed in"],[false,"Taken out"]], value:true},
      {id:"R1", type:"range", label:"Lamp 1 resistance", min:2, max:12, step:1, value:6, fmt:v => v + " Ω"},
      {id:"R2", type:"range", label:"Lamp 2 resistance", min:2, max:12, step:1, value:6, fmt:v => v + " Ω"}
    ],
    goals: [
      {text:"Take out one lamp and watch both go dark", test:S => S.wire === "s" && !S.in2},
      {text:"Take out one lamp and keep the other lit", test:S => S.wire === "p" && !S.in2},
      {text:"Parallel: make the total resistance 2 Ω, as in the worked example", test:S => S.wire === "p" && S.in2 && Math.abs(solve(S).R - 2) < .01 && S.R1 !== S.R2},
      {text:"Series: make lamp 2 the brighter one", test:S => S.wire === "s" && S.in2 && S.R2 > S.R1}
    ],
    init(S){ S.flow = {}; },
    draw(d,S,dt){
      const {w,h} = d, q = solve(S), L = 40, R = w-40, T = 34, B = h-34, mid = w*.42, wire = C.muted;
      const loops = S.wire === "s" ? [[[L,B],[L,T],[R,T],[R,B],[L,B]]] : [[[L,B],[L,T],[mid,T],[mid,B],[L,B]],[[L,B],[L,T],[R,T],[R,B],[L,B]]], amps = S.wire === "s" ? [q.I] : [q.i1,q.i2];
      loops.forEach(p => d.path(p,wire,2.5));
      loops.forEach((p,n) => { const seg = p.slice(1).map((b,i) => Math.hypot(b[0]-p[i][0],b[1]-p[i][1])), len = seg.reduce((a,b) => a+b), k = n+S.wire; S.flow[k] = ((S.flow[k]||0) + amps[n]*dt*22) % 22; if(!amps[n]) return; for(let s=S.flow[k];s<len;s+=22){ let i = 0, r = s; while(r > seg[i]){ r -= seg[i]; i++; } const u = r/seg[i]; d.disc(p[i][0]+(p[i+1][0]-p[i][0])*u,p[i][1]+(p[i+1][1]-p[i][1])*u,2.8,C.sun); } });
      const cy = (T+B)/2; d.rect(L-16,cy-22,32,44,C.sky); d.line(L-14,cy-8,L+14,cy-8,C.ink,3); d.line(L-7,cy+6,L+7,cy+6,C.ink,6); d.line(L,T+4,L,cy-8,wire,2.5); d.line(L,cy+6,L,B,wire,2.5); d.text("12 V",L+18,cy+4,C.ink,"left",12); d.text("+",L-20,cy-12,C.ink,"center",12);
      const lamp = (x,y,p,n,i,v,inn) => { const b = Math.sqrt(p/72); if(inn && p > .01) d.glow(x,y,18+48*b,"#ffd36bdd"); d.disc(x,y,16,C.sky); d.ring(x,y,16,inn ? C.ink : C.line,2,inn ? [] : [3,4]); if(inn){ d.line(x-10,y-10,x+10,y+10,p > .01 ? C.sun : C.muted,2); d.line(x+10,y-10,x-10,y+10,p > .01 ? C.sun : C.muted,2); } const s = [`lamp ${n}`, `${v.toFixed(1)} V  ${i.toFixed(1)} A`, `${p.toFixed(0)} W`]; return s; };
      const side = (x,y,s) => s.forEach((t,i) => d.text(t,x,y+i*15,i ? C.muted : C.ink,"left",11));
      if(S.wire === "s"){ side(w*.42+22,T+20,lamp(w*.42,T,q.i1*q.v1,1,q.i1,q.v1,true)); const s = lamp(R,cy,q.i2*q.v2,2,q.i2,q.v2,S.in2); s.forEach((t,i) => d.text(t,R-22,cy-11+i*15,i ? C.muted : C.ink,"right",11)); }
      else { side(mid+21,cy-11,lamp(mid,cy,q.i1*q.v1,1,q.i1,q.v1,true)); const s = lamp(R,cy,q.i2*q.v2,2,q.i2,q.v2,S.in2); s.forEach((t,i) => d.text(t,R-21,cy+32+i*15,i ? C.muted : C.ink,"center",11)); }
      return `From the battery: <b>${q.I.toFixed(1)} A</b>. ${q.I ? `Total resistance: <b>${q.R.toFixed(1)} Ω</b>.` : "The loop is broken."}<br>${!S.in2 ? (S.wire === "s" ? "One path, so one gap stops everything." : "Lamp 1 still has its own path and the full 12 V.") : S.wire === "s" ? "One path: same current in both, and they share the 12 V." : "Two paths: each lamp gets the full 12 V, and the currents add."}`;
    }
  });
});
