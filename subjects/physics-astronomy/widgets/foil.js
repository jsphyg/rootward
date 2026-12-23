// Rutherford's gold foil. Used on: nuclear-physics.
LW.widget("foil", function(el, lw, args){
  const C = PhysSim.C, reset = S => { S.n = 0; S.back = 0; S.bend = 0; S.live = []; S.old = []; S.tick = 0; };
  PhysSim(el, args, {
    title: "Fire particles at one gold atom", animate: true, height: w => w*.8,
    controls: [
      {id:"model", type:"choice", label:"The atom's plus charge is", options:[["dot","In a tiny nucleus"],["pud","Spread through the atom"]], value:"dot", change:reset},
      {id:"aim", type:"range", label:"Aim, distance from the middle", min:-1, max:1, step:.01, value:.4, fmt:v => v === 0 ? "dead centre" : Math.abs(v).toFixed(2)},
      {type:"button", label:"Fire one", click:(S,api) => { shoot(S,S.aim); api.play(); }},
      {type:"button", label:"Fire 50 at random", click:(S,api) => { S.queue = 50; api.play(); }}
    ],
    goals: [
      {text:"Make one bounce back the way it came", test:S => S.back > 0},
      {text:"Fire at random and see how many go nearly straight through", test:S => S.model === "dot" && S.n >= 50},
      {text:"Try to get a bounce when the charge is spread out", test:S => S.model === "pud" && S.n >= 50}
    ],
    init(S){ reset(S); S.queue = 0; S.r = PhysSim.rand(12); },
    draw(d,S,dt){
      const {w,h} = d, cx = w*.5, cy = h*.5, R = Math.min(w,h)*.46; S.tick += dt; if(S.queue && S.tick > .05){ S.tick = 0; S.queue--; shoot(S,S.r()*2-1); }
      S.live.forEach(p => PhysSim.steps(p,dt,.002,s => { const r2 = p.x*p.x+p.y*p.y, r = Math.sqrt(r2)+1e-6, f = S.model === "dot" ? .02/Math.max(r2,1e-5) : r < 1 ? .02*r : .02/r2; p.vx += f*p.x/r*s; p.vy += f*p.y/r*s; p.x += p.vx*s; p.y += p.vy*s; })); S.live.forEach(p => { p.tr.push([p.x,p.y]); if(Math.abs(p.x) > 1.12 && p.x*p.vx > 0 || Math.abs(p.y) > 1.15 && p.y*p.vy > 0){ p.done = 1; S.n++; const a = Math.abs(Math.atan2(p.vy,p.vx))*180/Math.PI; p.a = a; if(a > 90) S.back++; else if(a > 10) S.bend++; S.old.push(p); if(S.old.length > 60) S.old.shift(); S.last = a; } }); S.live = S.live.filter(p => !p.done);
      const X = q => [cx+q[0]*R,cy-q[1]*R]; if(S.model === "pud") d.disc(cx,cy,R*.98,"#6b3f2e"); d.ring(cx,cy,R*.98,C.line,1.5,[4,5]); S.old.forEach(p => d.path(p.tr.map(X),p.a > 90 ? C.bad : p.a > 10 ? C.warn : "#86c9bd66",p.a > 10 ? 2 : 1.2)); S.live.forEach(p => { d.path(p.tr.map(X),C.accent,2); const q = X([p.x,p.y]); d.disc(q[0],q[1],4,C.sun); }); if(S.model === "dot"){ d.disc(cx,cy,5,"#e8826f"); d.text("nucleus, drawn far too big",10,18,C.muted,"left",11); } else d.text("spread-out plus charge",10,18,C.muted,"left",11); if(!S.live.length){ d.arrow(6,cy-S.aim*R,38,cy-S.aim*R,C.sun,3); }
      return S.n ? `Fired ${S.n}: <b style="color:var(--accent)">${S.n-S.bend-S.back} nearly straight</b>, <b style="color:var(--warn)">${S.bend} bent</b>, <b style="color:#e8826f">${S.back} bounced back</b>.<br>${S.model === "pud" ? "Spread-out charge is too weak anywhere to turn one round." : "Only a tiny, heavy, charged middle can throw one back. In a real atom it is far smaller, so bounces are about 1 in 8000."}` : "Aim near the middle, or far from it. What do you expect?";
    }
  });
  function shoot(S,y){ S.live.push({x:-1.1,y,vx:1,vy:0,tr:[]}); }
});
