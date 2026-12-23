// The same height by a steep or a gentle ramp. Used on: potential-energy.
LW.widget("climb", function(el, lw, args){
  const C = PhysSim.C, M = 20, H = 2, W = M*9.8, reset = S => { S.s = 0; S.go = false; };
  PhysSim(el, args, {
    title: "Get the box up 2 metres", animate: true, height: w => w*.72,
    controls: [
      {id:"L", type:"range", label:"Length of the ramp", min:2, max:10, step:.5, value:4, fmt:v => v === 2 ? "straight up a ladder" : v.toFixed(1) + " m", change:reset},
      {type:"button", label:"Push it up", click:(S,api) => { reset(S); S.go = true; api.play(); }}
    ],
    goals: [
      {text:"Cut the force to half the box's weight", test:S => S.L === 4 && S.s === 1},
      {text:"Get it up with less than 50 N", test:S => S.s === 1 && W*H/S.L < 50},
      {text:"Compare the energy for the ladder and the longest ramp", test:S => { if(S.s === 1) (S.seen = S.seen||new Set()).add(S.L); return S.seen && S.seen.has(2) && S.seen.has(10); }}
    ],
    init: reset,
    draw(d,S,dt){
      const {w,h} = d, F = W*H/S.L; if(S.go){ S.s = Math.min(1,S.s+dt*2.2/S.L); if(S.s === 1) S.go = false; } const k = (w-70)/10, run = Math.sqrt(S.L*S.L-H*H), x0 = 24, y0 = h*.56, x1 = x0+Math.max(run,.01)*k, y1 = y0-H*k*1.0, a = Math.atan2(H,run); d.line(0,y0,w,y0,C.line,3); d.fill([[x0,y0],[x1,y0],[x1,y1]],"#35261b"); d.line(x0,y0,x1,y1,C.muted,3); d.rect(x1,y1,w-x1,y0-y1,"#2b1f17"); d.line(x1,y1,w,y1,C.muted,3);
      const X = x0+(x1-x0)*S.s, Y = y0+(y1-y0)*S.s, c = Math.cos(a), s = Math.sin(a), P = (i,j) => [X+c*i-s*j,Y-s*i-c*j], up = S.L === 2; d.fill(up ? [[X-20,Y],[X-2,Y],[X-2,Y-18],[X-20,Y-18]] : [P(-9,0),P(9,0),P(9,18),P(-9,18)],"#a9824f"); const f = 14+F*.22, o = up ? [X-11,Y+f+2] : P(-12-f,9), e = up ? [X-11,Y+3] : P(-11,9); d.arrow(o[0],o[1],e[0],e[1],C.accent,4);
      const y = h*.74, bw = w-24; d.bar(12,y,bw,F/W,C.accent,"your push",F.toFixed(0)+" N"); d.bar(12,y+26,bw,S.L/10,C.warn,"distance you push",S.L.toFixed(1)+" m"); d.bar(12,y+52,bw,S.s*.8,"#9cc4ff","energy stored: push × distance",PhysSim.fmt(W*H*S.s)+" J");
      return `${F.toFixed(0)} N × ${S.L.toFixed(1)} m = <b>392 J</b>, the same as mgh = 20 × 9.8 × 2.<br>${S.L > 2 ? "Less force, but further to go." : "Shortest way, biggest force."} The energy stored is the same.`;
    }
  });
});
