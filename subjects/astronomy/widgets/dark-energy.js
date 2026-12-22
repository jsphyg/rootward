// Choose what the universe is made of; see its history and how bright far supernovae look. Used on: dark-energy.
LW.widget("dark-energy", function(el, lw, args){
  const C = AstroSim.C, GYR = 13.97;                // 1/H0 in billions of years, for H0 = 70
  const E2 = (z, m, L) => m*Math.pow(1+z,3) + (1-m-L)*Math.pow(1+z,2) + L;
  function lumDist(z, m, L){ // luminosity distance in units of c/H0
    let sum = 0; const n = 60, h = z/n;
    for(let i=0;i<=n;i++){ const w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2; sum += w/Math.sqrt(Math.max(E2(i*h, m, L), 1e-4)); }
    const dc = sum*h/3, k = 1-m-L, q = Math.sqrt(Math.abs(k));
    return (1+z)*(k > 1e-6 ? Math.sinh(q*dc)/q : k < -1e-6 ? Math.sin(q*dc)/q : dc);
  }
  // Magnitudes fainter than in an empty universe.
  const fainter = (z, m, L) => 5*Math.log10(lumDist(z,m,L)/lumDist(z,0,0));
  // Size of the universe through time, stepping out from today: a'' = -m/(2a²) + L a.
  function history(m, L, dir){
    const out = []; let a = 1, v = dir, t = 0; const h = .004, acc = x => -m/(2*x*x) + L*x;
    for(let i=0;i<900;i++){ out.push([dir*t, a]); v += acc(a)*h/2; a += v*h; if(a <= .02){ out.push([dir*(t+h), 0]); return {pts:out, end:true}; } v += acc(a)*h/2; t += h; if(a > 4) break; }
    return {pts:out, end:false};
  }
  // Does the growth ever stop? Only if the expansion rate would reach zero at some larger size.
  const falls = (m, L) => { for(let a=1;a<300;a*=1.02) if(m/a + (1-m-L) + L*a*a <= 0) return true; return false; };
  const Z = [.05,.1,.2,.3,.4,.45,.5,.55,.6,.7,.83,.97], NOISE = [.02,-.03,.03,-.05,.04,-.02,.05,-.04,.02,-.05,.06,-.03];
  const DATA = Z.map((z,i) => [z, fainter(z,.3,.7) + NOISE[i]]);
  const miss = S => Math.sqrt(DATA.reduce((s,[z,y]) => s + Math.pow(fainter(z,S.m,S.L) - y, 2), 0)/DATA.length);
  const preset = (m, L) => (S, api) => { api.set("m", m); api.set("L", L); };
  AstroSim(el, args, {
    title: "Choose a universe",
    height: w => w*1.28,
    controls: [
      {id:"m", type:"range", label:"Matter (ordinary and dark)", min:0, max:2, step:.02, value:1, fmt:v => v.toFixed(2)},
      {id:"L", type:"range", label:"Dark energy", min:0, max:1, step:.02, value:0, fmt:v => v.toFixed(2)},
      {type:"button", label:"Only matter", click:preset(1,0)},
      {type:"button", label:"Empty", click:preset(0,0)},
      {type:"button", label:"Ours, best estimate", click:preset(.3,.7)}
    ],
    goals: [
      {text:"Run a universe that stops and falls back", test:S => falls(S.m, S.L)},
      {text:"Fit the supernovae: run the line through the dots", test:S => miss(S) < .05 && S.L > .5},
      {text:"Try to fit them with no dark energy at all", test:S => S.L === 0 && S.m <= .1}
    ],
    draw(d, S){
      const {w,h} = d, m = S.m, L = S.L;
      const past = history(m,L,-1), next = history(m,L,1);
      const gx = 30, gw = w-40, gy = h*.43, gh = h*.33, X = t => gx + gw*(t*GYR + 20)/60, Y = a => gy - gh*a/3;
      d.text("Size of the universe (today = 1)", 10, 18, C.muted);
      d.line(gx,gy,gx+gw,gy,C.muted,1); d.line(gx,gy,gx,gy-gh,C.muted,1);
      [1,2,3].forEach(a => d.text(a, gx-5, Y(a)+4, C.muted, "right", 11));
      d.ctx.save(); d.ctx.beginPath(); d.ctx.rect(gx, gy-gh, gw, gh+2); d.ctx.clip();
      d.path(past.pts.slice().reverse().concat(next.pts).map(p => [X(p[0]), Y(p[1])]), C.accent, 2.5);
      d.ctx.restore();
      d.line(X(0), gy, X(0), gy-gh, C.warn, 1, [3,4]); d.text("today", X(0), gy+15, C.warn, "center", 11);
      d.text("−20 billion years", gx, gy+15, C.muted, "left", 11); d.text("+40", gx+gw, gy+15, C.muted, "right", 11);
      // Supernovae.
      const sy = h-32, sh = h*.3, mid = sy - sh*.5, X2 = z => gx + gw*z, Y2 = v => mid - sh*v/1.1;   // fainter is higher
      d.text("Far supernovae (sample dots): higher is fainter", 10, sy - sh - 12, C.muted);
      d.line(gx,sy,gx+gw,sy,C.muted,1); d.line(gx,sy,gx,sy-sh,C.muted,1);
      d.line(gx, mid, gx+gw, mid, C.line, 1); d.text("empty universe", gx+gw, mid+12, C.muted, "right", 10);
      d.text("redshift 0", gx, sy+15, C.muted, "left", 11); d.text("1", gx+gw, sy+15, C.muted, "right", 11);
      d.ctx.save(); d.ctx.beginPath(); d.ctx.rect(gx, sy-sh, gw, sh); d.ctx.clip();
      const line = []; for(let z=.02;z<=1.001;z+=.02) line.push([X2(z), Y2(fainter(z,m,L))]);
      d.path(line, C.accent, 2.5);
      DATA.forEach(([z,v]) => d.disc(X2(z), Y2(v), 3.5, C.ink));
      d.ctx.restore();
      const ageText = past.end ? `<b>${(-past.pts[past.pts.length-1][0]*GYR).toFixed(1)} billion years</b>` : "<b>no beginning</b>";
      const fate = falls(m, L) ? "it stops and falls back" : L > 0 ? "it speeds up for ever" : "it slows but never stops";
      const gap = fainter(.5,.3,.7) - fainter(.5,m,L);
      return `Age: ${ageText}. Future: ${fate}.<br>At redshift 0.5 the dots are <b>${Math.abs(gap) < .04 ? "where your line is" : Math.abs(gap).toFixed(2) + " magnitudes " + (gap > 0 ? "fainter" : "brighter") + " than your line"}</b>.`;
    }
  });
});
