// A point goes around the unit circle and its height (or its across distance) draws a wave. mode: sin | cos. Used on: pre-sinewave, pre-coswave.
LW.widget("unroll", function(el, lw, args){
  const M = (args.lines[0] || "mode: sin").split(":")[1].trim(), id = "un" + Math.random().toString(36).slice(2,8), g = M === "sin" ? Math.sin : Math.cos;
  el.innerHTML = `<div class="wcard"><h3>From the circle to the wave</h3><svg viewBox="0 0 400 190" role="img"></svg><label for="${id}">Angle walked: <b><output></output></b></label><input id="${id}" type="range" min="0" max="720" step="5" value="60"><p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelector("input"), out = el.querySelector("output"), read = el.querySelector(".read"), cx = 62, cy = 90, R = 50, x0 = 138, X = d => x0+d/720*252, f = v => { const r = +v.toFixed(2); return String(r === 0 ? 0 : r).replace("-", "−"); };
  function draw(){
    const d = +sl.value, t = d*Math.PI/180, c = Math.cos(t), s = Math.sin(t), v = g(t), px = cx+R*c, py = cy-R*s; let w = "", all = "";
    for (let a=0;a<=720;a+=5) { const p = (a ? "L" : "M")+X(a).toFixed(1)+" "+(cy-R*g(a*Math.PI/180)).toFixed(1); all += p; if (a <= d) w += p; }
    let h = `<path class="ax" fill="none" d="M4 ${cy}H120M${cx} ${cy-R-10}V${cy+R+10}M${x0} ${cy}H394M${x0} ${cy-R-10}V${cy+R+10}"/><circle cx="${cx}" cy="${cy}" r="${R}" style="fill:none;stroke:var(--accent);stroke-width:2;opacity:.75"/>`;
    ["0","π","2π","3π","4π"].forEach((n,i) => { if (i) h += `<path class="ax" d="M${X(i*180)} ${cy-3}v6"/><text class="mt" x="${X(i*180)}" y="${cy+72}" text-anchor="middle">${n}</text>`; });
    h += `<text class="mt" x="${x0-5}" y="${cy-R+4}" text-anchor="end">1</text><text class="mt" x="${x0-5}" y="${cy+R+4}" text-anchor="end">−1</text><path d="${all}" style="fill:none;stroke:var(--muted);opacity:.35;stroke-width:1.5"/><path class="cv" d="${w}"/><path class="ln" d="M${cx} ${cy}L${px} ${py}"/>`;
    h += M === "sin" ? `<path class="sec" d="M${px} ${cy}V${py}" style="stroke-width:3.5"/><path style="fill:none;stroke:var(--warn);stroke-dasharray:3 4" d="M${px} ${py}H${X(d)}"/>` : `<path class="sec" d="M${cx} ${py}H${px}" style="stroke-width:3.5"/>`;
    h += `<path class="sec" d="M${X(d)} ${cy}V${cy-R*v}" style="stroke-width:3.5"/><circle class="ptw" cx="${px}" cy="${py}" r="5"/><circle class="ptw" cx="${X(d)}" cy="${cy-R*v}" r="5"/>`;
    svg.innerHTML = h; out.textContent = `${d}° (${f(t)} radians)`; read.innerHTML = `${M === "sin" ? "Height" : "Across distance"} = ${M} = <b>${f(v)}</b>${d >= 360 ? ". The second lap repeats the first." : ""}`; svg.setAttribute("aria-label", "A circle on the left and a wave on the right. " + read.textContent);
  }
  sl.addEventListener("input", draw); draw();
});
