// A field of compass needles round a magnet or a wire. Used on: magnetic-fields.
LW.widget("compasses", function(el, lw, args){
  const C = PhysSim.C, D = 180/Math.PI;
  PhysSim(el, args, {
    title: "Fill the page with compasses", height: w => w*.86,
    controls: [
      {id:"on", type:"choice", label:"In the middle", options:[["bar","Bar magnet"],["wire","Wire, end on"]], value:"bar"},
      {id:"a", type:"range", label:"Turn the magnet", min:0, max:360, step:15, value:0, fmt:v => v + "°"},
      {id:"I", type:"range", label:"Current in the wire (+ is toward you)", min:-10, max:10, step:1, value:5, fmt:v => PhysSim.fmt(v) + " A"}
    ],
    goals: [
      {text:"Tap to drop a big compass beside the magnet", test:S => S.on === "bar" && S.p},
      {text:"Swap the magnet's ends round", test:S => S.on === "bar" && S.a === 180},
      {text:"Reverse the current in the wire. What do the needles do?", test:S => S.on === "wire" && S.I < 0}
    ],
    init(S){ S.p = null; },
    tap(x,y,S){ S.p = [x,y]; },
    draw(d,S){
      const {w,h} = d, cx = w/2, cy = h/2, a = -S.a/D, u = [Math.cos(a),Math.sin(a)], H = 52, wire = S.on === "wire";
      const B = (x,y) => { const X = x-cx, Y = y-cy; if(wire){ const r2 = X*X+Y*Y+1; return [Y*S.I/r2*40,-X*S.I/r2*40]; } let bx = 0, by = 0; [[1,1],[-1,-1]].forEach(([s,q]) => { const dx = X-u[0]*H*s*.8, dy = Y-u[1]*H*s*.8, r = Math.hypot(dx,dy)+2, f = q*60000/(r*r*r); bx += dx*f; by += dy*f; }); return [bx,by]; };
      const needle = (x,y,L,lw2) => { const b = B(x,y), m = Math.hypot(...b); if(m < 1e-6){ d.disc(x,y,2,C.line); return; } const v = [b[0]/m*L,b[1]/m*L], g = Math.min(1,.35+m*(wire ? .25 : .06)), c = d.ctx; c.globalAlpha = L > 15 ? 1 : g; d.line(x,y,x-v[0],y-v[1],C.ink,lw2); if(L > 15) d.arrow(x,y,x+v[0],y+v[1],C.bad,lw2); else d.line(x,y,x+v[0],y+v[1],C.bad,lw2); c.globalAlpha = 1; };
      const n = 11, s = w/n; for(let i=0;i<n;i++) for(let j=0;j<Math.floor(h/s);j++){ const x = (i+.5)*s, y = (j+.5)*s+(h%s)/2, X = x-cx, Y = y-cy, al = X*u[0]+Y*u[1], ac = -X*u[1]+Y*u[0]; if(wire ? Math.hypot(X,Y) < 22 : Math.abs(al) < H+8 && Math.abs(ac) < 24) continue; needle(x,y,s*.33,2.5); }
      if(wire){ d.disc(cx,cy,16,"#c98f4e"); if(S.I > 0) d.disc(cx,cy,5,C.sky); if(S.I < 0){ d.line(cx-7,cy-7,cx+7,cy+7,C.sky,3); d.line(cx+7,cy-7,cx-7,cy+7,C.sky,3); } } else { const c = d.ctx; c.save(); c.translate(cx,cy); c.rotate(a); d.rect(0,-15,H,30,"#c4552f"); d.rect(-H,-15,H,30,"#5d7f94"); d.text("N",H/2,6,C.ink,"center",16,700); d.text("S",-H/2,6,C.ink,"center",16,700); c.restore(); }
      if(S.p){ d.disc(S.p[0],S.p[1],22,"#1c130d"); d.ring(S.p[0],S.p[1],22,C.ink,2); needle(S.p[0],S.p[1],16,4); }
      return wire ? (S.I ? `The needles make <b>circles</b> round the wire, ${S.I > 0 ? "anticlockwise" : "clockwise"}.<br>Point your right thumb ${S.I > 0 ? "toward you (the dot)" : "away from you (the cross)"} and your fingers curl the same way.` : "No current, no field. The needles have nothing to follow.") : `The red end of every needle is its north end. Outside the magnet it points <b>away from N and round to S</b>.<br>${S.p ? "Your compass sits along the field at that spot." : "Tap anywhere to drop a bigger compass."}`;
    }
  });
});
