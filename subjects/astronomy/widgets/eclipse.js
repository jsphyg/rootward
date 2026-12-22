// Line up Sun, Moon and Earth: total, annular, partial and lunar eclipses. Used on: eclipses.
LW.widget("eclipse", function(el, lw, args){
  const C = AstroSim.C, D = 180/Math.PI;
  const SUN = .2666, moonR = km => Math.asin(1737/km)*D, umbraR = km => (Math.asin(6378/km)*D + .0024 - SUN)*1.02, penR = km => Math.asin(6378/km)*D + .0024 + SUN;
  function overlap(R, r, x){ // share of circle R covered by circle r at centre distance x
    if(x >= R + r) return 0; if(x <= Math.abs(R - r)) return r >= R ? 1 : (r*r)/(R*R);
    const a = Math.acos((x*x + R*R - r*r)/(2*x*R)), b = Math.acos((x*x + r*r - R*R)/(2*x*r));
    return (R*R*(a - Math.sin(2*a)/2) + r*r*(b - Math.sin(2*b)/2))/(Math.PI*R*R);
  }
  function solar(S){ const m = moonR(S.km), x = Math.abs(S.off);
    if(x >= m + SUN) return "none"; if(x <= Math.abs(m - SUN) + 1e-9) return m >= SUN ? "total" : "annular"; return "partial"; }
  function lunar(S){ const m = moonR(S.km), x = Math.abs(S.off), u = umbraR(S.km);
    return x + m <= u ? "total" : x - m < u ? "partial" : x - m < penR(S.km) ? "faint" : "none"; }
  AstroSim(el, args, {
    title: "Line them up",
    height: w => w*.72,
    controls: [
      {id:"kind", type:"choice", label:"Moon at", options:[["solar","New (solar)"],["lunar","Full (lunar)"]], value:"solar"},
      {id:"off", type:"range", label:"Moon above or below the line", min:-5, max:5, step:.02, value:2.4, fmt:v => Math.abs(v).toFixed(2) + "°" + (v > 0 ? " above" : v < 0 ? " below" : "")},
      {id:"km", type:"range", label:"Moon's distance", min:363300, max:405500, step:100, value:384400, fmt:v => AstroSim.fmt(v) + " km"}
    ],
    goals: [
      {text:"Cover the Sun completely: a total eclipse", test:S => S.kind === "solar" && solar(S) === "total"},
      {text:"Leave a ring of fire: an annular eclipse", test:S => S.kind === "solar" && solar(S) === "annular"},
      {text:"Turn the whole Moon red", test:S => S.kind === "lunar" && lunar(S) === "total"}
    ],
    draw(d, S){
      const {w,h} = d, cx = w/2, cy = h/2, m = moonR(S.km);
      if(S.kind === "solar"){
        const state = solar(S), cover = overlap(SUN, m, Math.abs(S.off));
        const k = h*.22/SUN, my = cy - S.off*k;
        const dim = state === "total" ? 1 : cover;
        d.rect(0,0,w,h, `rgb(${Math.round(70*(1-dim)+14)},${Math.round(105*(1-dim)+10)},${Math.round(140*(1-dim)+20)})`);
        if(state === "total"){ d.stars(40, 5, 0, 0, w, h); d.glow(cx,cy,SUN*k*2.6,"#e8f0ffcc"); }
        d.disc(cx,cy,SUN*k,C.sun);
        d.disc(cx,my,m*k,"#14100c");
        d.ring(cx,my,m*k,"#f4e7b855",1,[3,4]);
        const label = {none:"No eclipse: the Moon misses the Sun.", partial:`Partial eclipse: <b>${Math.round(cover*100)}%</b> of the Sun's disc is hidden.`, total:"<b>Total eclipse.</b> The sky goes dark and the corona appears.", annular:"<b>Annular eclipse.</b> The Moon is too far away to cover the whole Sun."}[state];
        return `${label}<br>Moon looks <b>${(2*m).toFixed(3)}°</b> wide, Sun <b>${(2*SUN).toFixed(3)}°</b>.`;
      }
      const state = lunar(S), u = umbraR(S.km), p = penR(S.km), k = h*.34/p, my = cy - S.off*k;
      d.stars(50, 9, 0, 0, w, h);
      d.disc(cx,cy,p*k,"#2a2017"); d.disc(cx,cy,u*k,"#070403");
      d.ring(cx,cy,u*k,C.line,1); d.text("Earth's shadow", cx, cy - p*k - 6 > 12 ? cy - p*k - 6 : 14, C.muted, "center");
      if(my > -40 && my < h+40){
        d.disc(cx,my,m*k,"#d9d2bd");
        d.ctx.save(); d.ctx.beginPath(); d.ctx.arc(cx,my,m*k,0,AstroSim.TAU); d.ctx.clip();
        d.disc(cx,cy,p*k,"#00000033"); d.disc(cx,cy,u*k,"#9a3b22"); d.ctx.restore();
      } else d.text(S.off > 0 ? "The Moon is above, out of view ↑" : "The Moon is below, out of view ↓", cx, S.off > 0 ? 34 : h-12, C.ink, "center");
      const label = {none:"No eclipse: the full Moon misses the shadow.", faint:"Only the faint outer shadow touches it. Hard to notice.", partial:"<b>Partial lunar eclipse.</b> Part of the Moon is in the dark shadow.", total:"<b>Total lunar eclipse.</b> Only red light bent through our air reaches the Moon."}[state];
      return label;
    }
  });
});
