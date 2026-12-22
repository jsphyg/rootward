// Story-order game. Data lines are the events in their true order; the reader rebuilds it.
LW.widget("order", function(el, lw, args){
  const events = args.lines || [];
  el.innerHTML = `<figure class="fig mo"><h3>Put the story back in order</h3>
    <p class="mo-hint">Tap what happens first, then next, and so on.</p>
    <ol class="mo-done"></ol><div class="mo-pool"></div>
    <p class="mo-msg" aria-live="polite"></p><button type="button" class="lnk mo-again" hidden>Play again</button>
    ${args.caption ? `<figcaption>${args.caption}</figcaption>` : ""}</figure>`;
  const done = el.querySelector(".mo-done"), pool = el.querySelector(".mo-pool"),
        msg = el.querySelector(".mo-msg"), again = el.querySelector(".mo-again");
  let next = 0, slips = 0;
  function start(){
    next = 0; slips = 0; done.innerHTML = ""; pool.innerHTML = ""; msg.textContent = ""; again.hidden = true;
    const order = events.map((_, i) => i);
    for(let i = order.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    if(order.every((v, i) => v === i)) order.reverse();
    order.forEach(i => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "mo-card"; b.innerHTML = events[i];
      b.addEventListener("click", () => {
        if(i !== next){ slips++; b.classList.add("no"); msg.textContent = "Not yet. Something else happens first."; setTimeout(() => b.classList.remove("no"), 900); return; }
        const li = document.createElement("li"); li.innerHTML = events[i]; done.appendChild(li); b.remove(); next++;
        if(next < events.length){ msg.textContent = "Yes. What happens next?"; return; }
        msg.textContent = slips === 0 ? "Perfect. You could tell this one around a campfire." : slips === 1 ? "Done, with one slip. Now tell it to someone." : `Done, with ${slips} slips. Play again and beat it.`;
        again.hidden = false;
      });
      pool.appendChild(b);
    });
  }
  again.addEventListener("click", start);
  start();
});
