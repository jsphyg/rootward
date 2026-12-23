// Aim light at flat, hollow and bulging mirrors. Used on: reflection.
LW.widget("mirror", function(el, lw, args){
  const C = PhysSim.C, D = 180/Math.PI;
  PhysSim(el, args, {
    title: "Bounce light off a mirror", height: w => w*.8,
    controls: [
      {id:"kind", type:"choice", label:"Mirror", options:[["flat","Flat"],["rough","Rough surface"],["in","Hollow (concave)"],["out","Bulging (convex)"]], value:"flat"},
      {id:"a", type:"range", label:"Angle from the normal (flat and rough)", min:0, max:80, step:5, value:30, fmt:v => v + "°"},
      {id:"R", type:"range", label:"Radius of the curve (curved mirrors)", min:60, max:200, step:10, value:120, fmt:v => v + " cm"}
    ],
    goals: [
      {text:"Hit the flat mirror 30° from its surface. What angle from the normal?", test:S => S.kind === "flat" && S.a === 60},
      {text:"See why paper is not a mirror", test:S => S.kind === "rough"},
      {text:"Bring the light together 40 cm from a hollow mirror", test:S => S.kind === "in" && S.R === 80}
    ],
    draw(d,S){
      const {w,h} = d;
      if(S.kind === "flat" || S.kind === "rough"){ const rough = S.kind === "rough", y0 = h*.74, a = S.a/D, u = [Math.sin(a),Math.cos(a)], r = PhysSim.rand(3), seg = Array.from({length:19},(_,i) => [i*w/18, y0+(rough ? (r()-.5)*15 : 0)]); d.fill([...seg,[w,h],[0,h]],rough ? "#6b5a45" : "#3b4650"); d.path(seg,rough ? "#cbb894" : "#cfd8de",3);
        const n = rough ? 7 : 3; for(let i=0;i<n;i++){ const x = w*.5+(i-(n-1)/2)*w*(rough ? .085 : .23), j = Math.min(17,Math.floor(x/(w/18))), p = seg[j], q = seg[j+1], y = p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0]), L = h*.62/Math.max(.35,u[1]); let nx = (q[1]-p[1]), ny = -(q[0]-p[0]); const m = Math.hypot(nx,ny); nx /= m; ny /= m; const dot = u[0]*nx+u[1]*ny, v = [u[0]-2*dot*nx,u[1]-2*dot*ny]; d.line(x-u[0]*L,y-u[1]*L,x,y,"#eda25eaa",2); const e = [x+v[0]*h*.55,y+v[1]*h*.55]; d.arrow(x,y,e[0],e[1],C.accent,2); }
        if(!rough){ d.line(w/2,y0,w/2,y0-h*.6,C.ink,1.5,[5,4]); d.text("normal",w/2+5,y0-h*.6+4,C.ink,"left",11); const c = d.ctx; if(S.a > 4){ c.strokeStyle = C.sun; c.lineWidth = 2.5; c.beginPath(); c.arc(w/2,y0,38,-Math.PI/2-a,-Math.PI/2+a); c.stroke(); d.text(S.a+"°",w/2-Math.sin(a/2)*56,y0-Math.cos(a/2)*56+4,C.warn,"center",13,600); d.text(S.a+"°",w/2+Math.sin(a/2)*56,y0-Math.cos(a/2)*56+4,C.accent,"center",13,600); } }
        return rough ? "Each tiny patch obeys the same law, but they all face different ways.<br>So the light goes <b>everywhere</b>. That is why you can see paper from any side." : `In at <b>${S.a}°</b>, out at <b>${S.a}°</b>, measured from the dashed normal.<br>Measured from the mirror's surface, that is ${90-S.a}°.`; }
      const out = S.kind === "out", k = (w-40)/170, R = S.R*k, mx = out ? w*.62 : w-26, cy = h*.46, cx = out ? mx+R : mx-R, f = R/2, H = Math.min(h*.36,R*.5), sg = out ? -1 : 1, arc = Array.from({length:41},(_,i) => { const y = -H*1.12+i/40*H*2.24; return [cx+sg*Math.sqrt(R*R-y*y),cy+y]; }); d.line(6,cy,w-6,cy,C.line,1.5); d.path(arc,"#cfd8de",5);
      for(let i=-3;i<=3;i++){ const y = i/3*H*.8; const x = cx+sg*Math.sqrt(R*R-y*y); d.line(6,cy+y,x,cy+y,"#eda25eaa",2); let nx = (cx-x)/R, ny = -y/R; if(out){ nx = -nx; ny = -ny; } const v = [1-2*nx*nx,-2*nx*ny], L = out ? Math.min(w*.7,(x-6)/Math.max(.2,-v[0])) : R*.95; d.line(x,cy+y,x+v[0]*L,cy+y+v[1]*L,C.accent,2); if(out) d.line(x,cy+y,x-v[0]*f*1.1,cy+y-v[1]*f*1.1,"#86c9bd66",1.2,[3,4]); }
      const fx = out ? mx+f : mx-f; d.disc(fx,cy,5,C.sun); d.text("focal point",Math.min(fx,w-38),cy+(out ? 22 : 24)+H*.0,C.sun,"center",12); d.line(mx,h-24,fx,h-24,C.sun,2); d.text(S.R/2+" cm",(mx+fx)/2,h-30,C.sun,"center",12);
      return `f = R ÷ 2 = ${S.R} ÷ 2 = <b>${S.R/2} cm</b>.<br>${out ? "The light spreads out, as if it came from a point behind the mirror. You see a wide, small view." : "Parallel light meets near one point. Rays far from the middle miss it slightly: that blur is real."}`;
    }
  });
});
