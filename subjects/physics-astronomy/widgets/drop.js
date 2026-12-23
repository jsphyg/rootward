// Hammer and feather, with or without air; and a ball thrown straight up. Modes: feather, throw. Used on: free-fall.
LW.widget("drop", function(el, lw, args){
  const C = PhysSim.C, mode = args.lines[0];
  if(mode === "throw") return PhysSim(el, args, {
    title: "Throw a ball straight up", animate: true, height: w => w*.95,
    controls: [
      {id:"u", type:"range", label:"Throwing speed", min:2, max:18, step:.1, value:10, fmt:v => v.toFixed(1) + " m/s", change:(S,api) => { S.c = 0; S.done = false; S.go = false; }},
      {type:"button", label:"Throw", click:(S,api) => { S.c = 0; S.done = false; S.go = true; S.thrown = S.u; api.play(); }}
    ],
    goals: [
      {text:"Make it come back after exactly 3 seconds", test:S => S.done && Math.abs(2*S.u/9.8 - 3) < .03},
      {text:"Reach a height of 5 m, give or take 10 cm", test:S => S.done && Math.abs(S.u*S.u/19.6 - 5) < .1}
    ],
    init(S){ S.c = 0; },
    draw(d,S,dt){
      const {w,h} = d, T = 2*S.u/9.8;
      if(S.go){ S.c += dt*.7; if(S.c >= T){ S.c = T; S.go = false; S.done = true; } }
      const y0 = h-22, k = (h-50)/17, y = v => y0 - v*k, H = S.u*S.c - 4.9*S.c*S.c, v = S.u - 9.8*S.c, cx = w*.5, top = S.u*S.u/19.6;
      d.line(0,y0+8,w,y0+8,C.line,3); for(let m=0;m<=16;m+=2){ d.line(34,y(m),40,y(m),C.muted,1); d.text(m, 30, y(m)+4, C.muted, "right", 10); } d.text("m",30,14,C.muted,"right",10);
      d.line(44,y(top),w-10,y(top),C.line,1,[4,4]); d.text("top: " + top.toFixed(1) + " m", w-12, y(top)-5, C.muted, "right", 11);
      d.disc(cx,y(H),8,C.sun);
      if(Math.abs(v) > .4) d.arrow(cx-22,y(H),cx-22,y(H)-v*5,C.accent,3); d.arrow(cx+22,y(H)-14,cx+22,y(H)+30,C.warn,3);
      d.text("velocity",cx-30,y(H)+4,C.accent,"right",11); d.text("acceleration",cx+30,y(H)+12,C.warn,"left",11);
      const where = !S.go && !S.done ? "In the hand." : S.done ? "Back in the hand, at the speed it left." : Math.abs(v) < .5 ? "<b>At the top: velocity about 0.</b>" : v > 0 ? "Going up and slowing." : "Coming down and speeding up.";
      return `t = <b>${S.c.toFixed(2)} s</b>, height ${H.toFixed(1)} m, velocity <b>${PhysSim.fmt(v,1)} m/s</b>.<br>${where} Acceleration: −9.8 m/s² the whole time.`;
    }
  });
  const V = {hammer:60, feather:1.5}; // falling speeds where air balances weight on Earth, m/s
  PhysSim(el, args, {
    title: "Drop a hammer and a feather", animate: true, height: w => w*.9,
    controls: [
      {id:"where", type:"choice", label:"Where", options:[["air","Earth, with air"],["vac","Earth, air pumped out"],["moon","The Moon"]], value:"air", change:S => reset(S)},
      {type:"button", label:"Let go", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Make the feather lose badly", test:S => S.end && S.where === "air"},
      {text:"Make them land together on Earth", test:S => S.end && S.where === "vac"},
      {text:"Repeat David Scott's 1971 test", test:S => S.end && S.where === "moon"}
    ],
    init: S => reset(S),
    draw(d,S,dt){
      const {w,h} = d, g = S.where === "moon" ? 1.6 : 9.8, air = S.where === "air";
      if(S.go){ PhysSim.steps(S, dt, .001, s => { S.c += s; ["hammer","feather"].forEach(n => { const o = S[n]; if(o.t) return; const a = g*(1 - (air ? o.v*o.v/(V[n]*V[n]) : 0)); o.y += o.v*s + a*s*s/2; o.v += a*s; if(o.y >= 10){ o.y = 10; o.t = S.c; } }); if(S.hammer.t && S.feather.t){ S.go = false; S.end = true; return false; } }); }
      const top = 34, k = (h-top-24)/10, y = v => top + v*k; d.stars(S.where === "moon" ? 50 : 0, 8, 0, 0, w, h);
      d.rect(0,y(10)+10,w,40,S.where === "moon" ? "#5a554c" : "#3a4a2e"); for(let m=0;m<=10;m+=2){ d.line(w-34,y(m),w-28,y(m),C.muted,1); d.text(10-m+" m", w-4, y(m)+4, C.muted, "right", 10); }
      const hx = w*.32, fx = w*.6, hy = y(S.hammer.y), fy = y(S.feather.y);
      d.rect(hx-3,hy-24,6,26,"#a9824f"); d.rect(hx-13,hy-1,26,10,"#aab4b8");
      d.path([[fx-9,fy+8],[fx+8,fy-14]],C.ink,2); d.fill([[fx-5,fy+3],[fx+2,fy-14],[fx+12,fy-20],[fx+9,fy-8],[fx,fy+4]],"#e9e0c4cc");
      const f = o => o.t ? "landed at " + o.t.toFixed(2) + " s" : o.v.toFixed(1) + " m/s"; d.text("hammer: "+f(S.hammer), hx, 14, C.ink, "center", 12); d.text("feather: "+f(S.feather), fx+8, 28, C.ink, "center", 12);
      if(!S.end) return S.go ? `t = <b>${S.c.toFixed(2)} s</b>.` : "Both are held 10 m up. Which lands first?";
      return Math.abs(S.hammer.t - S.feather.t) < .02 ? `<b>They land together</b>, after ${S.hammer.t.toFixed(2)} s.<br>With no air, only gravity acts, and mass does not matter.` : `<b>The hammer wins</b>: ${S.hammer.t.toFixed(2)} s against ${S.feather.t.toFixed(2)} s.<br>The air holds the light, wide feather back.`;
    }
  });
  function reset(S){ S.c = 0; S.go = S.end = false; S.hammer = {y:0,v:0,t:0}; S.feather = {y:0,v:0,t:0}; }
});
