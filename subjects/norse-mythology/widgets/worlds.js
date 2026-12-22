// The nine worlds arranged on the world tree. Tap a world. The layout is a modern aid, not an ancient map.
LW.widget("worlds", function(el, lw, args){
  const W = [
    ["Asgard",180,44,"Home of the Aesir gods, with Odin's hall Valhalla."],
    ["Vanaheim",70,92,"Home of the Vanir gods. The sources tell us very little about it."],
    ["Alfheim",290,92,"Home of the light elves. The god Freyr was given it as a gift."],
    ["Midgard",180,172,"The world of humans, inside a wall made from Ymir's eyebrows. The great serpent circles it."],
    ["Jotunheim",300,172,"Land of the giants: mountains, forests and trouble."],
    ["Nidavellir",60,172,"Land of the dwarfs, the great smiths. Some sources say Svartalfheim."],
    ["Muspelheim",300,262,"The land of fire, guarded by Surt."],
    ["Niflheim",60,262,"The land of mist and ice, older than the earth."],
    ["Hel",180,308,"The realm of many of the dead, ruled by Loki's daughter Hel."]
  ];
  el.innerHTML = `<figure class="fig wd"><svg viewBox="0 0 360 340" role="img" aria-label="Diagram of nine worlds on the tree Yggdrasil">
    <g class="wd-tree"><path d="M174 300C178 240 168 190 176 120L184 120C192 190 182 240 186 300z"/>
    <path d="M180 130C160 100 110 100 70 92M180 130C200 100 250 100 290 92M180 115V44M180 172H60M180 172H300M178 250C150 290 100 250 60 262M182 250C210 290 260 250 300 262M180 290V308" fill="none"/></g>
    ${W.map((w, i) => `<g class="wd-w" data-i="${i}" tabindex="0" role="button" aria-label="${w[0]}"><ellipse cx="${w[1]}" cy="${w[2]}" rx="54" ry="21"/><text x="${w[1]}" y="${w[2] + 5}" text-anchor="middle">${w[0]}</text></g>`).join("")}
    </svg><p class="wd-info" aria-live="polite">Tap a world.</p>
    <figcaption>${args.caption || "A modern arrangement. No old source draws this map."}</figcaption></figure>`;
  const info = el.querySelector(".wd-info"), gs = el.querySelectorAll(".wd-w");
  const show = g => { gs.forEach(x => x.classList.toggle("on", x === g)); const w = W[+g.dataset.i]; info.innerHTML = `<b>${w[0]}.</b> ${w[3]}`; };
  gs.forEach(g => { g.addEventListener("click", () => show(g)); g.addEventListener("keydown", e => { if(e.key === "Enter" || e.key === " "){ e.preventDefault(); show(g); } }); });
});
