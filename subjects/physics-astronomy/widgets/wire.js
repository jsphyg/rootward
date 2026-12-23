// Electrons in a wire. Modes: drift (current), ohm (ohms-law).
LW.widget("wire", function(el, lw, args){
  const C = PhysSim.C, ohm = args.lines[0] === "ohm", RHO = {copper:1.7e-8, nichrome:1.1e-6}, setup = S => { const r = PhysSim.rand(7); S.e = Array.from({length:46},() => [r(),r()*2-1,r()*6.28]); S.x = 0; };
  const pipe = (d,S,x,y,L,R,speed,dt) => { d.rect(x,y-R,L,R*2,"#8a5a34"); d.line(x,y-R,x+L,y-R,"#c98f4e",2); d.line(x,y+R,x+L,y+R,"#c98f4e",2); const n = Math.max(8,Math.round(46*R*L/(w0(d)*24))); S.e.slice(0,Math.min(46,n)).forEach(e => { e[0] = (((e[0]-speed*dt/L)%1)+1)%1; e[2] += dt*9; d.disc(x+4+e[0]*(L-8)+Math.cos(e[2]*1.3)*3,y+e[1]*(R-5)+Math.sin(e[2])*2.5,3,"#9cc4ff"); }); }, w0 = d => d.w-60;
  if(!ohm) return PhysSim(el, args, {
    title: "Watch electrons in a copper wire", animate: true, height: w => w*.74,
    controls: [
      {id:"on", type:"choice", label:"Switch", options:[[0,"Off"],[1,"On"]], value:0, change:S => { S.c = 0; S.x = 0; }},
      {id:"I", type:"range", label:"Current", min:.5, max:10, step:.5, value:5, fmt:v => v.toFixed(1) + " A"},
      {id:"A", type:"range", label:"Wire thickness", min:.5, max:3, step:.5, value:1, fmt:v => v.toFixed(1) + " mm²"}
    ],
    goals: [
      {text:"Switch on. Which gets to the lamp first, an electron or the light?", test:S => S.on === 1 && S.c > 1.5},
      {text:"Copy the worked example: 0.37 mm/s", test:S => S.on === 1 && Math.abs(S.I/S.A-5) < .01},
      {text:"Make the electrons drift faster than 1 mm/s", test:S => S.on === 1 && S.I/S.A/13.6 > 1}
    ],
    init(S){ setup(S); S.c = 0; },
    draw(d,S,dt){
      const {w,h} = d, v = S.on ? S.I*1/(8.5e28*1.6e-19*S.A*1e-6)*1000 : 0; if(S.on) S.c = (S.c||0)+dt; const R = 9+S.A*7, y = h*.26, L = w-86; pipe(d,S,14,y,L,R,v*18,dt); S.x += v*18*dt; const mx = 14+L-10-((S.x)%(L-20)); d.disc(mx,y,5,C.sun); d.text("one electron, marked",Math.max(60,Math.min(w-140,mx)),y-R-8,C.sun,"center",11);
      const lx = w-38; d.line(14+L,y,lx-14,y,"#c98f4e",3); if(S.on) d.glow(lx,y,14+S.I*3,"#f0cf6a"); d.ring(lx,y,14,C.muted,2); d.path([[lx-8,y+5],[lx-3,y-5],[lx+3,y+5],[lx+8,y-5]],S.on ? C.sun : C.muted,2); if(S.on){ d.arrow(w*.3,y+R+16,w*.3+50,y+R+16,C.warn,3); d.text("current",w*.3-6,y+R+20,C.warn,"right",11); d.arrow(w*.72,y+R+16,w*.72-40,y+R+16,"#9cc4ff",3); d.text("electrons",w*.72+6,y+R+20,"#9cc4ff","left",11); }
      const x = 14, yy = h*.66; d.text("time to cross one metre of wire",x,yy,C.muted,"left",12); const dr = v ? 1000/v : 0; d.text("an electron",x,yy+24,"#9cc4ff","left",12); d.text(v ? (dr > 3600 ? (dr/3600).toFixed(1)+" hours" : Math.round(dr/60)+" minutes") : "never",w-14,yy+24,C.ink,"right",15,600); d.text("the push that lights the lamp",x,yy+48,C.warn,"left",12); d.text(S.on ? "a few billionths of a second" : "switch is off",w-14,yy+48,C.ink,"right",12,600);
      return S.on ? `Drift: I ÷ (nAq) = <b>${v.toFixed(2)} mm/s</b>, slower than a snail.<br>Every electron starts moving almost at once, so the lamp lights straight away.` : "The wire is already full of electrons, jiggling but going nowhere. Switch it on.";
    }
  });
  const Rr = S => RHO[S.of]*S.L/(S.A*1e-6), I = S => S.V/Rr(S);
  PhysSim(el, args, {
    title: "Change the wire, watch the current", animate: true, height: w => w*.72,
    controls: [
      {id:"V", type:"range", label:"Voltage", min:0, max:24, step:1, value:6, fmt:v => v + " V"},
      {id:"L", type:"range", label:"Length", min:1, max:10, step:1, value:4, fmt:v => v + " m"},
      {id:"A", type:"range", label:"Thickness", min:.5, max:4, step:.5, value:2, fmt:v => v.toFixed(1) + " mm²"},
      {id:"of", type:"choice", label:"Made of", options:[["nichrome","Heater wire"],["copper","Copper"]], value:"nichrome"}
    ],
    goals: [
      {text:"Double the voltage from 6 V. What does the current do?", test:S => S.V === 12},
      {text:"Double the length, then double the thickness too", test:S => S.L === 8 && S.A === 4},
      {text:"Swap in copper at the same voltage", test:S => S.of === "copper" && S.V > 0}
    ],
    init: setup,
    draw(d,S,dt){
      const {w,h} = d, R = Rr(S), i = I(S), L = 50+(w-90)*S.L/10, r = 7+S.A*4.5; pipe(d,S,14,h*.2,L,r,Math.min(120,i/S.A*22),dt); d.text(`${S.L} m`,14+L/2,h*.2+r+16,C.muted,"center",11);
      const top = S.of === "copper" ? 1500 : 12, g = d.graph({x:44,y:h*.48,w:w-58,h:h*.38,xr:[0,24],yr:[0,top],xl:"voltage (V)",yl:"current (A)"}); g.curve([[0,0],[24,24/R]],C.accent,2.5); d.disc(g.X(S.V),Math.max(g.y,g.Y(i)),6,C.sun); [6,12,18].forEach(v => d.text(v,g.X(v),g.Y(0)+13,C.muted,"center",10)); d.text(top/2,39,g.Y(top/2)+4,C.muted,"right",10); d.text(top,39,g.Y(top)+8,C.muted,"right",10);
      const f = v => v >= 100 ? v.toFixed(0) : v >= 1 ? v.toFixed(2) : PhysSim.sig(v,2); return `R = <b>${f(R)} Ω</b>. I = ${S.V} ÷ ${f(R)} = <b>${f(i)} A</b>.<br>${S.of === "copper" && S.V ? "Almost no resistance: a <b>short circuit</b>. In real life it would melt or blow a fuse." : "Longer resists more. Thicker resists less, like a wider pipe."}`;
    }
  });
});
