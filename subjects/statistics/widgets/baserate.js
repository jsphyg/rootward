// 1,000 people as a grid: who has the condition and who tests positive. The reader sets how common it is. Lines: catch: chance a true case tests positive | false: chance a healthy person tests positive. Used on: stat-baserate.
LW.widget("baserate", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const c = +o.catch, fa = +o.false, id = "br" + Math.random().toString(36).slice(2,8), L = [10,20,50,100,200,300,500];
  el.innerHTML = `<div class="wcard"><h3>1,000 people take the test</h3><svg viewBox="0 0 400 202" role="img"></svg><label for="${id}"><b><output></output></b> of the 1,000 have it</label><input id="${id}" type="range" min="0" max="${L.length-1}" step="1" value="1"><p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelector("input");
  function draw(){
    const k = L[+sl.value], tp = Math.round(k*c), fp = Math.round((1000-k)*fa); let h = "";
    for (let i=0;i<1000;i++) { const s = i < tp ? "var(--good)" : i < k ? "var(--muted)" : i < k+fp ? "var(--warn)" : "var(--raise)"; h += `<rect x="${(i%50)*8}" y="${Math.floor(i/50)*10}" width="6.6" height="8.4" style="fill:${s}"/>`; }
    svg.innerHTML = h; svg.setAttribute("aria-label", `Grid of 1,000 people. ${tp} true positives, ${k-tp} missed cases, ${fp} false alarms.`);
    el.querySelector("output").textContent = k;
    el.querySelector(".read").innerHTML = `Positive tests: <span style="color:var(--good)">${tp} real</span> and <span style="color:var(--warn)">${fp} false alarms</span>. So a positive test is right ${tp} ÷ ${tp+fp} = <b>${Math.round(100*tp/(tp+fp))}%</b> of the time.`;
  }
  sl.addEventListener("input", draw); draw();
});
