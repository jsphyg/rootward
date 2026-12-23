// A block in a tank. Modes: sink (buoyancy), lump (density). Used on: buoyancy, density.
LW.widget("float", function(el, lw, args){
  const C = PhysSim.C, G = 9.8, FL = {water:["Water",1000,"#3f6f9c"], sea:["Seawater",1030,"#2f6f7c"], mercury:["Mercury",13600,"#8a9096"]};
  if(args.lines[0] === "lump"){
    const MT = {pine:["Pine",.5,"#b98a55"], ice:["Ice",.92,"#bfe0ee"], iron:["Iron",7.9,"#8d8f94"], brass:["Brass",8.5,"#c9a24a"], gold:["Gold",19.3,"#ffcf4a"]};
    return PhysSim(el, args, {
      title: "Weigh a lump, then cut it", animate: false, height: w => w*.62,
      controls: [
        {id:"of", type:"choice", label:"Made of", options:Object.keys(MT).map(k => [k,MT[k][0]]), value:"gold"},
        {id:"V", type:"range", label:"Size", min:.5, max:100, step:.5, log:true, round:v => Math.round(v*2)/2, value:50, fmt:v => v.toFixed(1) + " cm³"}
      ],
      goals: [
        {text:"Halve the lump twice. Does its density change?", test:S => S.V <= 12.5},
        {text:"Make a gold lump and a pine lump with the same mass", test:S => { const m = MT[S.of][1]*S.V; S.seen = S.seen || {}; S.seen[S.of] = S.seen[S.of] || []; S.seen[S.of].push(m); return (S.seen.gold||[]).some(a => (S.seen.pine||[]).some(b => Math.abs(a-b) < .4)); }},
        {text:"Match the ring in the worked example: 9.65 g of gold", test:S => S.of === "gold" && S.V === .5}
      ],
      draw(d,S){
        const {w,h} = d, [n,r,col] = MT[S.of], m = r*S.V, s = Math.cbrt(S.V)*h*.105, y = h*.72, cx = w*.27;
        d.rect(cx-52,y,104,8,"#7f9fb0"); d.rect(cx-40,y+8,80,30,"#2b1f17"); d.text(PhysSim.fmt(m, m < 100 ? 2 : 0)+" g",cx,y+28,C.good,"center",15,600);
        d.rect(cx-s/2,y-s,s,s,col); d.fill([[cx-s/2,y-s],[cx-s/2+s*.25,y-s-s*.18],[cx+s/2+s*.25,y-s-s*.18],[cx+s/2,y-s]],col+"cc"); d.fill([[cx+s/2,y-s],[cx+s/2+s*.25,y-s-s*.18],[cx+s/2+s*.25,y-s*.18],[cx+s/2,y]],col+"99");
        const x = w*.56; d.text("In every 1 cm³:",x,h*.2,C.muted,"left",12); d.rect(x,h*.26,62,62,"#2b1f17"); const R = PhysSim.rand(3), k = Math.round(r*9); for(let i=0;i<k;i++) d.disc(x+4+R()*54,h*.26+4+R()*54,2,col); d.text(r+" g",x+72,h*.26+36,C.ink,"left",18,600); d.text("the same for any size of "+n.toLowerCase(),x,h*.26+82,C.muted,"left",11);
        return `Mass ÷ volume = ${PhysSim.fmt(m,2)} g ÷ ${S.V.toFixed(1)} cm³ = <b>${r} g/cm³</b>.<br>${n} is ${r < 1 ? "less" : "more"} dense than water (1 g/cm³), so it ${r < 1 ? "floats" : "sinks"}, whatever its size.`;
      }
    });
  }
  const V = .5, sub = S => Math.max(0, Math.min(1, S.y)); // y: how many block heights the bottom is below the surface
  PhysSim(el, args, {
    title: "Float it or sink it", animate: true, height: w => w*.8,
    controls: [
      {id:"rho", type:"range", label:"Block's density", min:100, max:3000, step:10, value:300, fmt:v => PhysSim.fmt(v) + " kg/m³"},
      {id:"fl", type:"choice", label:"In", options:Object.keys(FL).map(k => [k,FL[k][0]]), value:"water"},
      {type:"button", label:"Drop it in again", click:(S,api) => { S.y = -.6; S.v = 0; api.play(); }}
    ],
    goals: [
      {text:"Float the worked example's log, 60% under", test:S => S.fl === "water" && S.rho === 600 && Math.abs(S.y-.6) < .02},
      {text:"Make a block hang still in the middle of the water", test:S => S.rho === FL[S.fl][1]},
      {text:"Float a block of aluminium (2700 kg/m³)", test:S => S.rho === 2700 && S.fl === "mercury" && S.y < .5 && S.y > .1}
    ],
    init(S){ S.y = -.6; S.v = 0; },
    draw(d,S,dt){
      const {w,h} = d, [n,rf,col] = FL[S.fl], s = h*.24, top = h*.26, deep = (h-14-top)/s, W = S.rho*V*G;
      PhysSim.steps(S, dt, .002, q => { const f = sub(S), up = rf*V*f*G, m = S.rho*V + (f > 0 ? rf*V*.5*f : 0); S.v += ((W - up)/m*.6 - (f > 0 ? 2.2*Math.max(f,.2)*S.v*Math.min(4,rf/S.rho*.5+1) : 0))*q; S.y += S.v*q; if(S.y > deep){ S.y = deep; S.v = 0; } });
      const f = sub(S), up = rf*V*f*G, floor = S.y >= deep - .001, cx = w*.36, by = top + S.y*s;
      d.rect(10,top,w-20,h-top-8,col+"88"); d.line(10,top,w-10,top,"#cfe6f2",1.5); d.path([[10,top-26],[10,h-8],[w-10,h-8],[w-10,top-26]],C.muted,3);
      d.rect(cx-s/2,by-s,s,s,"#a9824f"); if(f > 0) d.rect(cx-s/2,Math.max(top,by-s),s,Math.min(s,by-top),col+"66");
      const k = 58/(1000*V*G), L = v => Math.min(96, v*k); d.arrow(cx-9,by-s/2,cx-9,by-s/2+L(W),C.warn,4); if(up > 30) d.arrow(cx+9,by-s/2,cx+9,by-s/2-L(up),C.accent,4);
      const x = w*.62; d.text("weight",x,top+30,C.warn,"left",12); d.text(PhysSim.fmt(W)+" N",x,top+46,C.warn,"left",15,600); d.text("push of the "+n.toLowerCase(),x,top+72,C.accent,"left",12); d.text(PhysSim.fmt(up)+" N",x,top+88,C.accent,"left",15,600);
      const calm = Math.abs(S.v) < .06, say = floor ? `<b>It sinks.</b> Even fully under, the push is too small. The bottom holds up the other ${PhysSim.fmt(W-up)} N.` : S.rho === rf && S.y >= 1 ? "<b>Perfectly matched:</b> it hangs wherever it is." : calm && f < 1 ? `<b>It floats with ${(f*100).toFixed(0)}% under</b>, pushing aside exactly its own weight.` : "Bobbing until the two arrows match.";
      return `Push = weight of the ${n.toLowerCase()} pushed aside.<br>${say}`;
    }
  });
});
