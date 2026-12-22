// Vertical timeline. Data lines: "when | what happened" or "when | what happened | lesson-id" (adds a link).
LW.widget("timeline", function(el, lw, args){
  const rows = (args.lines || []).map(l => l.split("|").map(x => x.trim()));
  el.innerHTML = `<figure class="fig tl"><ol>${rows.map(r => `<li><span class="when">${r[0]}</span><span class="what">${r[1] || ""}${
    r[2] ? ` <button type="button" class="lnk tl-go" data-c="${r[2]}">Read it →</button>` : ""}</span></li>`).join("")}</ol>
    ${args.caption ? `<figcaption>${args.caption}</figcaption>` : ""}</figure>`;
});
