// A ripple tank worked out point by point. Modes: two (two sources), gap (waves through a gap). Used on: interference, diffraction.
LW.widget("ripples", function(el, lw, args){
  const C = PhysSim.C, two = args.lines[0] === "two", TAU = Math.PI*2, NX = 116;
  // Each point gets a wave size and timing once (re, im); every frame then only turns them.
  function field(S, w, h){
    const ny = Math.round(NX*h/w), wx = 12, cell = wx/NX, re = new Float32Array(NX*ny), im = new Float32Array(NX*ny), k = TAU/S.lam, src = [];
    if(two) src.push([6-S.gap/2,.6,1],[6+S.gap/2,.6,1]); else { const n = Math.max(3, Math.ceil(S.gap/S.lam*10)); for(let i=0;i<n;i++) src.push([6 - S.gap/2 + S.gap*(i+.5)/n, 2.4, S.gap/n/Math.sqrt(S.lam)]); }
    for(let j=0;j<ny;j++) for(let i=0;i<NX;i++){ const x = (i+.5)*cell, y = (j+.5)*cell; let a = 0, b = 0;
      if(!two && y < 2.4){ a = Math.cos(k*(y-2.4)); b = Math.sin(k*(y-2.4)); }
      else for(const s of src){ const r = Math.max(.12, Math.hypot(x-s[0],y-s[1])), q = s[2]/Math.sqrt(r)*(two ? 1 : (y-2.4)/r*.5+.5); a += q*Math.cos(k*r); b += q*Math.sin(k*r); }
      re[j*NX+i] = a; im[j*NX+i] = b; }
    return {key:[S.lam,S.gap,w].join(), ny, re, im};
  }
  PhysSim(el, args, {
    title: two ? "Stand between two speakers" : "Send waves through a gap", animate: true, height: w => w*.84,
    controls: [
      {id:"lam", type:"range", label:"Wavelength", min:.5, max:3, step:.1, value:1, fmt:v => v.toFixed(1) + " m"},
      {id:"gap", type:"range", label:two ? "Speakers apart" : "Width of the gap", min:two ? .4 : .5, max:two ? 6 : 8, step:.1, value:two ? 3 : 6, fmt:v => v.toFixed(1) + " m"},
      {id:"view", type:"choice", label:"Show", options:[["wave","Moving waves"],["size",two ? "Loud and quiet" : "Where it is strong"]], value:"wave"}
    ],
    goals: two ? [
      {text:"Tap a loud spot that is not in the middle", test:S => S.me && S.d > .8 && Math.abs(S.d - Math.round(S.d)) < .07},
      {text:"Tap a quiet spot", test:S => S.me && Math.abs(S.d - Math.floor(S.d) - .5) < .07},
      {text:"Move the speakers so close that no quiet lines are left", test:S => S.gap < S.lam/2}
    ] : [
      {text:"Keep the beam narrow and straight", test:S => S.gap/S.lam >= 7},
      {text:"Make the wave fan out all the way round", test:S => S.gap <= S.lam},
      {text:"Do that without moving the gap below 2 m", test:S => S.gap >= 2 && S.gap <= S.lam}
    ],
    init(S){ S.me = null; S.d = 0; },
    tap: two ? (x,y,S,w,h) => { if(y > 24) S.me = [x/w, y/h]; } : undefined,
    draw(d,S){
      const {w,h,ctx} = d; if(!S.f || S.f.key !== [S.lam,S.gap,w].join()) S.f = field(S,w,h);
      const f = S.f, cv = S.cv || (S.cv = document.createElement("canvas")); cv.width = NX; cv.height = f.ny; const c = cv.getContext("2d"), im = c.createImageData(NX,f.ny), a = -S.t*TAU*.7, co = Math.cos(a), si = Math.sin(a);
      for(let i=0;i<f.re.length;i++){ const size = S.view === "size", v = size ? Math.min(1,Math.hypot(f.re[i],f.im[i])/(two ? 1.2 : 1.3)) : Math.max(-1,Math.min(1,(f.re[i]*co - f.im[i]*si)/(two ? 1.1 : 1.2))), u = size ? v*v : (v+1)/2;
        im.data[i*4] = 20+(size ? 215 : 150)*u*u; im.data[i*4+1] = 22+(size ? 190 : 205)*u; im.data[i*4+2] = 26+(size ? 90 : 185)*u; im.data[i*4+3] = 255; }
      c.putImageData(im,0,0); ctx.imageSmoothingEnabled = true; ctx.drawImage(cv,0,0,w,h);
      const u = w/12;
      if(two){ [6-S.gap/2,6+S.gap/2].forEach(x => { d.disc(x*u,.6*u,8,C.warn); d.disc(x*u,.6*u,3,C.sky); });
        if(S.me){ const mx = S.me[0]*w, my = S.me[1]*h, r = [6-S.gap/2,6+S.gap/2].map(x => Math.hypot(mx/u-x, my/u-.6)); S.d = Math.abs(r[0]-r[1])/S.lam; [6-S.gap/2,6+S.gap/2].forEach(x => d.line(x*u,.6*u,mx,my,C.ink,1.5,[4,4])); d.disc(mx,my,7,C.ink); d.disc(mx,my,4,C.bad);
          const fr = Math.abs(S.d - Math.round(S.d)), say = fr < .1 ? "<b>Loud:</b> crest meets crest" : fr > .4 ? "<b>Quiet:</b> crest meets trough" : "In between"; return `${r[0].toFixed(1)} m and ${r[1].toFixed(1)} m: one wave came <b>${(S.d*S.lam).toFixed(1)} m</b> further, or ${S.d.toFixed(2)} wavelengths.<br>${say}.`; }
        return S.gap < S.lam/2 ? "The speakers are under half a wavelength apart, so the waves can never fully cancel." : "Tap anywhere to stand there. Bright means the air is squeezed, dark means it is stretched."; }
      const y = 2.4*u; d.rect(0,y-3,(6-S.gap/2)*u,6,"#a9824f"); d.rect((6+S.gap/2)*u,y-3,w,6,"#a9824f");
      const q = S.gap/S.lam, th = q > 1 ? Math.asin(1/q)*180/Math.PI : 90;
      return `The gap is <b>${q.toFixed(1)}</b> wavelengths wide.<br>${q <= 1 ? "<b>It fans out in every direction</b>, like sound through a doorway." : `Most of the wave stays within <b>${th.toFixed(0)}°</b> of straight ahead.${q > 6 ? " Nearly a beam, like light through a window." : ""}`}`;
    }
  });
});
