// Push a magnet through a coil and watch the meter. Used on: induction.
LW.widget("induct", function(el, lw, args){
  const C = PhysSim.C, flux = x => .005/Math.pow(1+(x/.35)*(x/.35),1.5); // weber through one turn; .005 is the worked example's value
  PhysSim(el, args, {
    title: "Move a magnet through a coil", animate: true, height: w => w*.92,
    controls: [
      {id:"x", type:"range", label:"Drag the magnet", min:-1, max:1, step:.005, value:-.9, fmt:v => Math.abs(v) < .12 ? "inside" : v < 0 ? "left" : "right", change:(S,api) => { api.set("auto",0); api.play(); }},
      {id:"auto", type:"choice", label:"Or let a motor move it", options:[[0,"Off"],[.25,"Slowly"],[1,"Fast"]], value:0, change:(S,api) => { S.ph = Math.asin(Math.max(-1,Math.min(1,S.x/.9))); api.play(); }},
      {id:"N", type:"choice", label:"Turns", options:[[50,"50"],[100,"100"],[200,"200"]], value:100}
    ],
    goals: [
      {text:"Rest the magnet inside the coil. What does the meter say?", test:S => Math.abs(S.x) < .1 && S.quiet > .6},
      {text:"Make more than 5 volts", test:S => Math.abs(S.e) > 5},
      {text:"Double the turns with the motor on, and compare the peaks", test:S => S.N === 200 && S.auto > 0}
    ],
    init(S){ S.last = S.x; S.e = 0; S.log = []; S.quiet = 0; S.ph = 0; S.clock = 0; },
    draw(d,S,dt,api){
      const {w,h} = d; if(S.auto && dt){ S.ph += dt*S.auto*2*Math.PI*.8; api.set("x", .9*Math.sin(S.ph)); }
      if(dt){ const raw = -S.N*(flux(S.x)-flux(S.last))/dt; S.e += (raw-S.e)*Math.min(1,dt*18); S.last = S.x; S.quiet = Math.abs(S.e) < .02 ? S.quiet+dt : 0; if(Math.abs(S.e) < .004) S.e = 0; S.clock += dt; S.log.push([S.clock,S.e]); while(S.log[0][0] < S.clock-6) S.log.shift(); }
      const cy = h*.24, cx = w*.5, k = w*.36, mx = cx+S.x*k;
      for(let i=0;i<9;i++) { d.ctx.strokeStyle = "#8a5a35"; d.ctx.lineWidth = 3; d.ctx.beginPath(); d.ctx.ellipse(cx-32+i*8,cy,9,40,0,Math.PI*.5,Math.PI*1.5); d.ctx.stroke(); }
      for(let i=-2;i<=2;i++) if(i){ const s = Math.abs(i)*15, g = Math.sign(i); d.ctx.strokeStyle = "#bfae8666"; d.ctx.lineWidth = 1.2; d.ctx.beginPath(); d.ctx.ellipse(mx,cy+g*s*.9,34+s*1.1,s*.9,0,0,2*Math.PI); d.ctx.stroke(); }
      d.rect(mx-34,cy-10,34,20,"#5f87b0"); d.rect(mx,cy-10,34,20,C.bad); d.text("S",mx-17,cy+5,C.ink,"center",13,700); d.text("N",mx+17,cy+5,C.ink,"center",13,700);
      for(let i=0;i<9;i++) { d.ctx.strokeStyle = C.warn; d.ctx.lineWidth = 3; d.ctx.beginPath(); d.ctx.ellipse(cx-32+i*8,cy,9,40,0,-Math.PI*.5,Math.PI*.5); d.ctx.stroke(); }
      const my = h*.6, a = Math.max(-1.1,Math.min(1.1,S.e/9)); d.path([[cx-32,cy+40],[cx-32,my-14],[cx-20,my-6]],C.warn,2); d.path([[cx+32,cy+40],[cx+32,my-14],[cx+20,my-6]],C.warn,2); d.disc(cx,my-2,27,"#e9e0c4"); d.text("0",cx,my-17,"#241811","center",10); d.line(cx,my+10,cx+Math.sin(a)*22,my+10-Math.cos(a)*22,"#b03a2a",2.5); d.text(PhysSim.fmt(S.e,1)+" V",cx+36,my+4,C.ink,"left",16,600);
      const m = 10, g = d.graph({x:28,y:h*.74,w:w-40,h:h*.22,xr:[S.clock-6,S.clock],yr:[-m,m],yl:"voltage, last 6 seconds"}); g.curve(S.log,C.accent,2); d.text("10",24,g.Y(10)+6,C.muted,"right",10); d.text("−10",24,g.Y(-10),C.muted,"right",10);
      const say = S.e === 0 ? (Math.abs(S.x) < .15 ? "<b>Zero.</b> A still magnet makes nothing, even inside the coil." : "Nothing is changing, so no voltage.") : (S.e < 0) === true ? "The field through the coil is <b>growing</b>: the needle goes one way." : "The field through the coil is <b>shrinking</b>: the needle goes the other way.";
      return `Field through each turn: <b>${(flux(S.x)*1000).toFixed(1)} mWb</b>.<br>${say}`;
    }
  });
});
