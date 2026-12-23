// Push a 20 kg box: static friction matches, then breaks. Used on: friction.
LW.widget("friction", function(el, lw, args){
  const C = PhysSim.C, W = 196, M = 20, MU = {floor:[.25,.2], ice:[.1,.03], concrete:[1,.8]};
  const fr = S => { const [s,k] = MU[S.on], slide = Math.abs(S.v) > 0; return slide ? k*W : Math.min(S.push, s*W); };
  PhysSim(el, args, {
    title: "Push the 20 kg box", animate: true, height: w => w*.8,
    controls: [
      {id:"push", type:"range", label:"Your push", min:0, max:100, step:1, value:0, fmt:v => v + " N"},
      {id:"on", type:"choice", label:"Floor", options:[["floor","Smooth floor"],["ice","Steel on ice"],["concrete","Rubber on concrete"]], value:"floor", change:S => { S.v = 0; S.pts = []; }}
    ],
    goals: [
      {text:"Smooth floor: push as hard as you can without moving it", test:S => S.on === "floor" && S.v === 0 && S.push >= 46 && S.push <= 49},
      {text:"Get it sliding, then keep it sliding with less than 49 N", test:S => S.on === "floor" && S.v > .2 && S.push < 48 && S.push >= 40},
      {text:"Find a floor where 100 N cannot move it", test:S => S.push === 100 && S.on === "concrete"}
    ],
    init(S){ S.v = 0; S.x = 0; S.pts = []; },
    draw(d,S,dt){
      const {w,h} = d, [ms,mk] = MU[S.on];
      PhysSim.steps(S, dt, .002, s => { if(S.v === 0){ if(S.push > ms*W + .01) S.v = 1e-6; } if(S.v > 0){ S.v += (S.push - mk*W)/M*s; if(S.v <= 0) S.v = 0; if(S.v > 6) S.v = 6; S.x += S.v*s; } });
      const f = fr(S), y = h*.36, cx = w*.5, k = .9;
      if(dt){ S.pts.push([S.push, f]); if(S.pts.length > 500) S.pts.shift(); }
      d.rect(0,y,w,6,S.on === "ice" ? "#9cc4ff66" : C.line); for(let i=0;i<14;i++){ const p = ((i*34 - S.x*60) % 476 + 476) % 476 - 10; d.line(p,y+8,p-7,y+15,C.line,2); }
      d.rect(cx-26,y-46,52,46,"#8a6a45"); d.text("20 kg",cx,y-19,C.ink,"center",12);
      if(S.push > 1){ d.arrow(cx-28-S.push*k-4,y-28,cx-29,y-28,C.accent,4); } d.text("push "+S.push+" N",6,y-54,C.accent,"left",12);
      if(f > 1) d.arrow(cx+28+f*k+4 > w-4 ? w-4 : cx+28+f*k+4,y-10,cx+29,y-10,C.warn,4); d.text("friction "+f.toFixed(0)+" N",w-6,y-54,C.warn,"right",12);
      const g = d.graph({x:34,y:h*.56,w:w-48,h:h*.34,xr:[0,100],yr:[0,100],xl:"push (N)",yl:"friction (N)"}); g.curve(x => x, C.line, 1, [3,4]); [50,100].forEach(v => { d.text(v,29,g.Y(v)+4,C.muted,"right",10); });
      g.clip(() => S.pts.forEach(p => d.disc(g.X(p[0]),g.Y(p[1]),1.6,"#eda25e88"))); d.disc(g.X(S.push),g.Y(f),5,C.warn);
      const lead = S.v === 0 ? `<b>Not moving.</b> Friction matches your push: ${f.toFixed(0)} N.` : `<b>Sliding at ${S.v.toFixed(1)} m/s.</b> Friction is stuck at ${f.toFixed(0)} N.`;
      return `${lead}<br>It breaks free above ${(ms*W).toFixed(0)} N. ${S.v > 0 ? "Net force: " + PhysSim.fmt(S.push - f, 0) + " N." : ""}`;
    }
  });
});
