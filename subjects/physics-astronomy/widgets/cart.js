// First law: a kicked puck. Second law: two carts racing. Modes: puck, race. Used on: newtons-first-law, newtons-second-law.
LW.widget("cart", function(el, lw, args){
  const C = PhysSim.C, MU = {carpet:.8, wood:.15, ice:.02, none:0};
  if(args.lines[0] === "puck") return PhysSim(el, args, {
    title: "Kick a puck and wait", animate: true, height: w => w*.72,
    controls: [
      {id:"on", type:"choice", label:"Surface", options:[["carpet","Carpet"],["wood","Wooden floor"],["ice","Ice"],["none","No friction at all"]], value:"wood", change:S => { S.v = 0; S.x = 0; S.log = []; S.c = 0; S.kicked = false; }},
      {type:"button", label:"Kick it", click:(S,api) => { S.v = 2; S.x = 0; S.c = 0; S.log = [[0,2]]; S.kicked = true; api.play(); }}
    ],
    goals: [
      {text:"Find how far it slides on wood", test:S => S.on === "wood" && S.kicked && S.v === 0},
      {text:"Find the surface where it never slows down", test:S => S.on === "none" && S.v === 2 && S.c > 5},
      {text:"Kick it on ice and wait for it to stop", test:S => S.on === "ice" && S.kicked && S.v === 0}
    ],
    init(S){ S.v = 0; S.x = 0; S.log = []; S.c = 0; },
    draw(d,S,dt){
      const {w,h} = d; if(S.kicked && S.v > 0 && S.c < 60){ const a = MU[S.on]*9.8, s = Math.min(dt,a ? S.v/a : dt); S.x += S.v*s-.5*a*s*s; S.v = Math.max(0,S.v-a*s); if(S.v < 1e-9) S.v = 0; S.c += dt; S.log.push([S.c,S.v]); }
      const y = h*.34, k = 46, cam = Math.max(0,S.x*k-w*.5), col = {carpet:"#6b3f3a",wood:"#7a5a3a",ice:"#7fa8bd",none:"#44606e"}[S.on]; d.rect(0,y,w,18,col); for(let m=Math.floor(cam/k);m<(cam+w)/k+1;m++){ const x = 30+m*k-cam; d.line(x,y+18,x,y+24,C.muted,1); d.text(m+(m === 0 ? " m" : ""),x,y+36,C.muted,"center",10); }
      const px = 30+S.x*k-cam; d.rect(px-13,y-10,26,10,"#e9e0c4"); if(S.v > .02) d.arrow(px+16,y-5,px+16+S.v*26,y-5,C.accent,4); if(S.v > 0 && MU[S.on]) d.arrow(px-16,y-5,px-16-Math.max(9,MU[S.on]*55),y-5,C.warn,4);
      const g = d.graph({x:32,y:h*.62,w:w-46,h:h*.26,xr:[0,Math.max(4,S.c)],yr:[0,2.2],xl:"time",yl:"speed (m/s)"}); g.curve(S.log,C.accent,2.5); d.text("2",27,g.Y(2)+4,C.muted,"right",10);
      if(!S.kicked) return "Every kick starts it at 2 m/s. After that, nobody pushes.";
      return S.v === 0 ? `<b>Stopped after ${S.x < 1 ? (S.x*100).toFixed(0)+" cm" : S.x.toFixed(1)+" m"}.</b><br>Friction was the only force along the way, and it did the slowing.` : S.on === "none" ? `Still at <b>2.0 m/s</b> after ${S.x.toFixed(0)} m.<br>No force along the way, so nothing changes. It would go on for ever.` : `${S.v.toFixed(2)} m/s, ${S.x.toFixed(1)} m gone.<br>The orange arrow, friction, is slowing it.`;
    }
  });
  const reset = S => { S.c = 0; S.go = S.end = false; };
  PhysSim(el, args, {
    title: "Race two carts", animate: true, height: w => w*.62,
    controls: [
      {id:"F", type:"range", label:"Push on the orange cart", min:5, max:60, step:5, value:10, fmt:v => v + " N", change:reset},
      {id:"m", type:"range", label:"Mass of the orange cart", min:1, max:12, step:1, value:4, fmt:v => v + " kg", change:reset},
      {type:"button", label:"Go", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Make orange win", test:S => S.end && S.F/S.m > 5},
      {text:"Make a cart twice as heavy as teal finish in a dead heat", test:S => S.end && S.m === 4 && S.F === 20},
      {text:"Give it 2.5 m/s², as in the last row of the table: 8 kg", test:S => S.m === 8 && S.F === 20}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, a = S.F/S.m, L = 10, k = (w-90)/L; if(S.go){ S.c += dt; if(.5*Math.min(a,5)*S.c*S.c >= L || S.c > 7){ S.go = false; S.end = true; } }
      d.line(60+L*k+18,14,60+L*k+18,h-10,C.good,2,[5,4]); d.text("finish",60+L*k+14,22,C.good,"right",11);
      [[5,10,2,C.accent,h*.34],[a,S.F,S.m,C.warn,h*.8]].forEach(([q,F,m,col,y]) => { const x = 60+Math.min(L,.5*q*S.c*S.c)*k, z = 14+m*2; d.line(0,y+8,w,y+8,C.line,2); d.rect(x-z*.6,y-z,z*1.2,z,col); d.disc(x-z*.35,y+3,5,C.ink); d.disc(x+z*.35,y+3,5,C.ink); d.arrow(x-z*.6-6-Math.min(52,F*1.1+8),y-z*.5,x-z*.6-4,y-z*.5,C.ink,4); d.text(`${F} N on ${m} kg: ${PhysSim.fmt(q,1)} m/s²`,12,y+24,col,"left",12); });
      return `Orange: a = ${S.F} ÷ ${S.m} = <b>${PhysSim.fmt(a,2)} m/s²</b>. Teal: 10 ÷ 2 = <b>5 m/s²</b>.<br>${S.end ? (Math.abs(a-5) < .01 ? "<b>Dead heat.</b> Twice the mass needs twice the push." : a > 5 ? "<b>Orange wins.</b>" : "<b>Teal wins.</b>") : "Who gets to the line first?"}`;
    }
  });
});
