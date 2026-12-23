// Split heat into work and waste. Used on: thermodynamics.
LW.widget("engine", function(el, lw, args){
  const C = PhysSim.C, best = S => S.Tc < S.Th ? 1-(S.Tc+273)/(S.Th+273) : 0;
  PhysSim(el, args, {
    title: "Run a heat engine", animate: true, height: w => w*.78,
    controls: [
      {id:"Th", type:"range", label:"Hot side", min:50, max:1200, step:10, value:500, fmt:v => v + " °C (" + (v+273) + " K)"},
      {id:"Tc", type:"range", label:"Cold side", min:0, max:300, step:1, value:20, fmt:v => v + " °C (" + (v+273) + " K)"},
      {id:"e", type:"range", label:"Share you try to turn into work", min:0, max:100, step:1, value:30, fmt:v => v + "%"}
    ],
    goals: [
      {text:"Ask for more than nature allows", test:S => S.e/100 > best(S)},
      {text:"Run it honestly at 60% or more", test:S => S.e >= 60 && S.e/100 <= best(S)},
      {text:"Make both sides the same temperature. What can you get?", test:S => S.Th === S.Tc}
    ],
    draw(d,S){
      const {w,h} = d, m = best(S), ok = S.e/100 <= m+1e-9, x = w*.32, W = 74, y1 = 34, y2 = h-30, ym = h*.48; d.rect(x-80,8,160,26,"#c4552f"); d.text("hot, "+S.Th+" °C",x,26,C.ink,"center",13,600); d.rect(x-80,h-34,160,26,"#3f6f8f"); d.text("cold, "+S.Tc+" °C",x,h-16,C.ink,"center",13,600);
      const e = ok ? S.e/100 : 0, ww = W*e, wc = W-ww; if(ok){ d.fill([[x-W/2,y1],[x+W/2,y1],[x+W/2,ym-20],[x-W/2,ym-20]],"#c4552f88"); d.fill([[x-W/2,ym+20],[x-W/2+wc,ym+20],[x-W/2+wc,h-34],[x-W/2,h-34]],"#3f6f8faa"); if(ww > .5) d.fill([[x+30,ym-ww/2],[w-70,ym-ww/2],[w-70,ym+ww/2],[x+30,ym+ww/2]],C.good); const n = 7; for(let i=0;i<n;i++){ const p = (S.t*.45+i/n)%1; d.disc(x-W/2+8+(i*23%(W-16)),y1+(ym-20-y1)*p,3,C.sun); if(wc > 8) d.disc(x-W/2+4+(i*17%Math.max(1,wc-8)),ym+20+(h-54-ym)*p,3,"#9cc4ff"); if(ww > 8) d.disc(x+36+(w-110-x)*p,ym-ww/2+4+(i*13%Math.max(1,ww-8)),3,C.sky); } }
      d.disc(x,ym,34,"#4a3526"); d.ring(x,ym,34,ok ? C.muted : C.bad,3); const a = ok ? S.t*S.e*.06 : 0; for(let i=0;i<6;i++){ const b = a+i*Math.PI/3; d.line(x+Math.cos(b)*8,ym+Math.sin(b)*8,x+Math.cos(b)*28,ym+Math.sin(b)*28,ok ? C.ink : C.bad,3); }
      d.text("100 J in",x+W/2+8,h*.24,C.warn,"left",12); d.text(ok ? (100-S.e)+" J wasted" : "",x+W/2+8,h*.77,"#9cc4ff","left",12); d.text(ok ? S.e+" J" : "impossible",w-10,ym-Math.max(20,ww/2+8),ok ? C.good : C.bad,"right",16,700); d.text(ok ? "work" : "",w-10,ym+5,C.muted,"right",12);
      return `Best possible: 1 − ${S.Tc+273} ÷ ${S.Th+273} = <b>${(m*100).toFixed(0)}%</b>.<br>${ok ? `Energy adds up: ${S.e} + ${100-S.e} = 100 J. Some heat must always go to the cold side.` : `<b>No engine can do ${S.e}%</b> between these temperatures, however well it is built.`}`;
    }
  });
});
