// The Earth circles the Sun and a near star appears to shift. Used on: parallax.
LW.widget("parallax", function(el, lw, args){
  const C = AstroSim.C, TAU = AstroSim.TAU;
  AstroSim(el, args, {
    title: "Catch a star shifting",
    animate: true,
    height: w => w*1.05,
    controls: [{id:"dist", type:"range", label:"Distance to the star", min:1, max:50, log:true, value:2, round:v => Math.round(v*100)/100, fmt:v => v.toFixed(2) + " pc"}],
    goals: [
      {text:"Put the star where its parallax is 0.1″", test:S => Math.abs(1/S.dist - .1) < .004},
      {text:"Match Proxima Centauri: parallax 0.77″", test:S => Math.abs(1/S.dist - .768) < .02},
      {text:"Push it so far that the shift almost vanishes", test:S => S.dist > 40}
    ],
    draw(d, S){
      const {w,h} = d, a = S.t*.9, p = 1/S.dist, shift = Math.cos(a);
      // What the telescope sees: 2.4 arcseconds across.
      const vh = h*.36, k = w/2.4, cx = w/2, cy = vh*.55;
      d.stars(60, 33, 0, 0, w, vh);
      d.text("Through the telescope", 10, 16, C.muted);
      d.line(cx - p*k, cy+22, cx + p*k, cy+22, C.accent, 1.5);
      d.line(cx - p*k, cy+17, cx - p*k, cy+27, C.accent, 1.5); d.line(cx + p*k, cy+17, cx + p*k, cy+27, C.accent, 1.5);
      d.text("shift: " + (2*p).toFixed(3) + "″", cx, cy+42, C.accent, "center");
      const sx = cx - shift*p*k;
      d.glow(sx, cy, 14, "#ffcf8a99"); d.disc(sx, cy, 4.5, C.warn);
      d.line(10, vh-10, 10 + .5*k, vh-10, C.muted, 1.5); d.text("0.5″", 14 + .5*k, vh-6, C.muted, "left", 11);
      // Seen from above: not to scale.
      d.rect(0, vh, w, 1, C.line);
      d.text("Seen from above (not to scale)", 10, vh+18, C.muted);
      const sunY = h - 52, orb = Math.min(w*.17, 58), far = sunY - vh - 70;
      const starY = sunY - 34 - (far - 34)*Math.log(S.dist)/Math.log(50);
      const ex = cx + orb*Math.cos(a), ey = sunY + orb*.42*Math.sin(a);
      d.ctx.strokeStyle = C.line; d.ctx.lineWidth = 1.2; d.ctx.beginPath(); d.ctx.ellipse(cx, sunY, orb, orb*.42, 0, 0, TAU); d.ctx.stroke();
      d.glow(cx, sunY, 22, "#ffd36b88"); d.disc(cx, sunY, 8, C.sun);
      for(let i=0;i<9;i++) d.disc(w*(i+.5)/9, vh+34 + (i%3)*3, 1.2, C.ink);
      d.text("very distant stars", w-10, vh+52, C.muted, "right", 11);
      // The sight line from the Earth through the near star to the background.
      const t = (ey - (vh+38))/(ey - starY), endx = ex + (cx - ex)*t;
      d.line(ex, ey, endx, vh+38, "#eda25e88", 1.2, [4,4]);
      d.disc(cx, starY, 5, C.warn); d.text("near star", cx+10, starY+4, C.warn, "left", 11);
      d.disc(ex, ey, 6, C.blue); d.text("Earth", ex, ey+18, C.blue, "center", 11);
      d.text("1 AU", cx - orb/2, sunY - 6, C.muted, "center", 10);
      return `Parallax p = 1 ÷ ${S.dist.toFixed(2)} = <b>${p.toFixed(3)}″</b>.<br>Distance: <b>${S.dist.toFixed(2)} parsecs</b> = ${AstroSim.fmt(S.dist*3.26, 1)} light-years.`;
    }
  });
});
