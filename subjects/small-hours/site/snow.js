// Slow snow. Rest a thumb on the glass and keep still: snow falls, and the village lights its windows one at a time. Move, and the flakes wait in the air.
Places.snow = (() => {
  const NH = 9;
  const frag = `
uniform float F,A;uniform vec4 Ho[${NH}];uniform vec4 Hl[${NH}];uniform vec3 Th;
float hill(float x,float i){return i<.5?.505+.030*sin(x*5.+1.)+.016*sin(x*13.):i<1.5?.405+.026*sin(x*4.3+3.6)+.012*sin(x*11.+1.):.235+.040*sin(x*3.4+.4)+.010*sin(x*12.);}
float pine(vec2 p,vec2 b,float s,out float top){vec2 q=(p-b)/s;top=0.;if(q.y<-.05||q.y>1.||abs(q.x)>.36)return 0.;float t=fract(q.y*4.6),w=.31*(1.-q.y)*(.62+.38*(1.-t))+.012;w*=.92+.16*ns(vec2(q.y*30.,b.x*90.));
 float a=ss(.022,-.022,abs(q.x)-w)*step(.07,q.y);a=max(a,ss(.028,.012,abs(q.x))*step(0.,q.y)*step(q.y,.1));top=ss(.50,.05,t)*ss(.0,.14,q.y)*(.55+.45*ns(q*22.));return a;}
vec3 snowc(vec2 p,float d){return mix(vec3(.235,.300,.470),vec3(.40,.475,.655),d);}
vec3 scene(vec2 f){
 vec2 p=vec2((f.x-.5*R.x+.013)/R.y,f.y/R.y);float px=1./R.y,hw=.5*R.x*px;
 float y=clamp((p.y-.45)/.55,0.,1.);vec3 c=mix(mix(vec3(.40,.42,.56),vec3(.62,.50,.58),K),mix(vec3(.115,.150,.275),vec3(.095,.120,.270),K),pw(y,.62));
 c+=(fb(vec2(p.x*2.2+T*.004,p.y*5.))-.5)*.07;c+=vec3(.42,.45,.55)*.22*exp(-length((p-vec2(.10,.80))*vec2(1.,1.25))*6.);
 float r=.60+.115*fb(vec2(p.x*3.1+5.,1.3))+.05*ns(vec2(p.x*9.,4.))-.03;float m=ss(px,-px,p.y-r);float sn=ss(.30,.62,fb(vec2(p.x*13.+p.y*17.,p.y*34.-p.x*9.))+(r-p.y)*-1.2+.05);
 c=mix(c,mix(vec3(.27,.31,.45),vec3(.43,.47,.61),sn)*mix(vec3(1.),vec3(1.10,1.,1.02),K),m*.86);
 vec3 warm=vec3(1.,.68,.32);
 for(int L=0;L<3;L++){float i=float(L),g=hill(p.x,i);
  // pines behind this fold of the hill
  float n=L==0?17.:L==1?11.:5.,sz=L==0?.055:L==1?.085:.19;for(float k=-1.;k<2.;k++){float id=floor(p.x*n)+k,h=h2(vec2(id,i*7.+2.));if(h<(L==2?.45:.40))continue;float bx=(id+.5+(h2(vec2(id,i+9.))-.5)*.7)/n;if(L==2&&abs(bx)<hw*.62)continue;if(L==1&&abs(bx+.01)<.105)continue;
   float tp;float s=sz*(.65+.6*h2(vec2(id,i+20.)));float a=pine(p,vec2(bx,hill(bx,i)-.006),s,tp);vec3 pc=mix(vec3(.115,.170,.260),vec3(.060,.095,.170),i*.5);pc=mix(pc,vec3(.52,.60,.76)*(1.-.12*i),tp*(.35+.60*A));c=mix(c,pc,a);}
  float a=ss(px*1.2,-px*1.2,p.y-g);float dp=clamp((g-p.y)*5.,0.,1.);vec3 s=snowc(p,L==2?.95:L==1?.62:.35);s*=.86+.20*ns(vec2(p.x*7.+i*9.,p.y*16.))+.10*exp(-(g-p.y)*70.);s*=1.-.22*dp*(L==2?1.6:.8);
  // light from the windows, lying on the snow
  for(int j=0;j<${NH};j++){vec4 H=Ho[j];float l=Hl[j].x+Hl[j].y;if(l<.01)continue;vec2 d=(p-vec2(H.x,H.y-H.z*.12))*vec2(1.,2.4);s+=warm*vec3(1.,.80,.66)*l*.20*exp(-dot(d,d)/(H.z*H.z*.75));}
  c=mix(c,s,a);
  for(int j=0;j<${NH};j++){vec4 H=Ho[j],l=Hl[j];if(abs(H.w-i)>.1)continue;vec2 q=(p-H.xy)/H.z;if(abs(q.x)>2.4||q.y>2.9||q.y<-2.)continue;float e=px/H.z*1.2;bool ch=l.w>1.5;
   float glow=(l.x+l.y)*.20*exp(-dot(q-vec2(0.,.3),q-vec2(0.,.3))*1.7);c+=warm*glow*.55;
   if(l.z>.01){vec2 u=q-vec2(.22,1.02);float w=.05+.16*max(u.y,0.);float s2=ss(1.,.0,abs(u.x-.10*sin(u.y*3.-T*.32)-.12*u.y)/w)*ss(0.,.12,u.y)*ss(1.8,.3,u.y)*(.45+.55*ns(vec2(u.x*6.,u.y*4.-T*.42)));c=mix(c,vec3(.62,.62,.72),s2*.42*l.z);}
   float bh=ch?.62:.50,rs=ch?1.05:.86,rw=ch?.44:.60;float body=ss(e,-e,max(abs(q.x)-(ch?.36:.50),q.y-bh))*step(-.06,q.y);
   float ry=bh+(rw-abs(q.x))*rs;float roof=ss(e,-e,max(q.y-ry,bh-.05-q.y))*step(abs(q.x),rw+.02);
   float cm=ch?0.:ss(e,-e,max(abs(q.x-.22)-.055,abs(q.y-.86)-.16));vec3 wall=mix(vec3(.200,.165,.215),vec3(.29,.215,.235),h2(vec2(H.x*40.,2.)))*(.86+.18*ns(q*vec2(3.,26.)));
   if(cm>0.){c=mix(c,vec3(.17,.14,.19),cm);c=mix(c,vec3(.66,.73,.87),cm*ss(1.02-.07*A,1.02-.05*A,q.y)*0.+cm*ss(.98-.04*A,.985,q.y));}
   if(ch){float tw=ss(e,-e,max(abs(q.x)-.15,q.y-1.52))*step(0.,q.y);float sp=ss(e,-e,abs(q.x)-(2.42-q.y)*.20)*step(1.48,q.y)*step(q.y,2.42);c=mix(c,wall*.92,tw);c=mix(c,mix(vec3(.13,.15,.23),vec3(.64,.71,.86),A*.75*ss(-.10,.12,-q.x+.02)),sp);float bw=ss(e,-e,max(abs(q.x)-.045,abs(q.y-1.24)-.10));c=mix(c,mix(vec3(.10,.10,.16),warm*1.15,l.y),bw);}
   c=mix(c,wall,body);vec3 rf=mix(vec3(.13,.13,.20),vec3(.70,.77,.90)*(.88+.14*ns(q*9.)),ss(ry-.05-.21*A,ry-.02-.12*A,q.y)*(.25+.75*A));c=mix(c,rf,roof);
   for(int k=0;k<2;k++){float sx=k==0?-1.:1.,on=k==0?l.x:l.y;if(ch&&k==1)continue;vec2 w=q-vec2(ch?0.:sx*.235,ch?.27:.24);vec2 z=ch?vec2(.10,.17):vec2(.115,.105);float a2=ss(e,-e,max(abs(w.x)-z.x,abs(w.y)-z.y));if(a2<=0.)continue;
    float mu=1.-.72*max(ss(e*1.6,e*.4,abs(w.x)),ss(e*1.6,e*.4,abs(w.y-.01)));vec3 wc=mix(vec3(.095,.115,.190),mix(vec3(1.,.60,.25),vec3(1.,.88,.58),ss(.13,.0,length(w-vec2(0.,-.02))))*1.10,on);c=mix(c,wc*mu,a2);}
   float dr=ch?0.:ss(e,-e,max(abs(q.x)-.065,q.y-.27))*step(0.,q.y);c=mix(c,vec3(.12,.085,.11),dr*.8);
  }}
 // the air: far flakes small, near ones large and soft
 for(int L=0;L<6;L++){float i=float(L),sc=mix(30.,6.8,i/5.);vec2 q=vec2(p.x+sin(F*.9+i*2.+p.y*3.)*.012*(1.+i*.3)+.02*i,p.y+F*mix(.055,.150,i/5.))*sc;q.x+=h2(vec2(i,3.))*7.;
  vec2 id=floor(q),u=fract(q)-.5;float h=h2(id+i*31.);if(h>mix(.44,.64,A))continue;vec2 o=(vec2(h2(id+5.+i),h2(id+17.+i))-.5)*.62;o+=vec2(sin(T*.55+h*40.),cos(T*.43+h*70.))*.055;float rad=(.046+.056*h2(id+71.))*(1.+.05*i),d=length(u-o);
  float bl=L>3?.75:.45;c=mix(c,vec3(.90,.93,1.),ss(rad*(1.+bl),rad*(1.-bl),d)*(L>4?.24:L>3?.36:.42+.08*i)*ss(.02,.12,p.y+.1));}
 float dt=length(f-Th.xy)*px;c+=Th.z*vec3(1.,.80,.60)*(.11*exp(-dt*dt*420.)+.04*exp(-sq((dt-.062)*120.)));
 vec2 v=f/R-.5;c*=1.-.35*dot(v,v);return c;}`;
  // x, height of the door sill is taken from the hill, size, which fold of the hill; last: 2 = the church
  const at = [[-.185, .074, 1, 1], [-.115, .060, 1, 1], [.0, .092, 1, 2], [.085, .068, 1, 1], [.170, .080, 1, 1], [-.055, .040, 0, 1], [.045, .036, 0, 1], [.130, .042, 0, 1], [-.150, .040, 0, 1]];
  const hill = (x, i) => i < .5 ? .505 + .030 * Math.sin(x * 5 + 1) + .016 * Math.sin(x * 13) : .405 + .026 * Math.sin(x * 4.3 + 3.6) + .012 * Math.sin(x * 11 + 1);
  const Ho = new Float32Array(NH * 4), Hl = new Float32Array(NH * 4), SC = [329.63, 392, 440, 493.88, 587.33, 659.26, 783.99];
  const wins = []; at.forEach((h, i) => { wins.push({ h: i, w: 0, a: 0, on: false }); wins.push({ h: i, w: 1, a: 0, on: false }); }); const turn = [4, 10, 1, 7, 16, 9, 13, 2, 14, 5, 0, 11, 8, 17, 3, 12, 6, 15];
  const want = K => Math.min(18, Math.floor(sstep(.10, .98, K) * 18.6)); // how many windows are lit
  let K = .1, now = 0, fall = 0, go = 0, down = false, px = 0, py = 0, mx = 0, calm = 1, light = 0, A = .1, gap = 3, lit = 0, still = 0;
  const me = {
    title: 'Slow snow', focus: .455, poster: .8, color: '#1b2540', frag, holdKey: [.5, .25],
    how: 'Rest your thumb on the glass and keep still. The snow falls while you do. If you move, it waits in the air for you.',
    get K() { return K; }, set K(v) { K = v; }, get lit() { return lit; }, get falling() { return go; },
    enter() { down = false; gap = 2.5; still = 0; lit = want(K); turn.forEach((w, i) => { wins[w].on = i < lit; }); }, leave() { down = false; },
    down(x, y) { down = true; px = x; py = y; mx = 0; still = 0; }, move(x, y) { if (!down) return; mx += Math.hypot(x - px, y - py) / App.dpr; px = x; py = y; }, up() { down = false; },
    step(dt, active) {
      now += dt; const sp = mx / Math.max(dt, .004); mx = 0; calm = ease(calm, sp > 45 ? 0 : 1, dt, sp > 45 ? .25 : .9);
      const wind = active ? (down ? calm : 0) : .8; go = ease(go, wind, dt, wind > go ? 1.5 : 1.1); fall += dt * go * App.pace; still = down && calm > .6 ? still + dt : 0;
      if (active && go > .5) K = Math.min(1, K + dt / 75); light = ease(light, active && down ? 1 : 0, dt, .7); A = ease(A, .12 + .88 * K, dt, active ? 3 : .8);
      const n = want(K); gap -= dt;
      if (n > lit && (gap <= 0 || !active)) { const w = wins[turn[lit]]; w.on = true; lit++; gap = 1.1 + Math.random(); if (active) Sound.note(SC[(lit * 3) % SC.length], .26, at[w.h][0] * 3, 'snow'); }
      for (const w of wins) w.a = ease(w.a, w.on ? 1 : 0, dt, 1.6);
      const spread = Math.min(1.5, Math.max(1, App.size[0] / App.size[1] * 2.05));
      at.forEach((h, i) => { const x = h[0] * spread; Ho.set([x, hill(x, h[2]) - .006, h[1], h[2]], i * 4); Hl.set([wins[i * 2].a * (.93 + .07 * Math.sin(now * .9 + i)), wins[i * 2 + 1].a * (.93 + .07 * Math.sin(now * .7 + i * 2)), i % 3 === 0 && h[3] < 2 ? sstep(.2, .5, K) : 0, h[3]], i * 4); });
      Sound.snow(K, go);
    },
    draw(p) { p.set('F', fall % 900); p.set('A', A); p.arr('Ho', '4', Ho); p.arr('Hl', '4', Hl); p.set('Th', px, py, light); },
    reset() { wins.forEach(w => { w.on = false; }); lit = 0; }, settle() { fall = 7; }
  };
  return me;
})();
