// A point moving in time. kind: line | ellipse | throw | wheel. Used on: pre-param, pre-paramcurve, pre-throw.
LW.widget("trace", function(el, lw, args){
  const K = args.lines[0].split(":")[1].trim(), id = "tr" + Math.random().toString(36).slice(2,8), f = (v,d=2) => { const r = +v.toFixed(d); return String(r === 0 ? 0 : r).replace("-", "−"); };
  const C = {line:{r:[-1,9,-1,6],t:[0,4,.25,1],p:t => [2*t,1+t],n:"x = 2t, y = 1 + t"},ellipse:{r:[-5,5,-3,3],t:[0,6.25,.05,1],p:t => [4*Math.cos(t),2*Math.sin(t)],n:"x = 4 cos t, y = 2 sin t"},throw:{r:[-3,64,-3,34],t:[0,4,.05,1],n:"",p:null},wheel:{r:[-1,14,-1,6],t:[0,12.5,.1,2],p:t => [t-Math.sin(t),1-Math.cos(t)],n:"x = t − sin t, y = 1 − cos t"}}[K];
  el.innerHTML = `<div class="wcard"><h3>${{line:"Two rules, one path",ellipse:"Around the ellipse",throw:"Aim and throw",wheel:"A spot on a rolling wheel"}[K]}</h3><svg viewBox="0 0 400 230" role="img"></svg><label for="${id}t">Time t: <b><output></output></b></label><input id="${id}t" type="range" min="${C.t[0]}" max="${C.t[1]}" step="${C.t[2]}" value="${C.t[3]}">${K === "throw" ? `<label for="${id}a">Launch angle: <b><output></output></b></label><input id="${id}a" type="range" min="15" max="75" step="5" value="45">` : ""}<p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = [...el.querySelectorAll("input")], outs = el.querySelectorAll("output"), read = el.querySelector(".read"), [a,b,c,d] = C.r, k = Math.min(376/(b-a), 206/(d-c)), X = x => 12+(x-a)*k, Y = y => 218-(y-c)*k;
  function draw(){
    let t = +sl[0].value, p = C.p, end = C.t[1]; const A = K === "throw" ? +sl[1].value*Math.PI/180 : 0, V = 24.5;
    if (K === "throw") { p = t => [V*Math.cos(A)*t, V*Math.sin(A)*t-4.9*t*t]; end = V*Math.sin(A)/4.9; outs[1].textContent = sl[1].value+"°"; sl[0].max = (Math.ceil(end*20)/20).toFixed(2); t = Math.min(+sl[0].value,end); }
    const [x,y] = p(t); let g = "", w = ""; for (let i=0;i<=200;i++) { const q = p(end*i/200), s = X(q[0]).toFixed(1)+" "+Y(q[1]).toFixed(1); g += (i ? "L" : "M")+s; const q2 = p(t*i/200); w += (i ? "L" : "M")+X(q2[0]).toFixed(1)+" "+Y(q2[1]).toFixed(1); }
    let h = `<path class="ax" fill="none" d="M${X(a)} ${Y(0)}H${X(b)}M${X(0)} ${Y(c)}V${Y(d)}"/>`;
    const s = K === "throw" ? 20 : 2; for (let i=s;i<=b;i+=s) h += `<text class="mt" x="${X(i)}" y="${Y(0)+16}" text-anchor="middle">${i}</text>`; for (let i=K === "throw" ? 10 : s;i<=d-.5;i+=K === "throw" ? 10 : s) h += `<text class="mt" x="${X(0)-5}" y="${Y(i)+4}" text-anchor="end">${i}</text>`;
    if (K === "wheel") h += `<circle cx="${X(t)}" cy="${Y(1)}" r="${k}" style="fill:none;stroke:var(--muted)"/><path style="stroke:var(--muted)" d="M${X(t)} ${Y(1)}L${X(x)} ${Y(y)}"/>`;
    h += `<path d="${g}" style="fill:none;stroke:var(--muted);opacity:.4"/><path class="cv" d="${w}"/><path style="fill:none;stroke:var(--warn);stroke-dasharray:3 4" d="M${X(x)} ${Y(0)}V${Y(y)}H${X(0)}"/><circle class="ptw" cx="${X(x)}" cy="${Y(y)}" r="5.5"/>`;
    svg.innerHTML = h; outs[0].textContent = f(t); read.innerHTML = K === "throw" ? `x = <b>${f(x,1)} m</b>, y = <b>${f(y,1)} m</b>. ${t >= end ? "It has landed." : `It lands after ${f(end,1)} s, ${f(p(end)[0],1)} m away.`}` : `${C.n}. At t = ${f(t)}, the point is <b>(${f(x)}, ${f(y)})</b>.`;
    svg.setAttribute("aria-label", "The path of a moving point. " + read.textContent);
  }
  sl.forEach(s => s.addEventListener("input", draw)); draw();
});
