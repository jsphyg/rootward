// Two stars orbit their balance point; choose masses and gap, read the period. Used on: binary-stars.
LW.widget("binary", function(el, lw, args){
  const C = AstroSim.C, TAU = AstroSim.TAU;
  const period = S => Math.sqrt(Math.pow(S.a,3)/(S.m1 + S.m2));
  AstroSim(el, args, {
    title: "Weigh two stars",
    animate: true,
    height: w => w*1.08,
    controls: [
      {id:"m1", type:"range", label:"Mass of star A (yellow)", min:.3, max:6, step:.1, value:3, fmt:v => v.toFixed(1) + " Suns"},
      {id:"m2", type:"range", label:"Mass of star B (blue)", min:.3, max:6, step:.1, value:1, fmt:v => v.toFixed(1) + " Suns"},
      {id:"a", type:"range", label:"Average distance between them", min:2, max:30, step:1, value:10, fmt:v => v + " AU"}
    ],
    goals: [
      {text:"Make equal twins and watch them mirror each other", test:S => Math.abs(S.m1 - S.m2) < .05},
      {text:"Mystery solved: 20 AU apart, 50 years, B circles twice as wide as A", test:S => S.a === 20 && Math.abs(period(S) - 50) < 1.6 && Math.abs(S.m1/S.m2 - 2) < .12}
    ],
    init: S => { S.phase = 0; },
    draw(d, S, dt){
      const {w,h} = d, T = period(S), M = S.m1 + S.m2;
      S.phase = (S.phase + dt*5/T*TAU) % TAU;              // 5 years pass each second
      const a1 = S.a*S.m2/M, a2 = S.a*S.m1/M, cx = w/2, cy = h*.35, k = Math.min(w*.42, h*.29)/Math.max(S.a*.55, a1, a2);
      const ph = S.phase, x1 = cx + a1*k*Math.cos(ph), y1 = cy - a1*k*Math.sin(ph), x2 = cx - a2*k*Math.cos(ph), y2 = cy + a2*k*Math.sin(ph);
      d.stars(45, 17, 0, 0, w, h*.7);
      d.ring(cx,cy,a1*k,"#ffd36b55",1.2); d.ring(cx,cy,a2*k,"#9cc4ff55",1.2);
      d.line(x1,y1,x2,y2,"#f4e7b833",1);
      d.line(cx-5,cy,cx+5,cy,C.ink,1.5); d.line(cx,cy-5,cx,cy+5,C.ink,1.5);
      const r = m => 5 + 3.4*Math.cbrt(m);
      d.disc(x1,y1,r(S.m1),C.sun); d.disc(x2,y2,r(S.m2),C.blue);
      d.text("A", x1, y1+4, "#241811", "center", 11, 700); d.text("B", x2, y2+4, "#241811", "center", 11, 700);
      d.text("+ is the balance point", 10, 16, C.muted);
      // Seen edge on from below the picture: moving down the screen is coming toward you.
      d.text("↑ you look from this side", cx, h*.69, C.muted, "center", 11);
      const speed = a => TAU*a/T*4.74;                     // AU per year to km/s
      const v1 = speed(a1)*Math.cos(ph), v2 = -v1/speed(a1 || 1)*speed(a2);
      const vmax = Math.max(speed(a1), speed(a2), 1), gx = 12, gw = w-24, mid = gx+gw/2;
      const strip = (y, v, color, label) => { d.rect(gx, y, gw, 18, "#000"); d.line(mid, y, mid, y+18, C.line, 1);
        d.rect(mid + (v/Math.max(vmax,30))*gw*.4 - 1.5, y, 3, 18, color); d.text(label, gx+4, y+13, color, "left", 11); };
      d.text("One spectral line from each star", gx, h*.745, C.muted);
      strip(h*.76, v1, C.sun, "A"); strip(h*.85, v2, C.blue, "B");
      d.text("← blue (coming)", gx, h*.96, C.muted, "left", 11); d.text("(going) red →", gx+gw, h*.96, C.muted, "right", 11);
      return `One orbit takes <b>${AstroSim.sig(T,3)} years</b> (distance³ ÷ total mass, square root).<br>A's circle: ${a1.toFixed(1)} AU. B's circle: ${a2.toFixed(1)} AU.`;
    }
  });
});
