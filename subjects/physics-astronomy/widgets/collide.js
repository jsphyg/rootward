// Two carts on a smooth track, from bouncy to sticky. Used on: collisions.
LW.widget("collide", function(el, lw, args){
  const C = PhysSim.C, f1 = v => PhysSim.fmt(v,1), reset = S => { S.c = 0; S.go = false; S.end = false; };
  const after = S => { const {m1,m2,u1,u2,e} = S, vc = (m1*u1+m2*u2)/(m1+m2); return [vc - e*m2*(u1-u2)/(m1+m2), vc + e*m1*(u1-u2)/(m1+m2)]; };
  PhysSim(el, args, {
    title: "Crash two carts", animate: true, height: w => w*.86,
    controls: [
      {id:"m1", type:"range", label:"Cart 1 mass", min:1, max:5, step:.5, value:1, fmt:v => v.toFixed(1) + " kg", change:reset},
      {id:"m2", type:"range", label:"Cart 2 mass", min:1, max:5, step:.5, value:2, fmt:v => v.toFixed(1) + " kg", change:reset},
      {id:"u1", type:"range", label:"Cart 1 speed", min:1, max:6, step:.5, value:6, fmt:v => f1(v) + " m/s", change:reset},
      {id:"u2", type:"range", label:"Cart 2 speed", min:-6, max:0, step:.5, value:0, fmt:v => f1(v) + " m/s", change:reset},
      {id:"e", type:"choice", label:"Bounce", options:[[1,"Perfect (elastic)"],[.5,"Some"],[0,"Stick together"]], value:1, change:reset},
      {type:"button", label:"Crash", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Make cart 1 stop dead", test:S => S.end && S.e === 1 && Math.abs(after(S)[0]) < .01},
      {text:"Make cart 1 bounce backward off a still cart", test:S => S.end && S.u2 === 0 && after(S)[0] < -.1},
      {text:"Turn all the kinetic energy into heat", test:S => S.end && S.e === 0 && Math.abs(after(S)[0]) < .01}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, {m1,m2,u1,u2} = S, [v1,v2] = after(S), s1 = 26+m1*6, s2 = 26+m2*6, y = h*.27, k = 24, mid = w*.5;
      if(S.go){ S.c += dt; if(S.c > 4) S.go = false; if(S.c > 1.6) S.end = true; }
      const t = S.c - 1, hit = t >= 0, x1 = mid - s1/2 + (hit ? v1 : u1)*t*k, x2 = mid + s2/2 + (hit ? v2 : u2)*t*k;
      d.line(0,y+8,w,y+8,C.line,3);
      const cart = (x,s,color,n,v) => { d.rect(x-s/2,y-s*.7,s,s*.7,color); d.disc(x-s*.28,y+2,5,C.ink); d.disc(x+s*.28,y+2,5,C.ink); d.text(n,x,y-s*.35+5,C.sky,"center",13,600); if(Math.abs(v) > .05) d.arrow(x,y-s*.7-10,x+v*8,y-s*.7-10,color,3); };
      cart(x1,s1,C.accent,"1",hit ? v1 : u1); cart(x2,s2,C.warn,"2",hit ? v2 : u2);
      if(hit && t < .25) d.glow(mid,y-14,30*(1-t*4),"#ffd36bcc");
      const P = Math.max(m1*u1, Math.abs(m2*u2), Math.abs(m1*v1), Math.abs(m2*v2), .1), pk = w*.4/Math.max(P, Math.abs(m1*u1+m2*u2)), c0 = w*.5;
      const row = (yy,label,a,b) => { d.text(label,8,yy+4,C.muted,"left",11); d.line(c0,yy-12,c0,yy+18,C.line,1); if(Math.abs(a) > .05) d.arrow(c0,yy-6,c0+a*pk,yy-6,C.accent,4); if(Math.abs(b) > .05) d.arrow(c0,yy+3,c0+b*pk,yy+3,C.warn,4); if(Math.abs(a+b) > .05) d.arrow(c0,yy+13,c0+(a+b)*pk,yy+13,C.ink,4); };
      d.text("Momentum (white = total)",8,h*.42,C.ink,"left",12); row(h*.42+24,"before",m1*u1,m2*u2); if(hit) row(h*.42+62,"after",m1*v1,m2*v2);
      const K0 = .5*m1*u1*u1+.5*m2*u2*u2, K1 = .5*m1*v1*v1+.5*m2*v2*v2, by = h*.84; d.text("Kinetic energy",8,by-18,C.ink,"left",12);
      const seg = (yy,a,b,lost,label) => { const W = (w-70)/K0; d.text(label,8,yy+9,C.muted,"left",11); d.rect(56,yy,a*W,11,C.accent); d.rect(56+a*W,yy,b*W,11,C.warn); d.rect(56+(a+b)*W,yy,lost*W,11,"#7a4a3a"); };
      seg(by-10,.5*m1*u1*u1,.5*m2*u2*u2,0,"before"); if(hit) seg(by+8,.5*m1*v1*v1,.5*m2*v2*v2,Math.max(0,K0-K1),"after");
      if(!hit) return `Total momentum: ${f1(m1*u1)} ${m2*u2 < -.01 ? "− " + f1(-m2*u2) : "+ 0"} = <b>${f1(m1*u1+m2*u2)} kg·m/s</b>.<br>Kinetic energy: <b>${f1(K0)} J</b>. Guess what happens, then crash.`;
      return `After: cart 1 at <b>${f1(v1)} m/s</b>, cart 2 at <b>${f1(v2)} m/s</b>. Momentum still ${f1(m1*v1+m2*v2)}.<br>Kinetic energy ${f1(K0)} J → <b>${f1(K1)} J</b>${K0-K1 > .05 ? `; ${f1(K0-K1)} J became heat, sound and dents.` : ". None lost."}`;
    }
  });
});
