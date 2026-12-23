// A roller coaster whose energy only changes form. Used on: conservation-of-energy.
LW.widget("coaster", function(el, lw, args){
  const C = PhysSim.C, G = 9.8, reset = S => { S.x = .5; S.v = 0; S.heat = 0; S.go = false; S.end = ""; S.crest = 0; };
  const keys = S => [[0,20],[25,0],[50,S.hill],[72,0],[90,3]];
  const track = (S,x) => { const K = keys(S); let i = 0; while(i < K.length-2 && x > K[i+1][0]) i++; const [a,p] = K[i], [b,q] = K[i+1], u = Math.max(0,Math.min(1,(x-a)/(b-a))); return [p+(q-p)*(1-Math.cos(Math.PI*u))/2, (q-p)*Math.PI/2*Math.sin(Math.PI*u)/(b-a)]; };
  const E0 = S => G*track(S,.5)[0];
  PhysSim(el, args, {
    title: "Build the second hill", animate: true, height: w => w*.86,
    controls: [
      {id:"hill", type:"range", label:"Second hill", min:2, max:26, step:1, value:8, fmt:v => v + " m", change:reset},
      {id:"fr", type:"choice", label:"Friction", options:[[0,"None"],[.35,"Some"]], value:0, change:reset},
      {type:"button", label:"Let it roll", click:(S,api) => { reset(S); S.go = true; S.v = .4; api.play(); }}
    ],
    goals: [
      {text:"Cross a hill of 8 m at 15.3 m/s, as in the worked example", test:S => S.crest > 0 && S.hill === 8 && !S.fr},
      {text:"Find a hill the cart cannot climb", test:S => S.end === "back" && !S.fr},
      {text:"With friction: find a hill lower than 20 m that stops it", test:S => S.end === "back" && S.fr > 0 && S.hill < 20}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d;
      if(S.go) PhysSim.steps(S, dt, .001, s => {
        const [,m] = track(S,S.x), q = Math.sqrt(1+m*m), dir = Math.sign(S.v) || 1; S.v += (-G*m/q - S.fr*dir)*s; const ds = S.v*s; S.x += ds/q; S.heat += S.fr*Math.abs(ds);
        if(!S.crest && S.x >= 50) S.crest = Math.max(.01,S.v);
        if(S.x < 50 && S.x > 20 && S.v < 0 && !S.end) S.end = "back";
        if(S.x >= 90){ S.x = 90; S.go = false; S.end = "over"; return false; } if(S.x <= .5){ S.x = .5; S.v = Math.abs(S.v); }
      });
      const [y,m] = track(S,S.x), gh = h*.62, k = (gh-30)/26, X = x => 6 + x/90*(w-12), Y = v => gh - v*k;
      d.line(0,Y(20),w,Y(20),C.line,1,[4,4]); d.text("starting height, 20 m",w-6,Y(20)-5,C.muted,"right",11);
      const pts = Array.from({length:121},(_,i) => { const x = i*.75; return [X(x),Y(track(S,x)[0])]; }); d.fill([...pts,[X(90),gh+4],[X(0),gh+4]],"#2f2118"); d.path(pts,C.muted,3);
      const cx = X(S.x), cy = Y(y); d.disc(cx,cy-8,8,C.sun); d.disc(cx,cy-8,3,C.sky);
      const PE = G*y, KE = .5*S.v*S.v, tot = E0(S), bw = w-24, by = h*.75, s1 = Math.min(1,PE/tot)*bw, s2 = Math.min(bw-s1,KE/tot*bw);
      d.text("Energy per kilogram",12,by-8,C.muted,"left",11); d.rect(12,by,bw,18,"#7a3a2a"); d.rect(12,by,s1,18,"#9cc4ff"); d.rect(12+s1,by,Math.max(0,s2),18,C.sun); if(!S.heat && s1+s2 < bw) d.rect(12+s1,by,bw-s1,18,S.go || S.end ? C.sun : "#9cc4ff");
      [["height "+PE.toFixed(0)+" J","#9cc4ff"],["motion "+KE.toFixed(0)+" J",C.sun],["heat "+S.heat.toFixed(0)+" J",C.bad]].forEach((t,i) => d.text(t[0],12+i*(bw/3),by+36,t[1],"left",12));
      S.E = PE+KE+S.heat;
      const say = S.end === "back" ? `<b>It rolls back.</b> ${S.hill >= 20 && !S.fr ? "It would need more energy than it started with." : "Friction has turned too much of its energy into heat."}` : S.crest ? `It crossed the second hill at <b>${S.crest.toFixed(1)} m/s</b>.` : S.go ? "Watch the bar: the pieces change, the total does not." : "Will it get over the second hill?";
      return `Height ${y.toFixed(1)} m, speed <b>${Math.abs(S.v).toFixed(1)} m/s</b>.<br>${say}`;
    }
  });
});
