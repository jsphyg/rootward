// A charged particle in a magnetic field. Used on: magnetic-force.
LW.widget("bend", function(el, lw, args){
  const C = PhysSim.C, P = {p:["proton",1.67,1], a:["alpha particle",6.64,2], n:["negative ion of hydrogen",1.67,-1]};
  const rad = S => S.B ? P[S.of][1]*S.v/(Math.abs(P[S.of][2])*1.6*S.B) : Infinity; // cm: v in 10^6 m/s, B in tesla
  // Small circles start under the middle of the picture; wide ones come in from the left edge.
  const fire = S => { const r = rad(S), g = Math.sign(P[S.of][2]); S.p = r < 7.6 ? [0,-r*g] : [-11,r === Infinity ? 0 : -4*g]; S.a = 0; S.trail = [S.p.slice()]; S.turn = 0; };
  PhysSim(el, args, {
    title: "Steer a particle with a magnet", animate: true, height: w => w*.76,
    controls: [
      {id:"v", type:"range", label:"Speed", min:.2, max:3, step:.1, value:1, fmt:v => v.toFixed(1) + " million m/s", change:fire},
      {id:"B", type:"range", label:"Magnetic field", min:0, max:1, step:.05, value:.2, fmt:v => v.toFixed(2) + " T", change:fire},
      {id:"of", type:"choice", label:"Particle", options:[["p","Proton (+1)"],["a","Alpha (+2, 4 times heavier)"],["n","Negative ion (−1)"]], value:"p", change:fire}
    ],
    goals: [
      {text:"Copy the worked example: a proton in a 2.1 cm circle", test:S => S.of === "p" && Math.abs(rad(S)-2.09) < .05 && S.turn > 6},
      {text:"Make it bend the other way", test:S => S.of === "n" && S.B > 0},
      {text:"Make it go dead straight", test:S => S.B === 0},
      {text:"Double the speed. Does each lap take longer?", test:S => S.v >= 2 && S.turn > 6.2}
    ],
    init: fire,
    draw(d,S,dt){
      const {w,h} = d, k = w/22, X = p => [w/2+p[0]*k, h/2-p[1]*k], [name,m,q] = P[S.of], om = Math.abs(q)*1.6*S.B/m*4.2*Math.sign(q), sp = S.v*4.2; // slowed about 24 million times
      PhysSim.steps(S,dt,.004,s => { const a0 = S.a; S.a += om*s; S.turn += Math.abs(om*s); S.p = [S.p[0]+sp*Math.cos((a0+S.a)/2)*s, S.p[1]+sp*Math.sin((a0+S.a)/2)*s]; }); if(dt) S.trail.push(S.p.slice()); if(S.trail.length > 700) S.trail.shift(); if(Math.abs(S.p[0]) > 12 || Math.abs(S.p[1]) > 12) fire(S);
      if(S.B) for(let i=0;i<9;i++) for(let j=0;j<6;j++){ const x = w*(i+.5)/9, y = h*(j+.5)/6, z = 1.5+S.B*3.5; d.line(x-z,y-z,x+z,y+z,"#5f7f8a",1.4); d.line(x+z,y-z,x-z,y+z,"#5f7f8a",1.4); }
      d.path(S.trail.map(X),"#ffd36b99",2); const [x,y] = X(S.p), c = Math.cos(S.a), s = Math.sin(S.a), F = Math.abs(q)*1.6e-19*S.v*1e6*S.B, L = Math.min(46,F*4e14/Math.sqrt(1)); d.arrow(x,y,x+c*(16+S.v*9),y-s*(16+S.v*9),C.accent,3); if(S.B) d.arrow(x,y,x-s*(10+L)*Math.sign(q),y-c*(10+L)*Math.sign(q),C.warn,3); d.disc(x,y,m > 3 ? 9 : 6,q > 0 ? C.bad : "#9cc4ff"); d.text(q > 0 ? "+" : "−",x,y+4,C.sky,"center",12,700);
      d.text("velocity",8,h-22,C.accent,"left",11); d.text("magnetic push",8,h-8,C.warn,"left",11); d.line(w-8-2*k,h-10,w-8,h-10,C.muted,2); d.text("2 cm",w-8-k,h-16,C.muted,"center",11);
      if(!S.B) return "No field, no push: <b>it goes straight</b>.";
      const e = Math.floor(Math.log10(F)); return `Push: <b>${(F/Math.pow(10,e)).toFixed(1)} × 10<sup>${String(e).replace("-","−")}</sup> N</b>, always at right angles to the motion.<br>Circle radius: <b>${rad(S).toFixed(1)} cm</b>. Speed: still ${S.v.toFixed(1)} million m/s. (× marks: field into the page.)`;
    }
  });
});
