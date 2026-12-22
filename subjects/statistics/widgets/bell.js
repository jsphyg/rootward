// Bell curves. mode: params | rule | area | tail | inverse | t | power. Lines: mode | mean | sd | unit | start. Used on: stat-normal, stat-rule68, stat-normarea, stat-invnorm, stat-pvalue, stat-tdist, stat-power, stat-density.
LW.widget("bell", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const M = o.mode, mu = +(o.mean||0), sg = +(o.sd||1), u = o.unit ? " " + o.unit : "", st = (o.start||"").split(",").map(Number), id = "bl" + Math.random().toString(36).slice(2,8), f = (v,d=2) => String(+v.toFixed(d)).replace("-", "−");
  const pdf = z => Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
  const cdf = z => { if (z < -8) return 0; if (z > 8) return 1; let s = z, t = z; for (let i=3;i<240;i+=2) { t *= z*z/i; s += t; } return .5+s*pdf(z); };
  const inv = p => { let a = -8, b = 8; for (let i=0;i<60;i++) { const m = (a+b)/2; cdf(m) < p ? a = m : b = m; } return (a+b)/2; };
  const lg = x => { const c = [76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.001208650973866179,-.000005395239384953]; let y = x, s = 1.000000000190015; const t = x+5.5-(x+.5)*Math.log(x+5.5); c.forEach(v => s += v/++y); return -t+Math.log(2.5066282746310005*s/x); };
  const tp = (v,k) => Math.exp(lg((k+1)/2)-lg(k/2))/Math.sqrt(k*Math.PI)*(1+v*v/k)**(-(k+1)/2);
  const S = {params:[["Mean",-3,3,.5,0],["Standard deviation",.5,2.5,.1,1]], rule:[["Standard deviations each side",1,3,1,1]], area:[["Value",mu-3.5*sg,mu+3.5*sg,sg/10,st[0]]], tail:[["z",0,4,.05,st[0]]], inverse:[["Share below",1,99,1,st[0]]], t:[["Degrees of freedom",1,40,1,3]], power:[["Real effect, in standard errors",0,5,.1,2]]}[M];
  el.innerHTML = `<div class="wcard"><h3>${{params:"Move and stretch the bell",rule:"How much is inside?",area:"Area below a value",tail:"Both tails",inverse:"From share to value",t:"t against the bell curve",power:"No effect, and a real effect"}[M]}</h3><svg viewBox="0 0 400 210" role="img"></svg>${S.map((s,i) => `<label for="${id}${i}">${s[0]}: <b><output></output></b></label><input id="${id}${i}" type="range" min="${s[1]}" max="${s[2]}" step="${s[3]}" value="${s[4]}">`).join("")}<p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelectorAll("input"), outs = el.querySelectorAll("output"), read = el.querySelector(".read");
  const span = M === "params" ? [-7,7] : M === "power" ? [-4,8] : [-4,4], X = z => 12+(z-span[0])/(span[1]-span[0])*376;
  const line = (g,H) => { let d = ""; for (let i=0;i<=160;i++) { const z = span[0]+(span[1]-span[0])*i/160; d += (d?"L":"M")+X(z).toFixed(1)+" "+(180-g(z)*H).toFixed(1); } return d; };
  const area = (g,H,a,b,c) => { a = Math.max(a,span[0]); b = Math.min(b,span[1]); if (b <= a) return ""; let d = `M${X(a)} 180`; for (let i=0;i<=80;i++) { const z = a+(b-a)*i/80; d += `L${X(z).toFixed(1)} ${(180-g(z)*H).toFixed(1)}`; } return `<path d="${d}L${X(b)} 180z" style="fill:var(${c});fill-opacity:.4"/>`; };
  function draw(){
    const v = [...sl].map(s => +s.value); let h = "", r = "", ticks = [-3,-2,-1,0,1,2,3], lab = z => f(mu+z*sg); const H = 400;
    outs.forEach((q,i) => q.textContent = f(v[i]) + (M === "area" ? u : M === "inverse" ? "%" : ""));
    if (M === "params") { const g = z => pdf((z-v[0])/v[1])/v[1]; h = `<path class="tan" d="${line(pdf,190)}"/><path class="cv" d="${line(g,190)}"/>`; ticks = [-6,-4,-2,0,2,4,6]; lab = f; r = `The peak sits at <b>${f(v[0])}</b>. ${v[1] === 1 ? "The width matches the dashed curve." : v[1] > 1 ? "The bell is wider and lower, so the area stays 1." : "The bell is narrower and taller, so the area stays 1."}`; }
    if (M === "rule") { h = area(pdf,H,-v[0],v[0],"--accent"); r = `From ${f(mu-v[0]*sg)} to ${f(mu+v[0]*sg)}${u}: about <b>${["68","95","99.7"][v[0]-1]}%</b> of the values.`; }
    if (M === "area") { const z = (v[0]-mu)/sg, p = cdf(z); h = area(pdf,H,-9,z,"--accent"); const pc = q => q < .0005 ? "less than 0.1%" : q > .9995 ? "more than 99.9%" : f(100*q,1)+"%"; r = `z = <b>${f(z)}</b>. Below: <b>${pc(p)}</b>. Above: <b>${pc(1-p)}</b>.`; }
    if (M === "tail") { h = area(pdf,H,-9,-v[0],"--warn")+area(pdf,H,v[0],9,"--warn"); r = `If nothing is going on, a result at least this far out happens <b>${200*(1-cdf(v[0])) < .1 ? "less than 0.1" : f(200*(1-cdf(v[0])),1)}%</b> of the time.`; }
    if (M === "inverse") { const z = inv(v[0]/100); h = area(pdf,H,-9,z,"--accent"); r = `z = <b>${f(z)}</b>, so the value is ${f(mu)} ${z<0?"−":"+"} ${f(Math.abs(z))} × ${f(sg)} = <b>${f(mu+z*sg,1)}${u}</b>.`; }
    if (M === "t") { h = `<path class="tan" d="${line(pdf,H)}"/><path class="cv" d="${line(z => tp(z,v[0]),H)}"/>`; let a = 0, b = 400; for (let i=0;i<50;i++) { const m = (a+b)/2; let s = 0; for (let j=0;j<800;j++) { const w = m*(j+.5)/800; s += tp(w,v[0]); } 2*s*m/800 < .95 ? a = m : b = m; } r = `The middle 95% runs from −${f(a)} to <b>${f(a)}</b>. For the dashed bell curve it is 1.96.`; }
    if (M === "power") { const g = z => pdf(z-v[0]), p = 1-cdf(1.96-v[0])+cdf(-1.96-v[0]); h = area(g,H,1.96,9,"--good")+area(pdf,H,1.96,9,"--warn")+area(pdf,H,-9,-1.96,"--warn")+`<path class="tan" d="${line(pdf,H)}"/><path class="cv" d="${line(g,H)}"/><path class="ax" fill="none" d="M${X(1.96)} 14V180"/>`; ticks = [-2,0,2,4,6]; r = `The test catches this effect <b>${f(100*p,0)}%</b> of the time.`; }
    if (!["params","t","power"].includes(M)) h += `<path class="cv" d="${line(pdf,H)}"/>`;
    svg.innerHTML = h + '<path class="ax" fill="none" d="M10 180H390"/>' + ticks.map(z => `<text class="mt" x="${X(z)}" y="197" text-anchor="middle">${lab(z)}</text>`).join("");
    read.innerHTML = r; svg.setAttribute("aria-label", "Bell curve. " + read.textContent);
  }
  sl.forEach(s => s.addEventListener("input", draw)); draw();
});
