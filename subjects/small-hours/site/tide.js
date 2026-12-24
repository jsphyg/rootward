// Tide. Hold while breathing in and the sea draws back; let go while breathing out and the wave comes up the sand.
Places.tide = (() => {
  const frag = `
uniform vec4 W;uniform vec4 P;uniform vec3 Q;
const float H=.52;
vec2 mp(){return vec2(min(.085,R.x/R.y*.2),mix(H-.055,.735,ss(.12,.9,K)));}
vec3 sky(vec2 p,float full){
 float y=clamp((p.y-H)/(1.-H),0.,1.);vec2 M=mp();float up=ss(H-.03,H+.09,M.y);
 vec3 c=mix(mix(vec3(.20,.25,.34),vec3(.13,.31,.42),K),mix(vec3(.085,.11,.19),vec3(.02,.045,.14),K),pw(y,.55));
 float d=length(p-M);c+=vec3(.55,.68,.78)*up*(.20*exp(-d*7.)+.35*exp(-d*24.));
 float cl=fb(vec2(p.x*2.6+T*.008,p.y*8.));c=mix(c,vec3(.23,.28,.37)*(.5+.6*cl),ss(.42,.75,cl)*.55*(1.-K*.8));
 if(full>.5){float mw=exp(-sq((p.x*.8+p.y-1.02)*5.5))*ss(.55,1.,K);c+=mw*vec3(.15,.19,.30)*fb(p*9.)*1.1;
  float s=stars(p,34.,.30*ss(.02,.75,K),1.25*D/R.y)+stars(p+3.,75.,(.16+.4*mw)*ss(.25,1.,K),.85*D/R.y)*.75;c+=s*ss(H,H+.09,p.y)*vec3(.92,.96,1.)*(1.-.8*up*exp(-d*9.));}
 float r=.043,q=ss(r+.0014,r-.0014,d);if(q>0.&&full>.5){vec2 m=(p-M)/r;float z=sqrt(max(0.,1.-dot(m,m)));float cr=fb(m*1.9+4.)*.55+fb(m*5.+1.)*.2;c=mix(c,vec3(1.,.985,.93)*(.62+.38*z)*(1.12-cr*.42),q*up);}
 return c;}
vec3 scene(vec2 f){
 vec2 p=vec2((f.x-.5*R.x)/R.y,f.y/R.y);vec2 M=mp();float up=ss(H-.03,H+.09,M.y);vec3 c;
 float lob=(ns(vec2(p.x*4.5+W.w*3.1,W.w))-.5)*.075+(ns(vec2(p.x*15.,W.w+4.))-.5)*.014+sin(p.x*7.+W.w)*.012;
 float ys=mix(.315,.105,W.x)+lob*(.35+.65*W.x);
 if(p.y>H)c=sky(p,1.);
 else{float t=H-p.y,v=log(t+.012);
  float sx=5./(t+.05);
  float n1=ns(vec2(p.x*sx+T*.05,v*15.+T*.32))-.5,n2=ns(vec2(p.x*sx*2.3-T*.08,v*31.+T*.5))-.5,n3=ns(vec2(p.x*sx*6.+T*.12,v*72.+T*.8))-.5,n=n1+.55*n2+.55*n3*ss(.02,.25,t);
  float swell=sin(v*8.5+T*.42+n1*1.2)*(.35+.65*W.y);
  vec3 ref=sky(vec2(p.x+n*.05,H+t*.9+n*.10*(t+.12)),0.);
  vec3 deep=mix(vec3(.045,.085,.13),vec3(.015,.10,.14),K);
  c=mix(deep,ref,mix(.82,.30,ss(.0,.24,t)))*(1.+swell*.16);
  float gw=.012+.17*t;float g=exp(-sq((p.x-M.x+n*.09)/gw))*ss(-.12,.42,n)*up;c+=g*vec3(.95,.95,.86)*(.95-.9*t);
  // the wave on its way in
  float yc=Q.x+((ns(vec2(p.x*2.6,W.w+9.+T*.05))-.5)*.20+(ns(vec2(p.x*11.,W.w+2.+T*.2))-.5)*.05)*(H-Q.x),d=p.y-yc,w=.010+.085*(H-Q.x);
  float face=exp(-sq(max(-d,0.)/w))*step(d,0.),tx=ns(vec2(p.x*sx*2.6,v*40.-T*.9))*.55+ns(vec2(p.x*sx*6.,v*95.-T*1.6))*.45,lip=exp(-sq((d-w*.10)/(w*(d>w*.10?.42:.16))))*ss(.30,.72,tx+.22*exp(-sq(d/(w*.12))))*(.45+.55*ns(vec2(p.x*4.+W.w*5.,2.)));
  c=mix(c,c*.72+vec3(.02,.09,.11),face*Q.y*.6);c+=lip*Q.y*(vec3(.34,.42,.47)+vec3(.0,.42,.40)*K);
  c+=face*Q.y*K*vec3(.0,.20,.20);
  // glow in the water, a little in the beginning and more later
  float b1=ns(vec2(p.x*sx*7.+T*.10,v*70.+T*.5)),b2=ns(vec2(p.x*sx*1.1-T*.04,v*11.+T*.10));float bl=(ss(.70,.94,b1)*1.5+.16)*ss(.40,.78,b2)*ss(.45,1.,K)*ss(.0,.16,t);c+=bl*vec3(.02,.46,.46)*(.42+.55*W.y);
  float e=p.y-ys;vec3 sandc=c;
  vec3 water=c;float ed=1.3/R.y;if(e<ed){ // sand
   float gr=h2(floor(f)),und=ns(vec2(p.x*9.,p.y*26.));
   vec3 s=mix(vec3(.30,.30,.345),vec3(.29,.325,.385),K)*(.74+.22*und+.14*gr)*(.55+1.5*p.y);s+=up*vec3(.045,.055,.06)*(1.-abs(p.x-M.x)*1.6);
   float wl=W.z+lob,wet=ss(-.012,.012,p.y-wl)*Q.z;
   vec3 rs=sky(vec2(p.x+(und-.5)*.02,H+(H-p.y)*.95),0.);
   float film=ss(-.055,-.002,e+(und-.5)*.03);wet=max(wet,film*.9);s=mix(s,s*.40+rs*.62,wet*.9);s+=wet*exp(-sq((p.x-M.x+(und-.5)*.03)/.05))*up*vec3(.20,.21,.20);
   float sp=stars(p+vec2(0.,W.w),62.,.30*K,1.5*D/R.y);s+=sp*wet*vec3(.1,.95,.85)*ss(0.,.4,K);
   s*=1.-.22*exp(min(e,0.)*110.);sandc=c=s;
  }
  if(e>-ed){c=water;
   float sh=ss(.11,0.,e);c=mix(c,vec3(.15,.185,.225)+c*.55,sh*.62);
   float la=ns(vec2(p.x*46.,p.y*80.-T*.12))*.6+ns(vec2(p.x*19.+3.,p.y*34.))*.5;
   float fo=ss(.052,.0,e)*ss(.50,.74,la+.30*ss(.03,0.,e))+ss(.0055,.0015,e);fo=min(fo,1.)*(.35+.65*W.x);
   c=mix(c,vec3(.66,.74,.79),fo*.62);c+=ss(.075,0.,e)*vec3(.0,.42,.40)*ss(.3,.95,K)*(.25+.75*Q.y)*(.4+la*.6);if(e<ed)c=mix(sandc,c,ss(-ed,ed,e));
  }}
 float hz=exp(-abs(p.y-H)*42.);c+=hz*vec3(.05,.075,.09)*(1.-.5*K);
 float dt=length(f-P.xy)/R.y;c+=P.z*vec3(.45,.72,.75)*(.13*exp(-dt*dt*(900.-640.*P.w))+.05*exp(-sq((dt-.03-.045*P.w)*150.)));
 return c;}`;
  let hold = false, t0 = 0, last = 0, ins = [], g = 0, gv = 0, w = .55, wv = 0, wetY = .55, wet = .6, seed = 1, crest = 0, cresting = 0, light = 0, grow = 0, px = 0, py = 0, breaths = 0, avg = 4, now = 0, K = .1, prev = 0;
  const me = {
    title: 'Tide', focus: .60, poster: .72, color: '#0b1a2c', holdKey: [.5, .3],
    how: 'Hold anywhere while you breathe in. Let go while you breathe out. Any pace is right, and it works with your eyes closed.',
    get K() { return K; }, set K(v) { K = v; },
    get breaths() { return breaths; },
    enter() { breaths = 0; last = 0; ins = []; hold = false; light = 0; },
    down(x, y) { if (hold) return; hold = true; t0 = now; px = x; py = y; if (last) prev = now - last; },
    move(x, y) { if (hold) { px = x; py = y; } },
    up() {
      if (!hold) return; hold = false; const d = now - t0; last = now; seed = (seed * 1.37 + .71) % 7; if (d > .5) { cresting = 1; crest = 0; }
      // Slow and even breaths settle the sea. Short ones let the clouds drift back a little. Nothing is ever lost at once.
      if (d < .7) { K = Math.max(.04, K - .03); return; }
      const usual = ins.length ? ins.reduce((a, b) => a + b) / ins.length : d; ins.push(Math.min(d, 9)); if (ins.length > 4) ins.shift();
      const slow = sstep(.8, 3.2, d), even = 1 - .5 * clamp(Math.abs(d - usual) / Math.max(usual, 1.5));
      K = Math.min(1, K + .095 * slow * even); breaths++; avg = mix(avg, clamp(d, 1.5, 8), .4);
    },
    step(dt, active) {
      now += dt; const calmHand = active && hold;
      const om = 2.4 / clamp(avg, 1.6, 7) + (hold ? .25 : .15);
      const wt = calmHand ? 0 : active && last ? (now - last < avg * 2.2 ? 1 : .72) : .55 + .12 * Math.sin(now * .35);
      // a critically damped spring: no jerk when the thumb lifts
      const a = om * om * 1.9 * (wt - w) - 2.75 * om * wv; wv += a * dt; w += wv * dt;
      const ag = om * om * 1.9 * ((calmHand ? 1 : 0) - g) - 2.75 * om * gv; gv += ag * dt; g += gv * dt;
      if (cresting) { crest += dt / clamp(avg * .75, 1.6, 5); if (crest > 1.25) cresting = 0; }
      if (w > wetY) { wetY = w; wet = 1; } else { wet = Math.max(0, wet - dt / 16); if (wet < .3) wetY = Math.max(w, wetY - dt * .04); }
      light = ease(light, calmHand ? 1 : 0, dt, calmHand ? .5 : 1.1); grow = ease(grow, calmHand ? 1 : 0, dt, 2.6);
      Sound.tide(calmHand ? clamp(-wv * 2.2) : 0, clamp(wv * 1.9), clamp(g), K);
    },
    draw(p) {
      const reach = mix(.315, .105, w), c = clamp(crest), cy = mix(.495, reach + .01, c * c * (3 - 2 * c)), a = cresting ? sstep(0, .25, crest) * (1 - sstep(.85, 1.25, crest)) : 0;
      p.set('W', w, clamp(g), mix(.315, .105, wetY), seed); p.set('Q', cy, a, wet); p.set('P', px, py, light, clamp(grow));
    },
    get wave() { return w; }
  };
  me.frag = frag; return me;
})();
