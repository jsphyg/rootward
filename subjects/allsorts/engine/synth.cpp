// Allsorts synth: the sound code. No page, browser or plugin code in here, so the same file can be
// built for the web (WebAssembly) or, later, for a plugin. One instance, mono mic in, stereo out.
#include "params.h"
#include <cmath>
#include <cstring>
#include <cstdint>
using f32=float; using u32=uint32_t;
#ifdef __wasm__
#define API extern "C" __attribute__((visibility("default"),used))
#else
#define API extern "C"
#endif
namespace {
constexpr int N=32, SLOTS=20, MAXBLOCK=1024, RING=8192, PARTS=64, COLS=32, SRC_LEN=44100*4, REC_MAX=48000*12, CABLES=16;
constexpr f32 PI=3.14159265f, TAU=6.2831853f, TINY=1e-18f;
f32 SR=48000;
u32 seed=0x1234567; inline u32 rnd(){seed^=seed<<13;seed^=seed>>17;seed^=seed<<5;return seed;}
inline f32 rf(){return (rnd()>>8)*(1.f/16777216.f);} inline f32 rb(){return rf()*2-1;}
inline f32 cl(f32 x,f32 a,f32 b){return x<a?a:x>b?b:x;} inline f32 lp(f32 a,f32 b,f32 t){return a+(b-a)*t;}
inline f32 p2(f32 x){return exp2f(x);}
inline f32 sat(f32 x){x=cl(x,-3,3);return x*(27+x*x)/(27+9*x*x);}
f32 SINT[4097]; inline f32 fsin(f32 ph){ph-=floorf(ph);f32 x=ph*4096;int i=(int)x;return SINT[i]+(SINT[i+1]-SINT[i])*(x-i);}

// ---------- fast Fourier transform, used only to make the wave shapes ----------
void fft(f32*re,f32*im,int n,int dir){ for(int i=1,j=0;i<n;i++){int b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){f32 t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t;}}
  for(int len=2;len<=n;len<<=1){ double a=dir*2*M_PI/len; for(int k=0;k<len/2;k++){ f32 c=cos(a*k),s=sin(a*k); for(int i=k;i<n;i+=len){int j=i+len/2; f32 r=re[j]*c-im[j]*s,q=re[j]*s+im[j]*c; re[j]=re[i]-r;im[j]=im[i]-q;re[i]+=r;im[i]+=q;}}}}
// ---------- classic waves: one table for each third of an octave, so nothing folds back as a false tone ----------
constexpr int CT=4096, CM=32; f32 SAW[CM][CT+1], TRI[CM][CT+1];
inline int cmip(f32 inc){ f32 m=3*log2f(inc*700)+3; return (int)cl(ceilf(m),0,CM-1);} // table m holds 350/2^(m/3) tones
// ---------- wavetables ----------
constexpr int WT=2048,WF=32,WS=8,WM=10; f32 WAVE[WS][WF][7168+WM+4]; int WOFF[WM],WSZ[WM];
f32 wshape(int set,f32 t,f32 x){ // x 0..1 through the wave, t 0..1 through the set
  f32 s=sinf(TAU*x); switch(set){
  case 0:{f32 saw=2*x-1,sq=x<.5f?-1:1;return lp(saw,sq,t);}
  case 1:{f32 w=.5f-.47f*t;return x<w?1:-w/(1-w);}
  case 2:{static const f32 F[5][3]={{730,1090,2440},{530,1840,2480},{300,2250,3000},{480,900,2500},{320,760,2400}};f32 k=t*4;int i=k>=4?3:(int)k;f32 u=k-i,o=0;const f32 f0=110;
    for(int j=0;j<3;j++){f32 f=lp(F[i][j],F[i+1][j],u)/f0;int n0=(int)f;f32 fr=f-n0;f32 w=.5f+.5f*cosf(PI*cl(x*(1.3f-.2f*j),0,1));w*=1/(1+j*.6f);o+=w*lp(sinf(TAU*x*n0),sinf(TAU*x*(n0+1)),fr);}return o;}
  case 3:{f32 o=s;static const int H[7]={3,5,8,11,14,19,26};for(int j=0;j<7;j++)o+=cl(t*8-j,0,1)*.7f/(1+j*.25f)*sinf(TAU*x*H[j]+j);return o;}
  case 4:{f32 r=1+t*7;f32 y=x*r;y-=floorf(y);return (2*y-1)*(1-.6f*x*t);}
  case 5:return sinf(s*(1+t*9)+t*.8f);
  case 6:{int st=2+(int)((1-t)*14);f32 q=roundf(s*st)/st;int b=(int)(x*lp(64,16,t));f32 h=((b*2654435761u)>>20&1023)/512.f-1;return lp(q,h,t*.7f);}
  default:{static const f32 D[9]={.5f,1.5f,1,2,3,4,5,6,8};f32 o=s;static const int H[7]={2,3,4,6,8,10,16};for(int j=0;j<7;j++)o+=cl(t*7-j,0,1)*(.8f-.06f*j)*sinf(TAU*x*H[j]);(void)D;return o;}}}
f32 RE[4096],IM[4096],R2[4096],I2[4096];
void makeWaves(){ for(int i=0;i<=4096;i++)SINT[i]=sin(2*M_PI*i/4096);
  for(int m=0;m<CM;m++){int H=(int)(700/powf(2,m/3.f)); if(H<1)H=1; if(H>1500)H=1500; for(int w=0;w<2;w++){memset(RE,0,sizeof RE);memset(IM,0,sizeof IM);
    for(int h=1;h<=H;h++){f32 a=w?((h&1)?((h/2&1)?-1.f:1.f)*8/(PI*PI*h*h):0):-2/(PI*h); if(h>H*.7f)a*=.5f+.5f*cosf(PI*(h-H*.7f)/(H*.3f+1)); IM[h]=-a/2;IM[CT-h]=a/2;}
    fft(RE,IM,CT,1); f32*T=w?TRI[m]:SAW[m]; for(int i=0;i<CT;i++)T[i]=RE[i]; T[CT]=T[0];}}
  int o=0;for(int m=0;m<WM;m++){int h=512>>m;WSZ[m]=h*4<2048?(h*4<512?512:h*4):2048;WOFF[m]=o;o+=WSZ[m]+1;}
  for(int s=0;s<WS;s++)for(int f=0;f<WF;f++){ f32 t=f/(WF-1.f); for(int i=0;i<WT;i++){R2[i]=wshape(s,t,(i+.5f)/WT);I2[i]=0;} fft(R2,I2,WT,-1); R2[0]=I2[0]=0;
    f32 e=0;for(int h=1;h<512;h++)e+=R2[h]*R2[h]+I2[h]*I2[h]; f32 g=.55f/(sqrtf(2*e)/WT+1e-9f)/WT;
    for(int m=0;m<WM;m++){int H=512>>m,n=WSZ[m];memset(RE,0,sizeof RE);memset(IM,0,sizeof IM);for(int h=1;h<H||h==1;h++){f32 k=h>H*.75f&&H>4?.5f:1;RE[h]=R2[h]*g*k;IM[h]=I2[h]*g*k;RE[n-h]=RE[h];IM[n-h]=-IM[h];}
      fft(RE,IM,n,1);f32*T=WAVE[s][f]+WOFF[m];for(int i=0;i<n;i++)T[i]=RE[i];T[n]=T[0];}}}
inline int wmip(f32 inc){f32 m=log2f(inc*1100);return (int)cl(ceilf(m),0,WM-1);}

// ---------- quick Fourier transform, for reshaping waves while they play ----------
f32 TC[1024],TS[1024]; int BR[2048];
void qfft(f32*re,f32*im,int n,int dir){ int sh=2048/n,lg=0;while((1<<lg)<n)lg++; for(int i=0;i<n;i++){int j=BR[i*sh];if(i<j){f32 t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t;}}
  for(int i=0;i<n;i+=2){f32 r=re[i+1],q=im[i+1];re[i+1]=re[i]-r;im[i+1]=im[i]-q;re[i]+=r;im[i]+=q;}
  for(int len=4;len<=n;len<<=1){int h=len>>1,st=2048/len;alignas(16) f32 wc[1024],ws[1024];for(int k=0;k<h;k++){wc[k]=TC[k*st];ws[k]=TS[k*st]*dir;}for(int i=0;i<n;i+=len){f32*__restrict a=re+i,*__restrict b=im+i,*__restrict c=re+i+h,*__restrict d=im+i+h;
      #pragma clang loop vectorize(enable)
      for(int k=0;k<h;k++){f32 r=c[k]*wc[k]-d[k]*ws[k],q=c[k]*ws[k]+d[k]*wc[k];c[k]=a[k]-r;d[k]=b[k]-q;a[k]+=r;b[k]+=q;}}} }
// ---------- every wave set as a list of pure tones; sets from number 8 on live only here ----------
constexpr int SETS=25,OWN=24,HM=512; f32 SPR[SETS][WF][HM+1],SPI[SETS][WF][HM+1];
inline f32 hsh(int a,int b){u32 h=(u32)(a*374761393+b*668265263);h=(h^(h>>13))*1274126177u;h^=h>>16;return (h&0xffff)/32768.f-1;}
inline f32 drift(int a,f32 x){int i=(int)floorf(x);f32 f=x-i;f=f*f*(3-2*f);return lp(hsh(a,i),hsh(a,i+1),f);}
void tones(int set,f32 t,int h,f32&m,f32&ph){ f32 H=h;ph=0;m=0;auto bump=[&](f32 c,f32 w){f32 d=(H-c)/w;return d*d<30?expf(-d*d):0.f;};
  switch(set){ case 8:m=.35f/H+.8f*bump(2+11*t,1.3f+t*2)+.55f*bump(5+26*t*t,2+t*3)+.3f*bump(20-12*t,2.5f);ph=H*.13f;break;
    case 9:m=powf(H,-.55f)*(.55f+.45f*cosf(H*(.6f+t*2.4f)))*((h&1)?1:.35f+.4f*t);break; case 10:m=(h&1)?1/H:t*1.1f/H;break;
    case 11:m=powf(H,-.75f)*(.5f+.5f*cosf(TAU*H*(.04f+.46f*t)));break; case 12:m=powf(H,-(.45f+2.3f*t))*fabsf(sinf(PI*H*.137f));break;
    case 13:if(h<=72){f32 r=drift(h,t*6+3);m=powf(H,-.35f)*r*r*1.6f;ph=hsh(h,77)*PI;}break; case 15:{static const int G[7]={1,4,7,12,19,27,38};for(int j=0;j<7;j++)if(h==G[j])m=(j?cl(t*7-j+1,0,1)*.8f/(1+j*.3f):1);ph=H;}break;
    case 19:{static const int G[6]={1,2,4,8,16,3};for(int j=0;j<6;j++)if(h==G[j]){f32 d=t*5-j;m=expf(-d*d*.55f)+(j==0?.25f:0);}}break; case 20:m=expf(-H/(1.3f+42*powf(t,1.7f)))/powf(H,.35f);break;
    case 21:m=powf(H,-.8f);ph=drift(h+900,t*3)*PI*1.6f;break; case 22:m=fabsf(sinf(PI*H*lp(.5f,.19f,t))*sinf(PI*H*lp(.5f,.31f,t)))/powf(H,.8f);break; default:break;} }
f32 shapeT(int set,f32 t,f32 x){ switch(set){ case 14:{f32 n=2+14*(1-t)*(1-t);return roundf((2*x-1)*n)/n+.3f*sinf(TAU*x)*t;}
    case 16:{f32 w=sinf(PI*x);return w*w*(sinf(TAU*x*lp(2,7,t))+.8f*sinf(TAU*x*lp(9,3.5f,t)));}
    case 17:{f32 s=sinf(TAU*x);if(t<.5f)return lp(s,sinf(s*2.6f),t*2);return lp(sinf(s*2.6f),2*x-1,t*2-1);}
    case 18:{f32 y=x<.5f?x*2:2-2*x;return sinf(TAU*(x+t*7*y*y));} default:{f32 o=0;int n=1+(int)(t*7.99f);for(int j=0;j<n;j++){f32 d=x-(j+.5f)/n*.9f-.05f;d*=lp(18,46,t);o+=expf(-d*d)*((j&1)?-.8f:1);}return o;} } }
f32 WKR[2048],WKI[2048];
void setFrame(int set,int f){ f32 e=0;for(int h=1;h<=HM;h++)e+=SPR[set][f][h]*SPR[set][f][h]+SPI[set][f][h]*SPI[set][f][h];f32 g=.55f/sqrtf(2*e+1e-12f);for(int h=1;h<=HM;h++){SPR[set][f][h]*=g;SPI[set][f][h]*=g;} } // same loudness for every shape
void moreSets(){ for(int i=0;i<1024;i++){TC[i]=cos(2*M_PI*i/2048);TS[i]=sin(2*M_PI*i/2048);}for(int i=0;i<2048;i++){int r=0;for(int b=0;b<11;b++)r|=((i>>b)&1)<<(10-b);BR[i]=r;}
  for(int s=0;s<SETS;s++)for(int f=0;f<WF;f++){f32 t=f/(WF-1.f);f32*a=SPR[s][f],*b=SPI[s][f];a[0]=b[0]=0;
    if(s<8||s==14||(s>15&&s<19)||s==23){for(int i=0;i<WT;i++){f32 x=(i+.5f)/WT;WKR[i]=s<8?wshape(s,t,x):shapeT(s,t,x);WKI[i]=0;}qfft(WKR,WKI,WT,-1);for(int h=1;h<=HM;h++){a[h]=WKR[h]/WT;b[h]=WKI[h]/WT;}}
    else if(s==OWN){for(int h=1;h<=HM;h++)a[h]=b[h]=0;b[1]=-.5f;}
    else for(int h=1;h<=HM;h++){f32 m,p;tones(s,t,h,m,p);a[h]=m*.5f*sinf(p);b[h]=-m*.5f*cosf(p);}
    setFrame(s,f);} }

// ---------- filters ----------
struct Svf{ f32 a=0,b=0; inline f32 bp(f32 x,f32 g,f32 k){f32 a1=1/(1+g*(g+k)),v3=x-b,v1=a1*a+g*a1*v3,v2=b+g*v1;a=2*v1-a+TINY;b=2*v2-b;return v1;} };
struct Pole{f32 z=0;inline f32 lo(f32 x,f32 c){z+=(x-z)*c+TINY;return z;}};
inline f32 gOf(f32 hz){return tanf(PI*cl(hz,8,SR*.46f)/SR);}

// ---------- recordings to chop up ----------
f32 SRC[5][SRC_LEN+4], REC[REC_MAX+4]; int recLen=0; f32 recRate=48000,recRoot=261.63f;
struct Buf{const f32*d;int n;f32 rate,root;}; Buf srcBuf(int i){static const f32 R[5]={261.63f,261.63f,261.63f,261.63f,130.81f};if(i>=5&&recLen>2000)return{REC,recLen,recRate,recRoot};i=i>=5?4:i;return{SRC[i],SRC_LEN,44100,R[i]};}
const f32 VF[5][5]={{700,1100,2600,3000,3500},{430,1750,2550,3200,3580},{290,2000,2850,3250,3600},{420,820,2600,2850,3100},{340,640,2600,2900,3300}}, VG[5][5]={{1,.55f,.35f,.3f,.1f},{1,.3f,.28f,.22f,.1f},{1,.22f,.2f,.14f,.05f},{1,.4f,.16f,.14f,.05f},{1,.22f,.12f,.1f,.04f}};
void vowelAt(f32 v,f32*f,f32*g){f32 k=cl(v,0,1)*4;int i=k>=4?3:(int)k;f32 u=k-i;for(int j=0;j<5;j++){f[j]=VF[i][j]*powf(VF[i+1][j]/VF[i][j],u);g[j]=lp(VG[i][j],VG[i+1][j],u);}}
void makeSources(){ const int X=8000,T=SRC_LEN+X; static f32 w[T]; const f32 sr=44100,keep=SR; SR=sr;
  for(int s=0;s<5;s++){ memset(w,0,sizeof w);
    if(s==0||s==2||s==4){ int voices=s==4?1:s==2?7:6; f32 root=s==4?130.81f:261.63f;
      for(int v=0;v<voices;v++){ f32 ph=rf(),det=s==4?1:powf(2,rb()*(s==2?11:9)/1200),vr=4.6f+rf()*1.3f,vp=rf(),drift=rf();Svf b[5];Pole l;f32 f[5],g[5],G[5]; const f32 sh=s==4?1:powf(2,rb()*1.5f/12);
        for(int i=0;i<T;i++){ f32 t=i/sr; f32 vib=1+(s==2?.0035f:s==4?.004f:.0045f)*fsin(vp+vr*t)+.0015f*fsin(drift+.37f*t); f32 inc=root*det*vib/sr; ph+=inc;ph-=floorf(ph);int m=cmip(inc);f32 x=ph*CT;int k=(int)x;f32 y=SAW[m][k]+(SAW[m][k+1]-SAW[m][k])*(x-k);
          if(s==2)w[i]+=l.lo(y,.32f)*(.8f+.2f*fsin(drift*3+t*.5f))*.2f;
          else{ if((i&63)==0){f32 vow=s==4?.5f+.5f*sinf(t*5.3f)*cosf(t*3.1f):.04f+.04f*fsin(t*.25f+vp); vowelAt(vow,f,g);for(int j=0;j<5;j++)G[j]=gOf(f[j]*sh);}
            f32 o=0,z=y+rb()*.05f;static const f32 K[5]={.14f,.1f,.07f,.07f,.06f};for(int j=0;j<5;j++)o+=b[j].bp(z,G[j],K[j])*K[j]*g[j]*4; if(s==4)o*=.55f+.45f*fsin(t*3.2f);w[i]+=o*(s==4?1:.4f);} } } }
    else if(s==1){ static const int P[8]={0,12,7,24,19,0,16,12}; for(int h=0;h<26;h++){int at=h*T/26+(int)(rf()*3000);f32 f=261.63f*powf(2,P[rnd()&7]/12.f)*(1+rb()*.001f);static const f32 R[5]={1,2.756f,5.404f,8.93f,13.34f};
        for(int q=0;q<5;q++){f32 fr=f*R[q];if(fr>16000)break;f32 a=.3f/(1+q*1.1f)*(.5f+rf()),d=expf(-(1.6f+q*2.2f)/sr),e=a;for(int i=at;i<T;i++){f32 at2=cl((i-at)/60.f,0,1);w[i]+=e*at2*fsin(fr*(i-at)/sr);e*=d;if(e<1e-5f)break;}}}}
    else { Svf b;Pole l;f32 e=0;for(int i=0;i<T;i++){ if(rf()<.0016f)e=.3f+rf()*rf()*1.5f; e*=.985f; w[i]=b.bp(rb()*e,gOf(2600),.9f)*.8f+l.lo(rb(),.25f)*.09f+rb()*.02f;} }
    for(int i=0;i<SRC_LEN;i++)SRC[s][i]=w[i]; for(int i=0;i<X;i++){f32 t=i/(f32)X;SRC[s][i]=w[i]*sinf(t*PI/2)+w[SRC_LEN+i]*cosf(t*PI/2);}
    f32 e=0;for(int i=0;i<SRC_LEN;i++)e+=SRC[s][i]*SRC[s][i];e=.22f/sqrtf(e/SRC_LEN+1e-9f);for(int i=0;i<SRC_LEN;i++)SRC[s][i]*=e;for(int i=0;i<4;i++)SRC[s][SRC_LEN+i]=SRC[s][i]; }
  SR=keep; }

// ---------- knobs ----------
f32 tgt[NP],nrm[NP],real_[NP]; // target and smoothed 0..1 positions, and real values
inline const PI_&info(int i){return i<NG?GI[i]:LI[(i-NG)%NL];}
inline f32 toReal(const PI_&q,f32 x){x=cl(x,0,1);switch(q.kind){case 1:return q.lo*expf(x*logf(q.hi/q.lo));case 2:return roundf(q.lo+(q.hi-q.lo)*x);case 3:return q.lo+(q.hi-q.lo)*x*x;case 4:return q.lo+(q.hi-q.lo)*x*x*x;}return q.lo+(q.hi-q.lo)*x;}
struct Cable{int src=0,layer=0,par=0;f32 amt=0;}; Cable cab[CABLES];
enum SrcId{S_NONE,S_W1,S_W2,S_W3,S_FENV,S_AENV,S_VEL,S_WHEEL,S_PRESS,S_KEY,S_RAND,S_L1,S_L2,S_L3,S_VIB,S_W4,S_K1,S_K2,S_K3,S_K4,NSRC};
f32 pic[LAYERS][COLS][PARTS]; // the drawing: left to right in time, low to high in pitch
inline f32 G(int i){return real_[i];} inline f32 Ln(int l,int i){return nrm[NG+l*NL+i];} inline f32 Lr(int l,int i){return real_[NG+l*NL+i];}
const int CHAR[8]={L_c_det,L_f_l2,L_w_pos,L_g_pos,L_h_tilt,L_p_mat,L_v_vow,L_k_tone};

// ---------- one layer of one note ----------
struct Env{int st=0;f32 e=0; inline void run(f32*o,int n,f32 a,f32 d,f32 s,f32 r){ // a d r are per-sample rates
    for(int i=0;i<n;i++){switch(st){case 0:e=0;break;case 1:e+=(1.25f-e)*a;if(e>=1){e=1;st=2;}break;case 2:e+=(s-e)*d;break;case 3:e-=e*r;if(e<6e-5f){e=0;st=0;}break;case 4:e-=.006f;if(e<=0){e=0;st=0;}}o[i]=e;} if(st==2&&s<1e-4f&&e<1e-4f)st=0;}};
inline f32 rA(f32 t){return 1-expf(-1.609f/(t*SR));} inline f32 rD(f32 t){return 1-expf(-5/(t*SR));}
struct Grain{f32 pos=0,inc=0,age=0,dur=0,l=0,r=0;bool on=false;};
struct Line{f32 d[RING];int w=0;void clear(){memset(d,0,sizeof d);} inline void put(f32 x){d[w]=x;w=(w+1)&(RING-1);} inline f32 raw(int k){return d[(w-k)&(RING-1)];}
  inline f32 at(f32 k){int i=(int)k;f32 f=k-i;f32 a=raw(i-1),b=raw(i),c=raw(i+1),e=raw(i+2);return b+.5f*f*(c-a+f*(2*a-5*b+4*c-e+f*(3*(b-c)+e-a)));}}; // at(1)=newest; needs k>=2
struct LV{ bool on=false;int eng=0;Env amp,fil;f32 ampV=0,filV=0,gL=0,gR=0,fg=0;bool fresh=true;
  f32 ph[20],rmsc[20];f32 fb1=0,fb2=0;f32 me[4];f32 pos=0,clock=0;
  Svf s1[2],s2[2],hp[2];f32 lad[2][4];f32 cmb[2][4096];int cw=0;bool cOn=false;f32 cLp[2];f32 sy[7][5],bo[7],fx[2],wx=0;f32 dz[2];f32 zl=0,zr=0;
  Grain gr[14];f32 gnext=0;
  f32 hc[PARTS],hs[PARTS],ha[PARTS],hr[PARTS],hd=1;
  Line A,B;Pole lo,lo2,dc;f32 apz[4],xz=0,exc=0,el=0;Svf body[3];f32 mc[16],ms[16],mr[16],mi[16],mw[16];f32 lastF=0,lastD=0,lastM=-1;int burst=0,blen=0;f32 bamp=0,nz=0;
  u32 age0=0;f32 wt[2][2049];int wn=0,wtick=0;f32 wkey[8];f32 wpos=0;f32 out[2][N]; };
struct Voice{ bool first=false,used=false,gate=false,pedal=false,dying=false;int note=60;f32 vel=1,hz=261,tnote=60,cnote=60;u32 age=0;f32 lph[4],lr[4],lr2[4],lt=0,rnd1=0,lsm[4],lz[4][3],wv[4];LV lv[LAYERS];int pend=-1;f32 pvel=0;f32 pk=0; };
Voice V[SLOTS]; u32 clockN=0; int lastNote=60; Voice*newest=nullptr;
f32 wheel=0,wheelS=0,press=0,pressS=0,bendV=0,bendS=0; bool pedal=false; f32 glph[4]={0,0,0,0},glr[4],glr2[4],gsm[4]={99,99,99,99},glz[4][3],gwv[4];
f32 micIn[MAXBLOCK],outL[MAXBLOCK],outR[MAXBLOCK]; const f32*micP=micIn;
f32 scope[LAYERS][2048]; int scopeW=0; f32 busL[LAYERS][N],busR[LAYERS][N];
f32 recPos[LAYERS]; f32 live[CABLES]; // how far each cable is pulling right now, for the page to show

f32 wob(int sh,f32 ph,f32 a,f32 b){switch(sh){case 0:return fsin(ph);case 1:return 1-4*fabsf(ph-.5f);case 2:return 1-2*ph;case 3:return ph<.5f?1:-1;case 4:return a;default:{f32 t=ph*ph*(3-2*ph);return lp(b,a,t);}}}
inline f32 wr(f32 p){return p-floorf(p);}
// the longer story of a wobble: a path drawn on the page, chaos, tempo lock, once only, softened corners. Plain wobbles never come through here.
const int LB[4]={G_l1_sh,G_l2_sh,G_l3_sh,G_l4_sh},XB[4]={G_x1_div,G_x2_div,G_x3_div,G_x4_div}; f32 PATH[4][1025],wnow[8]; bool wX[4],wR[4]; f32 idle=1e9f; f32 gs[NG]; // idle: samples since a key was last down. After a rest, a shared wobble locked to the tempo starts its bar again
u32 seed4=0x9e3779b9; f32 rb4(){seed4^=seed4<<13;seed4^=seed4>>17;seed4^=seed4<<5;return (seed4>>8)*(2.f/16777216.f)-1;} void seedZ(f32*z){z[0]=rb4()*9;z[1]=z[0]+rb4()*5;z[2]=20+rb4()*6;}
const f32 WDIVB[14]={1,.125f,.25f,1/3.f,.5f,.75f,2/3.f,1,1.5f,2,4,8,16,32};
inline int wS(int k){return k==3?S_W4:S_W1+k;} inline bool isRate(int p){for(int b:LB)if(p==b+1)return true;return false;}
bool fancy(int k){int X=XB[k];return G(LB[k])>5.5f||G(X)>.5f||G(X+1)>.5f||G(X+2)>.001f||G(X+3)>.001f||G(X+4)>.5f||wR[k];}
f32 rateOf(int k){int d=(int)G(XB[k]);return d?G(G_bpm)/60/WDIVB[d]:wR[k]?gs[LB[k]+1]:G(LB[k]+1);}
f32 pathAt(int k,f32 ph){f32 st=G(XB[k]+2);return G(XB[k]+1)>.5f?fminf(st+ph,1):wr(st+ph);}
f32 wobStep(int k,f32&ph,f32&a,f32&b,f32&sm,f32*z,f32 dt){int X=XB[k],sh=(int)G(LB[k]);f32 f=rateOf(k),x;bool once=G(X+1)>.5f;f32 p=pathAt(k,ph);
  if(sh==6){f32 u=p*1024;int i=(int)u;if(i>1023)i=1023;x=lp(PATH[k][i],PATH[k][i+1],u-i);}
  else if(sh==7){f32 h=fminf(f*dt*.75f,.5f);int n=1+(int)(h/.012f);h/=n;while(n--){f32 dx=10*(z[1]-z[0]),dy=z[0]*(28-z[2])-z[1],dz=z[0]*z[1]-z[2]*(8/3.f);z[0]+=dx*h;z[1]+=dy*h;z[2]+=dz*h;}if(!(fabsf(z[0])<60))seedZ(z);x=cl(z[0]/18,-1,1);}
  else x=wob(sh,once?fminf(p,.99999f):p,a,b);
  ph+=f*dt;if(once)ph=fminf(ph,1);else if(ph>=1){ph-=floorf(ph);b=a;a=rb4();}
  {f32 w=G(X+4);if(w>.5f)x=x*.5f+(w>1.5f?-.5f:.5f);} f32 s=G(X+3);if(s>.001f){if(sm>50)sm=x;sm+=(x-sm)*(1-expf(-dt*f/(s*s*.5f+.0005f)));x=sm;}else sm=x;return x;}
void wobG(int k,f32 dt){gwv[k]=wobStep(k,glph[k],glr[k],glr2[k],gsm[k],glz[k],dt);}
f32 wobV(Voice&v,int k,f32 dt){f32 x=G(LB[k]+3)>.5f?wobStep(k,v.lph[k],v.lr[k],v.lr2[k],v.lsm[k],v.lz[k],dt):gwv[k],fa=G(LB[k]+2);if(fa>.01f)x*=cl(v.lt/fa,0,1);v.wv[k]=x;return x;}

// audio-rate helpers
inline f32 tb(const f32*T,f32 ph,int n){f32 x=ph*n;int i=(int)x;return T[i]+(T[i+1]-T[i])*(x-i);}

void classic(LV&v,const f32*p,f32 hz,const f32*fm,f32 fd){ f32*L=v.out[0],*R=v.out[1];int n=(int)p[L_c_uni];f32 mix=p[L_c_mix];f32 gA=cosf(mix*PI/2),gB=sinf(mix*PI/2),nr=.62f/sqrtf((f32)n);
  for(int o=0;o<2;o++){f32 g=(o?gB:gA)*nr;if(g<.002f)continue;int w=(int)p[o?L_c_w2:L_c_w1];f32 base=o?hz*p2((p[L_c_semi]+p[L_c_det]*.01f)/12):hz;f32 pw=p[L_c_pw];
    for(int u=0;u<n;u++){f32 k=n>1?u*2.f/(n-1)-1:0;f32 inc=cl(base*p2(k*p[L_c_spr]/1200)/SR,0,.45f);f32&ph=v.ph[o*7+u];f32 pan=k*.8f*((u&1)?1:-1)*(o?-1:1),l=g*sqrtf((1-pan)*.5f)*1.414f,r=g*sqrtf((1+pan)*.5f)*1.414f;
      const f32*T=w==2?TRI[cmip(inc)]:SAW[cmip(inc)]; f32 q=ph;
      for(int i=0;i<N;i++){f32 x=fd?wr(q+fm[i]*fd):q;f32 y=w==1?(tb(T,wr(x+pw),CT)-tb(T,x,CT))*.8f:w==3?fsin(x)*1.25f:tb(T,x,CT)*(w==2?1.35f:1);L[i]+=y*l;R[i]+=y*r;q+=inc;if(q>=1)q-=1;} ph=q;}}
  f32 sb=p[L_c_sub],ns=p[L_c_noise];if(sb>.001f){f32 inc=hz*.5f/SR,q=v.ph[14];for(int i=0;i<N;i++){f32 y=fsin(q)*1.1f;y=(y+.25f*fsin(q*3))*sb*.7f;L[i]+=y;R[i]+=y;q+=inc;if(q>=1)q-=1;}v.ph[14]=q;}
  if(ns>.0001f)for(int i=0;i<N;i++){L[i]+=rb()*ns*.7f;R[i]+=rb()*ns*.7f;} }

// ---- Classic with its two waves tied together ----
inline f32 blepQ(f32 u){return u>=2?0:u>=1?(2-u)*(2-u)*(2-u)*(2-u)*(1/24.f):.5f-u*(2/3.f)+u*u*u*(1/3.f)-u*u*u*u*.125f;} // what is left of a softened jump, u samples away from it
inline f32 cw1(const f32*T,int w,f32 x,f32 pw){return w==1?(tb(T,wr(x+pw),CT)-tb(T,x,CT))*.8f:w==3?fsin(x)*1.25f:tb(T,x,CT)*(w==2?1.35f:1);}
inline bool classicMore(const f32*p){return p[L_c_sync]>.5f||p[L_c_xm]>.001f||p[L_c_ring]>.001f||p[L_c_fold]>.001f||p[L_c_l3]>.001f;}
void classicX(LV&v,const f32*p,f32 hz,const f32*fm,f32 fd){ f32*L=v.out[0],*R=v.out[1];int n=(int)p[L_c_uni];f32 mix=p[L_c_mix],gA=cosf(mix*PI/2),gB=sinf(mix*PI/2),nr=.62f/sqrtf((f32)n),pw=p[L_c_pw];
  bool sync=p[L_c_sync]>.5f;f32 xm=p[L_c_xm]*p[L_c_xm]*6,rg=p[L_c_ring];int wa=(int)p[L_c_w1],wb=(int)p[L_c_w2];f32 hzB=hz*p2((p[L_c_semi]+p[L_c_det]*.01f)/12);
  if(v.fresh){memset(v.sy,0,sizeof v.sy);memset(v.bo,0,sizeof v.bo);v.fx[0]=v.fx[1]=0;v.wx=0;if(sync)for(int u=0;u<7;u++)v.ph[7+u]=0;}
  for(int u=0;u<n;u++){f32 k=n>1?u*2.f/(n-1)-1:0,det=p2(k*p[L_c_spr]/1200),ia=cl(hz*det/SR,0,.45f),ib=cl(hzB*(sync?det:p2(-k*p[L_c_spr]/1200))/SR,0,.45f);f32 pan=k*.8f*((u&1)?1:-1),s0=sqrtf((1-pan)*.5f)*1.414f,s1=sqrtf((1+pan)*.5f)*1.414f;
    // darker tables leave room for the new tones, so they don't fold back as false ones
    f32 dry=1-rg;f32 al=gA*nr*s0*dry,ar=gA*nr*s1*dry,bl=gB*nr*s1*dry,br=gB*nr*s0*dry,rl=rg*nr*1.5f*s0,rr=rg*nr*1.5f*s1;
    f32 dk=(1+rg)*(1+p[L_c_fold]*p[L_c_fold]*4);int mA=cmip(ia*(1+xm*1.5f)*dk),mB=cmip(ib*dk*(1+xm*.5f));const f32*TA=wa==2?TRI[mA]:SAW[mA],*TB=wb==2?TRI[mB]:SAW[mB];bool raw=sync&&wb<2;f32 ed=1-pw,hiB=1.6f*pw,loB=1.6f*(pw-1);f32 qa=v.ph[u],qb=v.ph[7+u],bo=v.bo[u],*y=v.sy[u];
    for(int i=0;i<N;i++){ f32 a=cw1(TA,wa,fd?wr(qa+fm[i]*fd):qa,pw); y[3]+=raw?(wb?(qb<ed?hiB:loB):2*qb-1):cw1(TB,wb,qb,pw); // y[3] is now, y[1] is two samples ago and finished
      bo=y[1];L[i]+=a*al+bo*bl+a*bo*rl;R[i]+=a*ar+bo*br+a*bo*rr; y[0]=y[1];y[1]=y[2];y[2]=y[3];y[3]=y[4];y[4]=0;
      f32 inc=ia*(1+xm*bo);qa+=inc; auto soft=[&](f32 j,f32 t){y[1]+=j*blepQ(2-t);y[2]+=j*blepQ(1-t);y[3]-=j*blepQ(t);y[4]-=j*blepQ(1+t);};
      auto go=[&](f32 len,f32 end){f32 e=qb+len;if(wb&&qb<ed&&e>=ed)soft(loB-hiB,end+(e-ed)/ib);if(e>=1){e-=1;soft(wb?hiB-loB:-2,end+e/ib);if(wb&&e>=ed)soft(loB-hiB,end+(e-ed)/ib);}qb=e;};
      bool over=qa>=1;if(raw){if(!over)go(ib,0);}else{qb+=ib;if(qb>=1)qb-=1;}
      if(qa>=1){qa-=1;if(qa>=1)qa-=floorf(qa);if(sync){f32 t=cl(qa/(inc>1e-9f?inc:1e-9f),0,1);if(raw){go((1-t)*ib,t);soft((wb?hiB:-1)-(wb?(qb<ed?hiB:loB):2*qb-1),t);qb=0;go(t*ib,0);}else{f32 old=wr(qb-t*ib);soft(cw1(TB,wb,0,pw)-cw1(TB,wb,old,pw),t);qb=wr(t*ib);}}}
      else if(qa<0){qa+=1;if(qa<0)qa-=floorf(qa);} }
    v.ph[u]=qa;v.ph[7+u]=qb;v.bo[u]=bo; }
  f32 l3=p[L_c_l3];if(l3>.001f){int w=(int)p[L_c_w3];f32 inc=cl(hz*p2((p[L_c_semi3]-p[L_c_det]*.006f)/12)/SR,0,.45f),q=v.ph[15],g=l3*.62f;const f32*T=w==2?TRI[cmip(inc)]:SAW[cmip(inc)];for(int i=0;i<N;i++){f32 y=cw1(T,w,q,pw)*g;L[i]+=y;R[i]+=y;q+=inc;if(q>=1)q-=1;}v.ph[15]=q;}
  f32 sb=p[L_c_sub],ns=p[L_c_noise];if(sb>.001f){f32 inc=hz*.5f/SR,q=v.ph[14];for(int i=0;i<N;i++){f32 y=fsin(q)*1.1f;y=(y+.25f*fsin(q*3))*sb*.7f;L[i]+=y;R[i]+=y;q+=inc;if(q>=1)q-=1;}v.ph[14]=q;}
  f32 fo=p[L_c_fold],w0=v.wx,w1=fo>.001f?.3f+fo*fo*7:0;v.wx=w1;if(w0>0||w1>0){for(int c=0;c<2;c++){f32*o=c?R:L,z=v.fx[c];for(int i=0;i<N;i++){f32 g=w0+(w1-w0)*(i+1)/N+.0001f,b=fminf(1,(g)*1.2f),x=o[i],d=x-z,m=fabsf(d)>1e-3f?(cosf(g*z*1.5f)-cosf(g*x*1.5f))/(g*1.5f*d):sinf(g*1.5f*(x+z)*.5f);z=x;o[i]=x*(1-b)+m*.75f*b;}v.fx[c]=z;}}
  if(ns>.0001f)for(int i=0;i<N;i++){L[i]+=rb()*ns*.7f;R[i]+=rb()*ns*.7f;} }

// ---- filters with a temper of their own ----
void steepLow(LV&x,f32 g0,f32 g1,f32 res){ f32 k2=lp(.7654f,.03f,powf(res,.7f)),dg=(g1-g0)/N;for(int c=0;c<2;c++){f32*o=x.out[c],g=g0;Svf a=x.s1[c],b=x.s2[c];for(int i=0;i<N;i++){g+=dg;f32 q=1/(1+g*(g+1.8478f)),v3=o[i]-a.b,v1=q*(a.a+g*v3),v2=a.b+g*v1;a.a=2*v1-a.a+TINY;a.b=2*v2-a.b;q=1/(1+g*(g+k2));v3=v2-b.b;v1=q*(b.a+g*v3);v2=b.b+g*v1;b.a=cl(2*v1-b.a+TINY,-6,6);b.b=2*v2-b.b;o[i]=v2;}x.s1[c]=a;x.s2[c]=b;} }
void acidLow(LV&x,f32 cut0,f32 cut1,f32 res,f32 dr){ f32 sc=1/lp(.5f,1.4134f,sqrtf(res)),k=16.6f*powf(res,.8f),pre=1+k*.3f,dg_=1+dr*dr*9,un=1/powf(dg_,.62f);bool dv=dr>.002f;
  for(int c=0;c<2;c++){f32*o=x.out[c],*z=x.lad[c],pv=x.dz[c];for(int b=0;b<N;b+=8){f32 f=lp(cut0,cut1,(b+8)/(f32)N)*sc,g=tanf(PI*cl(f,8,SR*.44f)/(SR*2)),B=1+2*g,e4=g/B,i3=1/(B-g*e4),e3=g*i3,i2=1/(B-g*e3),e2=g*i2,i1=1/(B-2*g*e2),e1=2*g*i1,Gt=e4*e3*e2*e1,kk=1/(1+k*Gt);
      for(int i=b;i<b+8;i++){f32 nw=o[i],ac=0;for(int h=0;h<2;h++){f32 in=h?nw:(pv+nw)*.5f;if(dv)in=sat(in*dg_)*un;in*=pre;f32 f4=z[3]/B,f3=(z[2]+g*f4)*i3,f2=(z[1]+g*f3)*i2,f1=(z[0]+2*g*f2)*i1,S=f4+e4*(f3+e3*(f2+e2*f1));f32 u=(in-k*S)*kk;u=sat(u*.22f)*4.5455f;f32 y1=f1+e1*u,y2=f2+e2*y1,y3=f3+e3*y2,y4=f4+e4*y3;z[0]=2*y1-z[0]+TINY;z[1]=2*y2-z[1];z[2]=2*y3-z[2];z[3]=2*y4-z[3];ac+=y4;}pv=nw;o[i]=ac*.5f*(1+.5f*res);}}x.dz[c]=pv;} }
void growl(LV&x,bool high,f32 cut0,f32 cut1,f32 res,f32 dr){ f32 k=2.12f*powf(res,.6f),dg_=1+dr*dr*9,un=1/powf(dg_,.62f);f32 g0=tanf(PI*cl(cut0,8,SR*.44f)/(SR*2)),g1=tanf(PI*cl(cut1,8,SR*.44f)/(SR*2)),dg=(g1-g0)/N;
  for(int c=0;c<2;c++){f32*o=x.out[c],z1=x.lad[c][0],z2=x.lad[c][1],pv=x.dz[c],g=g0;for(int i=0;i<N;i++){g+=dg;f32 G1=g/(1+g),H=1-G1,nw=o[i],ac=0,den=1/(1-k*G1*H);for(int h=0;h<2;h++){f32 in=h?nw:(pv+nw)*.5f;in=sat(in*dg_*.7f)*un*1.43f;f32 u=(in+k*H*(z1*H-z2))*den,b=H*(G1*u+z1*H-z2);f32 fb=k*b;fb=fb>0?sat(fb*.6f)*1.667f:sat(fb*.42f)*2.38f;u=in+fb;f32 v1=G1*(u-z1)+z1;z1=2*v1-z1+TINY;f32 y=G1*(v1-z2)+z2;z2=2*y-z2;ac+=high?u-2*v1+y:y;}pv=nw;o[i]=ac*.5f;}x.lad[c][0]=cl(z1,-8,8);x.lad[c][1]=cl(z2,-8,8);x.dz[c]=pv;} }
void comb(LV&x,f32 cut0,f32 cut1,f32 res,f32 dr){ if(!x.cOn){memset(x.cmb,0,sizeof x.cmb);x.cLp[0]=x.cLp[1]=0;x.cw=0;x.cOn=true;} f32 D0=cl(SR/cut0-.5f,2,4090),D1=cl(SR/cut1-.5f,2,4090),fb=.985f*powf(res,.45f),damp=lp(.85f,.25f,dr),g=1-fb*.55f;
  for(int c=0;c<2;c++){f32*o=x.out[c],*d=x.cmb[c],z=x.cLp[c];int w=x.cw;for(int i=0;i<N;i++){f32 D=D0+(D1-D0)*(i+1)/N;int k=(int)D;f32 f=D-k;f32 a=d[(w-k)&4095],b=d[(w-k-1)&4095];a+=(b-a)*f;z+=(a-z)*damp+TINY;f32 y=o[i]*g+z*fb;d[w]=sat(y*.5f)*2;w=(w+1)&4095;o[i]=y;}x.cLp[c]=z;}x.cw=(x.cw+N)&4095; }

const f32 RAT[17]={.5f,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16};
void fmEng(LV&v,const f32*p,f32 hz,f32 vel,const f32*fm,f32 fd){ f32*L=v.out[0],*R=v.out[1];int alg=(int)p[L_f_alg];f32 inh=p[L_f_inh];const f32 IB[4]={0,.07f,.131f,.213f};f32 inc[4],am[4],d[4];
  static const int car[6]={1,5,1,7,9,15}; int cm=car[alg]; f32 hk=cl(powf(900/(hz+300),.9f),.12f,1.2f); // high keys get gentler, as on a real one
  for(int k=0;k<4;k++){inc[k]=cl(hz*RAT[(int)p[L_f_r1+k]]*(1+inh*IB[k])/SR,0,.48f);}
  for(int k=1;k<4;k++){f32 T=p[L_f_d2+k-1];d[k]=T>11.5f?1:expf(-3/(T*SR));f32 l=p[L_f_l2+k-1];bool c=cm>>k&1;am[k]=c?l*l*.8f:l*l*2.2f*hk*(.25f+.75f*vel);} am[0]=.8f;f32 cn=.9f/sqrtf((f32)((cm&1)+(cm>>1&1)+(cm>>2&1)+(cm>>3&1)));
  f32 fb=p[L_f_fb]*.35f*fminf(1,hk);f32 m1=v.me[1],m2=v.me[2],m3=v.me[3];f32*q=v.ph;
  for(int i=0;i<N;i++){ m1*=d[1];m2*=d[2];m3*=d[3]; f32 ex=fd?fm[i]*fd:0;
    f32 o4=fsin(q[3]+fb*(v.fb1+v.fb2));v.fb2=v.fb1;v.fb1=o4;o4*=am[3]*m3; f32 o1,o2,o3,y,z;
    switch(alg){case 0:o3=fsin(q[2]+o4)*am[2]*m2;o2=fsin(q[1]+o3)*am[1]*m1;o1=fsin(q[0]+o2+ex)*am[0];y=z=o1;break;
      case 1:o3=fsin(q[2]+o4+ex)*am[2]*m2;o2=fsin(q[1])*am[1]*m1;o1=fsin(q[0]+o2+ex)*am[0];y=o1+o3*.8f;z=o1*.8f+o3;break;
      case 2:o3=fsin(q[2])*am[2]*m2;o2=fsin(q[1])*am[1]*m1;o1=fsin(q[0]+o2+o3+o4+ex)*am[0];y=z=o1;break;
      case 3:o3=fsin(q[2]+o4)*am[2]*m2;o2=fsin(q[1]+o4)*am[1]*m1;o1=fsin(q[0]+o4+ex)*am[0];y=o1+o2*.6f+o3;z=o1+o2+o3*.6f;break;
      case 4:o3=fsin(q[2])*am[2]*m2;o2=fsin(q[1]+o3)*am[1]*m1;o1=fsin(q[0]+o2+ex)*am[0];y=z=o1+o4;break;
      default:o3=fsin(q[2])*am[2]*m2;o2=fsin(q[1])*am[1]*m1;o1=fsin(q[0]+ex)*am[0];y=o1+o2*.7f+o3+o4*.7f;z=o1+o2+o3*.7f+o4;}
    L[i]=y*cn;R[i]=z*cn;for(int k=0;k<4;k++){q[k]+=inc[k];if(q[k]>=1)q[k]-=1;} }
  v.me[1]=m1;v.me[2]=m2;v.me[3]=m3; }

void waveEng(LV&v,const f32*p,f32 hz,const f32*fm,f32 fd){ f32*L=v.out[0],*R=v.out[1];int n=(int)p[L_w_uni],set=(int)p[L_w_tab];f32 sc=p[L_w_scan];v.pos+=sc*sc*.9f*N/SR;v.pos=wr(v.pos);
  f32 pos=p[L_w_pos];if(sc>.001f)pos=cl(pos+.5f*fminf(1,sc*4)*sinf(TAU*v.pos),0,1);f32 x=pos*(WF-1);int f0=(int)x;if(f0>WF-2)f0=WF-2;f32 mx=x-f0,mx0=v.fresh?mx+f0:v.clock;v.clock=mx+f0;mx0=cl(mx0-f0,0,1);f32 wp=.5f-.44f*p[L_w_warp],ia=.5f/wp,ib=.5f/(1-wp),nr=1.05f/sqrtf((f32)n);bool w=p[L_w_warp]>.002f;
  for(int u=0;u<n;u++){f32 k=n>1?u*2.f/(n-1)-1:0;f32 inc=cl(hz*p2(k*p[L_w_spr]/1200)/SR,0,.45f);int m=wmip(inc*(w?fminf(ia*.8f,8):1));const f32*A=WAVE[set][f0]+WOFF[m],*B=WAVE[set][f0+1]+WOFF[m];int sz=WSZ[m];f32 pan=k*.8f*((u&1)?1:-1),l=nr*sqrtf((1-pan)*.5f),r=nr*sqrtf((1+pan)*.5f),q=v.ph[u],g=mx0,dg=(mx-mx0)/N;
    for(int i=0;i<N;i++){f32 y=fd?wr(q+fm[i]*fd):q;if(w)y=y<wp?y*ia:.5f+(y-wp)*ib;if(y>=1)y=0;f32 t=y*sz;int j=(int)t;f32 fr=t-j;f32 a=A[j]+(A[j+1]-A[j])*fr,b=B[j]+(B[j+1]-B[j])*fr;f32 o=a+(b-a)*g;g+=dg;L[i]+=o*l;R[i]+=o*r;q+=inc;if(q>=1)q-=1;} v.ph[u]=q;}
  f32 sb=p[L_w_sub],ns=p[L_w_noise];if(sb>.001f){f32 inc=hz*.5f/SR,q=v.ph[14];for(int i=0;i<N;i++){f32 y=fsin(q)*sb*.75f;L[i]+=y;R[i]+=y;q+=inc;if(q>=1)q-=1;}v.ph[14]=q;}
  if(ns>.0001f)for(int i=0;i<N;i++){L[i]+=rb()*ns*.7f;R[i]+=rb()*ns*.7f;} }

// ---- Wavetable, deeper: the shape is rebuilt for every note, about 90 times a second, and only when something moves ----
inline f32 bendW(int m,f32 a,const f32*s,int n,f32 x){ auto rdw=[&](f32 y){y=(y-floorf(y))*n;int i=(int)y;f32 f=y-i;return s[i&(n-1)]+(s[(i+1)&(n-1)]-s[i&(n-1)])*f;};
  switch(m){case 1:return rdw(x*(1+a*a*15));case 2:{f32 y=(x-.5f)*(1+a*a*14)+.5f;return y<=0||y>=1?rdw(0):rdw(y);}
    case 3:{f32 p=p2(a*3.2f);return rdw(x<.5f?.5f*powf(2*x,p):1-.5f*powf(2*(1-x),p));} case 4:{f32 y=x<.5f?2*x:2-2*x;return lp(rdw(x),rdw(y),a);}
    case 5:{f32 k=p2(6.5f-5.5f*a);return rdw((floorf(x*k)+.5f)/k);} case 6:{f32 y=rdw(x);return lp(y,sinf(y*(1+a*9)),fminf(1,a*5));}
    case 7:return x<a?-rdw(x):rdw(x); case 8:{f32 k=1+a*15;int i=(int)k;f32 f=k-i;return lp(rdw(x),rdw(x)*(lp(sinf(TAU*x*i),sinf(TAU*x*(i+1)),f))*1.3f,fminf(1,a*6));} default:return rdw(x);} }
inline bool waveMore(const f32*p){return p[L_w_tab]>7.5f||p[L_w_m1]>.5f||p[L_w_m2]>.5f||p[L_w_sm]>.5f;}
void reshape(const f32*p,f32 pos,f32 hz,f32 top,f32*out,int&on){ // pos 0..1 through the set
  static f32 re[2048],im[2048],tw[2048],A[HM+2],B[HM+2],M[HM+2];int set=(int)p[L_w_tab],m1=(int)p[L_w_m1],m2=(int)p[L_w_m2],sm=(int)p[L_w_sm];f32 sa=p[L_w_sa],lean=p[L_w_warp];if(fabsf(sa)<.004f)sm=0;
  int H=(int)cl(SR*.46f/top,1,HM);f32 x=cl(pos,0,1)*(WF-1);int f0=(int)x;if(f0>WF-2)f0=WF-2;f32 mx=x-f0;int top_=(m1||m2||lean>.002f||sm)?HM:H;
  if(sm==8){for(int h=1;h<=top_;h++){f32 y=cl(x+sa*(WF-1)*powf((h-1)/48.f,.7f),0,WF-1.001f);int q=(int)y;f32 f=y-q;A[h]=lp(SPR[set][q][h],SPR[set][q+1][h],f);B[h]=lp(SPI[set][q][h],SPI[set][q+1][h],f);}}
  else {const f32*a0=SPR[set][f0],*a1=SPR[set][f0+1],*b0=SPI[set][f0],*b1=SPI[set][f0+1];for(int h=1;h<=top_;h++){A[h]=a0[h]+(a1[h]-a0[h])*mx;B[h]=b0[h]+(b1[h]-b0[h])*mx;}}
  int n=H<=60?512:H<=150?1024:2048;
  if(m1||m2||lean>.002f){int k=H<=150?1024:2048;auto build=[&]{memset(re,0,sizeof(f32)*k);memset(im,0,sizeof(f32)*k);for(int h=1;h<k/2&&h<=HM;h++){re[h]=A[h];im[h]=B[h];re[k-h]=A[h];im[k-h]=-B[h];}qfft(re,im,k,1);};build();
    f32 wp=.5f-.44f*lean;if(lean>.002f){for(int i=0;i<k;i++){f32 y=i/(f32)k;y=y<wp?y*.5f/wp:.5f+(y-wp)*.5f/(1-wp);y=fminf(y*k,k-.001f);int j=(int)y;f32 f=y-j;tw[i]=re[j]+(re[(j+1)&(k-1)]-re[j])*f;}memcpy(re,tw,sizeof(f32)*k);}
    if(m1){for(int i=0;i<k;i++)tw[i]=bendW(m1,p[L_w_a1],re,k,i/(f32)k);memcpy(re,tw,sizeof(f32)*k);} if(m2){for(int i=0;i<k;i++)tw[i]=bendW(m2,p[L_w_a2],re,k,i/(f32)k);memcpy(re,tw,sizeof(f32)*k);}
    memset(im,0,sizeof(f32)*k);qfft(re,im,k,-1);f32 g=1.f/k;for(int h=1;h<=HM;h++){A[h]=h<k/2?re[h]*g:0;B[h]=h<k/2?im[h]*g:0;}}
  if(sm&&sm<8){ f32 a=fabsf(sa);auto mag=[&]{for(int h=1;h<=HM;h++)M[h]=sqrtf(A[h]*A[h]+B[h]*B[h]);M[0]=0;M[HM+1]=0;};auto env=[&](f32 k){mag();for(int h=1;h<=HM;h++){f32 y=h*k;f32 v=0;if(y<HM){if(y<1)v=M[1];else{int i=(int)y;v=M[i]+(M[i+1]-M[i])*(y-i);}}f32 o=M[h]+1e-7f;f32 q=v/o;if(M[h]<1e-6f){A[h]=0;B[h]=-v;}else{A[h]*=q;B[h]*=q;}}};
    switch(sm){ case 1:{f32 k=p2(sa*2);memcpy(re,A,sizeof A);memcpy(im,B,sizeof B);for(int h=1;h<=HM;h++)A[h]=B[h]=0;for(int h=1;h<=HM;h++){f32 y=1+(h-1)*k;int i=(int)y;f32 f=y-i;if(i<HM){A[i]+=re[h]*(1-f);B[i]+=im[h]*(1-f);A[i+1]+=re[h]*f;B[i+1]+=im[h]*f;}}break;}
      case 2:env(p2(-sa*2.5f));break; case 3:env(p2(-sa*2.5f)*hz/196.f);break;
      case 4:{mag();f32 k=.55f+.43f*a,e=0;if(sa>0)for(int h=1;h<=HM;h++){e=fmaxf(M[h],e*k);M[h]=lp(M[h],e,fminf(1,a*4));}else for(int h=HM;h>=1;h--){e=fmaxf(M[h],e*k);M[h]=lp(M[h],e,fminf(1,a*4));}for(int h=1;h<=HM;h++){f32 o=sqrtf(A[h]*A[h]+B[h]*B[h]);if(o<1e-6f){f32 r=h*2.4f;A[h]=M[h]*sinf(r);B[h]=M[h]*cosf(r);}else{A[h]*=M[h]/o;B[h]*=M[h]/o;}}break;}
      case 5:{f32 z=sa*7+40;for(int h=1;h<=HM;h++){f32 r=drift(h*7+3,z);f32 g=lp(1,(1+r)*(1+r)*.8f,fminf(1,a*3));A[h]*=g;B[h]*=g;}break;}
      case 6:{f32 k=sa*fabsf(sa)*.22f;for(int h=2;h<=HM;h++){f32 w=k*(h-1)*(h-1)*(h<60?1:60.f/h),c=cosf(w),s=sinf(w),u=A[h];A[h]=u*c-B[h]*s;B[h]=u*s+B[h]*c;}break;}
      case 7:{for(int h=1;h<=HM;h++){bool even=!(h&1);f32 g=sa>0?(even?1-a:1):(h==1?1:even?1:1-a);A[h]*=g;B[h]*=g;}break;} } }
  f32 e=1e-12f;for(int h=1;h<=H;h++)e+=A[h]*A[h]+B[h]*B[h];f32 g=.55f/sqrtf(2*e);g=powf(g,.85f);if(g>6)g=6;
  memset(re,0,sizeof(f32)*n);memset(im,0,sizeof(f32)*n);for(int h=1;h<=H&&h<n/2;h++){f32 k=g*(h>H*.8f&&H>8?.6f:1);re[h]=A[h]*k;im[h]=B[h]*k;re[n-h]=re[h];im[n-h]=-im[h];}
  qfft(re,im,n,1);memcpy(out,re,sizeof(f32)*n);out[n]=out[0];on=n; }
void waveX(LV&v,const f32*p,f32 hz,const f32*fm,f32 fd,int slot){ f32*L=v.out[0],*R=v.out[1];int n=(int)p[L_w_uni];f32 sc=p[L_w_scan];v.pos+=sc*sc*.9f*N/SR;v.pos=wr(v.pos);f32 pos=p[L_w_pos];if(sc>.001f)pos=cl(pos+.5f*fminf(1,sc*4)*sinf(TAU*v.pos),0,1);
  f32 top=hz*p2(p[L_w_spr]*(n>1?1:0)/1200)*(fd?1.6f:1);constexpr int HOPB=16;f32 key[8]={pos,p[L_w_a1],p[L_w_a2],p[L_w_sa],p[L_w_warp],log2f(hz)*.5f,p[L_w_tab]+p[L_w_m1]*32+p[L_w_m2]*512+p[L_w_sm]*8192,0};
  if(v.fresh||!v.wn){reshape(p,pos,hz,top,v.wt[1],v.wn);memcpy(v.wt[0],v.wt[1],sizeof v.wt[0]);memcpy(v.wkey,key,sizeof key);v.wtick=slot&(HOPB-1);v.wkey[7]=0;} // a new note starts with its own shape at once
  else if(v.wtick==0){bool mv=false;for(int i=0;i<7;i++)if(fabsf(key[i]-v.wkey[i])>.0015f)mv=true;if(mv){int o=v.wn;memcpy(v.wt[0],v.wt[1],sizeof v.wt[0]);reshape(p,pos,hz,top,v.wt[1],v.wn);if(o!=v.wn){static f32 t[2049];memcpy(t,v.wt[0],sizeof t);for(int i=0;i<=v.wn;i++){f32 y=i*(f32)o/v.wn;int j=(int)y;f32 f=y-j;v.wt[0][i]=j>=o?t[o]:t[j]+(t[j+1]-t[j])*f;}}memcpy(v.wkey,key,sizeof key);v.wkey[7]=1;}else if(v.wkey[7]>0){memcpy(v.wt[0],v.wt[1],sizeof v.wt[0]);v.wkey[7]=0;}}
  f32 g0=v.wkey[7]>0?v.wtick/(f32)HOPB:1,dg=v.wkey[7]>0?1.f/(HOPB*N):0;v.wtick=(v.wtick+1)%HOPB;v.wpos=pos;const f32*A=v.wt[0],*B=v.wt[1];int sz=v.wn;f32 nr=1.05f/sqrtf((f32)n);
  for(int u=0;u<n;u++){f32 k=n>1?u*2.f/(n-1)-1:0,inc=cl(hz*p2(k*p[L_w_spr]/1200)/SR,0,.45f),pan=k*.8f*((u&1)?1:-1),l=nr*sqrtf((1-pan)*.5f),r=nr*sqrtf((1+pan)*.5f),q=v.ph[u],g=g0;
    for(int i=0;i<N;i++){f32 y=fd?wr(q+fm[i]*fd):q;f32 t=y*sz;int j=(int)t;f32 f=t-j;if(j>=sz)j=sz-1;f32 a=A[j]+(A[j+1]-A[j])*f,b=B[j]+(B[j+1]-B[j])*f,o=a+(b-a)*g;g+=dg;L[i]+=o*l;R[i]+=o*r;q+=inc;if(q>=1)q-=1;} v.ph[u]=q;}
  f32 sb=p[L_w_sub],ns=p[L_w_noise];if(sb>.001f){f32 inc=hz*.5f/SR,q=v.ph[14];for(int i=0;i<N;i++){f32 y=fsin(q)*sb*.75f;L[i]+=y;R[i]+=y;q+=inc;if(q>=1)q-=1;}v.ph[14]=q;}
  if(ns>.0001f)for(int i=0;i<N;i++){L[i]+=rb()*ns*.7f;R[i]+=rb()*ns*.7f;} }

inline f32 rd(const Buf&b,f32 x){int i=(int)x;if(i<0||i>=b.n)return 0;f32 f=x-i;f32 y0=b.d[i],y1=b.d[i+1];return y0+(y1-y0)*f;}
void grainEng(LV&v,const f32*p,f32 hz,f32 mov){ f32*L=v.out[0],*R=v.out[1];Buf b=srcBuf((int)p[L_g_src]);f32 rate=hz/b.root*b.rate/SR;int play=(int)p[L_g_play];
  if(v.fresh){v.pos=p[L_g_pos]*b.n*.98f;v.gnext=0;v.clock=0;}
  if(play){ f32 x=v.pos;for(int i=0;i<N;i++){f32 e=1;if(x>=b.n){if(play==2)x-=b.n;else{e=0;}}if(play==1)e=cl((b.n-x)*.002f,0,1);f32 y=e?rd(b,x)*e*1.6f:0;y*=cl(v.clock*.01f,0,1);v.clock+=1;L[i]+=y;R[i]+=y;if(x<b.n)x+=rate;}v.pos=x;return; }
  v.clock+=p[L_g_scan]*N*b.rate/SR;if(v.clock>=b.n)v.clock-=b.n; f32 size=p[L_g_size]*SR;int den=(int)p[L_g_den];f32 gain=1.9f/sqrtf((f32)den+.5f);
  v.gnext-=N; if(v.gnext<=0){ v.gnext+=size/den*(.7f+.6f*rf()); if(v.gnext<0)v.gnext=0; for(auto&g:v.gr)if(!g.on){ g.on=true;g.age=0;g.dur=size;f32 c=p[L_g_pos]*b.n*.98f+v.clock+rb()*p[L_g_spray]*cl(mov*2,0,2)*b.n*.5f;f32 inc=rate*p2(rb()*p[L_g_scat]/12);if(rf()<p[L_g_rev]){c+=inc*size;inc=-inc;}
      c-=floorf(c/b.n)*b.n;g.pos=c;g.inc=inc;f32 pn=rb()*p[L_g_wid];g.l=gain*sqrtf((1-pn)*.5f)*1.3f;g.r=gain*sqrtf((1+pn)*.5f)*1.3f;break;} }
  for(auto&g:v.gr)if(g.on){f32 iw=1/g.dur,x=g.pos,a=g.age;for(int i=0;i<N;i++){if(a>=g.dur){g.on=false;break;}f32 w=fsin(a*iw*.5f);w*=w;f32 y=rd(b,x)*w;L[i]+=y*g.l;R[i]+=y*g.r;x+=g.inc;if(x>=b.n)x-=b.n;else if(x<0)x+=b.n;a+=1;}g.pos=x;g.age=a;} }

void harmEng(LV&v,const f32*p,f32 hz,int layer,f32 mov){ f32*L=v.out[0],*R=v.out[1];
  if(v.fresh){v.pos=p[L_h_pos];v.hd=1;for(int k=0;k<PARTS;k++){f32 a=rf()*TAU;v.hc[k]=cosf(a);v.hs[k]=sinf(a);v.ha[k]=0;v.hr[k]=rf();}v.hc[0]=1;v.hs[0]=0;}
  f32 B=p[L_h_str];B=B*B*.06f;f32 tilt=p[L_h_tilt],oe=p[L_h_oe],sh=cl(p[L_h_shim]*mov*2,0,1),pos=v.pos;int lm=(int)p[L_h_loop];f32 sp=p[L_h_spd];v.pos+=sp*N/SR; if(lm==0)v.pos=fminf(v.pos,1);else if(v.pos>=2)v.pos-=2; 
  f32 x=lm==0?cl(pos,0,.9999f):lm==1?wr(pos):1-fabsf(wr(pos*.5f)*2-1);f32 fx=x*COLS;int c0=(int)fx;if(c0>COLS-1)c0=COLS-1;int c1=lm==1?(c0+1)%COLS:(c0<COLS-1?c0+1:c0);f32 fr=fx-c0;
  f32 dc=p[L_h_dec];v.clock+=N/SR;f32 tm=v.fresh?0:v.clock; if(v.fresh)v.clock=0;
  alignas(16) f32 cr[PARTS],ci[PARTS],a0[PARTS],da[PARTS],wl[PARTS],wrr[PARTS];int K=0;f32 st=sqrtf(1+B);
  for(int k=0;k<PARTS;k++){int n=k+1;f32 f=hz*n*sqrtf(1+B*n*n)/st;f32 a=0;if(f<SR*.45f&&f<19000){a=lp(pic[layer][c0][k],pic[layer][c1][k],fr);a*=a; if(a>0){a*=p2(tilt*3*log2f((f32)n)-(tilt>0?tilt*9:0));if(oe>0&&!(n&1))a*=1-oe;if(dc>0)a*=expf(-dc*dc*tm*(n-1)*1.6f);if(sh>0)a*=1+sh*.95f*fsin(v.hr[k]+tm*(.13f+.5f*wr(v.hr[k]*7.3f)));}K=n;}
    f32 w=TAU*f/SR;cr[k]=cosf(w);ci[k]=sinf(w);a0[k]=v.ha[k];da[k]=(a-v.ha[k])/N;v.ha[k]=a;wl[k]=(k&1)?1.f:.6f;wrr[k]=(k&1)?.6f:1.f;if(!k)wl[0]=wrr[0]=.9f;}
  K=(K+3)&~3;if(K>PARTS)K=PARTS;f32*hc=v.hc,*hs=v.hs;
  for(int i=0;i<N;i++){f32 l=0,r=0;
    #pragma clang loop vectorize(enable) interleave(enable)
    for(int k=0;k<K;k++){f32 c=hc[k]*cr[k]-hs[k]*ci[k],s=hc[k]*ci[k]+hs[k]*cr[k];hc[k]=c;hs[k]=s;a0[k]+=da[k];f32 y=s*a0[k];l+=y*wl[k];r+=y*wrr[k];} L[i]=l*.5f;R[i]=r*.5f;}
  for(int k=0;k<K;k++){f32 m=hc[k]*hc[k]+hs[k]*hs[k],g=1.5f-.5f*m;hc[k]*=g;hs[k]*=g;} }

// ---------- physical objects ----------
inline f32 pdOnePole(f32 c,f32 w){f32 a=1-c;return atan2f(a*sinf(w),1-a*cosf(w))/w;} // delay in samples of z+=(x-z)*c at w
inline f32 pdAll(f32 c,f32 w){return 1-2*atan2f(-c*sinf(w),1+c*cosf(w))/w*-1.f-0.f;}
const f32 MB[16]={.5f,1,1.19f,1.5f,2,2.51f,2.67f,3.01f,4.1f,5.43f,6.8f,8.2f,9.7f,11.3f,13.1f,15.f}, MW[16]={1,3.99f,10.2f,18.6f,28.9f,2.01f,6.4f,0,0,0,0,0,0,0,0,0}, MD[16]={1,1.594f,2.136f,2.296f,2.653f,2.918f,3.156f,3.501f,3.6f,3.652f,4.06f,4.154f,4.61f,5.13f,5.54f,6.15f};
void physEng(LV&v,const f32*p,f32 hz,f32 vel){ f32*L=v.out[0],*R=v.out[1];int mod=(int)p[L_p_mod];f32 mat=p[L_p_mat],pos=p[L_p_pos],hard=p[L_p_hard],T=p[L_p_dec],stf=p[L_p_stf],w=TAU*hz/SR,per=SR/hz;
  if(mod==0){ // plucked string: a delay line that loses its high tones each time round
    f32 c=cl(.16f+.84f*mat*mat,.05f,1)*cl(.55f+hz/900,.55f,1);c=lp(c,1,cl((hz-350)/2600,0,.9f)*.8f);f32 ap=-.55f*stf*cl(1.2f-hz/2500,.1f,1),ad=(1-ap)/(1+ap)+fmaxf(per*.15f-3.4f,0)*stf*stf*stf*stf;ap=(1-ad)/(1+ad); // stiffness: low tones take longer round the string than high ones, so the high ones go sharp
    f32 D=per-pdOnePole(c,w);if(stf>.001f)for(int k=0;k<4;k++){f32 a=-atan2f(sinf(w),ap+cosf(w))+atan2f(ap*sinf(w),1+ap*cosf(w));D-=-a/w;}
    D=cl(D,2.5f,RING-8.f);f32 g=powf(10,-3/(hz*T));g=fminf(g*sqrtf(1-2*(1-c)*cosf(w)+(1-c)*(1-c))/c,.99996f);if(v.fresh||v.burst==-1){ if(v.fresh){v.A.clear();v.lo.z=0;v.lastD=D;for(auto&z:v.apz)z=0;} int n=(int)per+1;static f32 e[RING];f32 z=0,k=.04f+.9f*hard*hard*(.4f+.6f*vel),m=0;int pk=(int)cl(per*pos,1,per-1);
      for(int i=0;i<n;i++){f32 tri=i<pk?i/(f32)pk:1-(i-pk)/(per-pk);(void)tri;f32 pu=i<pk?1-pk/per:-pk/per;z+=(pu+rb()*(.04f+.3f*hard)*(.3f+.7f*vel)-z)*k;e[i&(RING-1)]=z;} f32 mean=0;for(int i=0;i<n;i++)mean+=e[i];mean/=n;for(int i=0;i<n;i++){e[i]-=mean;m+=e[i]*e[i];} m=.2f/sqrtf(m/n+1e-9f);
      for(int i=0;i<n;i++){int idx=(v.A.w-n+i)&(RING-1);v.A.d[idx]=(v.fresh?0:v.A.d[idx]*.5f)+e[i]*m;} v.burst=0; }
    f32 dD=(D-v.lastD)/N,q=v.lastD;v.lastD=D;for(int i=0;i<N;i++){q+=dD;f32 x=v.A.at(q);x=v.lo.lo(x,c);if(stf>.001f)for(int k=0;k<4;k++){f32 y=ap*x+v.apz[k];v.apz[k]=x-ap*y+TINY;x=y;}x*=g;v.A.put(x);f32 b=v.body[0].bp(x,v.mw[0],.9f)+v.body[1].bp(x,v.mw[1],1.1f);f32 o=x*.95f+b*.35f;L[i]=o;R[i]=o;}
    if(v.fresh){v.mw[0]=gOf(190);v.mw[1]=gOf(430);} 
  } else if(mod==1){ // bowed string: the bow grabs the string and lets go, over and over
    f32 pr=p[L_p_prs];f32 c=cl(.3f+.55f*mat,.1f,.9f);f32 D=per-pdOnePole(c,w)+.1f;f32 beta=cl(pos*.6f,.05f,.3f);f32 d1=cl(D*beta,2.2f,RING-8.f),d2=cl(D-d1,2.2f,RING-8.f);if(v.fresh){v.A.clear();v.B.clear();v.lo.z=0;v.exc=0;v.lastD=d1;v.lastM=d2;v.el=0;}
    f32 sl=5-4*cl(.25f+pr*.6f,0,.95f),g=.995f-.25f*powf(10,-1.2f-.03f*T);f32 tv=.05f+.2f*(.35f+.65f*vel);f32 q1=v.lastD,q2=v.lastM,a1=(d1-q1)/N,a2=(d2-q2)/N;v.lastD=d1;v.lastM=d2;bool rel=v.amp.st>=3;
    for(int i=0;i<N;i++){q1+=a1;q2+=a2;v.el+=((rel?0:tv)-v.el)*(60/SR);f32 br=-v.lo.lo(v.A.at(q1),c)*g,nu=-v.B.at(q2);f32 dv=v.el*(1+rb()*.03f)-(br+nu);f32 s=fabsf((dv+.001f)*sl)+.75f;s=1/(s*s*s*s);s=cl(s,.01f,.98f);f32 nv=dv*s;v.B.put(br+nv);v.A.put(nu+nv);f32 x=br*3.2f;f32 o=x*.55f+v.body[0].bp(x,v.mw[0],.35f)*.3f+v.body[1].bp(x,v.mw[1],.3f)*.3f+v.body[2].bp(x,v.mw[2],.9f)*.55f;o*=.42f;L[i]=o;R[i]=o;} if(v.fresh){v.mw[0]=gOf(285);v.mw[1]=gOf(470);v.mw[2]=gOf(2500);}
  } else if(mod==2||mod==3){ f32 pr=p[L_p_prs],air=p[L_p_air];bool rel=v.amp.st>=3;if(v.fresh){v.A.clear();v.B.clear();v.lo.z=v.dc.z=0;v.el=0;v.exc=0;v.xz=0;v.lastD=0;}
    if(mod==2){ // reed pipe: air pressure flaps the reed, and the pipe answers
      f32 c=cl(.35f+.6f*mat,.1f,.98f);f32 D=cl(per*.5f-pdOnePole(c,w)+.05f,2.2f,RING-8.f);if(!v.lastD)v.lastD=D;f32 tv=.58f+.3f*pr+.1f*vel,q=v.lastD,a=(D-q)/N;v.lastD=D;f32 slope=-.44f+.26f*hard;
      for(int i=0;i<N;i++){q+=a;v.el+=((rel?0:tv)-v.el)*(110/SR);f32 br=v.el*(1+rb()*air*.5f);f32 pd=-.95f*v.lo.lo(v.A.at(q),c)-br;f32 rt=cl(.7f+slope*pd,-1,1);f32 x=br+pd*rt;v.A.put(x);f32 o=x-v.dc.lo(x,20/SR*6);L[i]=R[i]=o*.75f;}
    } else { // flute: a jet of air flips in and out of the pipe
      f32 c=cl(.3f+.5f*mat,.1f,.9f);f32 lf=1.5f*(per+.7f)/.9747f;f32 w2=TAU/lf;(void)w2;f32 D=cl(lf-pdOnePole(c,w)-1.f,4.f,RING-8.f),J=cl(D*(.28f+.1f*pos),2.2f,RING-8.f);if(!v.lastD){v.lastD=D;v.lastM=J;}f32 tv=.98f+.22f*pr+.08f*vel,q=v.lastD,a=(D-q)/N,j=v.lastM,b=(J-j)/N;v.lastD=D;v.lastM=J;
      for(int i=0;i<N;i++){q+=a;j+=b;v.el+=((rel?0:tv)-v.el)*(90/SR);f32 br=v.el*(1+rb()*air*.35f);f32 t=-v.lo.lo(v.A.at(q),c);t-=v.dc.lo(t,.003f);f32 pd=br-.5f*t;v.B.put(pd);pd=v.B.at(j);pd=cl(pd*(pd*pd-1),-1,1)+.5f*t;v.A.put(pd);L[i]=R[i]=.55f*(pd);f32 y=L[i];v.xz+=(y-v.xz)*.004f;L[i]=R[i]=y-v.xz;} }
  } else { // bell, bar, drum: sixteen ringing tones set off by one hit
    const f32*M=mod==4?MB:mod==5?MW:MD;int K=mod==5?7:16;f32 dm=mod==4?1:mod==5?.16f:.1f;
    if(v.fresh||v.burst==-1){if(v.fresh){for(int k=0;k<16;k++)v.mc[k]=v.ms[k]=0;}v.blen=(int)(SR*lp(.006f,.0004f,hard*(.6f+.4f*vel)));if(v.blen>per*.8f)v.blen=(int)(per*.8f);if(v.blen<3)v.blen=3;v.burst=v.blen;v.nz=0;v.lastF=0;v.lo2.z=0;v.exc=1;
      f32 s=0;for(int k=0;k<K;k++){f32 a=mod==6?fabsf(sinf(PI*(k*.37f+1)*pos))+.1f:fabsf(sinf(PI*M[k]*.5f*pos*2))+.08f;a/=1+(M[k]-1>0?M[k]-1:0)*lp(.9f,.12f,mat);if(mod==4&&k==0)a*=.5f;if(mod==5&&k>4)a*=.25f;v.mw[k]=a;s+=a*a;}s=1/sqrtf(s);for(int k=0;k<K;k++)v.mw[k]*=s;}
    f32 pd=mod==6?1+.5f*v.exc*hard*.5f*vel:1;v.exc*=expf(-N/(SR*.035f));
    for(int k=0;k<K;k++){f32 f=hz*pd*M[k]*(M[k]>1?powf(M[k],stf*.35f):1);if(f>SR*.45f){v.mr[k]=v.mi[k]=0;continue;}f32 t=T*dm/(1+lp(1.6f,.12f,mat)*(M[k]>1?M[k]-1:0));f32 r=expf(-6.9f/(t*SR));v.mr[k]=r*cosf(TAU*f/SR);v.mi[k]=r*sinf(TAU*f/SR);}
    f32 na=mod==6?.35f:.05f;for(int i=0;i<N;i++){f32 x=0;if(v.burst>0){x=sinf(PI*v.burst/v.blen)*1.57f/v.blen*.75f;x*=1+rb()*na;v.burst--;}f32 l=0,r=0;
      #pragma clang loop vectorize(enable)
      for(int k=0;k<16;k++){f32 c=v.mc[k]*v.mr[k]-v.ms[k]*v.mi[k]+x,s=v.mc[k]*v.mi[k]+v.ms[k]*v.mr[k];v.mc[k]=c;v.ms[k]=s;f32 y=s*(k<K?v.mw[k]:0);l+=y;r+=(k&1)?y*.6f:y*1.1f;}L[i]=l+x*.15f*hard;R[i]=r+x*.15f*hard;}
    for(int k=0;k<16;k++){v.mc[k]+=TINY;} }
  v.lastF=hz; }

// ---------- keyboards: organs and electric pianos ----------
double gT=0; // the organ's wheels never stop turning, so every note joins them wherever they are
void stringSet(f32 hz,f32 mat,f32 stf,f32 T,f32&c,f32&ap,f32&D,f32&g){ // same sums as the plucked string
  f32 w=TAU*hz/SR,per=SR/hz;c=cl(.16f+.84f*mat*mat,.05f,1)*cl(.55f+hz/900,.55f,1);c=lp(c,1,cl((hz-350)/2600,0,.9f)*.8f);ap=-.55f*stf*cl(1.2f-hz/2500,.1f,1);D=per-pdOnePole(c,w);
  if(stf>.001f)for(int k=0;k<4;k++){f32 a=-atan2f(sinf(w),ap+cosf(w))+atan2f(ap*sinf(w),1+ap*cosf(w));D-=-a/w;} D=cl(D,2.5f,RING-8.f);g=fminf(powf(10,-3/(hz*T))*sqrtf(1-2*(1-c)*cosf(w)+(1-c)*(1-c))/c,.99996f); }
void stringHit(Line&A,bool fresh,f32 hz,f32 pos,f32 bright,f32 grit){ f32 per=SR/hz;if(fresh)A.clear();int n=(int)per+1,pk=(int)cl(per*pos,1,per-1);static f32 e[RING];f32 z=0,z2=0,m=0,mean=0;for(int i=0;i<n;i++){f32 pu=i<pk?1-pk/per:-pk/per;z+=(pu+rb()*grit-z)*bright;z2+=(z-z2)*bright;e[i]=z2;mean+=z2;}mean/=n;for(int i=0;i<n;i++){e[i]-=mean;m+=e[i]*e[i];}m=.2f/sqrtf(m/n+1e-9f);for(int i=0;i<n;i++){int x=(A.w-n+i)&(RING-1);A.d[x]=(fresh?0:A.d[x]*.5f)+e[i]*m;} }
void keysEng(LV&v,const f32*p,f32 hz,f32 vel,bool first){ f32*L=v.out[0],*R=v.out[1];int mod=(int)p[L_k_mod];bool hit=v.fresh||v.burst==-1;f32 tone=p[L_k_tone],bark=p[L_k_bark],hard=p[L_k_hard];
  if(mod<2){ static const f32 RT[9]={.5f,1.5f,1,2,3,4,5,6,8};f32 f[9],to[9],click=p[L_k_click];
    for(int k=0;k<9;k++){f[k]=hz*RT[k];while(f[k]>5950)f[k]*=.5f;int b=(int)p[L_k_b1+k];to[k]=b?powf(10,-.15f*(8-b)):0;if(mod==0)to[k]*=p2((tone-.5f)*2.4f*(log2f(RT[k])-.5f))/(1+.35f*fabsf(tone-.5f));}
    if(v.fresh){for(int k=0;k<9;k++){v.ph[k]=(f32)fmod(gT*f[k]/SR,1.0);v.mi[k]=0;v.mr[k]=rf()*lp(.0002f,.006f,click)*SR;}for(int k=9;k<15;k++)v.ph[k]=rf();v.clock=0;v.exc=first&&p[L_k_perc]>.5f?1:0;v.nz=0;}
    f32 up=1/lp(.006f*SR,.0002f*SR,powf(click,.5f));
    for(int k=0;k<9;k++){f32 a=v.mi[k],t=to[k];if(t<1e-4f&&a<1e-4f){v.ph[k]=wr(v.ph[k]+f[k]/SR*N);v.mi[k]=0;continue;}f32 q=v.ph[k],inc=f[k]/SR,w=v.mr[k]-v.clock,l=(k&1)?.9f:1,r=(k&1)?1:.9f;
      if(mod==0){for(int i=0;i<N;i++){if(i>=w)a+=cl(t-a,-up,up);f32 y=fsin(q)*a;L[i]+=y*l;R[i]+=y*r;q+=inc;if(q>=1)q-=1;}}
      else{const f32*S=SAW[cmip(inc)],*T=TRI[cmip(inc)];f32 m1=cl(tone*2,0,1),m2=cl(tone*2-1,0,1);for(int i=0;i<N;i++){if(i>=w)a+=cl(t-a,-up,up);f32 s=tb(S,q,CT),sq=(tb(S,wr(q+.5f),CT)-s)*.75f,y=lp(lp(tb(T,q,CT)*1.2f,sq,m1),sq*.5f-s*.7f,m2)*a*.8f;L[i]+=y*l;R[i]+=y*r;q+=inc;if(q>=1)q-=1;}}
      v.ph[k]=q;v.mi[k]=a;}
    v.clock+=N;
    if(mod==0){f32 wn=p[L_k_worn];if(wn>.01f){static const f32 NB[6]={1.0595f,.9439f,2.1189f,1.8877f,3.1784f,4.2379f};f32 a=wn*wn*.05f;for(int k=0;k<6;k++){f32 q=v.ph[9+k],inc=fminf(hz*NB[k]/SR,.4f);for(int i=0;i<N;i++){f32 y=fsin(q)*a;L[i]+=y;R[i]+=y;q+=inc;if(q>=1)q-=1;}v.ph[9+k]=q;}}
      if(v.exc>1e-4f){int k=p[L_k_perc]>1.5f?4:3;f32 q=wr(v.ph[k]),inc=f[k]/SR,d=expf(-3.2f/(p[L_k_pd]*SR)),e=v.exc;q=wr(q-inc*N);for(int i=0;i<N;i++){f32 y=fsin(q)*e*.9f;L[i]+=y;R[i]+=y;e*=d;q+=inc;if(q>=1)q-=1;}v.exc=e;}}
    for(int i=0;i<N;i++){L[i]*=.42f;R[i]*=.42f;} }
  else if(mod<4){ bool reed=mod==3;f32 T=p[L_k_ring]*(reed?.8f:1)*cl(powf(262/hz,.55f),.15f,2.2f),T2=(reed?.09f:.22f)*cl(powf(262/hz,.4f),.3f,1.6f);
    if(hit){if(v.fresh){v.ph[0]=v.ph[1]=v.ph[2]=0;v.lo.z=v.lo2.z=v.dc.z=0;}v.me[0]=.3f+.7f*vel;v.me[1]=(.1f+.9f*hard)*(.25f+.75f*vel*vel);v.me[2]=1;v.nz=(.05f+.25f*hard)*(.3f+.7f*vel);v.burst=0;v.el=0;}
    f32 r2=reed?6.27f:lp(5.9f,7.1f,wr(v.age0*.137f)),i1=hz/SR,i2=hz*r2/SR,d0=expf(-6.9f/(T*SR)),d1=expf(-6.9f/(T2*SR)),dn=expf(-1/(.0035f*SR));if(i2>.3f)v.me[1]=0;f32 a0=v.me[0],a1=v.me[1]*(reed?.1f:.2f),nz=v.nz,q=v.ph[0],q2=v.ph[1],pr=v.exc,el=v.el,att=1/(.0006f*SR);
    f32 off=lp(.62f,.05f,tone),g=lp(.25f,1.5f,bark),ca=lp(.45f,.95f,bark),norm=SR/(hz*TAU);f32 nm=reed?1/(1+ca*1.2f):1/(g*(.55f+.9f*off)+.1f);f32 cN=.22f;
    for(int i=0;i<N;i++){el=fminf(1,el+att);f32 x=(fsin(q)*a0+fsin(q2)*a1)*el;a0*=d0;a1*=d1;nz*=dn;f32 th=v.lo.lo(rb()*nz,cN),o;
      if(reed){f32 y=x/(1-ca*cl(x,-1.06f,1.06f)*.98f);v.dc.z+=(y-v.dc.z)*(TAU*25/SR);y-=v.dc.z;f32 b=(y-pr)*norm*.35f;pr=y;o=lp(y,b,tone)*nm*1.9f;}
      else{f32 u=(x*g-off)*1.7f,y=1/(1+u*u);f32 b=v.fresh&&i==0?0:(y-pr)*norm;pr=y;o=b*nm*.95f;}
      o+=th;L[i]=o;R[i]=o;q+=i1;if(q>=1)q-=1;q2+=i2;if(q2>=1)q2-=1;}
    v.me[0]=a0;v.me[1]=a1/(reed?.1f:.2f);v.nz=nz;v.ph[0]=q;v.ph[1]=q2;v.exc=pr;v.el=el; }
  else { bool clav=mod==4;f32 c,ap,D,g,per=SR/hz,T=p[L_k_ring]*(clav?.5f:1.3f)*cl(powf(262/hz,.5f),.2f,2);f32 stf=clav?.12f:.3f;stringSet(hz,clav?.95f:.92f,stf,T,c,ap,D,g);f32 c2,ap2,D2,g2;if(!clav)stringSet(hz*1.0009f,.9f,stf,T*.7f,c2,ap2,D2,g2);
    if(hit){if(v.fresh){v.lo.z=v.lo2.z=v.dc.z=0;for(auto&z:v.apz)z=0;for(int k=0;k<4;k++)v.mc[k]=0;v.lastD=D;v.lastM=D2;v.xz=0;}f32 b=cl((clav?.1f+.9f*hard*hard:.14f+.86f*hard)*(.35f+.65f*vel),.03f,1);stringHit(v.A,v.fresh,hz,clav?.06f:.12f,clav?cl(b*1.6f,.1f,1):b,clav?.05f:.1f);if(!clav)stringHit(v.B,v.fresh,hz*1.0009f,.12f,b*.9f,.1f);v.burst=0;v.nz=(clav?.1f:.14f)*(.2f+.8f*vel)*hard;}
    f32 tap=cl(per*lp(.42f,.09f,tone),2,per-3),gn=1+bark*bark*12,un=1/powf(gn,.72f),q=v.lastD,dq=(D-q)/N,q2=v.lastM,dq2=clav?0:(D2-q2)/N,dn=expf(-1/(.004f*SR));v.lastD=D;v.lastM=D2;
    for(int i=0;i<N;i++){q+=dq;f32 x=v.A.at(q);x=v.lo.lo(x,c);for(int k=0;k<4;k++){f32 y=ap*x+v.apz[k];v.apz[k]=x-ap*y+TINY;x=y;}x*=g;v.A.put(x);f32 s=x;if(!clav){q2+=dq2;f32 z=v.B.at(q2);z=v.lo2.lo(z,c2);for(int k=0;k<4;k++){f32 y=ap2*z+v.mc[k];v.mc[k]=z-ap2*y+TINY;z=y;}z*=g2;v.B.put(z);s=(x+z*.8f)*.62f;}
      f32 o=clav?s-v.A.at(tap)*.85f:s-(v.A.at(tap)*.5f);f32 hp=o-v.xz;v.xz=o;o=lp(o,hp*2.6f,clav?tone*.55f:tone*.4f);v.nz*=dn;o+=v.dc.lo(rb()*v.nz,.3f);o=sat(o*2.2f*gn)*un*(clav?1.5f:1.25f);L[i]=o;R[i]=o;} } }

void voiceEng(LV&v,const f32*p,f32 hz){ f32*L=v.out[0],*R=v.out[1];f32 c=.04f+.96f*p[L_v_car]*p[L_v_car],air=p[L_v_air];
  for(int u=0;u<3;u++){static const f32 K[3]={1,1.0035f,.9962f};f32 inc=cl(hz*K[u]/SR,0,.45f),q=v.ph[u];const f32*T=SAW[cmip(inc)];f32 l=u==1?.22f:.42f,r=u==2?.22f:.42f;for(int i=0;i<N;i++){f32 y=tb(T,q,CT);L[i]+=y*l;R[i]+=y*r;q+=inc;if(q>=1)q-=1;}v.ph[u]=q;}
  for(int i=0;i<N;i++){L[i]=v.lo.lo(L[i],c)+rb()*air*.5f;R[i]=v.lo2.lo(R[i],c)+rb()*air*.5f;} }
constexpr int BANDS=24; struct Voc{Svf an[BANDS][2],sl[BANDS][2],sr[BANDS][2];f32 e[BANDS];Svf fl[5],fr[5];f32 vt=0;Pole pre;}; Voc voc[LAYERS]; f32 vp[LAYERS][NL];
void vocoder(int l){ Voc&o=voc[l];const f32*p=vp[l];f32*L=busL[l],*R=busR[l];int src=(int)p[L_v_src];
  if(src==0){ f32 mv=cl(p[L_v_mov]*real_[G_m_mov]*2,0,1);o.vt+=mv*mv*2.2f*N/SR;o.vt=wr(o.vt);f32 x=p[L_v_vow];if(mv>.001f){x+=.5f*fminf(1,mv*4)*(1-cosf(TAU*o.vt));if(x>1)x=2-x;}f32 f[5],g[5],K[5]={.12f,.085f,.055f,.05f,.05f};vowelAt(x,f,g);f32 sh=p2(p[L_v_shift]/12),sn=lp(2.2f,.8f,p[L_v_snap]);f32 G_[5];for(int j=0;j<5;j++){G_[j]=gOf(f[j]*sh);K[j]*=sn;}
    for(int i=0;i<N;i++){f32 a=0,b=0;for(int j=0;j<5;j++){a+=o.fl[j].bp(L[i],G_[j],K[j])*K[j]*g[j];b+=o.fr[j].bp(R[i],G_[j],K[j])*K[j]*g[j];}L[i]=a*4.2f+L[i]*.02f;R[i]=b*4.2f+R[i]*.02f;} return; }
  static f32 m[N];if(src==1)memcpy(m,micP,sizeof m);else{Buf b=srcBuf(5);f32 inc=b.rate/SR,x=recPos[l];for(int i=0;i<N;i++){if(x>=b.n)x=0;m[i]=rd(b,x);x+=inc;}recPos[l]=x;}
  static f32 gA[BANDS],gS[BANDS],lastSh=99,lastSR=0;f32 sh=p[L_v_shift];if(sh!=lastSh||lastSR!=SR){lastSh=sh;lastSR=SR;for(int k=0;k<BANDS;k++){f32 f=110*powf(2,k*6.35f/(BANDS-1));gA[k]=gOf(f);gS[k]=gOf(f*p2(sh/12));}}
  f32 at=1-expf(-1/(SR*lp(.02f,.0012f,p[L_v_snap]))),de=1-expf(-1/(SR*lp(.08f,.011f,p[L_v_snap])));const f32 K=.2f;f32 in[N],oL[N]={0},oR[N]={0};for(int i=0;i<N;i++){in[i]=m[i]*2.2f-1.5f*o.pre.lo(m[i],.25f);}
  for(int k=0;k<BANDS;k++){f32 e=o.e[k];for(int i=0;i<N;i++){f32 a=o.an[k][1].bp(o.an[k][0].bp(in[i],gA[k],K)*K,gA[k],K)*K;a=fabsf(a);e+=(a-e)*(a>e?at:de)+TINY;f32 x=o.sl[k][1].bp(o.sl[k][0].bp(L[i],gS[k],K)*K,gS[k],K)*K,y=o.sr[k][1].bp(o.sr[k][0].bp(R[i],gS[k],K)*K,gS[k],K)*K;oL[i]+=x*e;oR[i]+=y*e;}o.e[k]=e;}
  for(int i=0;i<N;i++){L[i]=sat(oL[i]*70);R[i]=sat(oR[i]*70);} }

// ---------- notes ----------
void trigger(LV&v,bool fresh){v.fresh=fresh;v.amp.st=1;v.fil.st=1;if(fresh){v.amp.e=v.fil.e=0;v.ampV=v.filV=0;v.fb1=v.fb2=0;v.clock=0;v.pos=0;v.burst=0;for(auto&x:v.ph)x=rf();if(v.eng==1)for(int k=0;k<4;k++)v.ph[k]=0;
    for(auto&g:v.gr)g.on=false;for(int c=0;c<2;c++){v.s1[c]=v.s2[c]=v.hp[c]=Svf();v.cOn=false;for(auto&z:v.lad[c])z=0;v.dz[c]=0;}v.fg=-1;v.gL=v.gR=-1;v.wn=0;v.lo.z=v.lo2.z=v.dc.z=0;for(auto&b:v.body)b=Svf();for(auto&z:v.apz)z=0;}else v.burst=-1;
  for(auto&m:v.me)m=1;}
void start(Voice&v,int note,f32 vel,bool fresh){ bool any=false;for(auto&o:V)if(o.used&&o.gate&&&o!=&v)any=true;v.first=!any&&fresh;if(!any)for(auto&r:recPos)r=0;
  f32 from=G(G_glide)>.002f&&lastNote>=0?(f32)lastNote:(f32)note;if(fresh){v.cnote=from;for(int k=0;k<3;k++){v.lph[k]=0;v.lr[k]=rb();v.lr2[k]=rb();}v.lph[3]=0;v.lr[3]=rb4();v.lr2[3]=rb4();for(int k=0;k<4;k++){v.lsm[k]=99;seedZ(v.lz[k]);}v.lt=0;v.rnd1=rb();v.pk=1;}else for(int k=0;k<4;k++)if(G(XB[k]+1)>.5f)v.lph[k]=0;if(!any){bool rest=idle>SR*.25f&&G(G_ar_on)<.5f;for(int k=0;k<4;k++)if(G(XB[k]+1)>.5f||(rest&&G(XB[k])>.5f))glph[k]=0;}v.used=true;v.gate=true;v.pedal=false;v.dying=false;v.note=note;v.vel=vel;v.tnote=note;v.age=++clockN;v.pend=-1;lastNote=note;newest=&v;
  for(int l=0;l<LAYERS;l++){LV&x=v.lv[l];bool on=Lr(l,L_on)>.5f&&note>=Lr(l,L_lo)&&note<=Lr(l,L_hi);if(!fresh&&x.on&&x.amp.st&&on)trigger(x,false);else{x.on=on;x.eng=(int)Lr(l,L_eng);if(on)trigger(x,true);else x.amp.st=0;}}}
void rel(Voice&v){v.gate=false;v.pedal=false;for(auto&x:v.lv)if(x.amp.st&&x.amp.st<3){x.amp.st=3;x.fil.st=3;}}
void kill(Voice&v){v.dying=true;v.gate=false;v.pedal=false;for(auto&x:v.lv)if(x.amp.st)x.amp.st=4;}
int stack[32],nst=0;f32 stV[32]; // keys down, for one-note play
void noteOn(int n,f32 vel){ int mode=(int)G(G_mode); if(mode){for(int i=0;i<nst;i++)if(stack[i]==n){for(int j=i;j<nst-1;j++){stack[j]=stack[j+1];stV[j]=stV[j+1];}nst--;break;}if(nst<32){stack[nst]=n;stV[nst++]=vel;}
    Voice*c=nullptr;for(auto&v:V)if(v.used&&!v.dying){if(!c)c=&v;else kill(v);} if(c){if(mode==2&&c->gate){c->note=n;c->tnote=n;lastNote=n;return;}start(*c,n,vel,false);return;} }
  for(auto&v:V)if(v.used&&!v.dying&&v.note==n&&(v.pedal||v.gate))rel(v);
  int act=0;Voice*fr=nullptr,*vic=nullptr;f32 best=1e9;for(auto&v:V){if(!v.used){if(!fr)fr=&v;continue;}if(v.dying)continue;act++;f32 s=(v.gate?100:v.pedal?50:0)+(v.gate||v.pedal?-(f32)(clockN-v.age)*.01f:v.pk*10);if(s<best){best=s;vic=&v;}}
  if(act>=(int)G(G_poly)&&vic)kill(*vic); if(fr)start(*fr,n,vel,true);else if(vic){if(!vic->dying)kill(*vic);vic->pend=n;vic->pvel=vel;} }
void noteOff(int n){ int mode=(int)G(G_mode);if(mode){int top=nst?stack[nst-1]:-1;for(int i=0;i<nst;i++)if(stack[i]==n){for(int j=i;j<nst-1;j++){stack[j]=stack[j+1];stV[j]=stV[j+1];}nst--;break;}
    if(nst&&n==top){for(auto&v:V)if(v.used&&v.gate){if(mode==2){v.note=v.tnote=stack[nst-1];lastNote=v.note;}else start(v,stack[nst-1],stV[nst-1],false);}return;}if(nst)return;for(auto&v:V)if(v.used&&v.gate){if(pedal){v.gate=false;v.pedal=true;}else rel(v);}return;}
  for(auto&v:V){if(v.pend==n)v.pend=-1;if(v.used&&v.gate&&v.note==n){if(pedal){v.gate=false;v.pedal=true;}else rel(v);}} }
// arpeggiator
int ak[32],akn=0;f32 av[32];bool adn[128];int aDown=0;f32 aT=0;int aI=0,aPlay[32],aPn=0;bool aOn=false;f32 aOff=-1;
const f32 DIVB[10]={.125f,1/6.f,.25f,1/3.f,.5f,.75f,1,1.5f,2,4};
void arpStop(){for(int i=0;i<aPn;i++)noteOff(aPlay[i]);aPn=0;}
void arpOn(int n,f32 v){if(G(G_ar_hold)>.5f&&aDown==0)akn=0;if(!adn[n]){adn[n]=true;aDown++;}for(int i=0;i<akn;i++)if(ak[i]==n)return;if(akn<32){if(akn==0){aT=0;aI=0;}ak[akn]=n;av[akn++]=v;}}
void arpDel(int n){for(int i=0;i<akn;i++)if(ak[i]==n){for(int j=i;j<akn-1;j++){ak[j]=ak[j+1];av[j]=av[j+1];}akn--;return;}}
void arpOff(int n){if(adn[n]){adn[n]=false;aDown--;}if(G(G_ar_hold)>.5f||pedal)return;arpDel(n);}
void arpTick(){ bool on=G(G_ar_on)>.5f;if(!on){if(aOn){arpStop();akn=0;aDown=0;memset(adn,0,sizeof adn);aOn=false;}return;}if(!aOn){for(auto&v:V)if(v.used&&(v.gate||v.pedal))rel(v);nst=0;}aOn=true;if(G(G_ar_hold)<.5f&&!pedal&&aDown<akn){for(int i=akn-1;i>=0;i--)if(!adn[ak[i]])arpDel(ak[i]);}
  if(aOff>=0){aOff-=N;if(aOff<0)arpStop();} if(!akn){arpStop();return;} aT-=N;if(aT>0)return; f32 st=60/G(G_bpm)*DIVB[(int)G(G_ar_div)]*SR;f32 sw=G(G_ar_sw)*.5f;f32 len=st*((aI&1)?1-sw:1+sw);aT+=len;if(aT<0)aT=len;arpStop();
  int s[32];f32 sv[32];for(int i=0;i<akn;i++){s[i]=ak[i];sv[i]=av[i];}int pt=(int)G(G_ar_pat),oc=(int)G(G_ar_oct);if(pt!=3)for(int i=1;i<akn;i++)for(int j=i;j>0&&s[j]<s[j-1];j--){int t=s[j];s[j]=s[j-1];s[j-1]=t;f32 u=sv[j];sv[j]=sv[j-1];sv[j-1]=u;}
  int tot=akn*oc,k=0;if(pt==5){int o=(aI%oc)*12;for(int i=0;i<akn;i++){int n=s[i]+o;if(n<128){noteOn(n,sv[i]);aPlay[aPn++]=n;}}}else{switch(pt){case 1:k=tot-1-aI%tot;break;case 2:{int c=tot>1?2*tot-2:1;k=aI%c;if(k>=tot)k=c-k;break;}case 4:k=rnd()%tot;break;default:k=aI%tot;}int n=s[k%akn]+12*(k/akn);if(n<128){noteOn(n,sv[k%akn]);aPlay[aPn++]=n;}}
  aI++;aOff=len*G(G_ar_gate);}

// ---------- render one note ----------
void renderVoice(Voice&v){ f32 mov=G(G_m_mov),dt=N/SR; v.lt+=dt; f32 src[NSRC]={0};
  for(int k=0;k<4;k++){if(wX[k]){src[wS(k)]=wobV(v,k,dt)*mov*2;continue;}int b=LB[k];f32 f=G(b+1);f32 x;if(G(b+3)>.5f){v.lph[k]+=f*dt;if(v.lph[k]>=1){v.lph[k]-=floorf(v.lph[k]);v.lr2[k]=v.lr[k];v.lr[k]=rb();}x=wob((int)G(b),v.lph[k],v.lr[k],v.lr2[k]);}else x=wob((int)G(b),glph[k],glr[k],glr2[k]);f32 fa=G(b+2);if(fa>.01f)x*=cl(v.lt/fa,0,1);src[S_W1+k]=x*mov*2;v.wv[k]=x;}for(int k=0;k<4;k++)src[S_K1+k]=G(G_mk1+k);if(&v==newest)for(int k=0;k<4;k++){wnow[k*2]=pathAt(k,G(LB[k]+3)>.5f?v.lph[k]:glph[k]);wnow[k*2+1]=v.wv[k];}
  src[S_VEL]=v.vel;src[S_WHEEL]=wheelS;src[S_PRESS]=pressS;src[S_KEY]=cl((v.tnote-60)/36,-1,1);src[S_RAND]=v.rnd1;src[S_VIB]=fsin(v.lt*5.4f)*wheelS;
  f32 gl=G(G_glide);if(gl>.002f){v.cnote+=(v.tnote-v.cnote)*(1-expf(-dt*4/gl));}else v.cnote=v.tnote; bool alive=false;f32 kA=p2((G(G_m_atk)-.5f)*9),kR=p2((G(G_m_rel)-.5f)*7),bri=(G(G_m_bri)-.5f)*2,chr=(G(G_m_chr)-.5f)*1.5f; f32 pk=0;
  for(int l=0;l<LAYERS;l++){ LV&x=v.lv[l];if(!x.on||!x.amp.st)continue; f32 p[NL];memcpy(p,&real_[NG+l*NL],sizeof p);if(p[L_on]<.5f&&x.amp.st<3)x.amp.st=4; src[S_FENV]=x.filV;src[S_AENV]=x.ampV;
    f32 add[NL];int mod[CABLES+1],nm=0;int fmS=-1,rgS=-1;f32 fmA=0,rgA=0;
    auto push=[&](int par,f32 a){for(int i=0;i<nm;i++)if(mod[i]==par){add[par]+=a;return;}mod[nm++]=par;add[par]=a;};
    for(auto&c:cab){if(!c.src||(c.layer!=l&&c.layer!=5)||c.amt==0)continue;if(c.src>=S_L1&&c.src<=S_L3){int s=c.src-S_L1;if(s>=l||!v.lv[s].on)continue;if(c.par==L_level){rgS=s;rgA=c.amt;}else if(c.par==L_fine||c.par==L_semi){fmS=s;fmA=c.amt*fabsf(c.amt)*1.2f;}continue;}if(c.par==L_on||c.par==L_eng||c.par>=NL)continue;push(c.par,c.amt*src[c.src]);if(&v==newest)live[&c-cab]=c.amt*src[c.src];}
    if(chr!=0)push(CHAR[x.eng],chr*.8f); for(int i=0;i<nm;i++)p[mod[i]]=toReal(LI[mod[i]],Ln(l,mod[i])+add[mod[i]]);
    f32 note=v.cnote+p[L_oct]*12+p[L_semi]+p[L_fine]*.01f+bendS*G(G_bend),ag=p[L_age],agF=0,agT=1;if(ag>.001f){u32 h=(v.age*4u+l+1)*2654435761u;h^=h>>15;h*=2246822519u;h^=h>>13;f32 r1=(h&1023)/512.f-1,r2=(h>>10&1023)/512.f-1,r3=(h>>20&1023)/512.f-1,t=v.lt+(h&255);ag*=ag;note+=ag*(.16f*r1+.07f*fsin(t*.23f)+.05f*fsin(t*.61f+r2));agF=ag*(.5f*r2+.2f*fsin(t*.17f+r1));agT=p2(ag*r3*.9f);}f32 hz=cl(440*p2((note-69)/12),14,SR*.45f);
    f32*L=x.out[0],*R=x.out[1];memset(x.out,0,sizeof x.out);static const f32 zero[N]={0};const f32*fm=fmS>=0?v.lv[fmS].out[0]:zero;
    switch(x.eng){case 0:if(classicMore(p))classicX(x,p,hz,fm,fmA);else classic(x,p,hz,fm,fmA);break;case 1:fmEng(x,p,hz,v.vel,fm,fmA);break;case 2:if(waveMore(p))waveX(x,p,hz,fm,fmA,(int)(&v-V)*3+l);else waveEng(x,p,hz,fm,fmA);break;case 3:grainEng(x,p,hz,mov);break;case 4:harmEng(x,p,hz,l,mov);break;case 5:physEng(x,p,hz,v.vel);break;case 7:x.age0=v.age;keysEng(x,p,hz,v.vel,v.first);break;default:voiceEng(x,p,hz);if(newest==&v||!newest)memcpy(vp[l],p,sizeof p);}
    if(rgS>=0){const f32*a=v.lv[rgS].out[0];f32 g=fabsf(rgA);for(int i=0;i<N;i++){f32 m=lp(1,a[i]*1.6f,g);L[i]*=m;R[i]*=m;}}
    // filter
    f32 fe[N],ae[N];x.fil.run(fe,N,rA(p[L_fa]),rD(p[L_fd]*agT),p[L_fs],rD(p[L_fr]*kR));int ft=(int)p[L_ftype];f32 cut=ft?p[L_cut]:20000;if(ft){cut*=p2(p[L_fenv]*fe[N-1]*8+p[L_ftrk]*(note-60)/12+bri*3.5f+agF);}else if(bri<-.02f){ft=2;cut=17000*p2(bri*5+.0f);p[L_res]=0;}x.filV=fe[N-1];
    if(p[L_hpf]>17){f32 g=gOf(p[L_hpf]),q=1/(1+g*(g+1.25f));for(int c=0;c<2;c++){f32*o=x.out[c];Svf s=x.hp[c];for(int i=0;i<N;i++){f32 in=o[i],v3=in-s.b,v1=q*(s.a+g*v3),v2=s.b+g*v1;s.a=2*v1-s.a+TINY;s.b=2*v2-s.b;o[i]=in-1.25f*v1-v2;}x.hp[c]=s;}}
    if(ft>=7){f32 c0=x.fg<0?cut:x.fg;x.fg=cut;cut=cl(cut,8,SR*.45f);c0=cl(c0,8,SR*.45f);if(ft==7)acidLow(x,c0,cut,p[L_res],p[L_fdrv]);else if(ft==10)comb(x,c0,cut,p[L_res],p[L_fdrv]);else growl(x,ft==9,c0,cut,p[L_res],p[L_fdrv]);}
    else if(ft){f32 dr=p[L_fdrv],dg_=1,do_=1;if(dr>.002f){dg_=1+dr*dr*9;do_=1/powf(dg_,.62f);if(ft!=1)for(int c=0;c<2;c++){f32*o=x.out[c],z=x.dz[c];for(int i=0;i<N;i++){f32 m=(z+o[i])*.5f;z=o[i];o[i]=(sat(m*dg_)+sat(o[i]*dg_))*.5f*do_;}x.dz[c]=z;}} f32 g1=ft==1?tanf(PI*cl(cut,8,SR*.46f)/(SR*2)):gOf(cut),g0=x.fg<0?g1:x.fg,dg=(g1-g0)/N;x.fg=g1;f32 res=p[L_res];
      if(ft==1){f32 k=res*res*4.1f*.3f+res*4.1f*.7f,cmp=1+k*.45f;bool dv=dr>.002f;for(int c=0;c<2;c++){f32*o=x.out[c],*z=x.lad[c],g=g0,pv=x.dz[c];for(int i=0;i<N;i++){g+=dg;f32 G1=g/(1+g),G4=G1*G1*G1*G1,nw=o[i],ac=0;for(int h=0;h<2;h++){f32 in=h?nw:(pv+nw)*.5f;if(dv)in=sat(in*dg_)*do_;in*=cmp;f32 S=(((z[0]*G1+z[1])*G1+z[2])*G1+z[3])/(1+g);f32 y=(G4*in+S)/(1+k*G4);f32 u=sat((in-k*y)*.6f)*1.6667f;for(int s=0;s<4;s++){f32 t=(u-z[s])*G1;f32 q=t+z[s];z[s]=q+t+TINY;u=q;}ac+=u;}pv=nw;o[i]=ac*.5f;}x.dz[c]=pv;}}
      else if(ft==6)steepLow(x,g0,g1,res);
      else{f32 k=2-1.96f*powf(res,.7f);for(int c=0;c<2;c++){f32*o=x.out[c];Svf s=x.s1[c];f32 g=g0;for(int i=0;i<N;i++){g+=dg;f32 in=o[i],a1=1/(1+g*(g+k)),v3=in-s.b,v1=a1*(s.a+g*v3),v2=s.b+g*v1;s.a=2*v1-s.a+TINY;s.b=2*v2-s.b;s.a=cl(s.a,-8,8);o[i]=ft==2?v2:ft==3?v1*lp(1,k,.6f)*1.4f:ft==4?in-k*v1-v2:in-k*v1;}x.s1[c]=s;}} }
    x.amp.run(ae,N,rA(p[L_a]*kA),rD(p[L_d]*agT),p[L_s],rD(p[L_r]*kR));x.ampV=ae[N-1];
    f32 g=p[L_level]*lp(1,v.vel*v.vel*1.1f+.02f,p[L_velo]),pn=(p[L_pan]+1)*.5f,gl1=g*cosf(pn*PI/2)*1.1f,gr1=g*sinf(pn*PI/2)*1.1f;if(x.gL<0){x.gL=gl1;x.gR=gr1;}f32 a=x.gL,b=x.gR,da=(gl1-a)/N,db=(gr1-b)/N;x.gL=gl1;x.gR=gr1;f32*bl=busL[l],*br=busR[l];
    for(int i=0;i<N;i++){a+=da;b+=db;f32 yl=L[i]*ae[i],yr=R[i]*ae[i];bl[i]+=yl*a;br[i]+=yr*b;}if(!(fabsf(L[N-1])<1e4f)){x.amp.st=0;x.on=false;memset(bl,0,sizeof(f32)*N);memset(br,0,sizeof(f32)*N);}
    x.fresh=false;if(x.amp.st)alive=true;if(x.ampV>pk)pk=x.ampV;}
  v.pk=pk;if(!alive){v.used=false;v.gate=v.pedal=v.dying=false;if(newest==&v)newest=nullptr;if(v.pend>=0)start(v,v.pend,v.pvel,true);} }

// ---------- effects ----------
constexpr int DL=1<<18,RL=1<<14,CL=1<<12; f32 dlL[DL],dlR[DL],rv[8][RL],ap[4][2048],chL[CL],chR[CL],lkL[256],lkR[256];int dw=0,rw=0,cw=0,lw=0,apw=0;f32 chp=0,php=0,phz[2][6],phf[2]={0,0},crH[2],crP=0,drz[2],drDC[2],dlT=0,dlZ[2],rz[8],rm=0,lenv=1,eqz[4];
f32 fxR(int i){return gs[i];}
// spinning speaker, ensemble, tremble and spring: each is skipped entirely at zero
Line rotH,rotD,ens;Svf rx[2];f32 raH=0,raD=.3f,rvH=.8f,rvD=.7f,rtz[2],rmix=0,enp=0,enq=0,enz[2],trp=0;
void spinner(f32*L,f32*R,f32 amt){ static const f32 HZ[3]={0,.82f,6.7f},DZ[3]={0,.7f,5.7f};int sp=(int)cl(gs[G_rs_spd]+.5f,0,2);f32 tH=HZ[sp],tD=DZ[sp],dt=N/SR;rvH+=(tH-rvH)*(1-expf(-dt/(tH>rvH?.32f:.55f)));rvD+=(tD-rvD)*(1-expf(-dt/(tD>rvD?1.5f:1.1f)));
  f32 g=gOf(800),q=1/(1+g*(g+1.4142f)),iH=rvH/SR,iD=rvD/SR,aH=.00046f*SR,aD=.00022f*SR,b=.0016f*SR,tc=1-expf(-TAU*2200/SR);
  for(int i=0;i<N;i++){f32 x=(L[i]+R[i])*.5f,v3=x-rx[0].b,v1=q*(rx[0].a+g*v3),lo=rx[0].b+g*v1;rx[0].a=2*v1-rx[0].a+TINY;rx[0].b=2*lo-rx[0].b;f32 hi=x-1.4142f*v1-lo;rotH.put(hi);rotD.put(lo);raH+=iH;if(raH>=1)raH-=1;raD+=iD;if(raD>=1)raD-=1;f32 o[2];
    for(int c=0;c<2;c++){f32 k=fsin(raH+.25f+c*.31f),h=rotH.at(b-aH*k),m=fsin(raD+.25f-c*.27f),d=rotD.at(b-aD*m);rtz[c]+=(h-rtz[c])*tc;f32 f=.5f+.5f*k;h=(rtz[c]+(h-rtz[c])*(.35f+.9f*f))*(.5f+.62f*f);o[c]=h*1.15f+d*(.82f+.3f*m);}
    L[i]+=(o[0]-L[i])*amt;R[i]+=(o[1]-R[i])*amt;} }
void ensemble(f32*L,f32*R,f32 amt){ f32 a1=.62f/SR,a2=6.1f/SR,ms=SR*.001f,tc=1-expf(-TAU*8500/SR);for(int i=0;i<N;i++){ens.put((L[i]+R[i])*.5f);enp+=a1;if(enp>=1)enp-=1;enq+=a2;if(enq>=1)enq-=1;f32 t[3];for(int k=0;k<3;k++)t[k]=ens.at(ms*(6.5f+2.1f*fsin(enp+k/3.f)+.3f*fsin(enq+k/3.f)));
    f32 l=t[0]*.85f+t[1]*.6f-t[2]*.12f,r=t[2]*.85f+t[1]*.6f-t[0]*.12f;enz[0]+=(l-enz[0])*tc+TINY;enz[1]+=(r-enz[1])*tc+TINY;L[i]+=(enz[0]-L[i])*amt*.9f;R[i]+=(enz[1]-R[i])*amt*.9f;} }
constexpr int SPN=26,SPM=32;f32 spA[2][SPN][SPM],spB[2][SPN][SPM];Line spD[2];Pole spl[2][3];Pole sph[2];int spi=0;f32 sptail=0;
void spring(f32*L,f32*R,f32 amt){ static const f32 LEN[2]={.0371f,.0457f};const int K=(int)cl(SR/(2*4200),2,SPM-1);const f32 a=.6f;f32 c=1-expf(-TAU*3800/SR),ch=1-expf(-TAU*110/SR),pk=0;
  for(int i=0;i<N;i++){f32 in=(L[i]+R[i])*.5f*amt;spi=(spi+1)&(SPM-1);f32 o[2];for(int s=0;s<2;s++){f32 x=in+spD[s].at(LEN[s]*SR*.5f)*-.74f;x=spl[s][0].lo(x,c);x-=sph[s].lo(x,ch);for(int k=0;k<SPN;k++){f32*X=spA[s][k],*Y=spB[s][k];int j=(spi-K)&(SPM-1);f32 y=a*(x-Y[j])+X[j];X[spi]=x;Y[spi]=y+TINY;x=y;}spD[s].put(x);o[s]=spl[s][1].lo(x,c);}
    f32 l=o[0]*1.1f+o[1]*.5f,r=o[1]*1.1f+o[0]*.5f;L[i]+=l*1.5f;R[i]+=r*1.5f;pk=fmaxf(pk,fabsf(l));}sptail=fmaxf(pk,sptail*.995f); }
void tremble(f32*L,f32*R,f32 amt){ f32 inc=gs[G_tr_rate]/SR,w=gs[G_tr_wid]*.5f,up=1+amt*.35f;for(int i=0;i<N;i++){trp+=inc;if(trp>=1)trp-=1;L[i]*=up*(1-amt*(.5f+.5f*fsin(trp)));R[i]*=up*(1-amt*(.5f+.5f*fsin(trp+w)));} }
f32 dcb[2],rvh=0,pkH=0,rtail=0; void effects(f32*L,f32*R){ f32 kd=TAU*12/SR;for(int c=0;c<2;c++){f32*x=c?R:L;for(int i=0;i<N;i++){dcb[c]+=(x[i]-dcb[c])*kd+TINY;x[i]-=dcb[c];}}
  
  f32 cr=gs[G_crush];if(cr>.004f){f32 st=1/powf(2,lp(0,5.2f,cr)),q=powf(2,lp(14,3.2f,powf(cr,.5f)));for(int i=0;i<N;i++){crP+=st;if(crP>=1){crP-=1;crH[0]=roundf(L[i]*q)/q;crH[1]=roundf(R[i]*q)/q;}L[i]=crH[0];R[i]=crH[1];}}
  f32 dr=gs[G_drive];if(dr>.004f){f32 g=1+dr*dr*40,o=1/powf(g,.55f)*(1+dr*.2f),bi=dr*.15f,b0=sat(bi);for(int c=0;c<2;c++){f32*x=c?R:L,pz=drz[c],dc=drDC[c];for(int i=0;i<N;i++){f32 m=(pz+x[i])*.5f;pz=x[i];f32 y=(sat(m*g+bi)+sat(x[i]*g+bi))*.5f-b0;dc+=(y-dc)*.0006f;x[i]=lp(x[i],(y-dc)*o,fminf(1,dr*6));}drz[c]=pz;drDC[c]=dc;}}
  if(gs[G_tr_amt]>.003f)tremble(L,R,gs[G_tr_amt]);
  f32 ch=gs[G_ch_amt];{f32 inc=gs[G_ch_rate]/SR,ms=SR*.001f;for(int i=0;i<N;i++){chL[cw]=L[i];chR[cw]=R[i];if(ch>.003f){chp+=inc;if(chp>=1)chp-=1;auto rdc=[&](f32*b,f32 d){int k=(int)d;f32 f=d-k;f32 a=b[(cw-k)&(CL-1)],e=b[(cw-k-1)&(CL-1)];return a+(e-a)*f;};f32 w=.9f+2.6f*ch;f32 a=rdc(chL,ms*(9+w*fsin(chp))),b=rdc(chR,ms*(11+w*fsin(chp+.33f))),c=rdc(chL,ms*(14+w*fsin(chp+.66f)))*.5f+rdc(chR,ms*(14+w*fsin(chp+.5f)))*.5f;f32 d=1-ch*.35f,g=ch*.75f;L[i]=L[i]*d+(a+c*.6f)*g*.8f;R[i]=R[i]*d+(b+c*.6f)*g*.8f;}cw=(cw+1)&(CL-1);}}
  if(gs[G_en_amt]>.003f)ensemble(L,R,gs[G_en_amt]);
  f32 ph=gs[G_ph_amt];if(ph>.003f){php+=gs[G_ph_rate]*N/SR;php=wr(php);for(int c=0;c<2;c++){f32 f=300*p2(2.2f+1.9f*fsin(php+c*.2f)),t=tanf(PI*cl(f,20,SR*.4f)/SR),a=(t-1)/(t+1);f32*x=c?R:L;for(int i=0;i<N;i++){f32 y=x[i]+phf[c]*ph*.6f;for(int s=0;s<6;s++){f32 o=a*y+phz[c][s];phz[c][s]=y-a*o+TINY;y=o;}phf[c]=y;x[i]=x[i]*(1-ph*.4f)+y*ph*.6f;}}}
  if(gs[G_rs_amt]>.003f)spinner(L,R,gs[G_rs_amt]);
  f32 em=(G(G_m_echo)-.5f)*2,mx=gs[G_dl_mix];mx=em<0?mx*(1+em):cl(mx+em*.6f,0,1);{f32 d=cl(60/G(G_bpm)*DIVB[(int)G(G_dl_div)]*SR,64,DL-8.f);if(dlT<1)dlT=d;f32 fb=gs[G_dl_fb],c=.06f+.85f*gs[G_dl_tone]*gs[G_dl_tone];for(int i=0;i<N;i++){dlT+=(d-dlT)*.00025f;int k=(int)dlT;f32 f=dlT-k;f32 a=dlL[(dw-k)&(DL-1)],a2=dlL[(dw-k-1)&(DL-1)],b=dlR[(dw-k)&(DL-1)],b2=dlR[(dw-k-1)&(DL-1)];a+=(a2-a)*f;b+=(b2-b)*f;dlZ[0]+=(a-dlZ[0])*c+TINY;dlZ[1]+=(b-dlZ[1])*c+TINY;f32 in=(L[i]+R[i])*.5f*mx;dlL[dw]=sat((in+dlZ[1]*fb)*.5f)*2;dlR[dw]=dlZ[0];dw=(dw+1)&(DL-1);L[i]+=dlZ[0]*.9f;R[i]+=dlZ[1]*.9f*(fb>.05f?1:0);}}
  if(gs[G_sp_amt]>.003f||sptail>1e-5f)spring(L,R,gs[G_sp_amt]>.003f?gs[G_sp_amt]:0);
  f32 sm=(G(G_m_spc)-.5f)*2,rx=gs[G_rv_mix];rx=sm<0?rx*(1+sm):cl(rx+sm*.7f,0,1);if(rx>.002f||rtail>1e-5f){ static const int D[8]={1123,1381,1627,1867,2099,2377,2659,2903},AP[4]={229,173,613,449};f32 sz=gs[G_rv_size],k=SR/48000,sc=(.45f+1.15f*sz)*k;f32 t60=.35f*powf(36,sz);f32 dm=.06f+.8f*gs[G_rv_tone]*gs[G_rv_tone];f32 g[8];for(int j=0;j<8;j++)g[j]=powf(10,-3*D[j]*sc/(t60*SR));rm+=.55f*N/SR;rm=wr(rm);f32 md[2]={fsin(rm)*7*k,fsin(rm+.31f)*7*k};f32 pk=0,rg=rx*rx*.55f+rx*.25f,dry=1-rx*.45f;
    for(int i=0;i<N;i++){f32 x=(L[i]+R[i])*.5f*rg;rvh+=(x-rvh)*(TAU*70/48000);x-=rvh;for(int a=0;a<4;a++){int q=(int)(AP[a]*k);if(q>2040)q=2040;f32 z=ap[a][(apw-q)&2047];f32 y=x+z*-.62f;ap[a][apw]=y+TINY;x=z+y*.62f;}apw=(apw+1)&2047;f32 v[8],s=0;for(int j=0;j<8;j++){f32 d=D[j]*sc+(j<2?md[j]+10:0);int q=(int)d;f32 f=d-q;f32 a=rv[j][(rw-q)&(RL-1)],b=rv[j][(rw-q-1)&(RL-1)];a+=(b-a)*f;rz[j]+=(a-rz[j])*dm+TINY;v[j]=rz[j]*g[j];s+=v[j];}s*=.25f;for(int j=0;j<8;j++)rv[j][rw]=v[j]-s+x*((j&1)?1:-1)*.5f+((j&3)<2?1:-1)*x*.2f;rw=(rw+1)&(RL-1);f32 wl=v[0]+v[2]-v[4]+v[6]*.8f,wr_=v[1]-v[3]+v[5]+v[7]*.8f;L[i]=L[i]*dry+wl*1.5f;R[i]=R[i]*dry+wr_*1.5f;pk=fmaxf(pk,fabsf(wl));}rtail=fmaxf(pk,rtail*.99f);}
  f32 lo=gs[G_eq_lo],hi=gs[G_eq_hi];if(fabsf(lo)>.05f||fabsf(hi)>.05f){f32 gl=powf(10,lo/20)-1,gh=powf(10,hi/20)-1,c1=1-expf(-TAU*180/SR),c2=1-expf(-TAU*3200/SR);for(int c=0;c<2;c++){f32*x=c?R:L;for(int i=0;i<N;i++){eqz[c]+=(x[i]-eqz[c])*c1+TINY;eqz[2+c]+=(x[i]-eqz[2+c])*c2+TINY;x[i]+=eqz[c]*gl+(x[i]-eqz[2+c])*gh;}}}
  f32 vol=gs[G_vol]*gs[G_trim]*1.1f;const int LA=64;f32 rl=1-expf(-1/(SR*.12f));for(int i=0;i<N;i++){f32 a=L[i]*vol,b=R[i]*vol;f32 m=fmaxf(fabsf(a),fabsf(b));if(!(m<100)){a=b=m=0;}pkH=m>pkH?m:pkH-pkH*rl*.5f;f32 want=pkH>.92f?.92f/pkH:1;lenv+=(want-lenv)*(want<lenv?.06f:rl);lkL[lw]=a;lkR[lw]=b;int q=(lw-LA)&255;L[i]=cl(lkL[q]*lenv,-.985f,.985f);R[i]=cl(lkR[q]*lenv,-.985f,.985f);lw=(lw+1)&255;} }
void block(f32*L,f32*R){ for(int i=0;i<NP;i++){f32 d=tgt[i]-nrm[i];if(d!=0){const PI_&q=info(i);if(q.kind==2||fabsf(d)<1e-5f)nrm[i]=tgt[i];else nrm[i]+=d*.12f*48000/SR;real_[i]=toReal(q,nrm[i]);}}
  wheelS+=(wheel-wheelS)*.08f;pressS+=(press-pressS)*.08f;bendS+=(bendV-bendS)*.3f;for(int k=0;k<4;k++){wX[k]=k==3||fancy(k);if(wX[k]){wobG(k,N/SR);continue;}glph[k]+=G(G_l1_rate+k*4)*N/SR;if(glph[k]>=1){glph[k]-=floorf(glph[k]);glr2[k]=glr[k];glr[k]=rb();}}
  arpTick(); idle+=N;for(auto&v:V)if(v.used&&v.gate)idle=0; memset(live,0,sizeof live); memset(busL,0,sizeof busL);memset(busR,0,sizeof busR); for(auto&v:V)if(v.used)renderVoice(v);
  // cables into the shared effects follow the newest note
  for(int i=0;i<NG;i++)gs[i]=real_[i]; for(int k=0;k<4;k++)wR[k]=false; for(auto&c:cab)if(c.src&&c.layer==4&&c.par<NG&&(c.par>=G_crush||isRate(c.par))){for(int q=0;q<4;q++)if(c.par==LB[q]+1)wR[q]=true;f32 s=0;Voice*v=newest;int k=c.src;if(k>=S_K1)s=G(G_mk1+k-S_K1);else if(k==S_W4||(k<=S_W3&&wX[k-1])){int q=k==S_W4?3:k-1;s=(G(LB[q]+3)>.5f&&v?v->wv[q]:gwv[q])*G(G_m_mov)*2;}else if(k<=S_W3){int b=G_l1_sh+(k-1)*4;s=wob((int)G(b),glph[k-1],glr[k-1],glr2[k-1])*G(G_m_mov)*2;}else if(k==S_WHEEL)s=wheelS;else if(k==S_PRESS)s=pressS;else if(v){if(k==S_VEL)s=v->vel;else if(k==S_KEY)s=cl((v->tnote-60)/36,-1,1);else if(k==S_RAND)s=v->rnd1;else if(k==S_AENV)s=v->pk;}live[&c-cab]=c.amt*s;gs[c.par]=toReal(GI[c.par],cl((gs[c.par]==real_[c.par]?nrm[c.par]:nrm[c.par])+c.amt*s,0,1));}
  memset(L,0,sizeof(f32)*N);memset(R,0,sizeof(f32)*N);for(int l=0;l<LAYERS;l++){bool act=Lr(l,L_on)>.5f;if(act&&(int)Lr(l,L_eng)==6)vocoder(l);for(int i=0;i<N;i++){L[i]+=busL[l][i]*.5f;R[i]+=busR[l][i]*.5f;scope[l][(scopeW+i)&2047]=busL[l][i]+busR[l][i];}}scopeW=(scopeW+N)&2047;gT+=N; effects(L,R); }
}
// ---------- the whole outside interface ----------
API void s_hush(){rotH.clear();rotD.clear();ens.clear();rx[0]=rx[1]=Svf();raH=0;raD=.3f;rvH=.8f;rvD=.7f;rtz[0]=rtz[1]=enz[0]=enz[1]=enp=enq=trp=sptail=0;memset(spA,0,sizeof spA);memset(spB,0,sizeof spB);for(int s=0;s<2;s++){spD[s].clear();sph[s].z=0;for(auto&q:spl[s])q.z=0;}memset(dlL,0,sizeof dlL);memset(dlR,0,sizeof dlR);memset(rv,0,sizeof rv);memset(ap,0,sizeof ap);memset(rz,0,sizeof rz);memset(dlZ,0,sizeof dlZ);memset(phz,0,sizeof phz);phf[0]=phf[1]=0;drDC[0]=drDC[1]=0;}
API void s_init(f32 sr){SR=sr;gT=0;seed=0x1234567;s_hush();memset(eqz,0,sizeof eqz);memset(lkL,0,sizeof lkL);memset(lkR,0,sizeof lkR);memset(chL,0,sizeof chL);memset(chR,0,sizeof chR);dcb[0]=dcb[1]=rvh=pkH=rtail=0;lenv=1;dlT=0;wheel=wheelS=press=pressS=bendV=bendS=0;pedal=false;nst=akn=aDown=aPn=0;aOn=false;memset(adn,0,sizeof adn);for(auto&v:voc)v=Voc();for(int i=0;i<NP;i++){tgt[i]=nrm[i]=info(i).def;real_[i]=toReal(info(i),nrm[i]);}for(int l=0;l<LAYERS;l++)for(int c=0;c<COLS;c++)for(int k=0;k<PARTS;k++)pic[l][c][k]=k<24?sqrtf(1.f/(k+1)):0;memset(V,0,sizeof V);for(auto&v:V)v.pend=-1;for(int k=0;k<4;k++){for(int i=0;i<=1024;i++)PATH[k][i]=1-fabsf(i/512.f-1)*2;wX[k]=wR[k]=false;gsm[k]=99;seedZ(glz[k]);}glph[3]=0;idle=1e9f;seed4=0x9e3779b9;glr[3]=rb4();glr2[3]=rb4();makeWaves();makeSources();moreSets();for(int k=0;k<3;k++){glr[k]=rb();glr2[k]=rb();}for(int l=0;l<4;l++)for(int i=0;i<NL;i++)vp[l][i]=real_[NG+l*NL+i];}
API void s_set(int i,f32 x){if(i>=0&&i<NP)tgt[i]=cl(x,0,1);}
API void s_jump(){for(int i=0;i<NP;i++){nrm[i]=tgt[i];real_[i]=toReal(info(i),nrm[i]);}for(int l=0;l<4;l++)for(int i=0;i<NL;i++)vp[l][i]=real_[NG+l*NL+i];}
API void s_cable(int i,int src,int layer,int par,f32 amt){if(i>=0&&i<CABLES)cab[i]={src,layer,par,amt};}
API void s_on(int n,f32 v){if(n<0||n>127)return;if(G(G_ar_on)>.5f)arpOn(n,v);else noteOn(n,v);}
API void s_off(int n){if(n<0||n>127)return;if(G(G_ar_on)>.5f)arpOff(n);else noteOff(n);}
API void s_pedal(int on){pedal=on;if(!on){for(auto&v:V)if(v.used&&v.pedal)rel(v);}}
API void s_bend(f32 x){bendV=x;} API f32*s_path(int k){return PATH[k&3];} API const f32*s_wob(){return wnow;} API void s_wheel(f32 x){wheel=x;} API void s_press(f32 x){press=x;}
API void s_quiet(){for(auto&v:V){v.pend=-1;if(v.used)kill(v);}nst=0;akn=0;aDown=0;aPn=0;memset(adn,0,sizeof adn);pedal=false;}
API f32*s_mic(){return micIn;} API f32*s_outL(){return outL;} API f32*s_outR(){return outR;} API f32*s_pic(int l){return &pic[l][0][0];} API f32*s_rec(){return REC;}
API int s_recmax(){return REC_MAX;} API void s_recset(int n,f32 rate,f32 root){recLen=n>REC_MAX?REC_MAX:n;recRate=rate;recRoot=root;for(int i=0;i<4;i++)REC[recLen+i]=0;}
API const f32*s_live(){return live;} API const f32*s_scope(){return &scope[0][0];} API int s_scopew(){return scopeW;} API int s_voices(){int n=0;for(auto&v:V)n+=v.used;return n;}
API void s_process(int n){for(int i=0;i+N<=n&&i<MAXBLOCK;i+=N){micP=micIn+i;block(outL+i,outR+i);}}
API const f32*s_src(int i){return i<5?SRC[i]:REC;} API int s_srclen(int i){return i<5?SRC_LEN:recLen;}
// your own wave set: 32 shapes of 512 points, handed over by the page
f32 OWNB[32*512]; API f32*s_own(){return OWNB;}
API void s_ownset(){for(int f=0;f<WF;f++){for(int i=0;i<512;i++){WKR[i]=OWNB[f*512+i];WKI[i]=0;}qfft(WKR,WKI,512,-1);f32*a=SPR[OWN][f],*b=SPI[OWN][f];for(int h=1;h<=HM;h++){a[h]=h<240?WKR[h]/512:0;b[h]=h<240?WKI[h]/512:0;}setFrame(OWN,f);}for(auto&v:V)for(auto&x:v.lv)x.wkey[6]=-1;}
// pictures: one shape of a set as 128 points, or the shape the newest note of a layer is playing now
f32 PICB[129]; API f32*s_picb(){return PICB;}
API void s_frame(int set,int f){if(set<0||set>=SETS)return;memset(WKR,0,sizeof(f32)*256);memset(WKI,0,sizeof(f32)*256);for(int h=1;h<100;h++){f32 k=h>60?.5f:1;WKR[h]=SPR[set][f][h]*k;WKI[h]=SPI[set][f][h]*k;WKR[256-h]=WKR[h];WKI[256-h]=-WKI[h];}qfft(WKR,WKI,256,1);for(int i=0;i<128;i++)PICB[i]=WKR[i*2];PICB[128]=PICB[0];}
API f32 s_now(int l){Voice*v=newest;if(!v||!v->lv[l].on||v->lv[l].eng!=2)return -1;LV&x=v->lv[l];if(!x.wn)return x.clock/(WF-1);for(int i=0;i<128;i++)PICB[i]=x.wt[1][i*(x.wn/128)];return x.wpos;}
