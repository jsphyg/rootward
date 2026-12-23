// Light leaves the Earth for five places at once, in real time or speeded up. Used on: astronomical-distances.
LW.widget("light-race", function(el, lw, args){
  const C = AstroSim.C, YEAR = 31557600, KMS = 299792.458;
  const P = [["The Moon",384400/KMS,"#d9d2bd","1.3 seconds"],["The Sun",499,C.sun,"8.3 minutes"],["Neptune",30.1*499,"#7c9cf0","4.2 hours"],["Nearest star",4.24*YEAR,"#ff8f5e","4.24 years"],["Andromeda galaxy",2.5e6*YEAR,"#c9b6e8","2.5 million years"]];
  const long = s => { const u = [[YEAR*1e6,"million years"],[YEAR,"year"],[86400,"day"],[3600,"hour"],[60,"minute"],[1,"second"]].find(x => s >= x[0]) || [1,"second"], v = s/u[0], t = AstroSim.fmt(v, v < 10 ? 1 : 0); return `${t} ${u[1]}${t === "1" || u[1].endsWith("s") ? "" : "s"}`; };
  const far = s => { const km = s*KMS; return km < 1e6 ? AstroSim.fmt(Math.round(km/1000)*1000) + " km" : km < 1e9 ? AstroSim.sig(km/1e6, 3) + " million km" : s < YEAR*.1 ? AstroSim.sig(km/1e9, 3) + " billion km" : AstroSim.sig(s/YEAR, 3) + " light-years"; };
  const back = ["a second or so ago", "8.3 minutes ago", "about 4 hours ago", "over 4 years ago", "2.5 million years ago"];
  AstroSim(el, args, {
    title: "Race a beam of light",
    animate: true,
    height: w => Math.max(300, w*.92),
    controls: [
      {type:"button", label:"Send the light", click:(S, api) => { S.clock = 0; S.live = 0; S.on = true; S.real = {}; api.play(); }},
      {id:"rate", type:"choice", label:"One second here is", options:[[1,"1 second (real)"],[60,"1 minute"],[3600,"1 hour"],[YEAR,"1 year"],[1e5*YEAR,"100,000 years"]], value:1, change:(S, api) => { S.live = 0; if(S.on) api.play(); }}
    ],
    goals: [
      {text:"Watch light reach the Moon in real time", test:S => !!S.real[0]},
      {text:"Speed up time until it reaches the Sun", test:S => S.on && S.clock >= P[1][1]},
      {text:"Get it to the nearest star", test:S => S.on && S.clock >= P[3][1]}
    ],
    init: (S, api) => { S.clock = 0; S.live = 0; S.on = false; S.real = {}; api.pause(); },
    draw(d, S, dt){
      const {w,h} = d;
      if(S.on && dt){ const was = S.clock; S.clock = Math.min(P[4][1], S.clock + dt*S.rate); S.live += dt; if(S.rate === 1 && was < P[0][1] && S.clock >= P[0][1]) S.real[0] = true; }
      const x0 = 30, x1 = w - 30, y0 = 34, gap = (h - y0 - 6)/5;
      d.stars(50, 88, 0, 0, w, h);
      d.text("Every lane is drawn the same length. The real ones are not.", 10, 16, C.muted, "left", Math.min(12, w*.032));
      P.forEach(([name, s, color, time], i) => {
        const y = y0 + gap*(i + .62), f = S.on ? Math.min(1, S.clock/s) : 0, x = x0 + (x1 - x0)*f, there = f >= 1;
        if(i) d.rect(0, y0 + gap*i, w, 1, "#4a362666");
        d.text(name, x0 - 18, y - 15, there ? C.good : C.ink, "left", 12, 600); d.text(there ? "arrived after " + time : time, w - 12, y - 15, there ? C.good : C.muted, "right", 12);
        d.line(x0, y, x1, y, C.line, 2); if(f > 0) d.line(x0, y, x, y, "#fff2b8", 2.5);
        d.disc(x0 - 10, y, 6, C.blue); d.disc(x1 + 10, y, i === 1 ? 9 : i === 4 ? 4 : 6, color); if(i === 1 || i === 3) d.glow(x1 + 10, y, 20, color + "66");
        if(i === 4){ d.ctx.strokeStyle = color; d.ctx.lineWidth = 1.5; d.ctx.beginPath(); d.ctx.ellipse(x1 + 10, y, 12, 4, -.4, 0, AstroSim.TAU); d.ctx.stroke(); }
        if(S.on && !there){ d.glow(x, y, 11, "#fff2b8cc"); d.disc(x, y, 3, "#ffffff"); }
        if(S.on && !there) d.text(f < 1e-6 ? "has barely left" : `${f >= .01 ? AstroSim.fmt(f*100, 0) : AstroSim.sig(f*100, 1)}% of the way`, x0 - 18, y + 20, C.muted, "left", 10);
      });
      if(!S.on) return "Light is the fastest thing there is. Send a beam from the Earth to all five at once.<br>Start in real time, and wait.";
      const n = P.findIndex(p => S.clock < p[1]), done = n < 0 ? 4 : n - 1;
      const first = `Light has been going for <b>${long(S.clock)}</b> and has covered ${far(S.clock)}.`;
      if(n < 0) return `${first}<br>It has reached Andromeda. We see that galaxy as it was <b>2.5 million years ago</b>.`;
      const left = (P[n][1] - S.clock)/S.rate;
      if(S.live > 6 && left > 45) return `${first}<br>At this rate, you'd wait another <b>${long(left)}</b> for ${P[n][0].replace("The ", "the ").replace("Nearest", "the nearest").replace("Andromeda", "the Andromeda")}. Speed up time?`;
      return `${first}<br>${done >= 0 ? `It has reached ${P[done][0].replace("The ", "the ").replace("Nearest", "the nearest")}. We always see it as it was <b>${back[done]}</b>.` : "Next stop: the Moon."}`;
    }
  });
});
