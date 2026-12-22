// Polar coordinates. mode: point | curve. kind (for curve): circle | rose | heart | spiral. Used on: pre-polar, pre-polgraph, pre-rose.
LW.widget("polar", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const id = "po" + Math.random().toString(36).slice(2,8), f = (v,d=2) => { const r = +v.toFixed(d); return String(r === 0 ? 0 : r).replace("-", "−"); }, K = o.kind, pt = o.mode === "point";
  const S = pt ? [["Distance r",-4,4,.5,3],["Direction θ",0,360,15,45]] : [["Angle turned so far",0,K === "spiral" ? 720 : 360,5,K === "spiral" ? 400 : 120]].concat(K === "rose" ? [["Number inside, n",1,6,1,3]] : K === "heart" ? [["Number a",0,4,.5,2]] : []);
  el.innerHTML = `<div class="wcard"><h3>${pt ? "Turn, then walk" : "Draw the curve"}</h3><svg viewBox="0 0 400 280" role="img"></svg>${S.map((s,i) => `<label for="${id}${i}">${s[0]}: <b><output></output></b></label><input id="${id}${i}" type="range" min="${s[1]}" max="${s[2]}" step="${s[3]}" value="${s[4]}">`).join("")}<p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = [...el.querySelectorAll("input")], outs = el.querySelectorAll("output"), read = el.querySelector(".read"), cx = 200, cy = 140, k = K === "heart" ? 20 : 31;
  const R = (t,n) => K === "circle" ? 4*Math.cos(t) : K === "rose" ? 4*Math.sin(n*t) : K === "heart" ? 2+n*Math.cos(t) : t/3;
  function draw(){
    const v = sl.map(s => +s.value), n = v[1], d = pt ? v[1] : v[0], t = d*Math.PI/180, r = pt ? v[0] : R(t,n), P = (r,t) => [cx+k*r*Math.cos(t), cy-k*r*Math.sin(t)], [px,py] = P(r,t);
    let h = ""; for (let i=1;i<=(K === "heart" ? 6 : 4);i++) h += `<circle cx="${cx}" cy="${cy}" r="${i*k}" style="fill:none;stroke:var(--line2)"/>`;
    for (let a=0;a<180;a+=30) { const q = P(K === "heart" ? 6.4 : 4.3, a*Math.PI/180); h += `<path d="M${q[0]} ${q[1]}L${2*cx-q[0]} ${2*cy-q[1]}" style="stroke:var(--line2)"/>`; }
    h += `<path class="ax" d="M${cx} ${cy}H${cx+k*(K === "heart" ? 6.4 : 4.3)}"/>`;
    if (!pt) { let c = "", g = ""; const end = K === "spiral" ? 720 : 360; for (let a=0;a<=end;a+=2) { const q = P(R(a*Math.PI/180,n), a*Math.PI/180), s = (a ? "L" : "M")+q[0].toFixed(1)+" "+q[1].toFixed(1); g += s; if (a <= d) c += s; } h += `<path d="${g}" style="fill:none;stroke:var(--muted);opacity:.35"/><path class="cv" d="${c}"/>`; }
    const q = P(pt ? 4.2 : 1.1, t); h += `<path style="fill:none;stroke:var(--muted);stroke-dasharray:4 4" d="M${cx} ${cy}L${q[0]} ${q[1]}"/><path class="sec" d="M${cx} ${cy}L${px} ${py}" style="stroke-width:3"/><circle class="ptw" cx="${px}" cy="${py}" r="5.5"/>`;
    svg.innerHTML = h; if (pt) { outs[0].textContent = f(v[0]); outs[1].textContent = d+"°"; } else { outs[0].textContent = d+"°"; if (outs[1]) outs[1].textContent = f(n); }
    read.innerHTML = pt ? `(r, θ) = (${f(r)}, ${d}°) is the point (x, y) = <b>(${f(r*Math.cos(t))}, ${f(r*Math.sin(t))})</b>.${r < 0 ? " A negative r walks backwards." : ""}` : `At ${d}°, r = <b>${f(r)}</b>.${r < -.001 ? " It is negative, so the point is drawn on the opposite side." : ""}${K === "rose" ? ` n = ${n} gives <b>${n % 2 ? n : 2*n}</b> petal${n === 1 ? "" : "s"}.` : ""}`;
    svg.setAttribute("aria-label", "Polar grid. " + read.textContent);
  }
  sl.forEach(s => s.addEventListener("input", draw)); draw();
});
