// Let an electron fall between two plates. Used on: voltage.
LW.widget("gun", function(el, lw, args){
  const C = PhysSim.C, reset = S => { S.s = 0; S.go = S.end = false; }, vv = S => 5.93e5*Math.sqrt(S.V);
  PhysSim(el, args, {
    title: "Race an electron between plates", animate: true, height: w => w*.72,
    controls: [
      {id:"V", type:"range", label:"Voltage", min:50, max:2000, step:50, value:500, fmt:v => v + " V", change:reset},
      {id:"d", type:"range", label:"Gap between the plates", min:1, max:10, step:1, value:5, fmt:v => v + " cm", change:reset},
      {type:"button", label:"Let one go", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Copy the worked example: 1000 V, about 19 million m/s", test:S => S.end && S.V === 1000},
      {text:"Same voltage, two different gaps. Does the final speed change?", test:S => { if(S.end) (S.seen = S.seen||{})[S.V+"/"+S.d] = S.V; const v = Object.values(S.seen||{}); return new Set(v).size < v.length; }},
      {text:"Double the speed you get from 500 V", test:S => S.V === 2000}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, E = S.V/(S.d/100), k = (w-110)/10, x0 = 30, x1 = x0+S.d*k, y = h*.28; if(S.go){ S.u = (S.u||0); S.c = (S.s ? S.c : 0)+dt; const T = .9*S.d/Math.sqrt(S.V/100)*.8; S.s = Math.min(1,(S.c/T)**2+1e-6); if(S.s >= 1){ S.go = false; S.end = true; } }
      d.rect(x0-8,16,8,h*.44,"#9cc4ff"); d.rect(x1,16,8,h*.44,"#e8826f"); d.text("−",x0-4,h*.44+34,"#9cc4ff","center",18,700); d.text("+",x1+4,h*.44+34,"#e8826f","center",18,700); const n = Math.min(7,1+Math.round(Math.sqrt(E/4000))); for(let i=0;i<n;i++){ const yy = 16+h*.44*(i+.5)/n; d.line(x0+2,yy,x1-4,yy,"#eda25e44",1.5); }
      const x = x0+(x1-x0-6)*S.s, v = Math.sqrt(S.s); d.disc(x+4,y,6,"#9cc4ff"); if(v > .05) d.arrow(x+12,y,x+12+v*Math.sqrt(S.V)*.8,y,C.accent,3); d.line(x0,h*.44+44,x1,h*.44+44,C.muted,1); d.text(S.d+" cm",(x0+x1)/2,h*.44+40,C.muted,"center",11);
      const by = h*.8; d.bar(12,by,w-24,1-S.s,C.warn,"energy still to give",PhysSim.fmt(S.V*(1-S.s))+" eV"); d.bar(12,by+28,w-24,S.s,C.accent,"energy of motion",PhysSim.fmt(S.V*S.s)+" eV");
      return `Field: ${S.V} V ÷ ${S.d} cm = <b>${PhysSim.fmt(E)} V/m</b>. Energy: <b>${S.V} eV</b>, whatever the gap.<br>It arrives at <b>${(vv(S)/1e6).toFixed(1)} million m/s</b>. Only the voltage sets that. (Slowed down to watch.)`;
    }
  });
});
