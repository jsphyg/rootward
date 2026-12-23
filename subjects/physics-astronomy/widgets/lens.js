// Slide a candle past a lens. Used on: lenses.
LW.widget("lens", function(el, lw, args){
  const C = PhysSim.C, img = S => { const f = S.kind*10; return Math.abs(S.o-f) < .01 ? Infinity : 1/(1/f-1/S.o); };
  PhysSim(el, args, {
    title: "Slide the candle", height: w => w*.72,
    controls: [
      {id:"o", type:"range", label:"Candle to lens", min:4, max:40, step:.5, value:30, fmt:v => v.toFixed(1) + " cm"},
      {id:"kind", type:"choice", label:"Lens", options:[[1,"Converging, f = 10 cm"],[-1,"Diverging, f = −10 cm"]], value:1}
    ],
    goals: [
      {text:"Make an upside-down image the same size as the candle", test:S => S.kind > 0 && S.o === 20},
      {text:"Turn the lens into a magnifying glass, twice as big", test:S => S.kind > 0 && S.o === 5},
      {text:"Put the candle where no image forms", test:S => S.kind > 0 && S.o === 10}
    ],
    draw(d,S){
      const {w,h} = d, i = img(S), m = -i/S.o, k = w/84, cx = w*.5, cy = h*.5, f = 10*S.kind, H = 5, X = v => cx+v*k, Y = v => cy-v*k*1.25, tip = [-S.o,H];
      d.line(0,cy,w,cy,C.line,1.5); [-10,10].forEach(v => { d.disc(X(v),cy,3.5,C.warn); d.text("F",X(v),cy+17,C.warn,"center",12); });
      const l = h*.42; d.ctx.strokeStyle = "#9cc4ff"; d.ctx.fillStyle = "#9cc4ff33"; d.ctx.lineWidth = 2; d.ctx.beginPath(); if(S.kind > 0){ d.ctx.moveTo(cx,cy-l); d.ctx.quadraticCurveTo(cx+15,cy,cx,cy+l); d.ctx.quadraticCurveTo(cx-15,cy,cx,cy-l); } else { d.ctx.moveTo(cx-9,cy-l); d.ctx.lineTo(cx+9,cy-l); d.ctx.quadraticCurveTo(cx-2,cy,cx+9,cy+l); d.ctx.lineTo(cx-9,cy+l); d.ctx.quadraticCurveTo(cx+2,cy,cx-9,cy-l); } d.ctx.fill(); d.ctx.stroke();
      // Three rays from the flame, each meeting the lens at height y and leaving with the slope a thin lens gives.
      const colors = [C.sun,C.accent,C.good], ys = [H, 0, S.kind > 0 ? (Math.abs(S.o-10) < 1.2 ? null : H*f/(f-S.o)) : H*f/(f-S.o)]; ys.forEach((y,n) => { if(y === null || Math.abs(Y(y)-cy) > l*1.3) return; const sIn = (y-H)/S.o, sOut = sIn - y/f; d.line(X(-S.o),Y(H),cx,Y(y),colors[n],1.8); d.line(cx,Y(y),X(44),Y(y+sOut*44),colors[n],1.8); if(isFinite(i) && i < 0) d.line(cx,Y(y),X(Math.max(-44,i)),Y(y+sOut*Math.max(-44,i)),colors[n],1,[3,4]); });
      const candle = (x,s,ghost) => { const a = ghost ? "99" : ""; d.line(X(x),cy,X(x),Y(s*.72),"#e9e0c4"+a,Math.min(9,3+Math.abs(s)*.7)); d.disc(X(x),Y(s*.88),Math.min(9,2.5+Math.abs(s)*.45),"#ffb347"+a); };
      candle(-S.o,H); if(isFinite(i) && Math.abs(i) < 43) candle(i,m*H,i < 0); d.text("candle",X(-S.o),cy+16,C.ink,"center",11);
      if(!isFinite(i)) return "<b>No image.</b> At the focal point, the rays leave side by side and never meet.";
      const size = Math.abs(m), far = Math.abs(i) >= 43 ? " It is off the edge of this picture." : ""; d.text(i > 0 ? "real image" : "virtual image",Math.max(34,Math.min(w-34,X(Math.max(-40,Math.min(40,i))))),m > 0 ? Math.max(12,Y(m*H)-10) : Math.min(h-4,Y(m*H)+16),C.ink,"center",11);
      return `Image <b>${Math.abs(i).toFixed(1)} cm</b> from the lens, <b>${size.toFixed(2)}×</b> as tall, ${m < 0 ? "upside down" : "upright"}.${far}<br>${i > 0 ? "Real: the rays truly meet, so a screen would catch it." : "Virtual: the rays only seem to come from there (dashed)."}`;
    }
  });
});
