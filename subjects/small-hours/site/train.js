// Night train. The country goes by. The glass mists over slowly, and a finger wipes it clear.
Places.train = (() => {
  const FW = 72; let FH = 150;
  const frag = `
uniform sampler2D Fo;uniform float X,Ra,St,Wa;
const float H=.50;
vec2 mp(){return vec2(min(.10,R.x/R.y*.22),.775);}
vec3 sky(vec2 p){float y=clamp((p.y-H)/(1.-H),0.,1.);vec2 M=mp();float d=length(p-M);
 vec3 c=mix(mix(vec3(.185,.245,.300),vec3(.215,.330,.400),K),mix(vec3(.055,.075,.115),vec3(.022,.048,.100),K),pw(y,.6));
 float cl=fb(vec2(p.x*1.8+X*.010,p.y*5.2+2.)),cv=ss(mix(.30,.52,K),mix(.62,.86,K),cl);float up=ss(.10,.7,K);
 c+=vec3(.55,.68,.72)*(.10+.14*up)*exp(-d*6.)+vec3(.6,.7,.7)*up*.22*exp(-d*22.);
 c+=(stars(p,40.,.24*ss(.35,1.,K),1.1*D/R.y)+stars(p+3.,84.,.14*ss(.5,1.,K),.8*D/R.y)*.6)*(1.-cv)*vec3(.9,.96,1.)*ss(H+.08,H+.2,p.y);
 float mo=ss(.0325,.0305,d);c=mix(c,vec3(1.,.97,.87)*(.92+.14*ns((p-M)*70.)),mo*up*(1.-cv*.60));
 c=mix(c,mix(vec3(.13,.165,.205),vec3(.17,.225,.275),y)+vec3(.30,.36,.38)*up*exp(-d*7.)*.5,cv*mix(.75,.55,K));return c;}
float trees(float x,float s){float a=0.;for(float k=-1.;k<2.;k++){float id=floor(x*s)+k,h=h2(vec2(id,s));if(h<.30)continue;float u=(x*s-id-.5-(h-.65)*.8);float w=.42+.35*h;a=max(a,(.45+.75*h)*sqrt(max(0.,1.-sq(u/w))));}return a+.10*ns(vec2(x*s*7.,s))+.05*ns(vec2(x*s*19.,s));}
vec3 outside(vec2 p,float fog){
 float px=1.3/R.y;vec3 c;vec2 M=mp();float up=ss(.10,.7,K);vec3 hz=mix(vec3(.17,.225,.27),vec3(.20,.31,.375),K);
 float r1=H+.012+.120*fb(vec2((p.x+X*.012)*2.6+4.,1.))+.03*ns(vec2((p.x+X*.012)*11.,3.))-.02;
 if(p.y>H){c=sky(p);c=mix(c,mix(hz,vec3(.075,.115,.165),.72),ss(px,-px,p.y-r1));
  float x2=p.x+X*.035;float r2=H+.040*ns(vec2(x2*5.,7.))+.012*ns(vec2(x2*24.,2.));c=mix(c,vec3(.050,.078,.115),ss(px,-px,p.y-r2));}
 else{ // a long lake under the hills
  float t=H-p.y,v=log(t+.012),sx=4./(t+.05);float n=(ns(vec2((p.x+X*.035)*sx,v*17.+T*.24))-.5)+.6*(ns(vec2((p.x+X*.035)*sx*2.6,v*37.+T*.4))-.5);
  vec2 q=vec2(p.x+n*.03,H+t*1.05+n*.09*(t+.12));vec3 rf=sky(q);float r=H+.012+.120*fb(vec2((q.x+X*.012)*2.6+4.,1.))+.03*ns(vec2((q.x+X*.012)*11.,3.))-.02;rf=mix(rf,mix(hz,vec3(.075,.115,.165),.72),ss(.006,-.006,q.y-r));
  c=rf*mix(.80,.42,ss(0.,.26,t));c+=exp(-sq((p.x-M.x+n*.09)/(.012+.16*t)))*ss(-.10,.42,n)*up*vec3(.85,.88,.80)*.75;}
 // lights of houses across the water
 {float x2=p.x+X*.035;float k=20.;for(float j=-1.;j<2.;j++){float id=floor(x2*k)+j,h=h2(vec2(id,5.));if(h>.17+.25*K)continue;vec2 b=vec2((id+.5+(h2(vec2(id,8.))-.5)*.6)/k-X*.035,H+.007+.016*h2(vec2(id,9.)));vec2 d=p-b;float g=exp(-dot(d,d)*mix(160000.,16000.,fog))*mix(1.,.34,fog);c+=vec3(1.,.72,.38)*g*.95;vec2 e=vec2(p.x-b.x+(ns(vec2(p.x*60.,p.y*220.+T))-.5)*.008,2.*H-b.y-p.y);c+=vec3(1.,.62,.30)*exp(-e.x*e.x*30000.)*exp(-max(e.y,0.)*26.)*step(-.004,e.y)*.34*step(p.y,H);}}
 // the near bank and its trees
 {float x3=p.x+X*.17;float g=.318+.030*ns(vec2(x3*2.2,3.))+.075*trees(x3,5.2)*ss(.25,.55,ns(vec2(x3*.55,11.)));float a=ss(px*1.5,-px*1.5,p.y-g);c=mix(c,vec3(.030,.048,.070),a);}
 // a station every so often
 {float s=St;if(abs(s-p.x)<1.6){float u=p.x-s;float pl=.262;vec3 w=vec3(1.,.74,.42);float ge=0.;
  float rf=ss(px,-px,abs(p.y-(.452+.02*(1.-abs(u)*1.4)))-.009)*step(abs(u),.60);float pil=0.;for(float k=-2.;k<3.;k++){pil=max(pil,ss(.0052+px,.0052-px,abs(u-k*.25))*step(p.y,.45)*step(pl,p.y));vec2 L=vec2(u-k*.25-.125,p.y-.418);ge+=exp(-dot(L,L)*mix(9000.,900.,fog))*1.05+exp(-dot(L,L)*130.)*.30;ge+=.22*exp(-sq(L.x*9.))*exp(-abs(p.y-pl)*90.);}
  float bld=step(abs(u),.42)*step(pl,p.y)*step(p.y,.445);c=mix(c,vec3(.088,.072,.082),bld);for(float k=-1.;k<2.;k++){vec2 q=vec2(u-k*.25,p.y-.348);float wi=ss(px,-px,max(abs(q.x)-.040,abs(q.y)-.042));float mu=1.-.55*max(ss(.003,.001,abs(q.x)),ss(.003,.001,abs(q.y-.012)));c=mix(c,vec3(.95,.66,.36)*mu*(.72+.3*ns(q*30.+k)),wi);}
  c=mix(c,vec3(.050,.045,.058),max(rf,pil));float pf=ss(px,-px,abs(p.y-pl+.016)-.016)*step(abs(u),1.05);c=mix(c,vec3(.115,.100,.110),pf);c+=w*ge*step(abs(u),1.3);
  float be=ss(px,-px,max(abs(u-.70)-.045,abs(p.y-.288)-.004));c=mix(c,vec3(.05,.04,.05),be);}}
 // wires, and a pole now and then
 {float x4=p.x+X*.62;float sp=1.75,u=mod(x4,sp)-.5*sp;for(int k=0;k<3;k++){float y=.640-.030*float(k)+.030*sq(u/(.5*sp))*1.4;c=mix(c,vec3(.03,.042,.06),ss(.0016+px*.6,.0002,abs(p.y-y))*.75);}
  float po=abs(abs(u)-.5*sp);c=mix(c,vec3(.022,.032,.046),max(ss(.0075,.0045,po)*step(p.y,.70),ss(.052,.050,po)*ss(.0055,.003,abs(p.y-.668))));}
 {float x5=p.x+X*1.05;float g=.232+.030*ns(vec2(x5*3.1,1.))+.020*ns(vec2(x5*14.,5.));c=mix(c,vec3(.018,.026,.036),ss(.010,-.012,p.y-g));}
 return c;}
vec3 scene(vec2 f){
 vec2 p=vec2((f.x-.5*R.x+.013)/R.y,f.y/R.y);float px=1./R.y,hw=.5*R.x*px;vec2 c0=vec2(0.,.592),hs=vec2(min(hw-.022,.62),.372);float rr=.045;
 vec2 q=abs(p-c0)-hs+rr;float win=length(max(q,0.))+min(max(q.x,q.y),0.)-rr;vec3 c;
 if(win<0.){
  vec2 fu=vec2(f.x/R.x,1.-f.y/R.y);float fo=texture(Fo,fu).r;vec2 e=vec2(1./${FW}.,1./150.);vec2 fg=vec2(texture(Fo,fu+vec2(e.x,0.)).r-texture(Fo,fu-vec2(e.x,0.)).r,texture(Fo,fu-vec2(0.,e.y)).r-texture(Fo,fu+vec2(0.,e.y)).r);
  float mist=clamp(fo*(.86+.28*fb(p*5.)),0.,1.);
  // drops resting on the glass, and a few that run
  vec2 off=vec2(0.);float dm=0.;for(int L=0;L<2;L++){float sc=L==0?30.:15.;vec2 u=p*sc+float(L)*3.3,id=floor(u),v=fract(u)-.5;float h=h2(id+float(L)*50.);if(h>.55*Ra+.10)continue;vec2 o=(vec2(h2(id+3.),h2(id+9.))-.5)*.6;vec2 d=(v-o)*vec2(1.,.82);float life=.5+.5*sin(T*.16+h*50.),r=(.09+.13*h2(id+21.))*(.45+.55*life);float a=ss(r,r*.55,length(d));off+=d/r*a*.045;dm=max(dm,a);}
  {float sc=6.5,ix=floor(p.x*sc),h=h2(vec2(ix,77.));float sp=.030+.045*h;float ph=fract(T*sp*.55+h*7.);float hx=(ix+.5+(h-.5)*.5)/sc+sin(p.y*26.+h*30.)*.0022;float yy=1.02-ph*1.0;float on=step(h,.25+.55*Ra);vec2 d=vec2(p.x-hx,(p.y-yy)*.72);float a=ss(.0062,.0030,length(d))*on;off+=d*7.*a;dm=max(dm,a);float tr=ss(.0036,.0010,abs(p.x-hx))*step(yy,p.y)*ss(.34,.0,p.y-yy)*on;mist*=1.-tr*.75;off.x+=(p.x-hx)*4.*tr;}
  mist*=1.-dm*.80;vec3 o1=outside(p+off,mist);
  vec3 mc=mix(vec3(.115,.165,.205),vec3(.190,.285,.345),ss(.2,.95,p.y))*mix(vec3(1.),vec3(.95,1.08,1.14),K);mc+=vec3(.55,.60,.55)*.20*ss(.10,.7,K)*exp(-length(p-mp())*5.);{float s=St;if(abs(s)<1.6)mc+=vec3(1.,.66,.36)*.24*exp(-sq((p.x-s)*2.1))*exp(-sq((p.y-.40)*5.));}
  mc+=vec3(.30,.18,.09)*.30*exp(-length((p-vec2(-hw,.32))*vec2(1.,.8))*4.);
  c=mix(o1,mc,mist*.74);float ed=length(fg);c+=ss(.10,.5,ed)*vec3(.05,.06,.06)*(.5+dot(fg,vec2(.5,.9)));
  c+=dm*vec3(.10,.12,.13)*ss(-.1,.8,dot(normalize(off+1e-5),vec2(-.4,.9)))*.8;
  c+=vec3(.95,.58,.28)*(.050*exp(-length((p-vec2(-hw*.55,.875))*vec2(1.,1.9))*16.)+.022*exp(-length((p-vec2(hw*.62,.80))*vec2(1.,1.9))*14.)); // our own lamp in the glass
  c*=1.-.45*exp(win*60.);
 }else{ // the carriage: painted wood, a sill, a cup
  float g=fb(vec2(p.x*7.+ns(vec2(p.x*3.,p.y*60.))*.35,p.y*80.))*.6+.4*ns(vec2(p.x*24.,p.y*240.));c=mix(vec3(.135,.062,.050),vec3(.215,.105,.075),g);
  float lamp=exp(-length((p-vec2(-hw*.75,.12))*vec2(1.,1.))*4.2);c*=.55+1.5*lamp;c+=ss(.010,.0,win)*vec3(.16,.09,.05)*(.4+.6*ss(-.3,.4,p.y-c0.y+.2));
  float sl=.196;if(p.y<sl){float d=sl-p.y;c=mix(vec3(.24,.125,.085),vec3(.345,.190,.120),fb(vec2(p.x*5.,p.y*46.+ns(vec2(p.x*4.,p.y*9.))*3.)));c*=(.62+.9*lamp)*mix(1.12,.62,ss(0.,.19,d));c+=ss(.006,.0,d)*vec3(.20,.12,.07);c*=1.-.45*ss(.018,.0,d-.004)*step(.004,d);}
 }
 // the cup
 {vec2 b=vec2(-min(hw*.46,.13),.085);vec2 q=p-b;float sh=exp(-dot((q-vec2(.035,-.012))*vec2(9.,30.),(q-vec2(.035,-.012))*vec2(9.,30.)));c*=1.-.50*sh;
  float w=.046-.010*sq(clamp(1.-(q.y+.010)/.085,0.,1.))*1.2;float bt=-.006-.008*sqrt(max(0.,1.-sq(q.x/.038)));float body=ss(px,-px,max(abs(q.x)-w,max(q.y-.072,bt-q.y)));
  vec2 hq=q-vec2(.050,.036);float ha=ss(px*1.5,-px*1.5,abs(length(hq*vec2(1.,.86))-.019)-.0048);vec3 cc=mix(vec3(.34,.44,.46),vec3(.82,.84,.78),ss(.05,-.045,q.x))*(.62+.42*ss(-.02,.08,q.y));cc=mix(cc,vec3(.26,.40,.47),ss(.0035,.0015,abs(q.y-.050)));c=mix(c,mix(vec3(.50,.54,.53),vec3(.30,.36,.37),ss(-.01,.02,hq.x))*(.8+.4*ss(-.02,.02,hq.y)),ha*(1.-body));c=mix(c,cc,body);
  float ri=length((q-vec2(0.,.072))*vec2(1.,3.6))-.046;c=mix(c,vec3(.86,.87,.80),ss(px,-px,ri));c=mix(c,vec3(.30,.130,.055)+vec3(.20,.10,.04)*ss(.02,-.03,q.x),ss(px,-px,ri+.0055));
  vec2 s=q-vec2(0.,.076);if(s.y>0.&&s.y<.30){float wv=sin(s.y*24.-T*.65)*.010*(s.y*6.)+(ns(vec2(s.y*13.-T*.42,1.))-.5)*.05*s.y*5.;float st=ss(.030+.05*s.y,.0,abs(s.x-wv))*ss(0.,.03,s.y)*ss(.30,.06,s.y)*(.35+.65*ns(vec2((s.x-wv)*70.,s.y*22.-T*.7)));c+=vec3(.55,.50,.46)*st*.20;}}
 vec2 v=f/R-.5;c*=1.-.30*dot(v,v);return c;}`;
  let gl, tex, F = null, K = .1, now = 0, X = 0, speed = .5, station = 3.2, next = 26, down = false, lx = 0, ly = 0, rain = 1, wiped = 0, met = false, breath = 0, kx = 0;
  const texture = () => { gl = GLH.gl; tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R16F, FW, FH); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); };
  const make = () => { if (!F) { F = new Float32Array(FW * FH).fill(.85); } };
  const wipe = (x, y) => { // a finger clears a soft round patch
    const [W, H] = App.css, r = 30, cx = W / FW, cy = H / FH; for (let j = Math.floor((y - r) / cy); j <= (y + r) / cy; j++) for (let i = Math.floor((x - r) / cx); i <= (x + r) / cx; i++) { if (i < 0 || j < 0 || i >= FW || j >= FH) continue; const d = Math.hypot((i + .5) * cx - x, (j + .5) * cy - y), k = j * FW + i, t = sstep(r * .45, r, d); F[k] = Math.min(F[k], t); }
  };
  const me = {
    title: 'Night train', focus: .505, poster: .85, color: '#0d1720', frag,
    how: 'Sit and look out. When the window mists over, wipe it with your finger. There’s nothing else you need to do.',
    get K() { return K; }, set K(v) { K = v; }, get clear() { return wiped; }, get station() { return station; }, mistAt: (x, y) => F[Math.floor(y / App.css[1] * FH) * FW + Math.floor(x / App.css[0] * FW)], get mist() { let s = 0; for (const v of F) s += v; return s / F.length; },
    enter() { down = false; make(); if (!met) { met = true; breath = 5; } }, leave() { down = false; },
    down(px, py) { down = true; lx = px / App.dpr; ly = App.css[1] - py / App.dpr; wipe(lx, ly); Sound.wipe(.2); },
    move(px, py) { if (!down) return; const x = px / App.dpr, y = App.css[1] - py / App.dpr, d = Math.hypot(x - lx, y - ly), n = Math.ceil(d / 8); for (let i = 1; i <= n; i++) wipe(mix(lx, x, i / n), mix(ly, y, i / n)); lx = x; ly = y; wiped += d; Sound.wipe(clamp(d / 14)); },
    up() { down = false; },
    key() { const [W, H] = App.css; kx = (kx + 1) % 5; for (let i = 0; i < 40; i++) wipe(W * (.15 + .7 * i / 40), H * (.2 + .09 * kx)); wiped += 200; },
    step(dt, active) {
      make(); now += dt; const near = station > -1.5 && station < 1.9 ? 1 - sstep(.5, 1.9, Math.abs(station)) : 0; speed = ease(speed, mix(.50, .15, near), dt, 2.6); const dx = dt * speed * App.pace * (App.still ? .6 : 1); X += dx;
      if (station > -1.8) station -= dx * .55; else { next -= dt; if (next < 0) { station = 2.0; next = 48 + 30 * Math.random(); } }
      if (active) K = Math.min(1, K + dt / 150); rain = ease(rain, mix(1, .12, sstep(.2, .9, K)), dt, 4);
      // the mist comes back from the edges in about a minute and a half
      const g = active ? dt / 95 : 0; if (g) for (let j = 0; j < FH; j++) for (let i = 0; i < FW; i++) { const k = j * FW + i, cap = mix(.92, .74, K), l = F[k ? k - 1 : 0], r = F[Math.min(k + 1, F.length - 1)]; F[k] = Math.min(cap, F[k] + g * (.35 + 1.3 * Math.max(l, r))); }
      if (breath > 0 && active) { breath -= dt; if (!down) for (let k = 0; k < F.length; k++) F[k] += (.62 - F[k]) * (1 - Math.exp(-dt / 1.6)) * (F[k] < .62 ? 1 : 0); } // the first time, the glass mists over as you sit down
      Sound.train(K, speed, rain);
    },
    draw(p) { if (!tex) texture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, FW, FH, gl.RED, gl.FLOAT, F); p.int('Fo', 0); p.set('X', X % 4000); p.set('Ra', rain); p.set('St', station); p.set('Wa', 0); },
    settle() { make(); for (let j = 0; j < FH; j++) for (let i = 0; i < FW; i++) F[j * FW + i] = .10 + .35 * sstep(.35, .52, Math.abs(i / FW - .5)); station = -2; next = 20; }, lost() { tex = null; },
  };
  return me;
})();
