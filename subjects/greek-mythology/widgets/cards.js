// Flip cards. Data lines: "front | back".
LW.widget("cards", function(el, lw, args){
  const rows = (args.lines || []).map(l => { const i = l.indexOf("|"); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; });
  el.innerHTML = `<figure class="fig cd"><div class="cd-grid">${rows.map(r => `<button type="button" class="cd-c" aria-expanded="false"><span class="cd-f">${r[0]}</span><span class="cd-b" hidden>${r[1]}</span></button>`).join("")}</div>
    ${args.caption ? `<figcaption>${args.caption}</figcaption>` : ""}</figure>`;
  el.querySelectorAll(".cd-c").forEach(b => b.addEventListener("click", () => {
    const back = b.querySelector(".cd-b"); back.hidden = !back.hidden;
    b.classList.toggle("on", !back.hidden); b.setAttribute("aria-expanded", String(!back.hidden));
  }));
});
