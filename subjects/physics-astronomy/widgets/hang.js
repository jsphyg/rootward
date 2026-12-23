// Hang weights on a spring, until it is ruined. Used on: hookes-law.
LW.widget("hang", function(el, lw, args){
  const C = PhysSim.C, LIM = 12; // cm: beyond this stretch the spring stays bent
  const x = S => S.F/S.k*100+S.set;
  PhysSim(el, args, {
    title: "Hang weights on a spring", animate: true, height: w => w*.8,
    controls: [
      {id:"F", type:"range", label:"Weight hung on it", min:0, max:20, step:.2, value:2, fmt:v => v.toFixed(1) + " N"},
      {id:"k", type:"choice", label:"Spring", options:[[100,"Floppy: 100 N/m"],[200,"200 N/m"],[400,"Stiff: 400 N/m"]], value:200, change:S => { S.set = 0; S.pts = []; S.v = 0; }},
      {type:"button", label:"New spring", click:(S,api) => { S.set = 0; S.pts = []; api.set("F",0); }}
    ],
    goals: [
      {text:"Copy the worked example: 19.6 N stretches it 4.9 cm", test:S => S.k === 400 && Math.abs(S.F-19.6) < .01},
      {text:"Double the weight and check that the stretch doubles", test:S => S.pts.some(p => p[0] >= 2 && S.pts.some(q => Math.abs(q[0]-2*p[0]) < .3))},
      {text:"Ruin a spring: stretch it so far that it stays long", test:S => S.set > 0 && S.F === 0}
    ],
    init(S){ S.set = 0; S.pts = []; S.y = 1; S.v = 0; },
    draw(d,S,dt){
      const {w,h} = d, over = S.F/S.k*100-LIM; if(over > 0) S.set = Math.max(S.set,over*.6); const to = x(S); if(dt){ PhysSim.steps(S,dt,.004,s => { S.v += ((to-S.y)*160-S.v*9)*s; S.y += S.v*s; }); } else if(!S.v) S.y = S.y||0; if(S.touched && (!S.pts.length || Math.abs(S.pts[S.pts.length-1][0]-S.F) > .15)) S.pts.push([S.F,to]);
      const cx = w*.2, top = 14, k = (h-120)/20, L = 60+S.y*k; d.rect(cx-34,8,68,6,"#6a5136"); const p = [[cx,top]]; for(let i=0;i<=16;i++) p.push([cx+(i%2 ? 11 : -11)*(i > 0 && i < 16 ? 1 : 0),top+6+(L-12)*i/16]); p.push([cx,top+L]); d.path(p,S.set ? C.bad : C.muted,2.5); const q = 10+S.F*1.3; if(S.F) { d.rect(cx-q/2,top+L,q,q,"#a9824f"); } d.line(cx+22,top+60,cx+42,top+60,C.line,1.5,[3,3]); d.line(cx+34,top+60,cx+34,top+L,C.accent,2); d.text(S.y.toFixed(1)+" cm",cx+38,top+60+(L-60)/2+4,C.accent,"left",12,600);
      const g = d.graph({x:w*.5,y:26,w:w*.46,h:h-64,xr:[0,20],yr:[0,20],xl:"stretch (cm)",yl:"weight (N)"}); g.curve([[0,0],[LIM,LIM*S.k/100]],C.line,2,[4,4]); d.line(g.X(LIM),g.Y(0),g.X(LIM),g.Y(20),"#e8826f66",1.5,[3,4]); g.clip(() => S.pts.forEach(z => d.disc(g.X(z[1]),g.Y(z[0]),2.5,C.accent))); d.disc(g.X(Math.min(20,to)),g.Y(S.F),5,C.warn); [10,20].forEach(v => { if(v < 20) d.text(v,g.X(v)-10,g.Y(0)+13,C.muted,"center",10); d.text(v,w*.5-5,g.Y(v)+4,C.muted,"right",10); });
      return S.set ? `<b>Past the elastic limit.</b> It no longer goes back: ${S.set.toFixed(1)} cm is permanent.<br>F = kx has stopped working. Take a new spring.` : `x = F ÷ k = ${S.F.toFixed(1)} ÷ ${S.k} = ${(S.F/S.k).toFixed(3)} m = <b>${(S.F/S.k*100).toFixed(1)} cm</b>.<br>The dots line up through zero: twice the weight, twice the stretch.`;
    }
  });
});
