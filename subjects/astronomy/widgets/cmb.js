// Stretch the young universe until the fog of electrons clears and its glow turns to microwaves. Used on: cmb.
LW.widget("cmb", function(el, lw, args){
  const C = AstroSim.C, TAU = AstroSim.TAU;
  const Z0 = 3000;
  // Age against redshift (rounded standard values), joined smoothly on log scales.
  const AGE = [[3000,6e4],[1500,2e5],[1100,3.8e5],[500,1.3e6],[100,1.65e7],[30,1e8],[10,4.7e8],[3,2.2e9],[1,5.9e9],[0,1.38e10]];
  const age = z => { for(let i=1;i<AGE.length;i++) if(z >= AGE[i][0]){ const [za,ta] = AGE[i-1], [zb,tb] = AGE[i], f = Math.log((za+1)/(z+1))/Math.log((za+1)/(zb+1)); return Math.exp(Math.log(ta) + f*(Math.log(tb) - Math.log(ta))); } return 6e4; };
  const years = t => t < 1e6 ? AstroSim.sig(t,2) + " years" : t < 1e9 ? AstroSim.sig(t/1e6,2) + " million years" : AstroSim.sig(t/1e9,3) + " billion years";
  const zOf = S => (1 + Z0)/S.s - 1;                 // s = how many times space has stretched since z = 3000
  const rnd = AstroSim.rand(5);
  const nuclei = Array.from({length:36}, () => ({x:rnd(), y:rnd(), a:rnd()*TAU}));
  const light = Array.from({length:14}, () => ({x:rnd(), y:rnd(), a:rnd()*TAU, trail:[]}));
  AstroSim(el, args, {
    title: "Clear the cosmic fog",
    animate: true,
    height: w => w,
    controls: [{id:"s", type:"range", label:"Stretch space", min:1, max:3001, log:true, value:1, fmt:v => AstroSim.sig((v),3) + "×"}],
    goals: [
      {text:"Cool the universe until light flies free", test:S => zOf(S) <= 1100},
      {text:"Stretch the glow all the way into microwaves", test:S => 2.898/(2.725*(1+zOf(S))) >= 1}
    ],
    draw(d, S, dt){
      const {w,h} = d, z = Math.max(0, zOf(S)), T = 2.725*(1+z), atoms = T <= 3000, peak = 2.898e-3/T;   // metres
      const bg = atoms ? `rgb(${Math.round(20 + 50*Math.max(0,(T-300)/2700))},${Math.round(12 + 14*Math.max(0,(T-300)/2700))},10)` : `rgb(${Math.round(Math.min(150, 90 + (T-3000)/60))},${Math.round(Math.min(80, 45 + (T-3000)/120))},18)`;
      d.rect(0,0,w,h,bg);
      // Spacing grows as space stretches (drawn much less than the real stretch).
      const grow = 1 + Math.log10(S.s)*.28, P = p => [w/2 + (p.x-.5)*w*grow, h*.44 + (p.y-.5)*h*.8*grow];
      nuclei.forEach(n => { const [x,y] = P(n); d.disc(x,y,4,C.ink);
        if(atoms) d.ring(x,y,8,"#9cc4ff",1);
        else { n.a += dt*3; d.disc(x + 10*Math.cos(n.a*1.7), y + 10*Math.sin(n.a), 2, "#9cc4ff"); } });
      // Light: drawn as a wavy streak; its wavelength is shown stretched (not to scale).
      const wl = 6 + 9*Math.log10(3000*3/T + 1)*1.7, color = T > 3500 ? "#ffd58a" : T > 2000 ? "#ffa25c" : T > 500 ? "#e0603c" : "#b9564e";
      light.forEach((p,i) => {
        const speed = .22; p.x += Math.cos(p.a)*speed*dt; p.y += Math.sin(p.a)*speed*dt;
        if(!atoms && dt && rnd() < dt*5) p.a = rnd()*TAU;           // bounced off an electron
        p.x = (p.x + 1) % 1; p.y = (p.y + 1) % 1;
        const x = p.x*w, y = p.y*h*.88, len = atoms ? 34 : 16, ux = Math.cos(p.a), uy = Math.sin(p.a), pts = [];
        for(let q=0;q<=len;q+=2){ const off = 3.5*Math.sin(TAU*q/wl); pts.push([x - ux*q - uy*off, y - uy*q + ux*off]); }
        d.path(pts, color, 1.8);
      });
      d.rect(0, h-28, w, 28, "#1a110ccc");
      d.text(atoms ? "Atoms have formed: light travels straight" : "Free electrons: light keeps bouncing", w/2, h-9, C.ink, "center");
      const wave = peak < 1e-6 ? AstroSim.fmt(peak*1e9) + " nm" : peak < 1e-3 ? AstroSim.sig(peak*1e6,2) + " µm" : AstroSim.sig(peak*1e3,2) + " mm";
      return `Age: about <b>${years(age(z))}</b>. Temperature: <b>${AstroSim.sig(T, T > 100 ? 2 : 3)} K</b>.<br>The glow peaks at <b>${wave}</b>${peak >= 1e-3 ? ", which is microwaves" : peak > 7.5e-7 ? ", infrared" : ""}.`;
    }
  });
});
