// Two light clocks, one flying past. Used on: special-relativity.
LW.widget("light-clock", function(el, lw, args){
  const C = PhysSim.C, gam = S => 1/Math.sqrt(1-S.v*S.v);
  PhysSim(el, args, {
    title: "Race two light clocks", animate: true, height: w => w*.8,
    controls: [{id:"v", type:"range", label:"Speed of the flying clock", min:0, max:.99, step:.01, value:.6, fmt:v => v.toFixed(2) + " c", change:S => zero(S)}],
    goals: [
      {text:"Make the flying clock tick at half speed", test:S => Math.abs(gam(S)-2) < .04},
      {text:"Match the lesson's table: γ = 1.25", test:S => Math.abs(S.v-.6) < .001 && S.c > 1},
      {text:"Find a speed where the two clocks almost agree", test:S => S.v > 0 && S.v <= .14}
    ],
    init: S => zero(S),
    draw(d,S,dt){
      const {w,h} = d, g = gam(S), L = h*.2, c = L*1.35, per = 2*L/c; S.c += dt; S.x += S.v*c*dt; if(S.x > w+30){ S.x = -30; S.trail = []; }
      const top1 = 30, saw = p => { const u = p%1; return u < .5 ? u*2 : 2-u*2; }, a = S.c/per, b = S.c/per/g, ya = top1+L*(1-saw(a)), top2 = h*.5, yb = top2+L*(1-saw(b));
      const clock = (x,t,y,color) => { d.rect(x-20,t-7,40,5,color); d.rect(x-20,t+L+2,40,5,color); d.disc(x,y,5,C.sun); };
      if(dt) S.trail.push([S.x,yb]); d.path(S.trail,"#ffd36b88",1.5); clock(w*.2,top1,ya,C.accent); d.line(w*.2,top1,w*.2,top1+L,"#ffd36b55",1.5); clock(S.x,top2,yb,C.warn);
      d.text("beside you",w*.2+30,top1+16,C.accent,"left",12); d.text(tick(a),w*.2+30,top1+42,C.accent,"left",20,600); d.text("flying past",w*.62,top1+16,C.warn,"left",12); d.text(tick(b),w*.62,top1+42,C.warn,"left",20,600);
      const yy = h*.88; d.line(12,yy,12+per*c*.5/L*60,yy,C.accent,4); d.line(12,yy+16,12+per*c*.5/L*60*Math.min(g,(w-24)/60),yy+16,C.warn,4); d.text("light's path for half a tick",12+66,yy+4,C.muted,"left",11);
      return `γ = <b>${g.toFixed(g < 1.01 ? 4 : 2)}</b>: for each second on the flying clock, ${g.toFixed(2)} s pass on yours.<br>Its light goes at the same speed, but has a longer slanted path to cover.`;
    }
  });
  function tick(v){ const n = Math.floor(v); return n + (n === 1 ? " tick" : " ticks"); }
  function zero(S){ S.c = 0; S.x = 20; S.trail = []; }
});
