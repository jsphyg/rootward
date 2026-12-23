// Push a gauge under water and turn it round. Used on: pressure.
LW.widget("diver", function(el, lw, args){
  const C = PhysSim.C, D = 180/Math.PI, RHO = {water:[1000,"Fresh water","#2c4f66"],mercury:[13600,"Mercury","#6d747a"],oil:[900,"Oil","#6b5a2a"]}, gp = S => RHO[S.in][0]*9.8*S.y;
  PhysSim(el, args, {
    title: "Take a pressure gauge down", height: w => w*.82,
    controls: [
      {id:"y", type:"range", label:"Depth", min:0, max:30, step:.5, value:2, fmt:v => v.toFixed(1) + " m"},
      {id:"in", type:"choice", label:"Liquid", options:[["water","Water"],["oil","Oil"],["mercury","Mercury"]], value:"water"},
      {id:"a", type:"range", label:"Turn the gauge", min:0, max:360, step:15, value:0, fmt:v => v + "°"},
      {id:"tank", type:"choice", label:"Tank", options:[[1,"Wide"],[.25,"Narrow"]], value:1}
    ],
    goals: [
      {text:"Find the depth in water that adds one more atmosphere", test:S => S.in === "water" && Math.abs(gp(S)-101325) < 3500},
      {text:"Turn the gauge upside down. Does the reading change?", test:S => S.a === 180},
      {text:"Swap to a narrow tank at the same depth", test:S => S.tank === .25}
    ],
    draw(d,S){
      const {w,h} = d, top = 36, bot = h-12, W = (w*.56)*(S.tank === 1 ? 1 : .42), cx = 26+w*.28, k = (bot-top-20)/30; d.rect(cx-W/2,top,W,bot-top,RHO[S.in][2]); d.path([[cx-W/2,top-14],[cx-W/2,bot],[cx+W/2,bot],[cx+W/2,top-14]],C.muted,3); [0,10,20,30].forEach(m => { d.line(cx-W/2,top+m*k,cx-W/2+6,top+m*k,C.ink,1); d.text(m+" m",cx-W/2-6 < 24 ? cx-W/2+10 : cx-W/2-5,top+m*k+4,C.muted,cx-W/2-6 < 24 ? "left" : "right",10); });
      const y = top+S.y*k, p = gp(S), L = Math.min(24,4+Math.sqrt(p/1000)*1.1); for(let i=0;i<8;i++){ const a = i*Math.PI/4; if(S.y) d.arrow(cx+Math.cos(a)*(15+L),y+Math.sin(a)*(15+L),cx+Math.cos(a)*15,y+Math.sin(a)*15,C.warn,2); } d.disc(cx,y,12,"#1c130d"); d.ring(cx,y,12,C.ink,2); const a = (S.a-90)/D; d.line(cx,y,cx+Math.cos(a)*12,y+Math.sin(a)*12,C.accent,5);
      const bx = w*.72, bh = bot-top-26, tot = p+101325, m = 420000, H = v => Math.min(bh,v/m*bh); d.rect(bx,bot-H(101325),40,H(101325),C.accent); d.rect(bx,bot-Math.min(bh,H(tot)),40,Math.max(0,Math.min(bh,H(tot))-H(101325)),C.warn); d.text("total",bx+20,top-20,C.muted,"center",11); d.text((tot/1000).toFixed(0)+" kPa",bx+20,top-4,C.ink,"center",14,600); d.text("air",bx+46,bot-10,C.accent,"left",11); if(p > 15000) d.text("liquid",bx+46,bot-H(101325)-8,C.warn,"left",11); if(tot > m) d.text("off the top ↑",bx+20,top+14,C.sky,"center",9,700);
      return `From the liquid: ρgh = ${RHO[S.in][0]} × 9.8 × ${S.y} = <b>${(p/1000).toFixed(1)} kPa</b>.<br>That is ${(p/101325).toFixed(2)} atmospheres on top of the air's one. It pushes equally from every side, and the width of the tank does not matter.`;
    }
  });
});
