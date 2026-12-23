// Air particles pushed back and forth, with the real tone. Used on: sound.
LW.widget("loudspeaker", function(el, lw, args){
  const C = PhysSim.C, V = {air:[343,"Air"],water:[1480,"Water"],steel:[5960,"Steel"]};
  PhysSim(el, args, {
    title: "Watch the air carry a note", animate: true, height: w => w*.7,
    controls: [
      {id:"f", type:"range", label:"Frequency", min:110, max:1760, log:true, round:v => Math.round(v/10)*10, value:440, fmt:v => v + " Hz"},
      {id:"A", type:"range", label:"Loudness (size of the shake)", min:.1, max:1, step:.05, value:.6, fmt:v => Math.round(v*100) + "%"},
      {id:"in", type:"choice", label:"Through", options:[["air","Air"],["water","Water"],["steel","Steel"]], value:"air"},
      {type:"button", label:"Hear this note", click:S => PhysSim.tone(S.f,1.2,.02+.2*S.A)}
    ],
    goals: [
      {text:"Go up one octave from 440 Hz", test:S => S.f === 880},
      {text:"Squeeze the waves to under 40 cm in air", test:S => S.in === "air" && V.air[0]/S.f < .4},
      {text:"Play the same note through steel. What changes?", test:S => S.in === "steel" && S.f === 440}
    ],
    init(S){ const r = PhysSim.rand(4); S.p = Array.from({length:620},() => [r(),r()]); },
    draw(d,S){
      const {w,h} = d, [v] = V[S.in], lam = v/S.f, scale = (w-30)/3.2, L = lam*scale, k = 2*Math.PI/L, om = 2*Math.PI*v*scale/343*.23/L, y0 = 14, H = h*.48, amp = Math.min(S.A*11,L*.13), u = x => amp*Math.sin(k*x-om*S.t*4); d.rect(4,y0,10+u(0),H,"#8d9296"); S.p.forEach((p,i) => { const x = p[0]*(w-18); if(i > 1) d.disc(16+x+u(x),y0+p[1]*H,1.6,C.accent); }); const m = Math.round((w*.5-16)/7)*7, X = 16+m+u(m); d.line(16+m-16,y0+H*.5,16+m+16,y0+H*.5,C.line,1.5); d.disc(X,y0+H*.5,6,C.sun);
      const y = h*.76, pts = Array.from({length:121},(_,i) => { const x = i/120*(w-18); return [16+x,y+Math.cos(k*x-om*S.t*4)*S.A*22]; }); d.line(16,y,w,y,C.line,1); d.path(pts,C.warn,2.5); d.text("air pressure".replace("air ",S.in === "air" ? "air " : ""),16,h*.6,C.warn,"left",11); d.line(16,h-14,16+Math.min(w-30,L),h-14,C.muted,2); d.text((L > w-30 ? "one wavelength runs off the screen: " : "one wavelength: ")+(lam < 1 ? (lam*100).toFixed(0)+" cm" : lam.toFixed(1)+" m"),16,h-20,C.muted,"left",11);
      return `v = fλ: ${v} ÷ ${S.f} = <b>${lam < 1 ? (lam*100).toFixed(0)+" cm" : lam.toFixed(2)+" m"}</b> between squeezes.<br>The yellow particle only shakes on the spot. The squeeze is what travels.`;
    }
  });
});
