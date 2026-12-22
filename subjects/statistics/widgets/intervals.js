// Fifty confidence intervals from fifty samples, with the ones that miss the truth marked. Used on: stat-ci.
LW.widget("intervals", function(el, lw, args){
  const id = "iv" + Math.random().toString(36).slice(2,8), L = [["80%",1.282],["90%",1.645],["95%",1.96],["99%",2.576]], g = () => Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random()); let c = [], hit = 0, all = 0;
  el.innerHTML = `<div class="wcard"><h3>Fifty samples, fifty intervals</h3><svg viewBox="0 0 400 270" role="img"></svg><label for="${id}">Confidence level: <b><output></output></b></label><input id="${id}" type="range" min="0" max="3" step="1" value="2"><p><button class="lnk">Take 50 new samples</button></p><p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelector("input"), X = v => 200+v*40;
  function draw(fresh){
    if (fresh) c = Array.from({length:50}, g); const [name,z] = L[+sl.value], ok = c.filter(v => Math.abs(v) <= z).length;
    svg.innerHTML = c.map((v,i) => `<path d="M${X(v-z).toFixed(1)} ${8+i*5}H${X(v+z).toFixed(1)}" style="stroke:var(${Math.abs(v) <= z ? "--accent" : "--warn"});stroke-width:2.4"/>`).join("") + '<path d="M200 2V258" style="stroke:var(--ink);stroke-width:1.4"/><text x="200" y="269" text-anchor="middle">the truth</text>';
    el.querySelector("output").textContent = name; svg.setAttribute("aria-label", `${ok} of 50 intervals contain the true value.`);
    el.querySelector(".read").innerHTML = `<b>${ok}</b> of the 50 intervals contain the truth, and <b>${50-ok}</b> miss it.`;
  }
  sl.addEventListener("input", () => draw(false)); el.querySelector("button").addEventListener("click", () => draw(true)); draw(true);
});
