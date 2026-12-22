// Triangles without a right angle. mode: area | cos (two sides and the angle between) | ssa (two sides and an angle not between them). Used on: pre-triarea, pre-lawcos, pre-ambiguous.
LW.widget("anytri", function(el, lw, args){
  const M = args.lines[0].split(":")[1].trim(), id = "at" + Math.random().toString(36).slice(2,8), f = (v,d=2) => String(+v.toFixed(d)).replace("-", "−"), ssa = M === "ssa";
  el.innerHTML = `<div class="wcard"><h3>${{area:"Open and close the angle",cos:"The side across from the angle",ssa:"Swing the free side"}[M]}</h3><svg viewBox="0 0 400 230" role="img"></svg><label for="${id}">${ssa ? "Length of the swinging side a" : "Angle C"}: <b><output></output></b></label><input id="${id}" type="range" min="${ssa ? 3 : 10}" max="${ssa ? 12 : 170}" step="${ssa ? .5 : 5}" value="${ssa ? 7 : 60}"><p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelector("input"), out = el.querySelector("output"), read = el.querySelector(".read");
  function draw(){
    const v = +sl.value; let h = "", r = "";
    if (!ssa) {
      const a = 8, b = 6, t = v*Math.PI/180, k = 21, x0 = 150, y0 = 200, Bx = x0+a*k, Ax = x0+b*k*Math.cos(t), Ay = y0-b*k*Math.sin(t), c = Math.sqrt(a*a+b*b-2*a*b*Math.cos(t));
      h = `<path d="M${x0} ${y0}H${Bx}L${Ax} ${Ay}z" style="fill:var(--accent);fill-opacity:${M === "area" ? .35 : .1}"/><path class="ln" d="M${Bx} ${y0}H${x0}L${Ax} ${Ay}"/><path class="sec" d="M${Ax} ${Ay}L${Bx} ${y0}" style="stroke-width:${M === "cos" ? 4 : 2}"/><path class="ax" fill="none" d="M${x0+24} ${y0}A24 24 0 0 0 ${x0+24*Math.cos(t)} ${y0-24*Math.sin(t)}"/><text x="${(x0+Bx)/2}" y="${y0+17}" text-anchor="middle">8</text><text x="${(x0+Ax)/2-12}" y="${(y0+Ay)/2+(v > 90 ? 16 : 0)}" text-anchor="end">6</text>`;
      if (M === "area") { h += `<path class="tan" d="M${Ax} ${Ay}V${y0}"/>`; r = `height = 6 × sin ${v}° = ${f(6*Math.sin(t))}, so area = ½ × 8 × ${f(6*Math.sin(t))} = <b>${f(24*Math.sin(t))}</b>`; }
      else { h += `<text x="${(Ax+Bx)/2+8}" y="${(Ay+y0)/2-6}">c</text>`; r = `c² = 64 + 36 − 96 × (${f(Math.cos(t),3)}) = ${f(c*c)}, so c = <b>${f(c)}</b>`; }
      out.textContent = v+"°";
    } else {
      const A = 40*Math.PI/180, b = 9, k = 19, x0 = 40, y0 = 190, Cx = x0+b*k*Math.cos(A), Cy = y0-b*k*Math.sin(A), H = b*Math.sin(A), d2 = v*v-H*H;
      h = `<path class="ax" fill="none" d="M${x0} ${y0}H394"/><path class="ln" d="M${x0} ${y0}L${Cx} ${Cy}"/><circle cx="${Cx}" cy="${Cy}" r="${v*k}" style="fill:none;stroke:var(--muted);stroke-dasharray:4 5;opacity:.6"/><path class="tan" d="M${Cx} ${Cy}V${y0}"/><path class="ax" fill="none" d="M${x0+30} ${y0}A30 30 0 0 0 ${x0+30*Math.cos(A)} ${y0-30*Math.sin(A)}"/><text x="${x0+36}" y="${y0-9}">40°</text><text x="${(x0+Cx)/2-6}" y="${(y0+Cy)/2-6}" text-anchor="end">b = 9</text><text x="${Cx+4}" y="${y0-24}">${f(H)}</text>`;
      let n = 0; if (d2 >= 0) [-1,1].forEach(s => { const x = Cx+s*Math.sqrt(d2)*k; if (x > x0+1) { n++; h += `<path class="sec" d="M${Cx} ${Cy}L${x} ${y0}" style="stroke-width:3.2"/><circle class="ptw" cx="${x}" cy="${y0}" r="5"/>`; } });
      r = n === 0 ? `<b>No triangle.</b> The side is shorter than the height, ${f(H)}, so it never reaches the ground.` : n === 2 ? "<b>Two triangles.</b> The side reaches the ground in two places." : "<b>One triangle.</b> The other place would be behind the 40° corner.";
      out.textContent = f(v);
    }
    svg.innerHTML = h; read.innerHTML = r; svg.setAttribute("aria-label", "A triangle. " + read.textContent);
  }
  sl.addEventListener("input", draw); draw();
});
