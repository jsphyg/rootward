// The Olympians as tappable cards, each with a simple symbol drawn for this course.
LW.widget("gods", function(el, lw, args){
  const P = {
    bolt:'<path d="M27 4 12 27h10l-3 17 17-25H25z"/>',
    crown:'<path d="M8 34 6 14l11 9 7-13 7 13 11-9-2 20zM9 40h30"/>',
    trident:'<path d="M24 44V8M12 8v10c0 7 5 10 12 10s12-3 12-10V8M8 13l4-6 4 6M20 13l4-7 4 7M32 13l4-6 4 6"/>',
    wheat:'<path d="M24 44V12M24 16l-7-6M24 16l7-6M24 24l-8-6M24 24l8-6M24 32l-8-6M24 32l8-6M24 12V5"/>',
    owl:'<path d="M12 10l6 5q6-4 12 0l6-5v20c0 8-5 13-12 13s-12-5-12-13z"/><circle cx="19" cy="23" r="4"/><circle cx="29" cy="23" r="4"/><path d="M22 30l2 3 2-3"/>',
    lyre:'<path d="M14 6c-8 14-6 26 4 32h12c10-6 12-18 4-32M13 14h22M19 14v24M24 14v24M29 14v24M18 43h12"/>',
    bow:'<path d="M12 6c24 8 24 28 0 36M12 6v36M6 24h36M36 19l6 5-6 5"/>',
    spear:'<path d="M10 40 38 12M30 10l10-4-4 12zM8 36l6 6"/><circle cx="17" cy="19" r="10"/>',
    dove:'<path d="M6 22c8 0 12 4 16 4 0-10 6-18 16-20-4 8-3 12-4 18 4 0 6 2 9 4l-9 2c-2 8-9 12-16 10l-8 5 3-9c-4-3-7-8-7-14z"/>',
    hammer:'<path d="M10 14l10-9 12 12-9 10zM23 21l18 19-4 4-19-18"/>',
    staff:'<path d="M24 44V8M24 16c-14 2-12 10 0 11s13 9 1 10M24 16c14 2 12 10 0 11s-13 9-1 10M24 10c-4-6-12-6-16-2 5 1 9 3 16 6M24 10c4-6 12-6 16-2-5 1-9 3-16 6"/>',
    grapes:'<circle cx="18" cy="18" r="5"/><circle cx="30" cy="18" r="5"/><circle cx="24" cy="26" r="5"/><circle cx="14" cy="28" r="4"/><circle cx="34" cy="28" r="4"/><circle cx="19" cy="35" r="4"/><circle cx="29" cy="35" r="4"/><circle cx="24" cy="42" r="3"/><path d="M24 12V4c5 0 8 2 9 5"/>',
    flame:'<path d="M24 4c2 10 14 14 12 26-1 9-7 13-12 13s-12-4-12-13c0-7 5-10 6-15 2 4 3 6 5 7 3-5 3-11 1-18zM14 45h20"/>',
    keys:'<circle cx="24" cy="12" r="8"/><path d="M24 20v24M24 34h9M24 43h9"/>'
  };
  const G = [
    ["Zeus","Jupiter","King. Sky and thunder.","bolt","Youngest child of Kronos. Rules by winning the war, and keeps ruling by being clever about who to marry and who to punish.","myth-birth-zeus"],
    ["Hera","Juno","Queen. Marriage.","crown","Wife and sister of Zeus. Proud, watchful, and very good at holding a grudge. Her bird is the peacock.","myth-zeus-hera"],
    ["Poseidon","Neptune","Sea, earthquakes, horses.","trident","Zeus's brother. Short temper. If he dislikes you, do not travel by boat.","myth-shares"],
    ["Demeter","Ceres","Grain and harvest.","wheat","The reason bread exists, and, in her grief, the reason winter exists.","myth-demeter"],
    ["Athena","Minerva","Wisdom, craft, war strategy.","owl","Born fully armed from Zeus's head. Favours clever heroes such as Odysseus and Perseus.","myth-athena"],
    ["Apollo","Apollo","Music, prophecy, healing, archery.","lyre","Speaks through the oracle at Delphi. Can cure a plague or start one.","myth-twins"],
    ["Artemis","Diana","Hunting, wild animals, the young.","bow","Apollo's twin. Lives in the forests and wants no husband. Do not spy on her.","myth-twins"],
    ["Ares","Mars","War and bloodshed.","spear","Athena plans a war. Ares just enjoys one. Even his parents find him tiring.","myth-olympians"],
    ["Aphrodite","Venus","Love and beauty.","dove","Can make anyone, god or human, fall in love. Starts more trouble than Ares.","myth-aphrodite"],
    ["Hephaestus","Vulcan","Fire and metalwork.","hammer","The smith. Walks with a limp, and builds wonders, traps and armour.","myth-hephaestus"],
    ["Hermes","Mercury","Messengers, travel, thieves.","staff","Stole cattle as a newborn. Carries messages and guides the dead below.","myth-hermes"],
    ["Dionysus","Bacchus","Wine, theatre, wild joy.","grapes","The last to arrive on Olympus, and the only one with a human mother.","myth-dionysus"],
    ["Hestia","Vesta","Hearth and home.","flame","Quietest of them all. Some lists of the twelve have Dionysus in her place.","myth-olympians"],
    ["Hades","Pluto","Ruler of the dead.","keys","Zeus's brother. Lives below, so usually not counted among the Olympians. Stern, but not evil.","myth-underworld"]
  ];
  el.innerHTML = `<figure class="fig gd"><div class="gd-grid">${G.map((g, i) => `<button type="button" class="gd-c" data-i="${i}" aria-pressed="false">
    <svg viewBox="0 0 48 48" aria-hidden="true">${P[g[3]]}</svg><strong>${g[0]}</strong><small>${g[2]}</small></button>`).join("")}</div>
    <div class="gd-info" aria-live="polite">Tap a god to read more.</div>
    <figcaption>${args.caption || "Each god has a sign. Learn the sign and you can spot the god in art."}</figcaption></figure>`;
  const info = el.querySelector(".gd-info");
  el.querySelectorAll(".gd-c").forEach(b => b.addEventListener("click", () => {
    const g = G[+b.dataset.i];
    el.querySelectorAll(".gd-c").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    info.innerHTML = `<b>${g[0]}</b> (Roman name: ${g[1]}). ${g[4]} <button type="button" class="lnk" data-c="${g[5]}">Read the story →</button>`;
  }));
});
