// The colour and brightness of a hot object. Used on: blackbody-radiation.
LW.widget("glow", function(el, lw, args){
  const C = PhysSim.C, pl = (l,T) => { const x = 1.4388e7/(l*T); return x > 600 ? 0 : 1/(Math.pow(l,5)*(Math.exp(x)-1)); }; // l in nm
  const g = (x,m,a,b) => Math.exp(-.5*Math.pow((x-m)/(x < m ? a : b),2)), xyz = l => [1.056*g(l,599.8,37.9,31)+.362*g(l,442,16,26.7)-.065*g(l,501.1,20.4,26.2), .821*g(l,568.8,46.9,40.5)+.286*g(l,530.9,16.3,31.1), 1.217*g(l,437,11.8,36)+.681*g(l,459,26,13.8)];
  const colour = T => { let s = [0,0,0]; for(let l=380;l<=740;l+=10){ const p = pl(l,T), c = xyz(l); s = s.map((v,i) => v+p*c[i]); } const [X,Y,Z] = s, r = [3.241*X-1.537*Y-.499*Z,-.969*X+1.876*Y+.042*Z,.056*X-.204*Y+1.057*Z].map(v => Math.max(0,v)), m = Math.max(...r), k = Math.min(1,Math.max(0,(T-650)/900)); return r.map(v => Math.round(255*Math.pow(v/m,1/2.2)*k+38*(1-k))); };
  PhysSim(el, args, {
    title: "Heat it up", height: w => w*.86,
    controls: [{id:"T", type:"range", label:"Temperature", min:300, max:12000, log:true, round:v => Number(v.toPrecision(2)), value:1000, fmt:v => v.toLocaleString("en-US") + " K"}],
    goals: [
      {text:"Set the Sun's surface, 5800 K. Where is the peak?", test:S => S.T === 5800},
      {text:"Find an object that glows but looks dark to your eyes", test:S => S.T < 700},
      {text:"Give out 16 times the power it had at 3000 K", test:S => S.T === 6000}
    ],
    draw(d,S){
      const {w,h} = d, {T} = S, c = colour(T), rgb = "#"+c.map(v => v.toString(16).padStart(2,"0")).join(""), pk = 2.9e6/T, cx = w*.2, cy = h*.2; if(T > 900) d.glow(cx,cy,Math.min(80,34+T/200),rgb); d.disc(cx,cy,28,rgb); d.ring(cx,cy,28,C.line,1); const P = 5.67e-8*Math.pow(T,4), pw = P >= 1e6 ? PhysSim.sig(P/1e6,2)+" MW" : P >= 1e3 ? PhysSim.sig(P/1e3,2)+" kW" : PhysSim.sig(P,2)+" W"; d.text("each square metre gives out",w*.4,h*.12,C.muted,"left",12); d.text(pw,w*.4,h*.12+26,C.ink,"left",22,600); d.text("peak at "+(pk >= 1000 ? PhysSim.sig(pk/1000,2)+" µm" : PhysSim.sig(pk,2)+" nm"),w*.4,h*.12+48,C.sun,"left",13,600);
      const top = Math.max(2000,pk*3), G = d.graph({x:20,y:h*.45,w:w-34,h:h*.42,xr:[0,top],yr:[0,1.12],xl:"wavelength (nm)",yl:"brightness (scaled to fit)"}); for(let l=400;l<700;l+=6) d.rect(G.X(l),G.y,G.X(l+6)-G.X(l)+.6,G.Y(0)-G.y,PhysSim.light(l)); d.rect(G.X(400),G.y,G.X(700)-G.X(400),G.Y(0)-G.y,"rgba(26,18,13,.55)"); d.text("visible",Math.max(44,G.X(550)),G.y+12,C.ink,"center",10); const m = pl(pk,T); G.curve(l => l < 5 ? 0 : pl(l,T)/m,C.accent,3); d.line(G.X(pk),G.Y(1),G.X(pk),G.Y(0),C.sun,1.5,[4,3]); [.25,.5].forEach(q => { const v = Number((top*q).toPrecision(2)); d.text(v.toLocaleString("en-US"),G.X(v),G.Y(0)+13,C.muted,"center",10); });
      const see = T < 700 ? "no visible glow, only infrared" : T < 1200 ? "dull red" : T < 2200 ? "orange" : T < 4000 ? "yellowish orange" : T < 5300 ? "pale yellow" : T < 7000 ? "nearly white" : "bluish white"; return `λ = 2.9 × 10<sup>−3</sup> ÷ ${T.toLocaleString("en-US")} = <b>${pk >= 1000 ? PhysSim.sig(pk/1000,2)+" µm" : PhysSim.sig(pk,2)+" nm"}</b>. To your eye: <b>${see}</b>.<br>Twice as hot means 16 times the power, and a peak at half the wavelength.`;
    }
  });
});
