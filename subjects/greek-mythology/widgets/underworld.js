// The Greek cosmos as a stack of layers, from Olympus down to Tartarus. Tap a layer.
LW.widget("underworld", function(el, lw, args){
  const L = [
    ["Mount Olympus","sky","Home of the gods who rule. Clouds form the gate, and the gods feast on ambrosia."],
    ["The world of the living","earth","Humans, cities and heroes. Around the edge of the flat world flows the river called Ocean."],
    ["The way down","gate","Hermes leads the new dead to the edge. Caves and lonely places were said to hide entrances."],
    ["The river Styx","river","The dead cross a dark river. The ferryman Charon wants a coin. Gods swear their most serious oaths by the Styx."],
    ["Cerberus","gate","A dog with three heads (some poets give him fifty). He welcomes everyone in and lets nobody out."],
    ["The judges","hall","Minos, Rhadamanthus and Aeacus, in later accounts, decide where each soul belongs."],
    ["Asphodel Meadows","mead","Where most people go. A grey, quiet place among pale flowers. Not torture, not fun."],
    ["Elysium","good","A bright place for the favoured few. In Homer only special people, such as Menelaus, are promised it."],
    ["The palace of Hades","hall","Hades and Persephone rule from here."],
    ["Tartarus","pit","A pit far below. Hesiod says a bronze anvil would fall nine days to reach it. The beaten Titans are locked there."]
  ];
  el.innerHTML = `<figure class="fig uw"><div class="uw-stack">${L.map((l, i) => `<button type="button" class="uw-l uw-${l[1]}" data-i="${i}">${l[0]}</button>`).join("")}</div>
    <p class="uw-info" aria-live="polite">Start at the top and tap your way down.</p>
    <figcaption>${args.caption || "A simple picture. No ancient writer drew one map, and they disagree on the details."}</figcaption></figure>`;
  const info = el.querySelector(".uw-info");
  el.querySelectorAll(".uw-l").forEach(b => b.addEventListener("click", () => {
    el.querySelectorAll(".uw-l").forEach(x => x.classList.toggle("on", x === b));
    info.innerHTML = `<b>${L[+b.dataset.i][0]}.</b> ${L[+b.dataset.i][2]}`;
  }));
});
