// Stop a person quickly or slowly. Used on: impulse.
LW.widget("crumple", function(el, lw, args){
  const C = PhysSim.C, P = 1050;
  PhysSim(el, args, {
    title: "Take longer to stop", animate: true, height: w => w*.76,
    controls: [
      {id:"T", type:"range", label:"Stopping time", min:.01, max:.4, log:true, round:v => Number(v.toPrecision(2)), value:.02, fmt:v => v + " s"},
      {type:"button", label:"Crash", click:(S,api) => { S.c = 0; S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Match the seatbelt: 10,500 N", test:S => Math.abs(S.T-.1) < .001},
      {text:"Bring the average force under 5000 N", test:S => P/S.T < 5000},
      {text:"See the hard dashboard: 105,000 N", test:S => S.T === .01}
    ],
    init(S){ S.c = 0; },
    draw(d,S,dt){
      const {w,h} = d, Q = .45, F = P/S.T; if(S.go){ S.c += dt*.22; if(S.c > Q){ S.c = 0; S.go = false; } } const c = Math.min(S.c,Q), t = Math.max(0,Math.min(S.T,c-.04)), v = c < .04 ? 15 : 15*(1+Math.cos(Math.PI*t/S.T))/2;
      const x = c < .04 ? 40+c*1500 : 100+(w-250)*Math.min(1,(t/S.T+Math.sin(Math.PI*t/S.T)/Math.PI)*S.T/.4), y = h*.2; d.line(0,y+26,w,y+26,C.line,2); const wx = 116+(w-250)*S.T/.4; d.rect(wx+6,y-22,10,48,"#8d9296"); d.rect(x+14,y-12,Math.max(0,wx+6-x-14),32,"#eda25e55"); d.disc(x,y-10,8,C.ink); d.line(x,y-2,x,y+14,C.ink,7); d.line(x,y+14,x+12,y+16,C.ink,5); d.text(v.toFixed(0)+" m/s",x,y-24,C.accent,"center",11);
      const g = d.graph({x:44,y:h*.5,w:w-58,h:h*.36,xr:[0,Q],yr:[0,Math.max(12000,F*1.65)],xl:"time (s)",yl:"force (N): the area is always 1050 N·s"}), f = q => q < .04 || q > .04+S.T ? 0 : F*Math.PI/2*Math.sin(Math.PI*(q-.04)/S.T), pts = Array.from({length:241},(_,i) => [i/240*Q,f(i/240*Q)]); const mid = Array.from({length:41},(_,i) => [.04+S.T*i/40,f(.04+S.T*Math.min(.9999,Math.max(.0001,i/40)))]); d.fill([[g.X(.04),g.Y(0)],...mid.map(p => [g.X(p[0]),g.Y(p[1])]),[g.X(.04+S.T),g.Y(0)]],"#eda25e77"); g.curve([[0,0],[.04,0],...mid,[.04+S.T,0],[Q,0]],C.warn,2); d.line(g.X(.04),g.Y(F),g.X(.04+S.T),g.Y(F),C.ink,1.5,[4,3]); d.text(PhysSim.fmt(F)+" average",Math.min(w-104,g.X(.04+S.T)+6),g.Y(F)+4,C.ink,"left",11); if(S.go) d.line(g.X(c),g.Y(0),g.X(c),g.y,C.accent,1);
      return `70 kg at 15 m/s has 1050 kg·m/s to lose, however it stops.<br>1050 ÷ ${S.T} s = <b>${PhysSim.fmt(F)} N</b> on average${F > 50000 ? ", enough to kill." : F > 15000 ? ", very dangerous." : ", about " + (F/686).toFixed(0) + " times the person's weight."}`;
    }
  });
});
