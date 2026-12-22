// Touch anywhere on the H-R diagram and see how big that star is. Used on: hr-diagram.
LW.widget("hr", function(el, lw, args){
  const C = AstroSim.C, T0 = Math.log10(40000), T1 = Math.log10(2500), L0 = -4.5, L1 = 6;
  const radius = (lt, ll) => Math.sqrt(Math.pow(10, ll))*Math.pow(5800/Math.pow(10, lt), 2);
  const col = lt => { const T = Math.pow(10,lt); return T > 10000 ? "#a9c6ff" : T > 7500 ? "#dce6ff" : T > 6000 ? "#fff7e0" : T > 5200 ? "#ffe69a" : T > 3700 ? "#ffbd6f" : "#ff8f5e"; };
  const named = [["Sun",5800,1],["Sirius",9900,25],["Proxima",3000,.0017],["Arcturus",4300,170],["Betelgeuse",3500,100000],["Rigel",12000,120000],["Sirius B",25000,.056]];
  const rnd = AstroSim.rand(99), dots = [], jit = s => (rnd() + rnd() - 1)*s;
  // Main sequence through (log T, log L) points, then giants, supergiants and white dwarfs.
  const MS = [[4.58,5.3],[4.4,4],[4.2,2.6],[3.98,1.4],[3.86,.6],[3.76,0],[3.68,-.6],[3.58,-1.4],[3.48,-2.6]];
  for(let i=0;i<240;i++){ const u = rnd()*(MS.length-1), j = Math.floor(u), f = u-j; dots.push([MS[j][0]+(MS[j+1][0]-MS[j][0])*f + jit(.025), MS[j][1]+(MS[j+1][1]-MS[j][1])*f + jit(.35)]); }
  for(let i=0;i<50;i++) dots.push([3.64+jit(.08), 2 + jit(.8)]);
  for(let i=0;i<18;i++) dots.push([3.55+rnd()*.7, 4.9 + jit(.45)]);
  for(let i=0;i<35;i++){ const lt = 3.85 + rnd()*.6; dots.push([lt, -2.9 + (lt-4)*3 + jit(.35)]); }
  AstroSim(el, args, {
    title: "Build a star",
    height: w => w*1.22,
    controls: [
      {id:"lt", type:"range", label:"Temperature (hot is left)", min:-T0, max:-T1, step:.005, value:-Math.log10(5800), fmt:v => AstroSim.fmt(Math.round(Math.pow(10,-v)/100)*100) + " K"},
      {id:"ll", type:"range", label:"Power (luminosity)", min:L0, max:L1, step:.05, value:0, fmt:v => AstroSim.sig(Math.pow(10,v)) + " Suns"}
    ],
    goals: [
      {text:"Make a supergiant over 500 times as wide as the Sun", test:S => radius(-S.lt, S.ll) > 500},
      {text:"Make a star smaller than a fiftieth of the Sun", test:S => radius(-S.lt, S.ll) < .02},
      {text:"Find a red star and a blue star with the same power as the Sun, and compare sizes", test:S => { if(Math.abs(S.ll) < .3){ if(-S.lt < 3.55) S.seenRed = true; if(-S.lt > 4) S.seenBlue = true; } return !!(S.seenRed && S.seenBlue); }}
    ],
    tap(x, y, S, w, h, api){ const g = plot(w,h); if(y > g.y1 + 10) return;
      const lt = T0 + (T1-T0)*Math.min(1,Math.max(0,(x-g.x0)/(g.x1-g.x0))), ll = L1 - (L1-L0)*Math.min(1,Math.max(0,(y-g.y0)/(g.y1-g.y0)));
      api.set("lt", -lt); api.set("ll", Math.round(ll*20)/20); },
    draw(d, S){
      const {w,h} = d, g = plot(w,h), X = lt => g.x0 + (g.x1-g.x0)*(lt-T0)/(T1-T0), Y = ll => g.y0 + (g.y1-g.y0)*(L1-ll)/(L1-L0);
      d.line(g.x0,g.y0,g.x0,g.y1,C.muted,1); d.line(g.x0,g.y1,g.x1,g.y1,C.muted,1);
      [-4,-2,0,2,4,6].forEach(v => d.text(v === 0 ? "1" : "10" + String(v).replace("-","⁻").replace(/\d/, n => "⁰¹²³⁴⁵⁶⁷⁸⁹"[n]), g.x0-4, Y(v)+4, C.muted, "right", 10));
      [30000,10000,6000,3000].forEach(t => d.text(AstroSim.fmt(t)+" K", X(Math.log10(t)), g.y1+14, C.muted, "center", 10));
      d.text("power (Suns)", g.x0+4, g.y0+8, C.muted, "left", 10);
      dots.forEach(([lt,ll]) => d.disc(X(lt), Y(ll), 1.5, col(lt)));
      d.text("main sequence", X(4.02), Y(-.3), C.muted, "center", 10);
      d.text("giants", X(3.62), Y(3.1), C.muted, "center", 10);
      d.text("supergiants", X(4.02), Y(5.65), C.muted, "center", 10);
      d.text("white dwarfs", X(4.2), Y(-3.7), C.muted, "center", 10);
      named.forEach(([n,T,L]) => { const x = X(Math.log10(T)), y = Y(Math.log10(L)); d.disc(x,y,3.2,C.ink); d.text(n, x + (T < 4000 ? -6 : 6), y-5, C.ink, T < 4000 ? "right" : "left", 10); });
      const lt = -S.lt, R = radius(lt, S.ll);
      d.ring(X(lt), Y(S.ll), 8, C.warn, 2);
      // Size next to the Sun, drawn to the same scale.
      const top = g.y1 + 24, mid = (top + h)/2 + 6, maxR = (h - top)/2 - 16, scale = maxR/Math.max(R, 1);
      d.rect(0, top, w, 1, C.line);
      d.text("Sizes, drawn to the same scale", 10, top+16, C.muted);
      const sr = Math.max(.6, scale), r = Math.max(.6, R*scale);
      d.disc(w*.27, mid, sr, C.sun); d.text("Sun", w*.27, h-6, C.ink, "center", 11);
      d.disc(w*.68, mid, r, col(lt)); d.text("your star", w*.68, h-6, C.ink, "center", 11);
      if(sr < 2) d.ring(w*.27, mid, 6, C.sun, 1, [2,3]);
      if(r < 2) d.ring(w*.68, mid, 6, col(lt), 1, [2,3]);
      const kind = S.ll > 4 ? "supergiant" : R > 8 && S.ll > 1 ? "giant" : R < .03 ? "white dwarf sized" : "";
      return `<b>${AstroSim.sig(R)} × the Sun's radius</b>${kind ? ", " + kind : ""}.<br>Radius = √power × (5800 ÷ temperature)².`;
    }
  });
  function plot(w,h){ return {x0:34, x1:w-8, y0:8, y1:h*.68}; }
});
