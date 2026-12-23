// Rub a balloon and count charges. Used on: electric-charge.
LW.widget("balloon", function(el, lw, args){
  const C = PhysSim.C, N = 12;
  PhysSim(el, args, {
    title: "Rub a balloon on wool", animate: true, height: w => w*.76,
    controls: [
      {type:"button", label:"Rub once", click:S => { if(S.n < N) S.n += 1; }},
      {type:"button", label:"Touch the balloon to a tap", click:S => { S.lost += S.n; S.n = 0; S.tap = 1; }},
      {id:"see", type:"choice", label:"Show", options:[["all","Every charge"],["net","Only the extra"]], value:"all"}
    ],
    goals: [
      {text:"Rub until the balloon picks up all the paper", test:S => S.n >= 6},
      {text:"Look at only the extra charge on each side", test:S => S.see === "net" && S.n > 0},
      {text:"Let the balloon's extra electrons run away", test:S => S.tap === 1}
    ],
    init(S){ S.n = 0; S.lost = 0; S.tap = 0; S.f = Array(N).fill(0); S.up = 0; const r = PhysSim.rand(9); S.p = Array.from({length:N},() => [r()*2-1,r()*2-1]); },
    draw(d,S,dt){
      const {w,h} = d, bx = w*.7, by = h*.32, wx = w*.24, wy = h*.32, out = S.n, wool = S.n+S.lost; S.f = S.f.map((v,i) => { const to = i < out ? 1 : 0; return to > v ? Math.min(1,v+dt*2.4) : to; }); if(!dt) S.f = S.f.map((v,i) => i < out ? Math.max(v,.0) : 0);
      d.rect(wx-58,wy-46,116,92,"#6b5a45"); d.text("wool",wx,wy+66,C.muted,"center",12); const c = d.ctx; c.fillStyle = "#a8423c"; c.beginPath(); c.ellipse(bx,by,48,56,0,0,7); c.fill(); d.text("balloon",bx+54,by-44,C.muted,"left",12); d.line(bx,by+56,bx+3,by+70,"#a8423c",3);
      const cell = (i,X,Y,W) => [X-W+(i%4)*W*2/3, Y-26+Math.floor(i/4)*26], plus = (x,y) => { d.disc(x,y,7,"#e8826f"); d.text("+",x,y+4,C.sky,"center",12,700); }, minus = (x,y) => { d.disc(x,y,5.5,"#9cc4ff"); d.text("−",x,y+4,C.sky,"center",11,700); };
      for(let i=0;i<N;i++){ const a = cell(i,wx,wy,40), b = cell(i,bx,by,28), gone = i < wool; if(S.see === "all" || gone) plus(a[0]-4,a[1]); if(S.see === "all"){ plus(b[0]-3,b[1]); minus(b[0]+5,b[1]+4); if(!gone && i < N) minus(a[0]+7,a[1]+4); } if(i < out){ const t = S.f[i], q = [bx-46+8*Math.sin(i*2.1)+(i%3)*10, by-40+i*7]; minus(a[0]+7+(q[0]-a[0]-7)*t, a[1]+4+(q[1]-a[1]-4)*t-Math.sin(t*Math.PI)*26); } }
      const lift = Math.min(6,out), g = h-16; d.line(0,g,w,g,C.line,2); S.up += ((lift/6)-S.up)*Math.min(1,dt*3); for(let i=0;i<6;i++){ const on = i < Math.round(S.up*6), y = on ? by+58+Math.abs(i-2.5)*-5 : g-3, x = bx-40+i*16; c.save(); c.translate(x,y); c.rotate(on ? .3 : 0); d.rect(-6,-2,12,4,C.ink); c.restore(); } d.text("scraps of paper",bx,g+12,C.muted,"center",10);
      return `Balloon: <b>${out ? "−"+out : "0"}</b>. Wool: <b>${wool ? "+"+wool : "0"}</b>.${S.lost ? ` Gone down the tap: −${S.lost}.` : ""} All together: <b>0</b>.<br>${out ? "Only electrons moved. Nothing was made, just separated. Each minus stands for billions of electrons." : S.tap ? "The balloon is neutral again. The wool is still short of electrons." : "Both start with as many plus as minus, so nothing shows."}`;
    }
  });
});
