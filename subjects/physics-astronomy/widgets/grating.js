// Send light through many slits. Used on: diffraction.
LW.widget("grating", function(el, lw, args){
  const C = PhysSim.C, D = 180/Math.PI, sn = (S,n,l) => n*(l||S.l)*1e-9*S.N*1000;
  PhysSim(el, args, {
    title: "Split light with a grating", height: w => w*.86,
    controls: [
      {id:"l", type:"range", label:"Wavelength", min:400, max:700, step:10, value:500, fmt:v => v + " nm"},
      {id:"N", type:"range", label:"Lines per millimetre", min:100, max:1200, step:50, value:300},
      {id:"on", type:"choice", label:"Light", options:[["one","One colour"],["white","White"]], value:"one"}
    ],
    goals: [
      {text:"Copy the worked example: 17.5° and 36.9°", test:S => S.on === "one" && S.l === 600 && S.N === 500},
      {text:"Spread the lines so far that only the first order is left", test:S => S.on === "one" && sn(S,1) <= 1 && sn(S,2) > 1},
      {text:"Make a rainbow out of white light", test:S => S.on === "white"}
    ],
    draw(d,S){
      const {w,h} = d, x0 = w/2, y0 = h-40, R = h-74; const c = d.ctx; c.strokeStyle = C.line; c.lineWidth = 2; c.beginPath(); c.arc(x0,y0,Math.min(R,w/2-34),Math.PI,0); c.stroke(); const r = Math.min(R,w/2-34); d.line(x0,h,x0,y0,S.on === "one" ? PhysSim.light(S.l) : C.ink,5); for(let i=-9;i<=9;i++) d.rect(x0+i*5-1.5,y0-3,3,6,C.muted); let top = 0;
      const beam = (n,l,lab,wd) => { const s = sn(S,n,l); if(Math.abs(s) > 1) return false; const a = Math.asin(s), e = [x0+Math.sin(a)*r,y0-Math.cos(a)*r]; d.line(x0,y0,e[0],e[1],PhysSim.light(l),wd); if(lab){ d.disc(e[0],e[1],5,PhysSim.light(l)); if(n >= 0) d.text(n ? (a*D).toFixed(1)+"°" : "0°",x0+Math.sin(a)*(r+(n%2 ? 17 : 30))+(n ? 3 : 0),y0-Math.cos(a)*(r+(n%2 ? 15 : 28))+4,C.ink,"center",11,600); } return true; };
      if(S.on === "one"){ for(let n=0;n<=30;n++) if(beam(n,S.l,n < 4,3)){ top = n; if(n) beam(-n,S.l,n < 4,3); } } else { for(let n=1;n<=2;n++) for(let l=700;l>=400;l-=6){ beam(n,l,false,2); beam(-n,l,false,2); } d.line(x0,y0,x0,y0-r,C.ink,4); }
      return S.on === "white" ? `The middle line stays white. To each side, violet bends least and red most.<br>First rainbow: ${(Math.asin(sn(S,1,400))*D).toFixed(1)}° to ${(Math.asin(sn(S,1,700))*D).toFixed(1)}°.${sn(S,2,700) < 1 ? " The second is wider." : ""}` : `Slit spacing d = <b>${PhysSim.sig(1000/S.N,3)} µm</b>. sin θ = λ ÷ d = ${sn(S,1).toFixed(3)}, so θ = <b>${(Math.asin(sn(S,1))*D).toFixed(1)}°</b>.<br>${top} bright line${top === 1 ? "" : "s"} on each side of the middle.`;
    }
  });
});
