// A moving siren and its crests. Used on: doppler-effect.
LW.widget("siren", function(el, lw, args){
  const C = PhysSim.C, V = 343, F = 400;
  PhysSim(el, args, {
    title: "Drive the siren", animate: true, height: w => w*.62,
    controls: [
      {id:"vs", type:"range", label:"Ambulance speed", min:0, max:330, step:1, value:120, fmt:v => v + " m/s", change:S => { S.w = []; }},
      {type:"button", label:"Hear it pass by", click:S => { S.heard = S.vs; PhysSim.tone([[0,F*V/(V-S.vs)],[1.1,F*V/(V+S.vs)]], 2.2, .1); }},
      {type:"button", label:"Hear it standing still", click:() => PhysSim.tone(F, 1.2, .1)}
    ],
    goals: [
      {text:"Copy the worked example: 438 Hz coming, 368 Hz going", test:S => S.vs === 30},
      {text:"Make the note ahead twice as high as the true one", test:S => Math.abs(F*V/(V-S.vs) - 800) < 8},
      {text:"Pile the crests up in front, close to the speed of sound", test:S => S.vs >= 320}
    ],
    init(S){ S.x = -.1; S.w = []; S.e = 0; },
    draw(d,S,dt){
      const {w,h} = d, c = w*.3, y = h*.5, u = c*S.vs/V; S.x += u*dt/w; S.e += dt; if(S.vs === 0) S.x = .5;
      if(S.x > 1.15){ S.x = -.1; S.w = []; } while(S.e > .22){ S.e -= .22; S.w.push([S.x*w, 0]); } S.w.forEach(q => q[1] += dt*c); S.w = S.w.filter(q => q[1] < w*1.3);
      S.w.forEach(q => d.ring(q[0],y,q[1],"#86c9bdaa",1.5));
      const sx = S.x*w; d.rect(sx-17,y-8,30,14,"#d9d2bd"); d.rect(sx+13,y-3,7,9,"#d9d2bd"); d.rect(sx-6,y-13,8,5,C.bad); d.disc(sx-9,y+7,4,C.muted); d.disc(sx+11,y+7,4,C.muted);
      const ear = (x,t,a) => { d.disc(x,h-32,7,C.ink); d.line(x,h-25,x,h-12,C.ink,4); d.text(t,x+(a === "left" ? 14 : -14),h-18,C.ink,a,12); };
      const fa = F*V/(V-S.vs), fb = F*V/(V+S.vs); ear(14,"it has passed: "+fb.toFixed(0)+" Hz","left"); ear(w-14,"it is coming: "+fa.toFixed(0)+" Hz","right");
      return `True note: 400 Hz. Ahead: <b>${fa.toFixed(0)} Hz</b>, crests ${(V/fa*100).toFixed(0)} cm apart.<br>Behind: <b>${fb.toFixed(0)} Hz</b>, crests ${(V/fb*100).toFixed(0)} cm apart. The buttons play the real pitches.`;
    }
  });
});
