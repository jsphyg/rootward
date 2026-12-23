// Close off the three ways heat escapes. Used on: heat-transfer.
LW.widget("flask", function(el, lw, args){
  const C = PhysSim.C, rate = S => { // watts per degree of difference, rounded, invented but realistic in size
    const top = S.lid === "open" ? .55 : .035, wall = S.wall === "metal" ? .30 : S.wall === "gap" ? .14 : .004, rad = (S.shine === "yes" ? .1 : 1)*(S.wall === "metal" ? .16 : .11); return [wall,top,rad]; };
  const reset = S => { S.T = 90; S.c = 0; S.go = false; S.pts = [[0,90]]; };
  PhysSim(el, args, {
    title: "Keep the tea hot for hours", animate: true, height: w => w*.86,
    controls: [
      {id:"wall", type:"choice", label:"Wall (blocks conduction)", options:[["metal","One metal wall"],["gap","Two walls, air between"],["vac","Two walls, nothing between"]], value:"metal", change:reset},
      {id:"lid", type:"choice", label:"Top (blocks convection)", options:[["open","Open"],["lid","Lid on"]], value:"open", change:reset},
      {id:"shine", type:"choice", label:"Surface (blocks radiation)", options:[["no","Dull"],["yes","Mirror silver"]], value:"no", change:reset},
      {type:"button", label:"Wait 6 hours", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Keep it above 60 °C for 6 hours", test:S => S.c >= 6 && S.T > 60},
      {text:"Find out what happens with a vacuum but no lid", test:S => S.c >= 6 && S.wall === "vac" && S.lid === "open"}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, r = rate(S), sum = r[0]+r[1]+r[2], tau = .5*4186/sum/3600; if(S.go){ S.c = Math.min(6,S.c+dt*1.5); S.T = 20+70*Math.exp(-S.c/tau); S.pts.push([S.c,S.T]); if(S.c >= 6) S.go = false; } const cx = w*.27, y0 = 44, H = h*.44, W = 62, hot = (S.T-20)/70, tea = `rgb(${120+90*hot|0},${70+20*hot|0},${50})`; d.rect(cx-W/2,y0+10,W,H-10,tea); if(S.wall === "metal") d.path([[cx-W/2,y0],[cx-W/2,y0+H],[cx+W/2,y0+H],[cx+W/2,y0]],S.shine === "yes" ? "#dfe6ea" : "#8d9296",5); else { const g = 12; d.path([[cx-W/2,y0],[cx-W/2,y0+H],[cx+W/2,y0+H],[cx+W/2,y0]],S.shine === "yes" ? "#dfe6ea" : "#8d9296",3); d.path([[cx-W/2-g,y0],[cx-W/2-g,y0+H+g],[cx+W/2+g,y0+H+g],[cx+W/2+g,y0]],S.shine === "yes" ? "#dfe6ea" : "#8d9296",3); d.text(S.wall === "vac" ? "empty" : "air",cx,y0+H+g+14,C.muted,"center",10); } if(S.lid === "lid") d.rect(cx-W/2-6,y0-10,W+12,12,"#a9824f");
      const L = v => v*hot*150; if(L(r[1]) > 2) d.arrow(cx,y0-2,cx,y0-6-Math.min(34,L(r[1])),C.warn,5); if(L(r[0]) > 1) d.arrow(cx-W/2-16,y0+H*.55,cx-W/2-20-Math.min(40,L(r[0])),y0+H*.55,C.accent,5); if(L(r[2]) > 1){ const x0 = cx+W/2+16, n = 20+Math.min(30,L(r[2])*1.2); d.path(Array.from({length:21},(_,i) => [x0+n*i/20,y0+H*.55+Math.sin(i*1.3-S.t*4)*4]),C.sun,3); }
      const x = w*.57, y = 40, bw = w*.4, mx = .55; [["conduction (wall)",r[0],C.accent],["convection (top)",r[1],C.warn],["radiation (glow)",r[2],C.sun]].forEach(([t,v,c],i) => d.bar(x,y+i*34,bw,v/mx,c,t,(v*(S.T-20)).toFixed(1)+" W")); const g = d.graph({x:38,y:h*.7,w:w-52,h:h*.19,xr:[0,6],yr:[20,95],xl:"hours",yl:"°C"}); g.curve(S.pts,C.accent,2.5); d.line(g.X(0),g.Y(60),g.X(6),g.Y(60),C.line,1,[3,3]); d.text("60",33,g.Y(60)+4,C.muted,"right",10); d.text("20",33,g.Y(20)+4,C.muted,"right",10); [2,4,6].forEach(q => q < 6 && d.text(q,g.X(q),g.Y(20)+13,C.muted,"center",10));
      const worst = ["the wall","the open top","the glow"][r.indexOf(Math.max(...r))]; return `After ${S.c.toFixed(1)} hours: <b>${S.T.toFixed(0)} °C</b>, losing ${(sum*(S.T-20)).toFixed(0)} W now.<br>Most heat is leaving by <b>${r.indexOf(Math.max(...r)) === 1 && S.lid === "lid" ? "the lid" : worst}</b>. The sizes are rough, typical values.`;
    }
  });
});
