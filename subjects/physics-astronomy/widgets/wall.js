// Throw a ball at a wall: stop or bounce. Used on: momentum.
LW.widget("wall", function(el, lw, args){
  const C = PhysSim.C, f = v => PhysSim.fmt(v,2), reset = S => { S.c = 0; S.go = S.end = false; };
  PhysSim(el, args, {
    title: "Stop it or bounce it", animate: true, height: w => w*.72,
    controls: [
      {id:"m", type:"range", label:"Mass", min:.1, max:1, step:.1, value:.2, fmt:v => v.toFixed(1) + " kg", change:reset},
      {id:"v", type:"range", label:"Speed", min:1, max:10, step:1, value:5, fmt:v => v + " m/s", change:reset},
      {id:"e", type:"choice", label:"The ball is", options:[[0,"Clay: it stops"],[.5,"A bit bouncy"],[1,"Perfectly bouncy"]], value:0, change:reset},
      {type:"button", label:"Throw", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Copy the worked example: a change of 2 kg·m/s", test:S => S.end && S.e === 1 && Math.abs(2*S.m*S.v-2) < .01},
      {text:"Get that same change with a ball that only stops", test:S => S.end && S.e === 0 && Math.abs(S.m*S.v-2) < .01}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, wx = w*.84, y = h*.3; if(S.go){ S.c += dt; if(S.c > .9) S.end = true; if(S.c > 2.4) S.go = false; } const r = 7+S.m*9, hit = S.c >= .8, x = hit ? wx-r-S.e*(S.c-.8)*150 : wx-r-(.8-S.c)*(w*.72)/.8; d.rect(wx,8,16,h*.46,"#8d9296"); d.line(0,h*.46,w,h*.46,C.line,2); d.disc(x,y,r,C.sun); const L = S.v*6; if(!hit) d.arrow(x+r+2,y,x+r+2+L,y,C.accent,4); else if(S.e) d.arrow(x-r-2,y,x-r-2-L*S.e,y,C.accent,4); if(hit && S.c < 1.15) d.arrow(wx-2,y+22,wx-2-S.m*S.v*(1+S.e)*8-12,y+22,C.warn,5);
      const p = S.m*S.v, q = -S.e*p, k = (w*.36)/Math.max(1.5,p*1.15), c0 = w/2, yy = h*.62; d.text("momentum before",8,yy,C.muted,"left",11); d.arrow(c0,yy-4,c0+Math.max(4,p*k),yy-4,C.accent,4); d.text("after",8,yy+20,C.muted,"left",11); if(S.end && S.e) d.arrow(c0,yy+16,c0+Math.min(-4,q*k),yy+16,C.accent,4); else if(S.end) d.disc(c0,yy+16,4,C.accent); d.text("change",8,yy+44,C.warn,"left",12,600); if(S.end) d.arrow(c0+p*k,yy+40,c0+q*k,yy+40,C.warn,5); d.line(c0,yy-14,c0,yy+52,C.line,1);
      if(!S.end) return `Before: ${S.m.toFixed(1)} × ${S.v} = <b>${f(p)} kg·m/s</b> toward the wall.<br>Will a bounce or a dead stop need the bigger push?`;
      return `Before +${f(p)}, after ${S.e ? f(q) : "0"}. Change: <b>${f(q-p)} kg·m/s</b>.<br>${S.e === 1 ? "The wall had to stop it <b>and</b> throw it back: twice the change." : S.e ? "Stopping it, then throwing it back a little." : "The wall only had to stop it."}`;
    }
  });
});
