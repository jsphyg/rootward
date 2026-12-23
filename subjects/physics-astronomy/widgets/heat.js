// Heat a kilogram of ice until it is steam. Used on: specific-heat.
LW.widget("heat", function(el, lw, args){
  const C = PhysSim.C, A = 42, B = A+334, D = B+420, E = D+2260; // kJ for 1 kg from −20 °C: warm ice, melt, warm water, boil
  const Tq = q => q < A ? -20+q/2.1 : q < B ? 0 : q < D ? (q-B)/4.2 : 100;
  PhysSim(el, args, {
    title: "Boil a block of ice", animate: true, height: w => w*.94,
    controls: [
      {id:"P", type:"choice", label:"Heater", options:[[0,"Off"],[2,"2 kW kettle"],[8,"8 kW"]], value:0, change:(S,api) => api.play()},
      {type:"button", label:"Start again with ice", click:(S,api) => { S.q = 0; S.clock = 0; api.set("P",0); }}
    ],
    goals: [
      {text:"Get the thermometer stuck at 0 °C with the heater on", test:S => S.P > 0 && S.q > A+40 && S.q < B},
      {text:"Warm all the water to 100 °C", test:S => S.q >= D},
      {text:"Turn every drop to steam", test:S => S.q >= E}
    ],
    init(S){ S.q = 0; S.clock = 0; },
    draw(d,S,dt){
      const {w,h} = d, was = S.q; if(S.P && S.q < E){ S.q = Math.min(E, S.q + S.P*dt*45); S.clock += (S.q-was)/S.P; }
      const q = S.q, T = Tq(q), melted = Math.max(0,Math.min(1,(q-A)/334)), gone = Math.max(0,Math.min(1,(q-D)/2260)), R = PhysSim.rand(5);
      const bx = 14, bw = w*.42, by = 16, bh = h*.42, liq = bh*.62*(1-gone); d.path([[bx,by],[bx,by+bh],[bx+bw,by+bh],[bx+bw,by]],C.muted,3); if(S.P) for(let i=0;i<6;i++) d.glow(bx+bw*(i+.5)/6,by+bh+10,9+3*Math.sin(S.t*9+i*2),"#ff9a4acc");
      const nx = 8, ny = 6, sx = bw/(nx+1), sy = bh*.62/(ny+.5), jig = 1+Math.max(0,(T+20)/28); // particles: a lattice that loosens, then escapes
      for(let i=0;i<nx*ny;i++){ const cx = i%nx, cy = Math.floor(i/nx), r1 = R(), r2 = R(), r3 = R(); let x = bx+sx*(cx+1)+Math.sin(S.t*11+r1*9)*jig*.7, y = by+bh-sy*(cy+.6)+Math.cos(S.t*12+r2*9)*jig*.7, col = "#bfe0ee";
        if(r3 < melted){ x = bx+8+(bw-16)*(.5+.5*Math.sin(S.t*(.5+r1*.5)+r2*20)); y = by+bh-7-(liq-8)*(.5+.5*Math.sin(S.t*(.6+r2*.5)+r1*17)); col = "#6fb0dd"; } if(r1 < gone){ x = bx+8+(bw-16)*(.5+.5*Math.sin(S.t*(1.5+r2)+r3*20)); y = by+2+(bh-10)*(.5+.5*Math.sin(S.t*(1.7+r3)+r2*17)); col = "#f4e7b8"; }
        d.disc(x,y,3.6,col); }
      const tx = w*.56; d.text(PhysSim.fmt(T)+" °C",tx,48,T <= 0 ? "#9cc4ff" : C.warn,"left",28,600); d.text(q < A ? "ice warming" : q < B ? "melting: "+(melted*100).toFixed(0)+"% done" : q < D ? "water warming" : q < E ? "boiling: "+(gone*100).toFixed(0)+"% gone" : "all steam",tx,72,C.ink,"left",13); d.text(PhysSim.fmt(q)+" kJ in",tx,94,C.muted,"left",12); d.text(S.clock > 0 ? (S.clock/60).toFixed(1)+" minutes of heating" : "1 kg of ice",tx,112,C.muted,"left",12);
      const g = d.graph({x:34,y:h*.62,w:w-46,h:h*.28,xr:[0,E],yr:[-20,110],xl:"energy put in (kJ)",yl:"temperature (°C)"}); [0,100].forEach(v => d.text(v,28,g.Y(v)+4,C.muted,"right",10));
      const pts = [0,A,B,D,E].map(v => [v,Tq(v)]); g.curve(pts,C.line,2); g.curve([...pts.filter(p => p[0] < q),[q,T]],C.warn,3); d.disc(g.X(q),g.Y(T),5,C.sun);
      const flat = (q >= A && q < B) || (q >= D && q < E); return q >= E ? `<b>All steam.</b> Boiling it away took 2260 of the ${PhysSim.fmt(E)} kJ.` : flat ? `<b>The heat is going in, but the temperature is stuck.</b><br>It is all spent on ${q < B ? "loosening the solid" : "pulling the particles apart"}.` : S.P ? "The heat is making the particles jiggle faster, so the temperature climbs." : "Turn on the heater. The clock runs fast.";
    }
  });
});
