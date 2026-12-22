// Two close stars seen through a mirror of any size: the Airy pattern, with optional blur from the air. Used on: telescopes.
LW.widget("telescope", function(el, lw, args){
  const C = AstroSim.C, AS = 206265, N = 180, FIELD = 4; // the picture is 4 arcseconds wide
  const j1 = x => { // Bessel function J1 (Abramowitz and Stegun polynomial fit)
    const a = Math.abs(x);
    if(a < 8){ const y = x*x; return x*(72362614232+y*(-7895059235+y*(242396853.1+y*(-2972611.439+y*(15704.4826+y*-30.16036606)))))/(144725228442+y*(2300535178+y*(18583304.74+y*(99447.43394+y*(376.9991397+y))))); }
    const z = 8/a, y = z*z, t = a - 2.356194491;
    const p = 1+y*(.183105e-2+y*(-.3516396496e-4+y*(.2457520174e-5+y*-.240337019e-6)));
    const q = .04687499995+y*(-.2002690873e-3+y*(.8449199096e-5+y*(-.88228987e-6+y*.105787412e-6)));
    return Math.sign(x)*Math.sqrt(.636619772/a)*(Math.cos(t)*p - z*Math.sin(t)*q);
  };
  const limit = S => 1.22*S.wave/S.D*AS;                     // arcseconds
  const blur = S => S.air ? Math.hypot(limit(S), 1) : limit(S);
  const split = S => S.sep >= blur(S)*.98;
  let buf = null, key = "";
  AstroSim(el, args, {
    title: "Split a double star",
    height: w => w,
    controls: [
      {id:"D", type:"range", label:"Width of the mirror", min:.007, max:39, log:true, value:.1, fmt:v => v < 1 ? (v*1000).toFixed(0) + " mm" : v.toFixed(1) + " m"},
      {id:"sep", type:"range", label:"Gap between the two stars", min:.05, max:2, step:.05, value:.6, fmt:v => v.toFixed(2) + "″"},
      {id:"wave", type:"choice", label:"Light", options:[[5.5e-7,"Visible"],[2e-6,"Infrared"]], value:5.5e-7},
      {id:"air", type:"choice", label:"The air", options:[[1,"On the ground"],[0,"In space"]], value:0}
    ],
    goals: [
      {text:"Split the two stars", test:S => split(S)},
      {text:"Split a gap of 0.1″ or less", test:S => S.sep <= .101 && split(S)},
      {text:"From the ground, try a mirror 8 m wide or more on a gap under 0.9″", test:S => S.air === 1 && S.D >= 7.9 && S.sep < .9}
    ],
    draw(d, S){
      const {w,h} = d, k = [S.D, S.sep, S.wave, S.air].join();
      if(k !== key){
        key = k;
        buf = document.createElement("canvas"); buf.width = buf.height = N;
        const g = buf.getContext("2d"), img = g.createImageData(N,N), vals = new Float32Array(N*N);
        const fwhm = blur(S), sigma = fwhm/2.355, x1 = -S.sep/2, x2 = S.sep/2, px = FIELD/N;
        // Average a few points per pixel, so a very sharp image does not slip between pixels.
        const sub = Math.min(4, Math.max(1, Math.ceil(px/(limit(S)/2))));
        const psf = r => { if(S.air){ return Math.exp(-r*r/(2*sigma*sigma)); } const x = Math.PI*S.D*(r/AS)/S.wave; if(x < 1e-6) return 1; const v = 2*j1(x)/x; return v*v; };
        let max = 0;
        for(let j=0;j<N;j++) for(let i=0;i<N;i++){ let s = 0;
          for(let a=0;a<sub;a++) for(let b=0;b<sub;b++){ const x = (i + (a+.5)/sub - N/2)*px, y = (j + (b+.5)/sub - N/2)*px; s += psf(Math.hypot(x-x1,y)) + psf(Math.hypot(x-x2,y)); }
          vals[j*N+i] = s/(sub*sub); if(vals[j*N+i] > max) max = vals[j*N+i]; }
        for(let n=0;n<N*N;n++){ const v = Math.pow(vals[n]/max, .6); img.data[n*4] = 12 + 243*v; img.data[n*4+1] = 8 + 232*v; img.data[n*4+2] = 6 + 200*v; img.data[n*4+3] = 255; }
        g.putImageData(img,0,0);
      }
      d.ctx.imageSmoothingEnabled = true; d.ctx.drawImage(buf, 0, 0, w, h);
      const bar = w/FIELD;
      d.line(12, h-16, 12+bar, h-16, C.ink, 2); d.text("1″", 18+bar, h-12, C.ink);
      const light = Math.pow(S.D/.007, 2);
      d.text(`collects ${light < 100 ? AstroSim.fmt(light) : AstroSim.sig(light,2)}× the light of your eye`, w-10, 18, C.ink, "right");
      return `${split(S) ? "<b>Two stars.</b>" : "<b>One blob.</b>"} Finest detail this setup shows: about <b>${AstroSim.sig(blur(S),2)}″</b>.<br>${S.air && limit(S) < 1 ? "The air is the limit, not the mirror." : "The mirror's width sets the limit."}`;
    }
  });
});
