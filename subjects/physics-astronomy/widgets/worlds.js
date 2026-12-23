// Stand and jump on other worlds. Used on: weight.
LW.widget("worlds", function(el, lw, args){
  const C = PhysSim.C, W = {earth:["Earth",9.8,"#3a4a2e","#22384a"], moon:["Moon",1.6,"#6a655b","#0d0a08"], mars:["Mars",3.7,"#8a4a2e","#4a2a1e"], jupiter:["Jupiter's cloud tops",25,"#a07a52","#5a4230"]};
  PhysSim(el, args, {
    title: "Weigh yourself, then jump", animate: true, height: w => w*.86,
    controls: [
      {id:"on", type:"choice", label:"On", options:[["earth","Earth"],["moon","Moon"],["mars","Mars"],["jupiter","Jupiter"]], value:"earth", change:S => { S.c = 0; S.go = false; }},
      {id:"m", type:"range", label:"Your mass", min:20, max:120, step:5, value:60, fmt:v => v + " kg"},
      {type:"button", label:"Jump", click:(S,api) => { S.c = 0; S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Find where a 60 kg person weighs 96 N", test:S => S.m === 60 && S.on === "moon"},
      {text:"Jump on the Moon", test:S => S.on === "moon" && S.go},
      {text:"Weigh as much on Mars as a 45 kg person does on Earth", test:S => S.on === "mars" && S.m === 120}
    ],
    init(S){ S.c = 0; },
    draw(d,S,dt){
      const {w,h} = d, [n,g,gr,sky] = W[S.on], v = 3, T = 2*v/g; if(S.go){ S.c += dt; if(S.c >= T){ S.c = 0; S.go = false; } } const H = v*S.c-.5*g*S.c*S.c, top = v*v/(2*g), y0 = h-34, k = (h-130)/2.9, y = y0-8-H*k, cx = w*.32, z = .8+S.m/300;
      d.rect(0,0,w,h,sky); if(S.on === "moon") d.stars(50,3,0,0,w,h*.8); d.rect(0,y0,w,h-y0,gr); d.rect(cx-30,y0-8,60,8,"#7f9fb0"); for(let m=0;m<=2.5;m+=.5){ d.line(8,y0-8-m*k,14,y0-8-m*k,C.muted,1); d.text(m.toFixed(1)+" m",18,y0-4-m*k,C.muted,"left",10); } d.line(cx-24,y0-8-top*k,cx+60,y0-8-top*k,C.ink,1,[4,4]);
      d.disc(cx,y-60,10,C.ink); d.line(cx,y-50,cx,y-24,C.ink,8*z); d.line(cx,y-24,cx-8,y,C.ink,6*z); d.line(cx,y-24,cx+8,y,C.ink,6*z); d.line(cx-16,y-(S.go ? 62 : 32),cx,y-46,C.ink,5); d.line(cx+16,y-(S.go ? 62 : 32),cx,y-46,C.ink,5); if(!S.go) d.arrow(cx+26,y0-60,cx+26,y0-60+Math.min(62,S.m*g*.035+6),C.warn,4);
      const F = S.m*g; d.text("mass",w*.6,h*.2,C.muted,"left",12); d.text(S.m+" kg",w*.6,h*.2+24,C.accent,"left",22,600); d.text("weight",w*.6,h*.42,C.muted,"left",12); d.text(PhysSim.fmt(F)+" N",w*.6,h*.42+24,C.warn,"left",22,600); d.text(S.go ? "in the air the scale reads 0" : "the scale reads "+PhysSim.fmt(F)+" N",w*.6,h*.42+44,C.muted,"left",11);
      return `W = mg = ${S.m} × ${g} = <b>${PhysSim.fmt(F)} N</b> on ${n === "Moon" ? "the Moon" : n}. Your mass is still ${S.m} kg.<br>The same push off the ground lifts you <b>${top < 1 ? (top*100).toFixed(0)+" cm" : top.toFixed(1)+" m"}</b>.`;
    }
  });
});
