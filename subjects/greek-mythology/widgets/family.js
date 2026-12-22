// Family tree. Data lines: "Parent + Parent > Child, Child" for one family, and "Name = one-line note".
LW.widget("family", function(el, lw, args){
  const fams = [], notes = {};
  (args.lines || []).forEach(l => {
    if(l.includes("&gt;")){ const [a, b] = l.split("&gt;"); fams.push([a.split("+").map(s => s.trim()), b.split(",").map(s => s.trim())]); }
    else { const i = l.indexOf("="); if(i > 0) notes[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
  });
  const chip = n => `<button type="button" class="ft-p${notes[n] ? " has" : ""}" data-n="${lw.esc(n)}">${n}</button>`;
  el.innerHTML = `<figure class="fig ft">${fams.map(f => `<div class="ft-fam"><div class="ft-par">${f[0].map(chip).join('<span class="ft-plus">+</span>')}</div>
    <div class="ft-stem"></div><div class="ft-kids">${f[1].map(chip).join("")}</div></div>`).join("")}
    <p class="ft-note" aria-live="polite">Tap a name to see who they are.</p>
    ${args.caption ? `<figcaption>${args.caption}</figcaption>` : ""}</figure>`;
  const note = el.querySelector(".ft-note");
  el.querySelectorAll(".ft-p").forEach(b => b.addEventListener("click", () => {
    const n = b.textContent;
    el.querySelectorAll(".ft-p").forEach(x => x.classList.toggle("on", x.textContent === n));
    const k = Object.keys(notes).find(x => x === b.dataset.n || x === n);
    note.innerHTML = k ? `<b>${n}.</b> ${notes[k]}` : `<b>${n}</b> is highlighted everywhere in this tree.`;
  }));
});
