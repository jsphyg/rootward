// An equation as a pair of scales: 3 bags + 5 marbles against 20 marbles. Used on: rearranging-formulas.
LW.widget("balance", function(el, lw, args){
  const C = PhysSim.C, X = 5, n1 = v => Math.abs(v-Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(2), start = S => { S.b = 3; S.l = 5; S.r = 20; S.steps = []; };
  const act = (S,name,f) => { ["L","R"].forEach(s => { if(S.side === "both" || S.side === s) f(s); }); S.steps.push(name + (S.side === "both" ? "" : S.side === "L" ? " (left only)" : " (right only)")); };
  const same = S => Math.abs(S.b*X+S.l-S.r) < 1e-9;
  PhysSim(el, args, {
    title: "Keep the scales level", animate: true, height: w => w*.66,
    controls: [
      {id:"side", type:"choice", label:"Do it to", options:[["both","Both sides"],["L","Left only"],["R","Right only"]], value:"both"},
      {type:"button", label:"Take away 5", click:S => act(S,"− 5",s => { if(s === "L"){ if(S.l >= 5) S.l -= 5; } else if(S.r >= 5) S.r -= 5; })},
      {type:"button", label:"Share by 3, keep one part", click:S => act(S,"÷ 3",s => { if(s === "L"){ S.b /= 3; S.l /= 3; } else S.r /= 3; })},
      {type:"button", label:"Start again", click:start}
    ],
    goals: [
      {text:"Get one bag alone on the left, with the scales level", test:S => Math.abs(S.b-1) < 1e-9 && S.l === 0 && same(S)},
      {text:"Do something to one side only and see what happens", test:S => !same(S)}
    ],
    init(S){ start(S); S.tilt = 0; },
    draw(d,S,dt){
      const {w,h} = d, diff = S.r-(S.b*X+S.l), to = Math.max(-.2,Math.min(.2,diff*.02)); S.tilt += (to-S.tilt)*Math.min(1,dt*4); if(!dt && !S.on) S.on = 1;
      const cx = w/2, cy = h*.4, L = w*.29, c = Math.cos(S.tilt), s = Math.sin(S.tilt), pan = g => [cx+g*L*c, cy+g*L*s]; d.line(cx,cy,cx,h-14,"#6a5136",6); d.line(cx-34,h-12,cx+34,h-12,"#6a5136",6); const a = pan(-1), b = pan(1); d.path([a,b],"#a9824f",6); d.disc(cx,cy,6,C.ink);
      const plate = (p,draw) => { const y = p[1]+h*.36; d.line(p[0],p[1],p[0]-46,y,C.line,1.5); d.line(p[0],p[1],p[0]+46,y,C.line,1.5); d.line(p[0]-62,y,p[0]+62,y,C.muted,4); draw(p[0],y-2); };
      const marbles = (x,y,n) => { const k = Math.floor(n+1e-9); for(let i=0;i<k;i++) d.disc(x-24+(i%5)*12,y-6-Math.floor(i/5)*12,5,C.sun); if(n-k > .01) d.disc(x-24+(k%5)*12,y-6-Math.floor(k/5)*12,5*(n-k),C.sun); };
      plate(a,(x,y) => { const k = Math.ceil(S.b-1e-9); for(let i=0;i<k;i++){ const q = Math.min(1,S.b-i), X0 = x-48+i*17; d.rect(X0,y-22*q,14,22*q,"#8a6a45"); d.text("x",X0+7,y-7,C.ink,"center",12,600); } marbles(x+30,y,S.l); }); plate(b,(x,y) => marbles(x,y,S.r));
      const left = [S.b > 1e-9 ? (Math.abs(S.b-1) < 1e-9 ? "x" : n1(S.b)+"x") : "", S.l > 1e-9 ? n1(S.l) : ""].filter(Boolean).join(" + ") || "0"; d.text(left+(same(S) ? "  =  " : diff > 0 ? "  <  " : "  >  ")+n1(S.r),cx,24,same(S) ? C.ink : C.warn,"center",19,600);
      const done = Math.abs(S.b-1) < 1e-9 && S.l === 0 && same(S); return `${same(S) ? "<b>Level:</b> both sides are still equal." : "<b>It tips.</b> The two sides are no longer equal, so it is not the same puzzle."}<br>${done ? "<b>One bag holds 5 marbles: x = 5.</b>" : S.steps.length ? "So far: " + S.steps.slice(-4).join(", then ") + "." : "Each bag hides the same number of marbles."}`;
    }
  });
});
