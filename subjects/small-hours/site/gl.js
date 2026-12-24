// Drawing helper: compiles one full-screen picture (a fragment shader) and sets its numbers.
const GLH = (() => {
  let gl, vao;
  const VS = `#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`;
  // Shared by every place. R canvas size, O shift, T seconds, K how settled the place is (0 to 1), B wavy top edge.
  const HEAD = `#version 300 es
precision highp float;precision highp int;
uniform vec2 R;uniform float O,T,K,D;uniform vec4 B;out vec4 o;
float h2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);} // also right when a is the larger edge
float sq(float x){return x*x;}float pw(float x,float e){return x<=0.?0.:pow(x,e);} // plain pow of a negative number is black dots on some phones
float stars(vec2 p,float sc,float dens,float px){vec2 q=p*sc,i=floor(q),f=fract(q)-.5;float h=h2(i+3.7);if(h>dens)return 0.;
 vec2 j=vec2(h2(i+11.1),h2(i+27.9))-.5;float d=length(f-j*.6)/sc,m=h2(i+51.3);
 return exp(-d*d/(px*px*(.5+1.6*m*m)))*(.35+.65*m)*ss(dens,dens*.6,h)*(.75+.25*sin(T*(.4+m*.7)+h*600.));}
`;
  const TAIL = `
void main(){vec2 f=gl_FragCoord.xy;if(B.y>0.&&f.y>B.x+B.y*(sin(f.x/R.x*5.+B.z)*.6+sin(f.x/R.x*11.-B.z*1.7)*.25))discard;
f.y+=O;vec3 c=scene(f);c+=(h2(f*1.37)-.5)*.012;o=vec4(max(c,0.)*B.w,1.);}`;
  const init = cv => { gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return null; vao = gl.createVertexArray(); gl.bindVertexArray(vao); return gl; };
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
  const prog = body => {
    const p = gl.createProgram(), a = sh(gl.VERTEX_SHADER, VS), b = sh(gl.FRAGMENT_SHADER, HEAD + body + TAIL), L = {};
    gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p);
    let checked = false;
    const loc = n => n in L ? L[n] : (L[n] = gl.getUniformLocation(p, n));
    return {
      use() { if (!checked) { checked = true; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error('picture failed: ' + gl.getShaderInfoLog(b) + gl.getProgramInfoLog(p)); } gl.useProgram(p); },
      set(n, ...v) { gl['uniform' + v.length + 'f'](loc(n), ...v); },
      int(n, v) { gl.uniform1i(loc(n), v); },
      arr(n, k, a) { gl['uniform' + k + 'fv'](loc(n), a); },
      draw() { gl.drawArrays(gl.TRIANGLES, 0, 3); }
    };
  };
  return { init, prog, get gl() { return gl; } };
})();
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, sstep = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const ease = (v, to, dt, tau) => v + (to - v) * (1 - Math.exp(-dt / tau)); // moves v towards a target, never in a jump
const Places = {};
