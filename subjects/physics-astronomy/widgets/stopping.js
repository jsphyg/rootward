// Brake for the traffic light; the area under the line is the distance. Used on: constant-acceleration.
LW.widget("stopping", function(el, lw, args){
  const C = PhysSim.C, reset = S => { S.c = 0; S.go = false; S.end = false; }, T = S => S.a < 0 ? S.u/-S.a : 6, at = (S,t) => S.u*t+.5*S.a*t*t;
  PhysSim(el, args, {
    title: "Stop at the light", animate: true, height: w => w*.86,
    controls: [
      {id:"u", type:"range", label:"Starting speed u", min:0, max:25, step:1, value:20, fmt:v => v + " m/s", change:reset},
      {id:"a", type:"range", label:"Acceleration a", min:-8, max:4, step:.5, value:-4, fmt:v => PhysSim.fmt(v,1) + " m/s²", change:reset},
      {type:"button", label:"Drive", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Stop within 1 m of the light, 40 m away", test:S => S.end && S.a < 0 && Math.abs(at(S,T(S))-40) <= 1},
      {text:"Do it again from a different speed", test:S => { if(S.end && S.a < 0 && Math.abs(at(S,T(S))-40) <= 1) (S.won = S.won||new Set()).add(S.u); return S.won && S.won.size > 1; }},
      {text:"Copy the worked example: start at 4 m/s, a = 2, pass 21 m after 3 s", test:S => S.u === 4 && S.a === 2 && S.c >= 3}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, tm = T(S); if(S.go){ S.c += dt; if(S.c >= Math.min(tm,6.25)){ S.c = Math.min(tm,6.25); S.go = false; S.end = true; } }
      const t = S.c, v = Math.max(0,S.u+S.a*t), s = at(S,t), y = h*.24, k = (w-50)/75, X = m => 26+m*k; d.rect(0,y,w,12,"#2b1f17"); for(let m=0;m<=70;m+=10) d.text(m,X(m),y+26,C.muted,"center",10); d.text("m",X(75),y+26,C.muted,"center",10);
      d.line(X(40),y,X(40),y-38,C.muted,3); d.rect(X(40)-5,y-56,10,20,"#2b1f17"); d.disc(X(40),y-50,3.5,C.bad); const cx = Math.min(X(s),w+30); d.rect(cx-24,y-11,24,8,"#7f9fb0"); d.rect(cx-19,y-17,13,7,"#7f9fb0"); d.disc(cx-18,y-2,3.5,C.ink); d.disc(cx-6,y-2,3.5,C.ink);
      const g = {x:34,y:h*.46,w:w-48,h:h*.42,xr:[0,6.25],yr:[0,Math.max(25,S.u+Math.max(0,S.a)*6.25)],xl:"time (s)",yl:"velocity (m/s): shaded area = distance"}, G = d.graph(g); const Yv = G.Y;
      if(t > 0){ const low = Math.min(S.u,v); d.fill([[G.X(0),Yv(0)],[G.X(0),Yv(low)],[G.X(t),Yv(low)],[G.X(t),Yv(0)]],"#86c9bd55"); d.fill([[G.X(0),Yv(low)],[G.X(0),Yv(S.u)],[G.X(t),Yv(v)],[G.X(t),Yv(low)]],"#eda25e77"); } G.curve([[0,S.u],[Math.min(tm,6.25),Math.max(0,S.u+S.a*Math.min(tm,6.25))]],C.line,2,[4,4]); if(t) G.curve([[0,S.u],[t,v]],C.accent,3); [0,Math.round(g.yr[1])].forEach(q => d.text(q,29,Yv(q)+4,C.muted,"right",10)); [2,4].forEach(q => d.text(q,G.X(q),Yv(0)+13,C.muted,"center",10));
      if(!t) return "The light is 40 m away. Choose a speed and how hard to brake.<br>Prediction: v² = u² + 2as can tell you before you drive.";
      const lead = `t = ${t.toFixed(1)} s, v = ${v.toFixed(1)} m/s, distance <b>${s.toFixed(1)} m</b>.`; return `${lead}<br>${S.end && S.a < 0 ? (Math.abs(s-40) <= 1 ? "<b>Perfect stop.</b>" : s > 40 ? `<b>Through the red light</b> by ${(s-40).toFixed(0)} m.` : `<b>Too short</b> by ${(40-s).toFixed(0)} m.`) : S.a > 0 ? "Teal: distance at the starting speed. Orange: the extra from speeding up." : S.a < 0 ? "The line slopes down, so each second adds less distance." : "No acceleration: just a rectangle."}`;
    }
  });
});
