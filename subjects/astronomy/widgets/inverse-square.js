// Light spreading over a growing square, and a match-the-brightness puzzle. Used on: brightness-distance.
LW.widget("inverse-square", function(el, lw, args){
  const C = AstroSim.C;
  const look = S => S.lum/(S.dist*S.dist);
  AstroSim(el, args, {
    title: "Spread the light",
    height: w => w*.98,
    controls: [
      {id:"dist", type:"range", label:"Distance of your star", min:1, max:12, step:.1, value:1, fmt:v => v.toFixed(1)},
      {id:"lum", type:"choice", label:"Power", options:[[1,"1 Sun"],[4,"4 Suns"],[9,"9 Suns"],[100,"100 Suns"]], value:1}
    ],
    goals: [
      {text:"Make the light 9 times fainter", test:S => S.lum === 1 && Math.abs(S.dist - 3) < .05},
      {text:"Make the 4-Sun star look like the near Sun", test:S => S.lum === 4 && Math.abs(S.dist - 2) < .05},
      {text:"Do the same with the 100-Sun star", test:S => S.lum === 100 && Math.abs(S.dist - 10) < .05}
    ],
    draw(d, S){
      const {w,h} = d, D = S.dist, top = h*.6;
      // One square patch of light, seen face on, at distance D: D squares wide.
      const x0 = 26, y0 = top*.5, x1 = x0 + 30 + (w - x0 - 180)*(D-1)/11, side = 10*D, gx = Math.min(x1 + 8, w - side - 8), gy = y0 - side/2;
      d.stars(40, 4, 0, 0, w, top);
      d.fill([[x0,y0],[gx,gy],[gx,gy+side]], "#ffd36b1f");
      d.line(x0,y0,gx,gy,"#ffd36b66",1); d.line(x0,y0,gx,gy+side,"#ffd36b66",1);
      const alpha = Math.max(.06, 1/(D*D));
      d.rect(gx, gy, side, side, `rgba(255,211,107,${alpha.toFixed(3)})`);
      for(let i=0;i<=Math.floor(D);i++){ d.line(gx+i*10, gy, gx+i*10, gy+side, C.line, 1); d.line(gx, gy+i*10, gx+side, gy+i*10, C.line, 1); }
      d.glow(x0,y0,24,"#ffd36bcc"); d.disc(x0,y0,7,C.sun);
      d.text("distance " + D.toFixed(1), gx + side/2, Math.min(gy+side+18, top-4), C.ink, "center");
      d.text(`Same light, spread over ${AstroSim.fmt(D*D, 1)} squares`, 10, 18, C.muted);
      // How bright each star looks.
      d.rect(0, top, w, 1, C.line);
      d.text("How bright they look to you", w/2, top+20, C.muted, "center");
      const spot = (x, b, label) => { const cy = top + (h-top)*.54; d.glow(x, cy, 4 + 26*Math.min(1.6, Math.sqrt(b)), "#ffd36baa"); d.disc(x, cy, Math.max(1.2, 9*Math.min(1.4, Math.sqrt(b))), b < .02 ? "#ffd36b88" : C.sun); d.text(label, x, h-12, C.ink, "center"); };
      spot(w*.27, 1, "Sun at distance 1");
      spot(w*.73, look(S), "Your star");
      const b = look(S), verdict = Math.abs(b-1) < .03 ? "<b>They look the same.</b>" : b > 1 ? "Your star looks brighter." : "Your star looks fainter.";
      return `Apparent brightness = power ÷ distance² = ${S.lum} ÷ ${D.toFixed(1)}² = <b>${AstroSim.sig(b,3)}</b>.<br>${verdict}`;
    }
  });
});
