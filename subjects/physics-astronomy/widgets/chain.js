// Run a chain reaction with control rods. Used on: fusion-fission.
LW.widget("chain", function(el, lw, args){
  const C = PhysSim.C, K = S => 1.7 - 1.4*S.rod/100; // neutrons from each fission that go on to split another nucleus, on average
  PhysSim(el, args, {
    title: "Run a reactor", animate: true, height: w => w*.86,
    controls: [
      {id:"rod", type:"range", label:"Control rods", min:0, max:100, step:5, value:80, fmt:v => v + "% in"},
      {type:"button", label:"Fire in some neutrons", click:(S,api) => { for(let i=0;i<12;i++) spawn(S,.02,.1+.8*Math.random(),true); S.trip = false; api.play(); }}
    ],
    goals: [
      {text:"Keep the chain steady for 10 seconds", test:S => S.steady >= 10},
      {text:"Pull the rods out and let it run away", test:S => S.trip},
      {text:"Push the rods in and watch it die out", test:S => S.rod >= 80 && S.peak > 15 && S.f.length === 0}
    ],
    init(S){ const r = PhysSim.rand(12); S.u = []; for(let j=0;j<7;j++) for(let i=0;i<10;i++) S.u.push([(i+.5+(r()-.5)*.4)/10,(j+.5+(r()-.5)*.4)/7,0]); S.f = []; S.next = []; S.log = []; S.clock = 0; S.rate = 0; S.steady = 0; S.peak = 0; S.trip = false; },
    draw(d,S,dt,api){
      const {w,h} = d, bh = h*.62, X = x => 8+x*(w-16), Y = y => 6+y*(bh-6), rods = [.2,.4,.6,.8]; let split = 0;
      S.f = S.f.filter(n => { n.t += dt/n.T; if(n.t < 1) return true; if(n.hit >= 0){ const u = S.u[n.hit]; u[2] = .45; split++; const k = K(S); [0,1,2].slice(0,Math.random() < .47 ? 3 : 2).forEach(() => { if(S.f.length < 900) S.next.push([u[0],u[1],Math.random() < k/2.47]); }); } return false; });
      S.next.forEach(q => spawn(S,q[0],q[1],q[2])); S.next = [];
      if(dt){ S.clock += dt; S.rate += (split/dt - S.rate)*Math.min(1,dt*1.3); S.log.push([S.clock,S.rate]); while(S.log[0][0] < S.clock-16) S.log.shift(); S.peak = Math.max(S.peak,S.rate); S.steady = S.f.length && S.rate > 4 && S.rate < 90 && Math.abs(K(S)-1) < .12 ? S.steady+dt : 0; if(S.f.length > 420){ S.trip = true; S.f = []; api.set("rod",100); S.rate = 0; } }
      d.rect(8,6,w-16,bh-6,"#1d2a30"); rods.forEach(r => { const L = (bh-6)*S.rod/100; d.rect(X(r)-4,6,8,L,"#8d9296"); });
      S.u.forEach(u => { u[2] = Math.max(0,u[2]-dt); if(u[2]) d.glow(X(u[0]),Y(u[1]),26*u[2]*2,"#ffb347dd"); d.disc(X(u[0]),Y(u[1]),6,u[2] ? "#ffd36b" : "#5f8f5a"); });
      S.f.forEach(n => { d.disc(X(n.a[0]+(n.b[0]-n.a[0])*n.t),Y(n.a[1]+(n.b[1]-n.a[1])*n.t),2.4,C.ink); });
      const m = Math.max(40,...S.log.map(p => p[1])), g = d.graph({x:34,y:h*.7,w:w-46,h:h*.25,xr:[S.clock-16,S.clock],yr:[0,m],yl:"nuclei splitting each second"}); g.curve(S.log,C.warn,2.5); d.text(PhysSim.fmt(m),30,g.Y(m)+8,C.muted,"right",10);
      const k = K(S), say = S.trip && !S.f.length ? "<b>It ran away,</b> so the safety system dropped the rods. A bomb has no rods." : !S.f.length ? "Nothing is happening. Fire in some neutrons." : Math.abs(k-1) < .1 ? "<b>Steady:</b> each split causes about one more." : k > 1 ? "<b>Growing:</b> each split causes more than one more." : "<b>Dying out:</b> each split causes less than one more.";
      return `On average, each split causes <b>${k.toFixed(2)}</b> more.<br>${say}`;
    }
  });
  // A neutron's fate is drawn when it is born: it reaches a nucleus, or a rod soaks it up, or it leaks away.
  function spawn(S,x,y,ok){ let b, hit = -1; if(ok){ hit = Math.floor(Math.random()*S.u.length); for(let i=0;i<6;i++){ const j = Math.floor(Math.random()*S.u.length); if(Math.hypot(S.u[j][0]-x,S.u[j][1]-y) < Math.hypot(S.u[hit][0]-x,S.u[hit][1]-y) && Math.hypot(S.u[j][0]-x,S.u[j][1]-y) > .06) hit = j; } b = S.u[hit]; } else if(Math.random() < S.rod/100){ const r = [.2,.4,.6,.8].reduce((p,q) => Math.abs(q-x) < Math.abs(p-x) ? q : p); b = [r,Math.random()*Math.min(1,S.rod/100)]; } else b = [Math.random() < .5 ? -.05 : 1.05, Math.random()]; S.f.push({a:[x,y],b:[b[0],b[1]],t:0,T:.35+Math.random()*.5+Math.hypot(b[0]-x,b[1]-y)*.6,hit}); }
});
