// Rectangles under y = x² from 0 to 3. Used on: pre-rect.
LW.widget("rects", function(el, lw, args){
  const id = "re" + Math.random().toString(36).slice(2,8), f = v => String(+v.toFixed(3));
  el.innerHTML = `<div class="wcard"><h3>Fill the space with rectangles</h3><svg viewBox="0 0 400 240" role="img"></svg><label for="${id}">Number of rectangles: <b><output></output></b></label><input id="${id}" type="range" min="1" max="60" step="1" value="6"><p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelector("input"), out = el.querySelector("output"), read = el.querySelector(".read"), X = x => 40+x*108, Y = y => 212-y*21;
  function draw(){
    const n = +sl.value, w = 3/n; let s = 0, h = "", c = "";
    for (let i=0;i<n;i++) { const y = (w*(i+1))**2; s += y*w; h += `<rect x="${X(i*w)}" y="${Y(y)}" width="${108*w}" height="${21*y}" style="fill:var(--warn);fill-opacity:.25;stroke:var(--warn);stroke-width:${n > 30 ? .5 : 1}"/>`; }
    for (let i=0;i<=100;i++) c += (i ? "L" : "M")+X(i*.03)+" "+Y((i*.03)**2);
    svg.innerHTML = h+`<path class="ax" fill="none" d="M30 212H390M40 220V10"/>`+[1,2,3].map(i => `<text class="mt" x="${X(i)}" y="228" text-anchor="middle">${i}</text>`).join("")+[3,6,9].map(i => `<text class="mt" x="34" y="${Y(i)+4}" text-anchor="end">${i}</text>`).join("")+`<path class="cv" d="${c}"/>`;
    out.textContent = n; read.innerHTML = `Total area of the rectangles: <b>${f(s)}</b>`; svg.setAttribute("aria-label", "Rectangles under a curve. " + read.textContent);
  }
  sl.addEventListener("input", draw); draw();
});
