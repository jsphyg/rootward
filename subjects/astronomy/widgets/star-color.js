// Temperature sets a star's colour, its peak wavelength and which dark lines show. Used on: stellar-spectra.
LW.widget("star-color", function(el, lw, args){
  const C = AstroSim.C;
  // Approximate colour of a glowing body at temperature T (fit by Tanner Helland).
  function starRGB(T){ const t = Math.min(40000, Math.max(1000, T))/100, c = v => Math.round(Math.max(0, Math.min(255, v)));
    return [c(t <= 66 ? 255 : 329.7*Math.pow(t-60, -.1332)), c(t <= 66 ? 99.47*Math.log(t) - 161.1 : 288.1*Math.pow(t-60, -.0755)), c(t >= 66 ? 255 : t <= 19 ? 0 : 138.5*Math.log(t-10) - 305)]; }
  function waveRGB(l){ let r=0,g=0,b=0; if(l<440){ r=(440-l)/60; b=1; } else if(l<490){ g=(l-440)/50; b=1; } else if(l<510){ g=1; b=(510-l)/20; } else if(l<580){ r=(l-510)/70; g=1; } else if(l<645){ r=1; g=(645-l)/65; } else r=1;
    const f = l < 420 ? .4 + .6*(l-380)/40 : l > 700 ? .4 + .6*(750-l)/50 : 1; return `rgb(${Math.round(255*r*f)},${Math.round(255*g*f)},${Math.round(255*b*f)})`; }
  // How strong each family of lines is: a schematic bump around the temperature where it shows best.
  const bump = (T, peak, width) => Math.exp(-Math.pow(Math.log10(T/peak)/width, 2));
  const LINES = [
    {name:"hydrogen", at:[410.2,434,486.1,656.3], s:T => bump(T, 9500, .17)},
    {name:"helium", at:[447.1,587.6,667.8], s:T => bump(T, 20000, .15)},
    {name:"ionised helium", at:[468.6,541.2], s:T => T < 25000 ? 0 : Math.min(1, (T-25000)/10000)},
    {name:"ionised calcium", at:[393.4,396.8], s:T => bump(T, 5000, .17)},
    {name:"iron and other metals", at:[438,517,527], s:T => bump(T, 4600, .15)},
    {name:"titanium oxide", at:[495,545,616,705], s:T => T > 3900 ? 0 : Math.min(1, (3900-T)/700), wide:true}
  ];
  const cls = T => T >= 30000 ? "O" : T >= 10000 ? "B" : T >= 7500 ? "A" : T >= 6000 ? "F" : T >= 5200 ? "G" : T >= 3700 ? "K" : "M";
  const rnd = AstroSim.rand(Date.now() % 100000);
  const mystery = () => Math.round(Math.exp(Math.log(3000) + rnd()*(Math.log(32000) - Math.log(3000)))/100)*100;
  const near = S => Math.abs(Math.log10(S.T/S.secret)) < .045;
  AstroSim(el, args, {
    title: "Heat up a star",
    height: w => w*1.04,
    controls: [
      {id:"T", type:"range", label:"Surface temperature", min:2500, max:40000, log:true, value:5800, round:v => Math.round(v/100)*100, fmt:v => AstroSim.fmt(v) + " K"},
      {type:"button", label:"New mystery star", click:S => { S.secret = mystery(); S.solved = false; }}
    ],
    goals: [
      {text:"Make the hydrogen lines as strong as they get", test:S => bump(S.T, 9500, .17) > .97},
      {text:"Push the peak of the light out past red", test:S => 2.898e6/S.T > 700},
      {text:"Match the mystery star's lines (within about 10%)", test:S => S.solved}
    ],
    init: S => { S.secret = mystery(); },
    draw(d, S){
      const {w,h} = d, T = S.T, rgb = starRGB(T).join(",");
      // Light given out at each wavelength (Planck's law), scaled to its own peak.
      const planck = l => 1/(Math.pow(l,5)*(Math.exp(1.4388e7/(l*T)) - 1)), peak = 2.898e6/T, top = planck(peak);
      const L0 = 100, L1 = 1500, gx = 12, gw = w-24, gy = h*.42, gh = h*.3, X = l => gx + gw*(l-L0)/(L1-L0);
      for(let l=380;l<750;l+=4){ d.ctx.globalAlpha = .28; d.rect(X(l), gy-gh, X(l+4)-X(l)+1, gh, waveRGB(l)); } d.ctx.globalAlpha = 1;
      const pts = []; for(let l=L0;l<=L1;l+=6) pts.push([X(l), gy - gh*planck(l)/top]); d.path(pts, C.ink, 2);
      d.line(gx,gy,gx+gw,gy,C.muted,1);
      [200,500,1000,1500].forEach(l => d.text(l + (l === 1500 ? " nm" : ""), X(l), gy+15, C.muted, l === 1500 ? "right" : "center", 11));
      if(peak >= L0 && peak <= L1){ d.line(X(peak), gy-gh, X(peak), gy, C.warn, 1, [3,4]); }
      d.text("Light at each wavelength", gx, 16, C.muted);
      d.glow(w-42, 46, 36, `#${starRGB(T).map(v => v.toString(16).padStart(2,"0")).join("")}88`); d.disc(w-42, 46, 17, `rgb(${rgb})`);
      const strip = (y, temp, label) => {
        d.text(label, gx, y-6, C.muted);
        const X2 = l => gx + gw*(l-380)/340;
        for(let l=380;l<720;l+=2) d.rect(X2(l), y, X2(l+2)-X2(l)+1, 30, waveRGB(l));
        LINES.forEach(F => { const s = F.s(temp); if(s < .06) return; F.at.forEach(l => { d.ctx.globalAlpha = Math.min(1, s)*(F.wide ? .7 : .95); d.rect(X2(l) - (F.wide ? 4 : 1.2), y, F.wide ? 8 : 2.4, 30, "#000"); }); });
        d.ctx.globalAlpha = 1;
      };
      strip(h*.55, T, "Your star's spectrum");
      strip(h*.73, S.secret, "Mystery star");
      if(S.touched && near(S)) S.solved = true;
      const strong = LINES.filter(F => F.s(T) > .35).sort((a,b) => b.s(T) - a.s(T)).slice(0,2).map(F => F.name);
      d.text(S.solved && near(S) ? `Matched! It is ${AstroSim.fmt(S.secret)} K, class ${cls(S.secret)}.` : "Slide until your dark lines look the same.", gx, h*.73+50, S.solved && near(S) ? C.good : C.muted);
      return `Class <b>${cls(T)}</b>. Light peaks at <b>${AstroSim.fmt(peak)} nm</b>${peak < 380 ? " (ultraviolet)" : peak > 750 ? " (infrared)" : ""}.<br>Strongest lines: ${strong.length ? strong.join(" and ") : "only weak ones here"}.`;
    }
  });
});
