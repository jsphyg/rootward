// Send power down a long line. Used on: electric-power.
LW.widget("grid", function(el, lw, args){
  const C = PhysSim.C, R = 10, solve = S => { const I = S.P*1000/S.V, loss = I*I*R; return [I,loss,S.P*1000]; };
  PhysSim(el, args, {
    title: "Send power to a town", animate: true, height: w => w*.72,
    controls: [
      {id:"V", type:"range", label:"Voltage the line leaves at", min:1000, max:100000, log:true, round:v => Number(v.toPrecision(2)), value:2000, fmt:v => (v/1000) + " kV"},
      {id:"P", type:"range", label:"Power put into the line", min:50, max:200, step:10, value:100, fmt:v => v + " kW"}
    ],
    goals: [
      {text:"Waste less than 1% of the power", test:S => { const [,l,p] = solve(S); return l/p < .01; }},
      {text:"Lose half or more on the way", test:S => { const [,l,p] = solve(S); return l/p >= .5 && l/p < 1; }},
      {text:"Find a voltage too low to deliver anything", test:S => { const [,l,p] = solve(S); return l >= p; }}
    ],
    draw(d,S){
      const {w,h} = d, [I,l,p] = solve(S), f = l/p, ok = f < 1, got = ok ? 1-f : 0, y = h*.42; d.line(0,y+20,w,y+20,C.line,2); d.rect(10,y-16,38,36,"#6a5136"); d.rect(16,y-36,8,20,"#6a5136"); d.text("power station",10,y+36,C.muted,"left",11); [.34,.54,.74].forEach(q => { const x = w*q; d.path([[x-9,y+20],[x,y-44],[x+9,y+20]],C.muted,2); d.line(x-13,y-32,x+13,y-32,C.muted,2); }); const heat = Math.min(1,f*2.2), col = `rgb(${140+110*heat|0},${130-60*heat|0},${120-80*heat|0})`; const pts = [[48,y-20],[w*.34,y-32],[w*.54,y-32],[w*.74,y-32],[w-58,y-20]]; if(ok) d.path(pts,`rgba(237,120,70,${heat*.45})`,10); d.path(pts,ok ? col : C.line,3);
      for(let i=0;i<4;i++){ const x = w-60+(i%2)*26, yy = y-6-Math.floor(i/2)*24+4; d.rect(x,yy,20,20,"#4a3526"); if(got > .02) d.glow(x+10,yy+10,14*got,"#f0cf6a"); d.rect(x+6,yy+6,8,8,got > .02 ? `rgba(240,207,106,${.25+.75*got})` : "#2b1f17"); } d.text("town",w-34,y+36,C.muted,"center",11);
      const by = h*.72; d.bar(12,by,w-24,got,C.good,"reaches the town",(got*S.P).toFixed(got*S.P < 10 ? 1 : 0)+" kW"); d.bar(12,by+34,w-24,Math.min(1,f),C.bad,"lost as heat in the wire",ok ? PhysSim.sig(l/1000,2)+" kW" : "all of it");
      return `Current: ${S.P} kW ÷ ${S.V/1000} kV = <b>${PhysSim.fmt(I,1)} A</b>. Loss: I²R = ${PhysSim.fmt(I,1)}² × 10 Ω = <b>${PhysSim.sig(l/1000,3)} kW</b>.<br>${ok ? `<b>${f*100 < 1 ? (f*100).toFixed(2) : (f*100).toFixed(0)}% lost.</b> Ten times the voltage cuts the loss a hundred times.` : "The line would need more power than the station has. <b>It cannot work at this voltage.</b>"}`;
    }
  });
});
