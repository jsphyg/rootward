// A right triangle the reader can tilt and resize. mode: ratios (all three ratios) | similar (one ratio, two sizes) | sight (looking up at a height, distance fixed by dist). Used on: pre-similar, pre-ratios, pre-elevation.
LW.widget("righttri", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const M = o.mode, id = "rt" + Math.random().toString(36).slice(2,8), f = (v,d=2) => String(+v.toFixed(d)), sight = M === "sight", D = +(o.dist || 40);
  el.innerHTML = `<div class="wcard"><h3>${sight ? "Look up at the top" : "Tilt it, then resize it"}</h3><svg viewBox="0 0 400 230" role="img"></svg><label for="${id}a">Angle: <b><output></output></b></label><input id="${id}a" type="range" min="${sight ? 5 : 10}" max="${sight ? 60 : 75}" step="1" value="${sight ? 35 : 30}">${sight ? "" : `<label for="${id}b">Longest side: <b><output></output></b></label><input id="${id}b" type="range" min="2" max="10" step="0.5" value="6">`}<p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = [...el.querySelectorAll("input")], outs = el.querySelectorAll("output"), read = el.querySelector(".read");
  function draw(){
    const a = +sl[0].value, t = a*Math.PI/180, L = sight ? D/Math.cos(t) : +sl[1].value, adj = L*Math.cos(t), opp = L*Math.sin(t), k = sight ? 200/Math.max(D*1.45, D*1.75) : 20.5, x0 = 60, y0 = 208, k2 = sight ? 2.7*40/D : k, x1 = x0+adj*k2, y1 = y0-opp*k2;
    outs[0].textContent = a+"°"; if (!sight) outs[1].textContent = f(L);
    const n = [Math.sin(t)*14, Math.cos(t)*14], q = 9;
    svg.innerHTML = `<path d="M${x0} ${y0}L${x1} ${y0}L${x1} ${y1}z" style="fill:var(--accent);fill-opacity:.1"/><path class="ln" d="M${x0} ${y0}L${x1} ${y1}"/><path class="sec" d="M${x0} ${y0}H${x1}" style="stroke-width:3.5"/><path d="M${x1} ${y0}V${y1}" style="fill:none;stroke:var(--good);stroke-width:3.5"/><path class="ax" fill="none" d="M${x1-q} ${y0}v${-q}h${q}M${x0+30} ${y0}A30 30 0 0 0 ${x0+30*Math.cos(t)} ${y0-30*Math.sin(t)}"/><text x="${x0+44*Math.cos(t/2)}" y="${y0-44*Math.sin(t/2)+5}">${a}°</text>
      <text x="${(x0+x1)/2}" y="${y0+17}" text-anchor="middle">${sight ? "distance "+D+" m" : "adjacent "+f(adj)}</text><text x="${x1+8}" y="${(y0+y1)/2+4}">${sight ? "height "+f(opp,1)+" m" : "opposite "+f(opp)}</text>${sight ? "" : `<text x="${(x0+x1)/2-n[0]}" y="${(y0+y1)/2-n[1]+3}" text-anchor="end">hypotenuse ${f(L)}</text>`}`;
    read.innerHTML = sight ? `height = ${D} × tan ${a}° = ${D} × ${f(Math.tan(t),3)} = <b>${f(opp,1)} m</b>` : M === "similar" ? `opposite ÷ hypotenuse = ${f(opp)} ÷ ${f(L)} = <b>${f(Math.sin(t))}</b>` : `sin = <b>${f(Math.sin(t))}</b>, cos = <b>${f(Math.cos(t))}</b>, tan = <b>${f(Math.tan(t))}</b>`;
    svg.setAttribute("aria-label", `Right triangle with an angle of ${a} degrees. ` + read.textContent);
  }
  sl.forEach(s => s.addEventListener("input", draw)); draw();
});
