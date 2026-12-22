// A slice of a circle. mode: arc | area. Used on: pre-arc, pre-sector.
LW.widget("slice", function(el, lw, args){
  const M = args.lines[0].split(":")[1].trim(), id = "sl" + Math.random().toString(36).slice(2,8), f = v => String(+v.toFixed(2));
  el.innerHTML = `<div class="wcard"><h3>${M === "arc" ? "How long is the crust?" : "How big is the slice?"}</h3><svg viewBox="0 0 400 230" role="img"></svg><label for="${id}a">Radius: <b><output></output></b></label><input id="${id}a" type="range" min="1" max="5" step="0.5" value="3"><label for="${id}b">Angle: <b><output></output></b></label><input id="${id}b" type="range" min="0.25" max="6.25" step="0.25" value="1"><p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = [...el.querySelectorAll("input")], outs = el.querySelectorAll("output"), read = el.querySelector(".read");
  function draw(){
    const r = +sl[0].value, a = +sl[1].value, R = r*20.5, cx = 200, cy = 115, x = cx+R*Math.cos(a), y = cy-R*Math.sin(a), d = `A${R} ${R} 0 ${a > Math.PI ? 1 : 0} 0 ${x} ${y}`;
    outs[0].textContent = f(r); outs[1].textContent = f(a)+" radians";
    svg.innerHTML = `<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:none;stroke:var(--muted);opacity:.6"/><path d="M${cx} ${cy}H${cx+R}${d}z" style="fill:var(--accent);fill-opacity:${M === "area" ? .4 : .1}"/><path class="ln" d="M${x} ${y}L${cx} ${cy}H${cx+R}"/><path class="sec" d="M${cx+R} ${cy}${d}" style="stroke-width:${M === "arc" ? 5 : 2}"/><text x="${cx+R/2}" y="${cy+16}" text-anchor="middle">${f(r)}</text>`;
    read.innerHTML = M === "arc" ? `arc = radius × angle = ${f(r)} × ${f(a)} = <b>${f(r*a)}</b>` : `area = ½ × radius² × angle = ½ × ${f(r*r)} × ${f(a)} = <b>${f(r*r*a/2)}</b>`;
    svg.setAttribute("aria-label", "A slice of a circle. " + read.textContent);
  }
  sl.forEach(s => s.addEventListener("input", draw)); draw();
});
