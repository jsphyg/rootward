// A moving source bunches or stretches its waves; hydrogen lines slide with it. Used on: redshift.
LW.widget("doppler", function(el, lw, args){
  const C = AstroSim.C;
  const factor = v => Math.sqrt((1 + v/100)/(1 - v/100));
  const LINES = [[434, "#8a6cff"], [486.1, "#4fc3ff"], [656.3, "#ff6b5e"]];
  AstroSim(el, args, {
    title: "Move the star",
    animate: true,
    height: w => w*.92,
    controls: [{id:"v", type:"range", label:"Star's speed (percent of light speed)", min:-15, max:15, step:.1, value:6, fmt:v => Math.abs(v).toFixed(1) + "% " + (v > 0 ? "away" : v < 0 ? "toward you" : "")}],
    goals: [
      {text:"Make a blueshift", test:S => S.v <= -2},
      {text:"Match the galaxy: red hydrogen line at 662.9 nm", test:S => Math.abs(656.3*factor(S.v) - 662.9) < .35},
      {text:"Stop the star: no shift at all", test:S => S.v === 0}
    ],
    draw(d, S){
      const {w,h} = d, wy = h*.3, beta = S.v/100;
      // Waves: speeds drawn 5 times larger than real so the bunching is visible.
      const c = 55, u = beta*5*c, every = .5, period = 6, t = S.t % period + 1.2;
      const x0 = w*.55 - u*(period/2);
      const sx = x0 + u*t;
      d.ctx.save(); d.ctx.beginPath(); d.ctx.rect(0,0,w,h*.6); d.ctx.clip();
      d.stars(45, 8, 0, 0, w, h*.6);
      for(let e=0; e<=t; e+=every){ const age = t - e, r = c*age; if(r > w) continue; d.ring(x0 + u*e, wy, r, `rgba(244,231,184,${Math.max(.08, .7 - r/w)})`, 1.4); }
      d.glow(sx, wy, 20, "#ffd36baa"); d.disc(sx, wy, 7, C.sun);
      d.ctx.restore();
      d.disc(14, wy, 6, C.blue); d.text("you", 14, wy+22, C.blue, "center");
      if(S.v) d.arrow(sx, wy-20, sx + Math.sign(S.v)*(14 + Math.abs(S.v)*2), wy-20, C.warn, 2);
      d.text("Wave crests leaving the star", 10, 16, C.muted);
      const gx = 12, gw = w-24, X = l => gx + gw*(l-370)/400;
      const strip = (y, k, label) => { d.text(label, gx, y-6, C.muted); d.rect(gx, y, gw, 28, "#000");
        LINES.forEach(([l, color]) => d.rect(X(l*k)-1.5, y, 3, 28, color)); };
      strip(h*.66, 1, "Hydrogen lines in the lab");
      strip(h*.84, factor(S.v), "Hydrogen lines from the star");
      LINES.forEach(([l]) => d.line(X(l), h*.66+28, X(l*factor(S.v)), h*.84, "#f4e7b844", 1, [2,3]));
      const z = factor(S.v) - 1;
      return `Red line: 656.3 → <b>${(656.3*factor(S.v)).toFixed(1)} nm</b>. z = <b>${z.toFixed(4).replace("-","−")}</b>.<br>${z > 0 ? "Redshift: moving away." : z < 0 ? "Blueshift: coming toward you." : "No shift."}`;
    }
  });
});
