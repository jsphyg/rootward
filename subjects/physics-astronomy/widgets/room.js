// A closed room: gravity or a rocket? Used on: general-relativity.
LW.widget("room", function(el, lw, args){
  const C = PhysSim.C, K = {earth:["resting on Earth",9.8], rocket:["a rocket speeding up at 9.8 m/s²",9.8], fall:["a lift falling freely",0], drift:["drifting in deep space",0]};
  const reset = S => { S.c = 0; S.go = false; };
  PhysSim(el, args, {
    title: "Which room are you in?", animate: true, height: w => w*.86,
    controls: [
      {id:"where", type:"choice", label:"The room is", options:[["earth","On Earth"],["rocket","In a rocket"],["fall","Falling"],["drift","Drifting in space"]], value:"earth", change:reset},
      {id:"see", type:"choice", label:"Watch from", options:[["in","Inside, no windows"],["out","Outside"]], value:"in", change:reset},
      {type:"button", label:"Let go of the ball", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Drop the ball inside on Earth, then inside the rocket. Any difference?", test:S => S.a && S.a.has("earth") && S.a.has("rocket")},
      {text:"Watch the rocket from outside. What moves, the ball or the floor?", test:S => S.where === "rocket" && S.see === "out" && S.go && S.c > .3},
      {text:"Find two rooms where the ball just floats", test:S => S.a && S.a.has("fall") && S.a.has("drift")}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, g = K[S.where][1], H = 1.5, T = g ? Math.sqrt(2*H/g) : 9; if(S.go) S.c += dt*.5; if(S.go && S.c > .4 && S.see === "in") (S.a = S.a||new Set()).add(S.where); const t = Math.min(S.c,T), drop = .5*g*t*t, out = S.see === "out", RW = w*.5, RH = h*.5, k = (RH-34)/1.7; let oy = 0, by = drop; // drop measured inside the room
      if(out && S.go){ if(S.where === "rocket"){ oy = -drop*k; } if(S.where === "fall") oy = Math.min(h*.3,.5*9.8*S.c*S.c*k*.35); }
      const x0 = w*.25, y0 = (out ? (S.where === "rocket" ? h*.4 : S.where === "fall" ? h*.08 : h*.2) : h*.2)+oy, ground = S.where === "earth" || S.where === "fall"; if(out){ d.rect(0,0,w,h,ground ? "#22384a" : "#0d0a08"); if(!ground) d.stars(60,5,0,0,w,h); else d.rect(0,h-24,w,24,"#3a4a2e"); }
      d.rect(x0,y0,RW,RH,"#4a3526"); d.path([[x0,y0],[x0+RW,y0],[x0+RW,y0+RH],[x0,y0+RH],[x0,y0]],C.muted,4); if(out && S.where === "earth") d.rect(x0,y0+RH,RW,h-24-y0-RH,"#6a5136"); if(out && S.where === "rocket"){ d.fill([[x0,y0],[x0+RW/2,y0-46],[x0+RW,y0]],"#8d9296"); d.fill([[x0+RW*.3,y0+RH],[x0+RW*.7,y0+RH],[x0+RW*.5,y0+RH+34+Math.sin(S.t*30)*6]],C.warn); }
      const fl = y0+RH-4, float = g ? 0 : 16, px = x0+RW*.3, py = fl-float; d.disc(px,py-62,9,C.ink); d.line(px,py-53,px,py-24,C.ink,8); d.line(px,py-24,px-7,py,C.ink,6); d.line(px,py-24,px+7,py,C.ink,6); d.line(px,py-46,px+22,py-52+(S.go ? 8 : 0),C.ink,5); d.rect(px-20,fl,40,5,"#7f9fb0"); d.disc(x0+RW*.62,fl-8-H*k+by*k,8,C.sun); if(out && S.go && S.where === "rocket") d.line(x0+RW*.62-40,fl-8-H*k+by*k,x0+RW*.62+40,fl-8-H*k+by*k,"#f0cf6a55",1,[3,4]);
      d.text(out ? "the scale reads "+(g ? "686 N" : "0 N") : "no windows",out ? 10 : w/2,out ? 18 : h*.86,C.muted,out ? "left" : "center",12); if(!out) d.text("scale: "+(g ? "686 N" : "0 N"),w/2,h*.94,C.accent,"center",14,600);
      const a = out ? {earth:"The ball falls to a floor that stays put.", rocket:"The ball stays put. <b>The floor rushes up to meet it.</b>", fall:"Room, person and ball all fall together, so nothing presses on anything.", drift:"Nothing pushes anything, so nothing moves."}[S.where] : g ? (S.c >= T ? "It hit the floor after <b>0.55 s</b>. Earth or rocket? From in here, <b>you cannot tell</b>." : "A 70 kg person feels normal weight. Drop the ball.") : (S.go ? "The ball floats beside you. Falling or drifting? From in here, <b>you cannot tell</b>." : "You feel no weight at all. Let go of the ball."); return `The room is ${K[S.where][0]}.<br>${a}`;
    }
  });
});
