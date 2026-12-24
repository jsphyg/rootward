// Singing bowl. Circle the rim slowly and the bowl begins to hum; lift the finger and listen until the last of it is gone.
Places.bowl = (() => {
  const NP = 6;
  const frag = `
uniform vec4 Bw;uniform vec4 En;uniform vec4 Pe[${NP}];uniform vec4 Rg[4];uniform float Fp;
float wav(vec2 q,float e){float r=length(q),a=atan(q.y,q.x+1e-5);float s=e*cos(4.*a-En.z)*pw(r,2.2)*sin(r*34.-Fp*1.0)*.9+e*.55*cos(r*46.-Fp*1.7)*ss(.05,.5,r);return s*.021+.05*(ns(q*5.+T*.10)-.5);}
vec3 scene(vec2 f){
 vec2 p=(f-Bw.xy)/Bw.z;float r=length(p),a=atan(p.y,p.x+1e-5),px=1./Bw.z;float e=En.x;
 // linen on a low table, lit by the candle and by whatever glow the bowl gives
 vec2 c=f/D;float we=sin(c.x*1.9+ns(c*.05)*3.)*.5+sin(c.y*1.9+ns(c*.05+7.)*3.)*.5;vec3 col=mix(vec3(.125,.075,.115),vec3(.200,.105,.135),K)*(.92+.05*we+.16*(fb(c*.012)-.5));
 float mt=ss(1.42,1.40,r)*1.;float th=.5+.5*sin(r*118.);vec3 mat=mix(vec3(.225,.120,.120),vec3(.330,.170,.140),K)*(.80+.16*th+.10*ns(vec2(a*60.,r*20.)));mat=mix(mat,vec3(.52,.33,.17),ss(.010,.004,abs(r-1.355))*.6);col=mix(col,mat,mt);col*=1.-.30*ss(1.50,1.40,r)*(1.-mt);
 col+=vec3(.95,.55,.30)*(.17+.16*e+.10*K)*exp(-max(r-1.,0.)*1.7)*ss(.9,1.05,r);
 // sound leaving the bowl, drawn as light
 for(int i=0;i<4;i++){vec4 g=Rg[i];if(g.y<.003)continue;float d=r-g.x;col+=vec3(1.,.74,.46)*g.y*exp(-d*d*mix(900.,160.,clamp(g.x-1.,0.,1.)))*.30*ss(1.,1.06,r);}
 float sh=length(p-vec2(.07,-.10));col*=1.-.62*ss(1.22,.92,sh)*ss(.95,1.02,r);
 vec2 L=normalize(vec2(-.52,.85));vec2 rd=p/max(r,1e-4);
 // the rim and the wall
 if(r<1.+px){float R0=.905;float h=ns(vec2(a*9.,r*9.))*.5+ns(vec2(a*21.+4.,r*22.))*.5;vec3 br=mix(vec3(.46,.285,.115),vec3(.62,.405,.165),K);
  float t=clamp((r-R0)/(1.-R0),0.,1.),bev=(t-.5)*2.;float li=dot(rd,L)*bev;float an=pw(.5+.5*cos(2.*(a-atan(L.y,L.x))),6.);vec3 rim=br*(.58+.62*li+.22*(h-.5))+vec3(1.,.86,.58)*(.42*an*(1.-abs(bev))+.55*pw(max(li,0.),4.));
  float da=abs(mod(a-En.y+3.14159,6.28318)-3.14159);rim+=vec3(1.,.70,.36)*(e*.34*(1.-.5*abs(bev))+En.w*(.75*exp(-da*da*7.)+.20*exp(-da*da*.9))*(1.-.3*abs(bev)));
  vec3 inn;if(r<R0){float wl=.80;float k=clamp((r-wl)/(R0-wl),0.,1.);inn=br*(.30+.34*(1.-k)*(-dot(rd,L)*.5+.5)+.20*h)*mix(1.,.7,k);inn+=vec3(1.,.66,.34)*.16*(1.-k);
   if(r<wl+.01){vec2 q=p/wl;float w0=wav(q,e);vec2 g=vec2(wav(q+vec2(.012,0.),e)-w0,wav(q+vec2(0.,.012),e)-w0)/.012;vec2 b=q+g*.012;float br2=length(b);
    vec3 bot=mix(vec3(.30,.175,.085),vec3(.44,.270,.120),K)*(.50+.50*ss(1.,.1,br2))*(.80+.36*ns(b*11.)*.6+.25*ns(b*24.)*.6);float fl=length(b*vec2(1.,1.))-.40;float pt=abs(cos(atan(b.y,b.x)*4.))*.30+.22;bot=mix(bot,bot*1.35+.02,ss(.018,.006,abs(br2-pt*(1.+.2*K)))*.55*step(br2,.62));bot*=mix(vec3(.62,.72,.80),vec3(.90,.90,.86),.45);
    vec3 cand=vec3(1.,.72,.38);float fr=length(b+g*.030);bot+=cand*(.40+.10*sin(T*1.7)*.3)*exp(-fr*fr*5.2)*(.75+.35*K);bot+=cand*.10*exp(-fr*1.4);
    float gl=dot(g,L);bot+=vec3(1.,.84,.58)*pw(max(gl*1.35,0.),1.5)*(.20+.30*e);bot*=1.-.42*ss(0.,.9,-gl);
    vec2 rf=q+g*.09-vec2(-.42,.55);bot+=vec3(.55,.66,.80)*.16*exp(-dot(rf,rf)*18.)*(1.-.4*K);bot+=stars(q+g*.05,7.,.40*ss(.2,1.,K),.010)*vec3(1.,.86,.62)*.5;
    bot*=1.-.45*ss(.86,1.,length(q))*(.5+.5*dot(rd,L));inn=mix(inn,bot,ss(wl+.008,wl-.004,r));inn+=vec3(1.,.82,.55)*ss(.010,.002,abs(r-wl))*.26;}
   col=inn;col*=1.-.35*ss(.06,.0,R0-r)*(.5+.5*dot(rd,L));}
  col=mix(col,rim,ss(R0-px*1.5,R0+px*1.5,r)*ss(1.+px,1.-px,r));}
 // petals on the water
 for(int i=0;i<${NP};i++){vec4 q=Pe[i];vec2 d=p-q.xy;if(dot(d,d)>.03)continue;float cs=cos(q.z),sn=sin(q.z);vec2 s=d+vec2(-.012,.018);s=vec2(s.x*cs+s.y*sn,-s.x*sn+s.y*cs);d=vec2(d.x*cs+d.y*sn,-d.x*sn+d.y*cs);vec2 el=vec2(.074,.046*(1.-d.x*3.));col*=1.-.30*ss(1.2,.7,length(s/vec2(.074,.044)));
  float m=length(d/el);float no=ss(0.,.022,length(d-vec2(.080,0.)));float al=ss(1.+px/.04,1.-px/.04,m)*no;vec3 pc=mix(vec3(.93,.50,.50),vec3(1.,.84,.80),ss(-.07,.06,d.x))*(.70+.24*K+.12*ns(vec2(d.y*160.,d.x*20.)));pc+=vec3(.30,.16,.06)*exp(-dot(q.xy,q.xy)*5.);col=mix(col,pc,al*.96);}
 // a small candle, floating
 {vec2 q=p-vec2(sin(T*.23)*.014,cos(T*.19)*.014)*(1.+e);float l=length(q);col*=1.-.40*ss(.20,.12,length(q+vec2(-.018,.028)));float an=atan(q.y,q.x+1e-5);float pe=.150+.022*abs(cos(an*4.));float a1=ss(pe+px,pe-px,l);vec3 lo=mix(vec3(1.,.80,.60),vec3(.92,.46,.40),ss(.05,.16,l))*(.72+.35*abs(cos(an*4.)));col=mix(col,lo,a1);float wx=ss(.082+px,.082-px,l);col=mix(col,vec3(1.,.90,.70)*(.86+.18*ss(.08,.0,l)),wx);
  float fk=1.+.05*sin(T*2.3)+.04*sin(T*3.7+1.);col+=vec3(1.,.86,.52)*exp(-l*l*1700.)*1.2*fk+vec3(1.,.62,.26)*(.55*exp(-l*l*130.)+.16*exp(-l*l*11.))*fk;}
 vec2 v=f/R-.5;col*=1.-.85*dot(v,v);return col;}`;
  let K = .12, now = 0, e = 0, glow = 0, ang = 0, down = false, la = 0, lx = 0, ly = 0, acc = 0, spin = 0, phase = 0, C = [0, 0, 1], rings = [], gap = 0, swirl = 0, twist = 0, peak = 0;
  const Pe = new Float32Array(NP * 4), Rg = new Float32Array(16), pet = [...Array(NP)].map((_, i) => ({ a: i * 1.05 + (i % 2) * .3, r: .40 + .30 * ((i * .37) % 1), t: i * 2.2, s: .8 + .3 * ((i * .61) % 1) }));
  const place = () => { const [w, h] = App.size; C = [w / 2, h * (w > h ? .47 : .455), Math.min(w * .43, h * .36)]; };
  const me = {
    title: 'Singing bowl', focus: .50, poster: .85, color: '#24131f', frag, holdKey: 'circle',
    how: 'Circle your finger around the rim, slowly, until the bowl hums. Then lift it, and listen until the sound is gone.',
    get K() { return K; }, set K(v) { K = v; }, get hum() { return e; }, get C() { return C; },
    enter() { down = false; }, leave() { down = false; me.keyed = false; },
    down(x, y) { place(); down = true; lx = x; ly = y; const r = Math.hypot(x - C[0], y - C[1]) / C[2]; ang = la = Math.atan2(y - C[1], x - C[0]); acc = 0; if (r < .85 && e < .5) { e = Math.min(.5, e + .22); rings.push([1, .5]); Sound.strike(.5); } },
    move(x, y) { if (!down) return; const r = Math.hypot(x - C[0], y - C[1]) / C[2]; const a = Math.atan2(y - C[1], x - C[0]); let d = Math.atan2(Math.sin(a - la), Math.cos(a - la)); la = a; if (r > .5 && r < 1.75) acc += d; lx = x; ly = y; },
    up() { down = false; },
    step(dt, active) {
      place(); now += dt; if (me.keyed && active) { la += dt * 1.6; acc += dt * 1.6; } const w = acc / Math.max(dt, .004); acc = 0; spin = ease(spin, active ? w : 0, dt, .35); const sp = Math.abs(spin);
      // it wants a slow, even hand: about one round in three to eight seconds. Faster doesn't make it louder
      const drive = sstep(.25, .9, sp) * (1 - .55 * sstep(3.2, 6, sp)); if (drive > .05 && drive * 1.0 > e * .55) e = Math.min(1, e + dt * drive * .17 * (1.15 - e)); else e *= Math.exp(-dt / 6.5); if (e < .0006) e = 0;
      if (!active) e = ease(e, .55, dt, 1.5);
      ang = la; glow = ease(glow, (down || me.keyed) && sp > .15 ? 1 : 0, dt, .8); swirl = ease(swirl, clamp(spin * .09, -.22, .22) + .018, dt, 4); twist = ease(twist, 4 * la, dt, 1e9); phase += dt * (1.5 + 1.4 * e);
      peak = Math.max(peak * Math.exp(-dt / 30), e); if (active) K = Math.min(1, K + dt * (.0025 + (e > .12 ? .016 : 0)));
      gap -= dt; if (e > .10 && gap < 0) { rings.push([1, e * .85]); gap = 2.6; } rings.forEach(g => { g[0] += dt * .30; g[1] *= Math.exp(-dt * .62); }); rings = rings.filter(g => g[1] > .004).slice(-4); Rg.fill(0); rings.forEach((g, i) => Rg.set([g[0], g[1], 0, 0], i * 4));
      pet.forEach((q, i) => { q.a += dt * swirl * q.s * (1.3 - q.r); q.t += dt * (swirl * .8 + .02 * Math.sin(now * .3 + i)); const r = q.r + .018 * Math.sin(now * .31 + i * 2) + e * .006 * Math.sin(phase * 2 + i); Pe.set([Math.cos(q.a) * r, Math.sin(q.a) * r, q.t, 0], i * 4); });
      Sound.bowlHum(e, glow, K);
    },
    draw(p) { p.set('Bw', C[0], C[1], C[2], 0); p.set('En', e, ang, 0, glow * (.35 + .65 * e)); p.arr('Pe', '4', Pe); p.arr('Rg', '4', Rg); p.set('Fp', phase % 628.3); },
    settle() { place(); e = .5; }, hush() { e = 0; }
  };
  return me;
})();
