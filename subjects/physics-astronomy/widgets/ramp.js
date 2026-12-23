// A box on a slope you can tilt, with its weight split in two. Used on: inclined-planes.
LW.widget("ramp", function(el, lw, args){
  const C = PhysSim.C, G = 9.8, MU = {none:[0,0], waxed:[.3,.2], wood:[.5,.3]};
  const slips = S => Math.tan(S.deg*Math.PI/180) > MU[S.on][0] + 1e-9;
  const acc = S => { const a = S.deg*Math.PI/180; return G*(Math.sin(a) - MU[S.on][1]*Math.cos(a)); };
  PhysSim(el, args, {
    title: "Tilt the ramp", animate: true, height: w => w*.82,
    controls: [
      {id:"deg", type:"range", label:"Angle", min:0, max:60, step:.5, value:15, fmt:v => v.toFixed(1) + "°"},
      {id:"on", type:"choice", label:"Friction", options:[["none","None"],["waxed","Low (0.3, 0.2)"],["wood","Wood (0.5, 0.3)"]], value:"wood"},
      {type:"button", label:"Put the box back at the top", click:(S,api) => { S.s = 0; S.v = 0; api.play(); }}
    ],
    goals: [
      {text:"Wood: find the angle where it just starts to slip", test:S => S.on === "wood" && S.deg >= 26.5 && S.deg <= 27.5 && S.v > 0},
      {text:"No friction: make it speed up at half of g", test:S => S.on === "none" && S.deg === 30},
      {text:"Copy the worked example: 3.2 m/s² with low friction", test:S => S.on === "waxed" && Math.abs(acc(S) - 3.2) < .06}
    ],
    init(S){ S.s = 0; S.v = 0; },
    draw(d,S,dt){
      const {w,h} = d, a = S.deg*Math.PI/180, L = Math.min(w*.86, (h*.74)/Math.max(.3,Math.sin(a)));
      PhysSim.steps(S, dt, .002, s => { if(S.v === 0 && !slips(S)) return; S.v += acc(S)*s; if(S.v <= 0){ S.v = 0; return; } S.s = Math.min(1, S.s + S.v*s/6); if(S.s >= 1) S.v = 0; });
      const ex = w*.04 + L*Math.cos(a), ey = h-20, tx = w*.04, ty = ey - L*Math.sin(a); // top left, bottom right
      d.fill([[tx,ty],[ex,ey],[tx,ey]],"#35261b"); d.line(tx,ty,ex,ey,C.muted,3); d.line(0,ey,w,ey,C.line,2);
      const along = [Math.cos(a),Math.sin(a)], out = [Math.sin(a),-Math.cos(a)], q = 34 + S.s*(L-68), px = tx + along[0]*q, py = ty + along[1]*q, b = 17;
      const c = (i,j) => [px+along[0]*i+out[0]*j, py+along[1]*i+out[1]*j]; d.fill([c(-b,0),c(b,0),c(b,2*b),c(-b,2*b)],"#8a6a45");
      const m = c(0,b), k = 62, ar = (dx,dy,len,color,wd) => { if(Math.abs(len) > 3) d.arrow(m[0],m[1],m[0]+dx*len,m[1]+dy*len,color,wd||3); };
      const sn = Math.sin(a), cs = Math.cos(a), still = S.v === 0 && !slips(S), f = still ? sn : MU[S.on][1]*cs;
      ar(0,1,k,C.muted); ar(along[0],along[1],k*sn,C.accent,4); ar(-out[0],-out[1],k*cs,"#9cc4ff",2); ar(out[0],out[1],k*cs,C.good,3);
      if(f > .02){ const p = c(-b,2); d.arrow(p[0],p[1],p[0]-along[0]*k*f,p[1]-along[1]*k*f,C.warn,4); }
      [["weight",C.muted],["down the slope",C.accent],["into the slope","#9cc4ff"],["normal force",C.good],["friction",C.warn]].forEach((t,i) => { d.rect(w-104,8+i*15,8,8,t[1]); d.text(t[0],w-92,16+i*15,C.muted,"left",11); });
      const slide = `<b>${(sn*100).toFixed(0)}%</b> of the weight pulls down the slope, <b>${(cs*100).toFixed(0)}%</b> presses into it.`;
      const say = still ? `<b>Held still</b> by static friction. It slips when tan θ passes ${MU[S.on][0]}.` : S.s >= 1 ? `It got to the bottom. a was ${acc(S).toFixed(1)} m/s².` : S.deg === 0 ? "Flat: nothing pulls it along." : `<b>a = ${acc(S).toFixed(1)} m/s²</b>, whatever the mass.`;
      return slide + "<br>" + say;
    }
  });
});
