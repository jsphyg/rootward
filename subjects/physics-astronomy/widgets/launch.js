// Two balls off a table, and a launcher with a flag. Modes: table, angle. Used on: projectile-motion.
LW.widget("launch", function(el, lw, args){
  const C = PhysSim.C, G = 9.8;
  if(args.lines[0] === "table") return PhysSim(el, args, {
    title: "Roll one, drop one", animate: true, height: w => w*.62,
    controls: [
      {id:"u", type:"range", label:"Rolling speed", min:0, max:5, step:.5, value:3, fmt:v => v.toFixed(1) + " m/s", change:S => { S.c = 0; S.go = false; }},
      {type:"button", label:"Let both go", click:(S,api) => { S.c = 0; S.go = true; api.play(); }}
    ],
    goals: [{text:"Try two very different rolling speeds. Does the landing time change?", test:S => S.tried.size > 1 && Math.max(...S.tried) - Math.min(...S.tried) >= 2}],
    init(S){ S.c = 0; S.tried = new Set(); },
    draw(d,S,dt){
      const {w,h} = d, H = .784, T = Math.sqrt(2*H/G); if(S.go){ S.c += dt*.2; if(S.c >= T){ S.c = T; S.go = false; S.tried.add(S.u); } }
      const k = (w-70)/2.1, x0 = 50, y0 = 26, X = m => x0 + m*k, Y = m => y0 + m*k*1.0, sy = Math.min(1,(h-60)/(H*k)), yy = m => y0 + m*k*sy;
      d.rect(0,yy(0)+8,x0-8,5,"#a9824f"); d.rect(12,yy(0)+13,5,h,"#a9824f"); d.line(0,yy(H)+8,w,yy(H)+8,C.line,3);
      for(let t=0;t<=S.c+1e-6;t+=.1){ const f = G/2*t*t; d.line(X(0),yy(f),X(S.u*t),yy(f),C.line,1,[3,4]); d.disc(X(0),yy(f),4,"#86c9bd77"); d.disc(X(S.u*t),yy(f),4,"#ffd36b77"); }
      const f = G/2*S.c*S.c; d.line(X(0),yy(f),X(S.u*S.c),yy(f),C.muted,1); d.disc(X(0),yy(f),7,C.accent); d.disc(X(S.u*S.c),yy(f),7,C.sun);
      d.text("dropped",X(0)-4,14,C.accent,"center",11); d.text("rolled",X(0)+34,14,C.sun,"left",11);
      return `t = <b>${S.c.toFixed(2)} s</b>. Both have fallen <b>${f.toFixed(2)} m</b>.<br>The rolled ball is also ${(S.u*S.c).toFixed(2)} m out. Shown at one fifth speed.`;
    }
  });
  PhysSim(el, args, {
    title: "Hit the flag", animate: true, height: w => w*.62,
    controls: [
      {id:"deg", type:"range", label:"Angle", min:5, max:90, step:1, value:55, fmt:v => v + "°", change:S => { S.c = 0; S.go = false; S.end = false; }},
      {id:"u", type:"range", label:"Speed", min:10, max:22, step:.5, value:20, fmt:v => v.toFixed(1) + " m/s", change:S => { S.c = 0; S.go = false; S.end = false; }},
      {type:"button", label:"Launch", click:(S,api) => { S.c = 0; S.go = true; S.end = false; api.play(); }}
    ],
    goals: [
      {text:"Land within half a metre of the flag", test:S => S.hits.length > 0},
      {text:"Hit it again from a very different angle", test:S => S.hits.some(a => S.hits.some(b => Math.abs(a-b) >= 15))},
      {text:"Find the angle that goes farthest at 20 m/s", test:S => S.end && S.u === 20 && S.deg === 45}
    ],
    init(S){ S.c = 0; S.hits = []; S.old = []; },
    draw(d,S,dt){
      const {w,h} = d, a = S.deg*Math.PI/180, ux = S.u*Math.cos(a), uy = S.u*Math.sin(a), T = 2*uy/G, R = ux*T, flag = 35.3;
      if(S.go){ S.c += dt; if(S.c >= T){ S.c = T; S.go = false; S.end = true; S.old.push([ux,uy]); if(S.old.length > 5) S.old.shift(); if(Math.abs(R-flag) <= .5) S.hits.push(S.deg); } }
      const k = Math.min((w-30)/51, (h-40)/25.5), y0 = h-24, X = m => 14 + m*k, Y = m => y0 - m*k, arc = (vx,vy,t) => Array.from({length:41},(_,i) => { const s = t*i/40; return [X(vx*s),Y(vy*s-G/2*s*s)]; });
      d.line(0,y0,w,y0,C.line,3); for(let m=0;m<=50;m+=10) d.text(m+(m===50?" m":""),X(m),y0+15,C.muted,m === 50 ? "right" : "center",10);
      S.old.forEach(([vx,vy]) => d.path(arc(vx,vy,2*vy/G),"#bfae8644",1.5));
      d.line(X(flag),y0,X(flag),y0-24,C.ink,2); d.fill([[X(flag),y0-24],[X(flag)+14,y0-19],[X(flag),y0-14]],C.warn);
      d.line(X(0),y0,X(0)+26*Math.cos(a),y0-26*Math.sin(a),C.muted,7); if(S.c) d.path(arc(ux,uy,S.c),C.sun,2);
      const bx = X(ux*S.c), by = Y(uy*S.c-G/2*S.c*S.c), vy = uy - G*S.c; if(S.go){ d.arrow(bx,by,bx+ux*2.4,by,C.accent,2); if(Math.abs(vy) > 1) d.arrow(bx,by,bx,by-vy*2.4,C.warn,2); } d.disc(bx,by,5,C.sun);
      if(S.go) return `<span style="color:var(--accent)">Sideways: ${ux.toFixed(1)} m/s, never changes.</span><br><span style="color:var(--warn)">Up-down: ${PhysSim.fmt(vy,1)} m/s, falling by 9.8 each second.</span>`;
      if(S.end) return `Landed at <b>${R.toFixed(1)} m</b> after ${T.toFixed(2)} s, reaching ${(uy*uy/19.6).toFixed(1)} m high.<br>${Math.abs(R-flag) <= .5 ? "<b>Hit the flag!</b>" : R > flag ? "Too far." : "Too short."}`;
      return `Start: ${ux.toFixed(1)} m/s sideways and ${uy.toFixed(1)} m/s upward.<br>The flag is 35.3 m away. There is no air here.`;
    }
  });
});
