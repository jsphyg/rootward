// Pick one of four histogram shapes and read how to describe it. Used on: stat-shape.
LW.widget("shapes", function(el, lw, args){
  const S = [
    ["Skewed right", [6,14,11,8,5,3,2,1,1], "One peak on the left. The long tail points <b>right</b>, to the high values. Think of house prices."],
    ["Skewed left", [1,1,2,3,5,8,11,14,6], "One peak on the right. The long tail points <b>left</b>, to the low values. Think of scores on an easy test."],
    ["Symmetric", [1,3,7,11,14,11,7,3,1], "One peak in the middle, and the two sides match. Think of the heights of ten-year-old girls."],
    ["Two peaks", [2,8,13,7,2,6,12,8,2], "Two piles with a dip between them. <b>Two groups</b> may be mixed together."]];
  const name = "sh" + Math.random().toString(36).slice(2,8);
  el.innerHTML = `<div class="wcard"><h3>Four common shapes</h3><svg viewBox="0 0 400 200" role="img"></svg>
    <p>${S.map((s,i) => `<label style="display:inline-block;margin:2px 14px 2px 0"><input type="radio" name="${name}" value="${i}"${i?"":" checked"}> ${s[0]}</label>`).join("")}</p>
    <p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), read = el.querySelector(".read");
  function draw(){
    const s = S[+el.querySelector("input:checked").value], w = 40;
    svg.innerHTML = s[1].map((c,i) => `<rect x="${20+i*w}" y="${180-c*11}" width="${w}" height="${c*11}" style="fill:var(--accent);fill-opacity:.6;stroke:var(--bg);stroke-width:1"/>`).join("") + `<path class="ax" fill="none" d="M12 180H388"/><text class="mt" x="12" y="196">low values</text><text class="mt" x="388" y="196" text-anchor="end">high values</text>`;
    svg.setAttribute("aria-label", `Histogram, ${s[0].toLowerCase()}. Bar heights from left to right: ${s[1].join(", ")}.`);
    read.innerHTML = s[2];
  }
  el.querySelectorAll("input").forEach(r => r.addEventListener("change", draw)); draw();
});
