// Arrows on a grid. mode: parts (length and angle into across and up) | add (tip to tail) | dot (angle between) | shadow (projection). Used on: pre-component, pre-vecadd, pre-dot, pre-project.
LW.widget("vec", function(el, lw, args){
  const M = args.lines[0].split(":")[1].trim(), id = "ve" + Math.random().toString(36).slice(2,8), f = (v,d=2) => { const r = +v.toFixed(d); return String(r === 0 ? 0 : r).replace("-", "−"); };
  const S = {parts:[["Length",1,5,.5,4],["Direction",0,360,15,30]],add:[["Second arrow, across",-5,4,1,2],["Second arrow, up",-3,3,1,3]],dot:[["Direction of b",0,180,15,45]],shadow:[["Direction of the pull",0,180,15,45]]}[M];
  el.innerHTML = `<div class="wcard"><h3>${{parts:"Across and up",add:"Tip to tail",dot:"Same way, sideways, or against?",shadow:"The shadow of an arrow"}[M]}</h3><svg viewBox="0 0 400 240" role="img"></svg>${S.map((s,i) => `<label for="${id}${i}">${s[0]}: <b><output></output></b></label><input id="${id}${i}" type="range" min="${s[1]}" max="${s[2]}" step="${s[3]}" value="${s[4]}">`).join("")}<p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = [...el.querySelectorAll("input")], outs = el.querySelectorAll("output"), read = el.querySelector(".read"), k = M === "add" ? 24 : 21, cx = M === "add" ? 170 : 200, cy = M === "add" ? 140 : M === "parts" ? 120 : 190, X = x => cx+x*k, Y = y => cy-y*k;
  const arrow = (a,b,c,d,col,w=3) => { const x = X(c), y = Y(d), t = Math.atan2(Y(b)-y, x-X(a)), L = Math.hypot(x-X(a), y-Y(b)); if (L < 1) return ""; const p = s => `${x-10*Math.cos(t+s*.42)} ${y+10*Math.sin(t+s*.42)}`; return `<path d="M${X(a)} ${Y(b)}L${x} ${y}" style="fill:none;stroke:${col};stroke-width:${w}"/><path d="M${x} ${y}L${p(1)}L${p(-1)}z" style="fill:${col}"/>`; };
  function draw(){
    const v = sl.map(s => +s.value), A = "var(--accent)", W = "var(--warn)", G = "var(--good)"; let h = "", r = "";
    for (let i=-9;i<=9;i++) h += `<path d="M${X(i)} 0V240M0 ${Y(i)}H400" style="stroke:var(--line);stroke-width:1"/>`;
    h += `<path class="ax" fill="none" d="M0 ${cy}H400M${cx} 0V240"/>`;
    const deg = [1,0].map(i => M === "parts" ? v[1] : v[0])[0], t = deg*Math.PI/180;
    if (M === "parts") { const x = v[0]*Math.cos(t), y = v[0]*Math.sin(t); h += arrow(0,0,x,0,W,3)+arrow(x,0,x,y,G,3)+arrow(0,0,x,y,A,3.4); outs[0].textContent = f(v[0]); outs[1].textContent = v[1]+"°"; r = `across = ${f(v[0])} cos ${v[1]}° = <b>${f(x)}</b>, up = ${f(v[0])} sin ${v[1]}° = <b>${f(y)}</b>`; }
    if (M === "add") { h += arrow(0,0,3,1,A)+arrow(3,1,3+v[0],1+v[1],W)+arrow(0,0,3+v[0],1+v[1],G,3.4); outs.forEach((q,i) => q.textContent = f(v[i])); r = `⟨3, 1⟩ + ⟨${f(v[0])}, ${f(v[1])}⟩ = <b>⟨${f(3+v[0])}, ${f(1+v[1])}⟩</b> (green)`; }
    if (M === "dot") { const x = 4*Math.cos(t), y = 4*Math.sin(t), d = 20*Math.cos(t); h += arrow(0,0,5,0,A)+arrow(0,0,x,y,W)+`<text x="${X(5)-4}" y="${cy+18}">a</text><text x="${X(x)+8}" y="${Y(y)-4}">b</text>`; outs[0].textContent = v[0]+"°"; r = `a · b = 5 × 4 × cos ${v[0]}° = <b>${f(d)}</b>. ${Math.abs(d) < .001 ? "At a right angle, it is zero." : d > 0 ? "They point partly the same way." : "They point partly against each other."}`; }
    if (M === "shadow") { const x = 6*Math.cos(t), y = 6*Math.sin(t); h += `<path style="fill:none;stroke:var(--muted);stroke-dasharray:4 4" d="M${X(x)} ${Y(y)}V${cy}"/>`+arrow(0,0,x,y,A)+arrow(0,0,x,0,W,5); outs[0].textContent = v[0]+"°"; r = `The pull is 6 long. Its shadow on the ground is 6 cos ${v[0]}° = <b>${f(x)}</b>.`; }
    svg.innerHTML = h; read.innerHTML = r; svg.setAttribute("aria-label", "Arrows on a grid. " + read.textContent);
  }
  sl.forEach(s => s.addEventListener("input", draw)); draw();
});
