// Slide something nearer or farther until it looks exactly as wide as the Sun. Used on: angular-size.
LW.widget("cover-sun", function(el, lw, args){
  const C = AstroSim.C, DEG = 180/Math.PI, SUN = 1.39e6/1.496e8;  // the Sun's angle, in radians: size over distance
  // width and how to write a distance; `at` is where the thing looks exactly as wide as the Sun
  const km = v => AstroSim.fmt(v >= 1e6 ? Math.round(v/1e5)*1e5 : Math.round(v/100)*100) + " km", big = v => v >= 1e6 ? AstroSim.fmt(v/1e6, 1) + " million km" : km(v);
  const T = {
    moon:{name:"Moon", w:3474, wide:"3474 km", say:km, color:"#cfc8b4", real:384400},
    coin:{name:"coin", w:.024, wide:"2.4 cm", say:v => v.toFixed(2) + " m", color:"#c98f55"},
    jupiter:{name:"Jupiter", w:143000, wide:"143,000 km", say:big, color:"#dcae82", real:630e6}
  };
  let cur = T.moon;
  const at = o => o.w/SUN, dist = S => S.f*at(cur), ang = S => SUN/S.f;            // radians
  AstroSim(el, args, {
    title: "Cover the Sun",
    height: w => w*1.02,
    controls: [
      {id:"what", type:"choice", label:"Hold up", options:[["moon","The Moon"],["coin","A coin"],["jupiter","Jupiter"]], value:"moon", change:(S, api) => { cur = T[S.what]; api.set("f", S.what === "moon" ? 384400/at(cur) : S.what === "coin" ? .35 : 1.7); }},
      {id:"f", type:"range", label:"Distance from your eye", min:.3, max:2, step:.005, value:.6, fmt:v => cur.say(v*at(cur))}
    ],
    goals: [
      {text:"Make the Moon just cover the Sun", test:S => S.what === "moon" && Math.abs(S.f - 1) < .012},
      {text:"Do the same with a coin", test:S => S.what === "coin" && Math.abs(S.f - 1) < .012},
      {text:"Bring Jupiter close enough to look twice as wide as the Sun", test:S => S.what === "jupiter" && Math.abs(S.f - .5) < .012}
    ],
    draw(d, S){
      const {w,h} = d, o = cur, half = h*.56, cx = w/2, cy = half*.52, r = half*.17, mr = r/S.f, fit = Math.abs(S.f - 1) < .012, hid = S.f <= 1.012;
      // What you see: true angles, both to the same scale.
      const share = Math.min(1, 1/(S.f*S.f)), dark = hid ? 1 : share*.75;
      d.rect(0, 0, w, half, `rgb(${Math.round(70*(1-dark)+14)},${Math.round(105*(1-dark)+12)},${Math.round(140*(1-dark)+22)})`);
      if(hid) d.glow(cx, cy, r*2.4, "#e8f0ffaa"); else d.glow(cx, cy, r*2, "#ffd36b66");
      d.disc(cx, cy, r, C.sun);
      d.disc(cx, cy, mr, S.what === "moon" ? "#211b16" : S.what === "coin" ? "#5a3d22" : "#5c4433"); d.ring(cx, cy, mr, o.color, 1.5);
      d.text("What you see", 10, 18, "#e6ddc0");
      const by = half - 14, bw = r*2; d.line(cx - bw/2, by, cx + bw/2, by, C.ink, 1.5); d.line(cx-bw/2, by-4, cx-bw/2, by+4, C.ink, 1.5); d.line(cx+bw/2, by-4, cx+bw/2, by+4, C.ink, 1.5); d.text("Sun, 0.53°", cx + bw/2 + 8, by + 4, C.ink, "left", 11);
      // From the side: same triangle, angles stretched so you can see them.
      d.rect(0, half, w, 1, C.line); d.text("From the side (angles stretched)", 10, half + 18, C.muted);
      const ex = 22, ey = half + (h - half)*.56, sx = w - 34, reach = (sx - ex)*.46, ox = ex + reach*S.f, sun = 30, slope = sun/(sx - ex), size = slope*reach;
      d.glow(sx, ey, sun*1.5, "#ffd36b55"); d.disc(sx, ey, sun, C.sun); d.text("Sun", sx, ey + sun + 16, C.muted, "center", 11);
      const mine = size/(ox - ex);                                     // slope of the lines that just touch the thing
      d.fill([[ex,ey],[w, ey - mine*(w-ex)],[w, ey + mine*(w-ex)]], "#86c9bd1c");
      d.line(ex, ey, w, ey - mine*(w-ex), C.accent, 1.4); d.line(ex, ey, w, ey + mine*(w-ex), C.accent, 1.4);
      d.line(ex, ey, sx, ey - sun, "#ffd36b77", 1, [4,4]); d.line(ex, ey, sx, ey + sun, "#ffd36b77", 1, [4,4]);
      d.disc(ox, ey, size, o.color); d.text(o.name, ox, ey - size - 10, C.ink, "center", 11);
      d.disc(ex, ey, 6, C.blue); d.text("you", ex, ey + 22, C.blue, "center", 11);
      const a = ang(S)*DEG, deg = `${o.wide} ÷ ${o.say(dist(S))} = ${ang(S).toFixed(4)}, which is <b>${a.toFixed(2)}°</b>.`;
      const cmp = fit ? `<b>A perfect cover.</b> ${S.what === "moon" ? "The Sun is about 400 times wider, but also about 400 times further away." : S.what === "coin" ? "A tiny thing up close can look as wide as the Sun." : "Same angle, though it's 41 times wider than the Moon."}`
        : S.f < 1 ? `It looks <b>${AstroSim.fmt(1/S.f, 2)}×</b> as wide as the Sun.` : `It looks smaller: <b>${AstroSim.fmt(100/S.f)}%</b> as wide as the Sun.`;
      return `Size ÷ distance: ${deg}<br>${cmp}`;
    }
  });
});
