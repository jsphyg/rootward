// Slide along the whole electromagnetic spectrum. Used on: em-spectrum.
LW.widget("spectrum", function(el, lw, args){
  const C = PhysSim.C, B = [["gamma rays",-14,-11,"from radioactive atoms","an atom's nucleus or smaller"],["X-rays",-11,-8,"used for seeing bones","about as big as an atom"],["ultraviolet",-8,Math.log10(4e-7),"the part of sunlight that burns skin","about as big as a large molecule or a virus"],["visible light",Math.log10(4e-7),Math.log10(7e-7),"the slice our eyes can see","about as big as a small bacterium"],["infrared",Math.log10(7e-7),-3,"the glow of warm things","from a bacterium to a pinhead"],["microwaves",-3,0,"used in ovens and radar","from a pinhead to a child"],["radio waves",0,4.01,"used for broadcasting","from a child to a mountain"]];
  const of = l => B.find(b => l < b[2]-1e-9)||B[6], pow = v => { const e = Math.floor(Math.log10(v)+1e-9), m = v/Math.pow(10,e); return `${m.toFixed(1)} × 10<sup>${String(e).replace("-","−")}</sup>`; }, len = m => m >= 1000 ? PhysSim.sig(m/1000,2)+" km" : m >= 1 ? PhysSim.sig(m,2)+" m" : m >= .01 ? PhysSim.sig(m*100,2)+" cm" : m >= .001 ? PhysSim.sig(m*1000,2)+" mm" : m >= 1e-6 ? PhysSim.sig(m*1e6,3)+" µm" : m >= 1e-10 ? PhysSim.sig(m*1e9,3)+" nm" : m >= 1e-12 ? PhysSim.sig(m*1e12,2)+" pm" : PhysSim.sig(m*1e15,2)+" fm";
  PhysSim(el, args, {
    title: "Slide along the whole spectrum", height: w => w*.66,
    controls: [{id:"l", type:"range", label:"Wavelength", min:-13, max:4, step:.02, value:-.9, fmt:v => len(Math.pow(10,v))}],
    goals: [
      {text:"Find visible light. How much of the slider is it?", test:S => of(S.l)[0] === "visible light"},
      {text:"Find a wave the size of an atom, 0.1 nm", test:S => Math.abs(S.l+10) < .06},
      {text:"Find the 12.5 cm wave that carries Wi-Fi", test:S => S.touched && Math.abs(S.l+.9) < .05 && S.moved}
    ],
    draw(d,S){
      const {w,h} = d, lam = Math.pow(10,S.l), f = 3e8/lam, eV = 1.24e-6/lam, b = of(S.l), X = v => 12+(v+13)/17*(w-24), y = h*.62; if(Math.abs(S.l+.9) > 1) S.moved = 1;
      const col = b[0] === "visible light" ? PhysSim.light(lam*1e9) : C.accent, k = 6.28/(14+(S.l+13)/17*(w*.8)); d.path(Array.from({length:201},(_,i) => [i/200*w,h*.24+Math.sin(i/200*w*k)*h*.13]),col,3); d.text("(wave not drawn to scale)",w-10,14,C.muted,"right",10);
      B.forEach(([n,a,z],i) => { const x0 = X(Math.max(-13,a)), x1 = X(Math.min(4,z)); if(n === "visible light"){ for(let j=0;j<8;j++) d.rect(x0+(x1-x0)*j/8,y-6,(x1-x0)/8+.5,38,PhysSim.light(400+300*(j+.5)/8)); } else d.rect(x0,y,x1-x0-1,26,["#5a4a7a","#4a5a86","#4b7896","#000","#8a4a3a","#7a6038","#5f6b42"][i]); }); [["gamma",-12],["X-ray",-9.5],["UV",-7.2],["infrared",-4.6],["micro",-1.5],["radio",2]].forEach(([t,v]) => d.text(t,X(v),y+17,C.ink,"center",10,600)); d.text("visible",X(-6.28),y-12,C.muted,"center",10); d.line(X(S.l),y-22,X(S.l),y+36,C.sun,2.5); d.disc(X(S.l),y-22,5,C.sun); d.text("short, high energy",12,y+54,C.muted,"left",11); d.text("long, low energy",w-12,y+54,C.muted,"right",11);
      return `<b>${b[0][0].toUpperCase()+b[0].slice(1)}</b>, ${b[3]}. Wave size: ${b[4]}.<br>f = c ÷ λ = ${pow(f)} Hz. Each photon: ${eV >= 1e6 ? PhysSim.sig(eV/1e6,2)+" MeV" : eV >= 1000 ? PhysSim.sig(eV/1000,2)+" keV" : eV >= .01 ? PhysSim.sig(eV,2)+" eV" : pow(eV)+" eV"}${eV > 10 ? ", <b>enough to break molecules</b>." : eV > 3.1 ? ", enough to harm skin." : ", too little to break molecules."}`;
    }
  });
});
