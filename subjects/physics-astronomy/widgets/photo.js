// Knock electrons out of metal with light. Used on: photons.
LW.widget("photo", function(el, lw, args){
  const C = PhysSim.C, M = {na:["Sodium",2.3], zn:["Zinc",4.3]}, E = S => 1240/S.nm, ke = S => E(S) - M[S.on][1];
  PhysSim(el, args, {
    title: "Knock electrons out of metal", animate: true, height: w => w*.7,
    controls: [
      {id:"nm", type:"range", label:"Wavelength", min:200, max:700, step:5, value:650, fmt:v => v + " nm, " + (v < 380 ? "ultraviolet" : v < 450 ? "violet" : v < 495 ? "blue" : v < 570 ? "green" : v < 590 ? "yellow" : v < 620 ? "orange" : "red")},
      {id:"b", type:"range", label:"Brightness", min:1, max:10, step:1, value:3},
      {id:"on", type:"choice", label:"Metal", options:[["na","Sodium (2.3 eV)"],["zn","Zinc (4.3 eV)"]], value:"zn"}
    ],
    goals: [
      {text:"Shine the brightest red light on zinc. Anything?", test:S => S.on === "zn" && S.nm >= 620 && S.b === 10},
      {text:"Free electrons from zinc with the dimmest light you can", test:S => S.on === "zn" && ke(S) > 0 && S.b === 1},
      {text:"Get faster electrons without making the light brighter", test:S => S.b <= 3 && ke(S) >= 1.5}
    ],
    init(S){ S.ph = []; S.el = []; S.due = 0; S.n = 0; },
    draw(d,S,dt){
      const {w,h} = d, col = PhysSim.light(S.nm), k = ke(S), px = 34, src = [w*.8,30]; S.due += dt*S.b*2.4; while(S.due > 1){ S.due--; S.ph.push([0, .22+.62*Math.random(), Math.random()]); }
      S.ph = S.ph.filter(p => { p[0] += dt*.9; if(p[0] < 1) return true; S.n++; if(k > 0 && p[2] < .5) S.el.push([px+14,h*p[1],.6+.8*Math.random()-.4, 0]); return false; });
      S.el = S.el.filter(e => { const v = Math.sqrt(Math.max(.02,k))*78; e[0] += v*dt; e[1] += v*(e[2]-.6)*.7*dt; return e[0] < w+10; });
      d.fill([[src[0]-6,src[1]-8],[src[0]+10,src[1]+10],[px+12,h*.9],[px+12,h*.16]],col+(S.b < 4 ? "12" : S.b < 8 ? "1f" : "2c")); d.rect(px-16,h*.12,28,h*.8,"#8d9296"); d.text(M[S.on][0],6,h-6,C.muted,"left",11); d.disc(src[0]+6,src[1]-4,13,C.muted); d.disc(src[0],src[1],8,col);
      S.ph.forEach(p => { const x = src[0]+(px+12-src[0])*p[0], y = src[1]+(h*p[1]-src[1])*p[0]; const ux = px+12-src[0], uy = h*p[1]-src[1], L = Math.hypot(ux,uy), q = []; const wl = 4+S.nm/90; for(let i=-10;i<=10;i+=1.5){ const s = Math.sin(i/wl*2*Math.PI)*3.5; q.push([x+ux/L*i-uy/L*s,y+uy/L*i+ux/L*s]); } d.path(q,col,1.8); });
      S.el.forEach(e => { d.disc(e[0],e[1],4,"#9cc4ff"); }); d.text("electrons: "+(k > 0 ? "coming out" : "none"),w-8,h-8,k > 0 ? "#9cc4ff" : C.muted,"right",12);
      return `Each packet carries 1240 ÷ ${S.nm} = <b>${E(S).toFixed(2)} eV</b>. ${M[S.on][0]} asks ${M[S.on][1]} eV to let an electron go.<br>${k > 0 ? `<b>Enough.</b> The electron leaves with up to ${k.toFixed(2)} eV. Brighter light frees more, but no faster.` : "<b>Not enough.</b> More packets do not help, because no two team up."}`;
    }
  });
});
