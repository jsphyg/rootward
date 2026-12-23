// Steer a boat across a moving river, seen from the bank or from the water. Used on: relative-motion.
LW.widget("river", function(el, lw, args){
  const C = PhysSim.C, W = 60, D = 180/Math.PI, reset = S => { S.p = [0,0]; S.c = 0; S.go = S.end = false; };
  PhysSim(el, args, {
    title: "Cross the river", animate: true, height: w => w*.86,
    controls: [
      {id:"cur", type:"range", label:"Current", min:0, max:4, step:.5, value:3, fmt:v => v.toFixed(1) + " m/s →", change:reset},
      {id:"b", type:"range", label:"Boat's speed through the water", min:3, max:6, step:.5, value:4, fmt:v => v.toFixed(1) + " m/s", change:reset},
      {id:"aim", type:"range", label:"Aim upstream by", min:0, max:60, step:1, value:0, fmt:v => v + "°", change:reset},
      {id:"view", type:"choice", label:"Watch from", options:[["bank","The bank"],["raft","A raft drifting along"]], value:"bank"},
      {type:"button", label:"Set off", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Copy the worked example: 15 s across, 45 m downstream", test:S => S.end && S.b === 4 && S.cur === 3 && S.aim === 0},
      {text:"Land straight across from where you started, in a current", test:S => S.end && S.cur > 0 && Math.abs(S.p[0]) < 1.5},
      {text:"Watch a crossing from the raft. What path do you see?", test:S => S.go && S.view === "raft" && S.c > 3}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, vx = S.cur-S.b*Math.sin(S.aim/D), vy = S.b*Math.cos(S.aim/D); if(S.go){ const s = Math.min(dt*3,(W-S.p[1])/vy); S.c += s; S.p[0] += vx*s; S.p[1] += vy*s; if(S.p[1] >= W-1e-6){ S.go = false; S.end = true; } }
      const top = 26, bot = h-26, k = (bot-top)/W, off = S.view === "raft" ? S.cur*S.c : 0, x0 = w*.26, X = p => [x0+(p[0]-off)*k, bot-p[1]*k]; d.rect(0,0,w,top,"#3a4a2e"); d.rect(0,top,w,bot-top,"#2c4f66"); d.rect(0,bot,w,h-bot,"#3a4a2e");
      const drift = S.view === "raft" ? 0 : S.t*S.cur*k; for(let i=0;i<22;i++){ const y = top+10+(i*37%(bot-top-16)), x = ((i*71+drift)%(w+40)+w+40)%(w+40)-20; d.line(x,y,x+12,y,"#7fb0c855",2); } for(let i=-6;i<16;i++){ const p = X([i*20+10,W]), q = X([i*20+10,0]); d.disc(p[0],12,5,"#5f7f4a"); d.disc(q[0],h-10,5,"#5f7f4a"); }
      const s = X([0,0]), e = X([0,W]); d.disc(s[0],s[1],5,C.ink); d.text("start",s[0],h-4,C.ink,"center",11); d.line(e[0]-8,e[1],e[0]+8,e[1],C.good,4); d.text("straight across",e[0],16,C.ink,"center",11);
      const b = X(S.p), from = S.view === "raft" ? [x0,bot] : s; if(S.c) d.path([S.view === "raft" ? [x0,bot] : from,b],C.sun,2,[5,4]); if(S.view === "raft") { d.rect(x0+42,h*.5,20,8,"#a9824f"); d.text("raft",x0+52,h*.5-5,C.ink,"center",11); }
      const a = S.aim/D; d.fill([[b[0]-14*Math.sin(a),b[1]-14*Math.cos(a)],[b[0]+6*Math.cos(a)+6*Math.sin(a),b[1]-6*Math.sin(a)+6*Math.cos(a)],[b[0]-6*Math.cos(a)+6*Math.sin(a),b[1]+6*Math.sin(a)+6*Math.cos(a)]],"#e9e0c4");
      if(!S.end){ d.arrow(b[0],b[1],b[0]-S.b*9*Math.sin(a),b[1]-S.b*9*Math.cos(a),C.accent,3); if(S.view === "bank"){ if(S.cur) d.arrow(b[0],b[1],b[0]+S.cur*9,b[1],C.warn,3); d.arrow(b[0],b[1],b[0]+vx*9,b[1]-vy*9,C.ink,3); } }
      return `Across: <b>${vy.toFixed(1)} m/s</b>. Downstream: ${S.cur.toFixed(1)} − ${(S.b*Math.sin(a)).toFixed(1)} = <b>${PhysSim.fmt(Math.abs(vx) < .05 ? 0 : vx,1)} m/s</b>.<br>${S.end ? `Across in <b>${S.c.toFixed(1)} s</b>, landing <b>${Math.abs(S.p[0]) < 1.5 ? "straight across" : Math.abs(S.p[0]).toFixed(0)+" m "+(S.p[0] > 0 ? "downstream" : "upstream")}</b>.` : S.view === "raft" ? "From the raft, the boat just goes where it points." : "Teal: boat through water. Orange: the water. White: what the bank sees."}`;
    }
  });
});
