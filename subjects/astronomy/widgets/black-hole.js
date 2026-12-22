// Fire light past a non-spinning black hole. Solves d²u/dφ² + u = 1.5 u² (distances in Schwarzschild radii). Used on: black-holes.
LW.widget("black-hole", function(el, lw, args){
  const C = AstroSim.C, BC = 1.5*Math.sqrt(3); // closest aim that still escapes: 2.598
  function ray(b){
    const x0 = -30, r0 = Math.hypot(x0, b), phi0 = Math.atan2(b, x0);
    let u = 1/r0, v = Math.sqrt(Math.max(0, 1/(b*b) - u*u + u*u*u)), psi = 0; // psi = angle swept
    const pts = [[x0, b]], h = .01, f = q => 1.5*q*q - q;
    let fate = "lost";
    while(psi < 14){
      const k1u = v, k1v = f(u), k2u = v + h/2*k1v, k2v = f(u + h/2*k1u), k3u = v + h/2*k2v, k3v = f(u + h/2*k2u), k4u = v + h*k3v, k4v = f(u + h*k3u);
      u += h/6*(k1u + 2*k2u + 2*k3u + k4u); v += h/6*(k1v + 2*k2v + 2*k3v + k4v); psi += h;
      if(u >= 1){ fate = "in"; u = 1; }
      if(u <= 1/40){ fate = "out"; break; }
      const r = 1/u, phi = phi0 - psi; pts.push([r*Math.cos(phi), r*Math.sin(phi)]);
      if(fate === "in") break;
    }
    // Total bend: angle swept, plus what is left to sweep out to infinity, minus a straight line's share.
    const bend = psi + Math.asin(Math.min(1, b*u)) - phi0;
    return {pts, fate, bend: bend*180/Math.PI};
  }
  AstroSim(el, args, {
    title: "Shoot light at a black hole",
    height: w => w,
    controls: [
      {id:"b", type:"range", label:"Aim: how far off centre (in horizon radii)", min:.2, max:8, step:.01, value:4, fmt:v => v.toFixed(2)},
      {id:"fan", type:"choice", label:"Beam", options:[[0,"One ray"],[1,"Many rays"]], value:0}
    ],
    goals: [
      {text:"Lose a ray inside the horizon", test:S => ray(S.b).fate === "in"},
      {text:"Turn light right round: bend it more than 180°", test:S => { const r = ray(S.b); return r.fate === "out" && r.bend > 180; }},
      {text:"Bend a ray by less than 20°", test:S => { const r = ray(S.b); return r.fate === "out" && r.bend < 20; }}
    ],
    tap(x, y, S, w, h, api){ const b = Math.abs(h/2 - y)/(w/17); api.set("b", Math.round(Math.min(8, Math.max(.2, b))*100)/100); },
    draw(d, S){
      const {w,h} = d, k = w/17, cx = w/2, cy = h/2, P = p => [cx + p[0]*k, cy - p[1]*k];
      d.stars(70, 55, 0, 0, w, h);
      d.ring(cx,cy,1.5*k,"#eda25e88",1,[3,4]); d.disc(cx,cy,k,"#000"); d.ring(cx,cy,k,C.warn,1.5);
      if(S.fan) for(let b=-7.8;b<=7.81;b+=.6){ const r = ray(Math.abs(b)), flip = b < 0 ? -1 : 1; d.path(r.pts.map(p => P([p[0], p[1]*flip])), r.fate === "in" ? "#eda25e66" : "#86c9bd66", 1); }
      const one = ray(S.b);
      d.path(one.pts.map(P), one.fate === "in" ? C.warn : C.sun, 2.4);
      d.arrow(6, cy - S.b*k, 34, cy - S.b*k, C.sun, 2);
      d.text("event horizon", cx, cy + k + 16, C.warn, "center", 11);
      const verdict = one.fate === "in" ? "<b>Swallowed.</b> It crossed the event horizon." : one.fate === "lost" ? "<b>Circling.</b> It goes round and round at 1.5 radii." : `Bent by <b>${one.bend.toFixed(one.bend < 20 ? 1 : 0)}°</b>, then escaped.`;
      return `${verdict}<br>Aim closer than ${BC.toFixed(2)} radii and light cannot get away.`;
    }
  });
});
