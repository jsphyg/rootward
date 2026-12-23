// A ray meets a boundary. Used on: refraction.
LW.widget("snell", function(el, lw, args){
  const C = PhysSim.C, N = {air:["Air",1,"#1a110c"], water:["Water",1.33,"#23465a"], glass:["Glass",1.5,"#2f5560"], diamond:["Diamond",2.42,"#4a6472"]}, D = 180/Math.PI;
  const out = S => { const s = N[S.a][1]*Math.sin(S.deg/D)/N[S.b][1]; return s > 1 ? null : Math.asin(s)*D; };
  PhysSim(el, args, {
    title: "Aim a ray at the surface", height: w => w*.86,
    controls: [
      {id:"deg", type:"range", label:"Angle from the normal", min:0, max:89, step:1, value:40, fmt:v => v + "°"},
      {id:"a", type:"choice", label:"Coming through", options:Object.keys(N).map(k => [k,N[k][0]]), value:"air"},
      {id:"b", type:"choice", label:"Into", options:Object.keys(N).map(k => [k,N[k][0]]), value:"glass"}
    ],
    goals: [
      {text:"Glass into air: find the first angle where no light gets out", test:S => S.a === "glass" && S.b === "air" && S.deg === 42},
      {text:"Cross a boundary without bending at all", test:S => S.deg === 0 && S.a !== S.b},
      {text:"Trap light in a diamond at only 25°", test:S => S.a === "diamond" && S.b === "air" && S.deg === 25}
    ],
    draw(d,S){
      const {w,h} = d, cx = w/2, cy = h/2, n1 = N[S.a][1], n2 = N[S.b][1], t1 = S.deg/D, o = out(S), L = h*.62; d.rect(0,0,w,cy,N[S.a][2]); d.rect(0,cy,w,cy,N[S.b][2]); d.line(0,cy,w,cy,C.ink,1.5); d.line(cx,14,cx,h-14,C.muted,1,[5,5]); d.text("normal",cx+5,24,C.muted,"left",11);
      d.text(`${N[S.a][0]}, n = ${n1}`,10,18,C.ink,"left",12); d.text(`${N[S.b][0]}, n = ${n2}`,10,h-10,C.ink,"left",12);
      let R = 1; if(o !== null){ const c1 = Math.cos(t1), c2 = Math.cos(o/D), a = (n1*c1-n2*c2)/(n1*c1+n2*c2), b = (n1*c2-n2*c1)/(n1*c2+n2*c1); R = (a*a+b*b)/2; } S.R = R;
      const x1 = cx-L*Math.sin(t1), y1 = cy-L*Math.cos(t1); d.line(x1,y1,cx,cy,C.sun,4); d.arrow(cx-L*.55*Math.sin(t1),cy-L*.55*Math.cos(t1),cx-L*.45*Math.sin(t1),cy-L*.45*Math.cos(t1),C.sun,4);
      const al = v => Math.round(40+215*Math.sqrt(v)).toString(16).padStart(2,"0"); if(R > .001) d.line(cx,cy,cx+L*Math.sin(t1),cy-L*Math.cos(t1),"#ffd36b"+al(R),R > .5 ? 4 : 2.5);
      if(o !== null){ const t2 = o/D; d.line(cx,cy,cx+L*Math.sin(t1),cy+L*Math.cos(t1),"#f4e7b844",1.5,[4,5]); d.line(cx,cy,cx+L*Math.sin(t2),cy+L*Math.cos(t2),"#ffd36b"+al(1-R),4); o < 24 ? d.text(o.toFixed(0)+"°",cx-8,cy+70,C.ink,"right",13,600) : d.text(o.toFixed(0)+"°",cx+84*Math.sin(t2/2),cy+86*Math.cos(t2/2),C.ink,"center",13,600); }
      S.deg < 24 ? d.text(S.deg+"°",cx+8,cy-62,C.ink,"left",13,600) : d.text(S.deg+"°",cx-84*Math.sin(t1/2),cy-78*Math.cos(t1/2),C.ink,"center",13,600);
      if(o === null) return `<b>Total internal reflection.</b> Past ${(Math.asin(n2/n1)*D).toFixed(1)}°, no light gets out.<br>All of it bounces back inside.`;
      return `${n1} × sin ${S.deg}° = ${n2} × sin <b>${o.toFixed(1)}°</b>. ${n1 === n2 || S.deg === 0 ? "No bending." : o < S.deg ? "Slower in there: it bends <b>toward</b> the normal." : "Faster in there: it bends <b>away</b> from the normal."}<br>${R > .001 ? (R*100).toFixed(0) + "% of the light bounces off the surface." : "All the light goes on."}`;
    }
  });
});
