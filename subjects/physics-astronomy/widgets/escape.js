// Throw a ball straight up out of a planet's gravity well. Used on: escape-velocity.
LW.widget("escape", function(el, lw, args){
  const C = PhysSim.C, W = {moon:["the Moon",4.90,1.737], mars:["Mars",42.8,3.39], earth:["the Earth",398,6.37], jupiter:["Jupiter",126700,69.9]}, reset = S => { S.r = 1; S.go = false; S.end = ""; };
  const esc = S => Math.sqrt(2*W[S.on][1]/W[S.on][2]);
  PhysSim(el, args, {
    title: "Climb out of the well", animate: true, height: w => w*.84,
    controls: [
      {id:"on", type:"choice", label:"Start on", options:Object.keys(W).map(k => [k,W[k][0].replace("the ","")]), value:"earth", change:reset},
      {id:"v", type:"range", label:"Launch speed", min:1, max:62, step:.1, log:true, round:v => Math.round(v*10)/10, value:7, fmt:v => v.toFixed(1) + " km/s", change:reset},
      {type:"button", label:"Launch straight up", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Earth: throw it 25,000 km up, and see it still fall back", test:S => S.on === "earth" && S.end === "back" && S.v >= 9.9 && S.v <= 10.1},
      {text:"Escape the Earth with less than 0.2 km/s to spare", test:S => S.on === "earth" && S.end === "gone" && S.v < 11.4},
      {text:"Escape the Moon at a speed that would fail on Mars", test:S => S.on === "moon" && S.end === "gone" && S.v < 5}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, [name,GM,R] = W[S.on], ve = esc(S), u = S.v*S.v/(ve*ve), rmax = u < 1 ? 1/(1-u) : 1e9; // energies in units of GMm/R, distances in R
      if(S.go){ const sp = Math.sqrt(Math.max(0,u - 1 + 1/S.r)), dir = S.end === "fall" ? -1 : 1; S.r += dir*Math.max(sp,.02)*dt*1.5*Math.max(1,S.r*.6); if(S.r >= rmax){ S.r = rmax; S.end = "fall"; } if(S.r > 10.4){ if(u >= 1){ S.go = false; S.end = "gone"; } } if(S.r <= 1){ S.r = 1; if(S.end === "fall"){ S.go = false; S.end = "back"; } } }
      const g = d.graph({x:16,y:30,w:w-28,h:h*.72,xr:[1,10],yr:[-1.05,.35],xl:"distance from the centre (in planet radii)",yl:"",low:true}); [1,2,4,6,8,10].forEach(v => d.text(v,g.X(v),g.Y(-1.05)+13,C.muted,v === 10 ? "right" : "center",10));
      const E = u - 1, top = Math.min(E,.33); g.clip(() => d.fill([...Array.from({length:91},(_,i) => { const r = 1+i*.1; return [g.X(r),g.Y(-1/r)]; }),[g.X(10),g.Y(-1.05)],[g.X(1),g.Y(-1.05)]],"#35261b")); g.curve(r => -1/r, "#9cc4ff", 3);
      d.line(g.X(1),g.Y(0),g.X(10),g.Y(0),C.muted,1,[2,4]); d.text("energy needed to be free",g.X(10),g.Y(0)-6,C.muted,"right",11);
      d.line(g.X(1),g.Y(top),g.X(Math.min(10,rmax)),g.Y(top),u >= 1 ? C.good : C.sun,2,[6,4]); rmax < 4.5 ? d.text("your ball's total energy",g.X(rmax)+12,g.Y(top)+24,C.sun,"left",11) : d.text("your ball's total energy",g.X(4),g.Y(top)+(u >= 1 ? -6 : 14),u >= 1 ? C.good : C.sun,"left",11);
      const r = Math.min(S.r,10), bx = g.X(r), by = g.Y(-1/r); d.line(bx,by,bx,g.Y(top),C.warn,4); d.text("motion",bx+8,(by+g.Y(top))/2+4,C.warn,"left",11); d.disc(bx,by-6,7,C.ink);
      const high = (rmax-1)*R*1000;
      if(S.end === "gone") return `<b>Escaped ${name}.</b> The motion energy shrinks but never runs out.<br>Escape speed here: ${ve.toFixed(1)} km/s.`;
      if(S.end === "back") return `<b>It fell back</b>, after rising ${PhysSim.fmt(Number(high.toPrecision(3)))} km.<br>Its energy line met the curve, so its motion energy ran out there.`;
      return `Launch energy is <b>${PhysSim.fmt(u*100, u < .1 ? 1 : 0)}%</b> of what it takes to leave ${name}.<br>${S.go ? (S.end === "fall" ? "Out of motion energy: falling back." : "Climbing and slowing.") : u < 1 ? `It should rise ${PhysSim.fmt(Number(high.toPrecision(3)))} km.` : "Enough to get away."}`;
    }
  });
});
