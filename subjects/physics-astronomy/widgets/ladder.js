// Hydrogen's energy ladder. Used on: energy-levels.
LW.widget("ladder", function(el, lw, args){
  const C = PhysSim.C, En = n => -13.6/(n*n), TOP = 5;
  const drop = (S,n) => { if(S.free || n >= S.n) return; const e = En(S.n)-En(n); S.say = [S.n,n,e]; S.ph = {t:0, e, out:true, y:(S.n+n)/2, from:S.n, to:n}; S.was = S.n; S.n = n; };
  const shoot = (S,e,api) => { if(S.free) return; S.ph = {t:0, e, out:false}; S.say = null; api.play(); };
  PhysSim(el, args, {
    title: "Climb hydrogen's ladder", animate: true, height: w => w*.86,
    controls: [
      {id:"e", type:"choice", label:"Fire a photon of", options:[[1.89,"1.89 eV"],[2.55,"2.55 eV"],[10.2,"10.2 eV"],[11,"11.0 eV"],[12.09,"12.09 eV"],[14,"14.0 eV"]], value:0, change:(S,api) => shoot(S,S.e,api)},
      {type:"button", label:"New atom", click:S => { S.n = 1; S.free = false; S.ph = null; S.say = null; }}
    ],
    goals: [
      {text:"Lift the electron off the ground level", test:S => S.n > 1},
      {text:"Then tap level 2 to make hydrogen's red light, 656 nm", test:S => S.say && S.say[0] === 3 && S.say[1] === 2},
      {text:"Fire a photon that goes straight through", test:S => S.missed},
      {text:"Knock the electron right out of the atom", test:S => S.free}
    ],
    init(S){ S.n = 1; S.free = false; S.ph = null; S.say = null; S.missed = false; },
    tap(x,y,S,w,h){ const Y = n => ylev(n,h); let best = 0; for(let n=1;n<=TOP;n++) if(Math.abs(Y(n)-y) < 14 && (!best || Math.abs(Y(n)-y) < Math.abs(Y(best)-y))) best = n; if(best) drop(S,best); },
    draw(d,S,dt){
      const {w,h} = d, x0 = 60, x1 = w*.66;
      for(let n=1;n<=TOP;n++){ const y = ylev(n,h); d.line(x0,y,x1,y,n === S.n && !S.free ? C.sun : C.muted,n === S.n && !S.free ? 3 : 1.5); d.text("n = "+n,x0-8,y+4,C.ink,"right",12); d.text(PhysSim.fmt(En(n),2)+" eV",x1+8,y+4,C.muted,"left",11); }
      d.line(x0,24,x1,24,C.good,1.5,[4,4]); d.text("free: 0 eV",x1+8,28,C.good,"left",11);
      const p = S.ph, ex = (x0+x1)/2; let hop = 1;
      if(p){ p.t += dt*1.3; const nm = 1240/p.e, col = PhysSim.light(nm), wave = (x,y) => { const q = []; for(let i=-16;i<=16;i+=1.5) q.push([x+i,y+Math.sin(i/(3+Math.min(9,nm/110))*2*Math.PI)*5]); d.path(q,col,2.5); };
        if(p.out){ hop = Math.min(1,p.t*3); wave(ex+p.t*w*.5,(ylev(p.from,h)+ylev(p.to,h))/2); if(p.t > 1.3) S.ph = null; }
        else { const y = ylev(S.n,h)-(S.hitAt ? 0 : 0); if(p.t < 1 || p.pass) wave(-20+(ex+20)*Math.min(p.t,p.pass ? 9 : 1),y-9);
          if(p.t >= 1 && !p.done){ p.done = true; if(p.e >= -En(S.n)){ S.free = true; S.left = p.e+En(S.n); S.ph = null; } else { let to = 0; for(let m=S.n+1;m<=TOP;m++) if(Math.abs(En(m)-En(S.n)-p.e) < .03) to = m; if(to){ S.was = S.n; S.n = to; S.up = p.e; S.ph = null; S.say = null; S.gain = [S.was,to]; } else { p.pass = true; S.missed = true; S.gain = null; } } } if(p.t > 2.2) S.ph = null; } }
      const y = S.free ? Math.max(-20,24-(S.fy = (S.fy||0)+dt*40)) : ylev(S.was && hop < 1 ? S.was : S.n,h); if(!S.free) S.fy = 0; if(y > -15) d.disc(S.free ? ex+(S.fy||0) : ex,y-(S.free ? 0 : 8),7,C.sun);
      if(S.free) return `<b>Ionised.</b> The electron is gone, taking the spare ${S.left.toFixed(1)} eV as motion.<br>Press New atom to start again.`;
      if(p && p.pass) return `<b>Straight through.</b> No rung is exactly ${p.e} eV above level ${S.n}, so the atom ignores it.`;
      if(S.say){ const nm = 1240/S.say[2]; return `Dropped ${S.say[0]} → ${S.say[1]}, giving out a ${S.say[2].toFixed(2)} eV photon: <b>${PhysSim.fmt(nm)} nm, ${nm < 380 ? "ultraviolet" : nm > 750 ? "infrared" : nm > 620 ? "red" : nm > 480 ? "blue-green" : "violet"}</b>.${S.n > 1 ? "<br>Tap a lower rung to drop again." : ""}`; }
      return S.n === 1 ? "The electron is on the ground level. Fire photons at it.<br>The rungs are spaced out near the top so you can tap them." : `Lifted to level <b>${S.n}</b>. Tap a lower rung to let it drop.`;
    }
  });
  function ylev(n,h){ return 24 + (h-50)*Math.pow(1/n,.75); }
});
