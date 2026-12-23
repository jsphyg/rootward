// Three kinds of spectrum, fingerprints and shifts. Used on: spectra.
LW.widget("barcode", function(el, lw, args){
  const C = PhysSim.C, L = {hydrogen:[656,486,434,410], helium:[668,588,502,447], sodium:[589,589.6,568.8,498]};
  PhysSim(el, args, {
    title: "Read the barcode of light", height: w => w*.7,
    controls: [
      {id:"kind", type:"choice", label:"Look at", options:[["hot","A hot lamp"],["gas","Hot thin gas"],["cool","Cool gas in front of the lamp"]], value:"hot"},
      {id:"el", type:"choice", label:"Gas", options:[["hydrogen","Hydrogen"],["helium","Helium"],["sodium","Sodium"]], value:"hydrogen"},
      {id:"z", type:"range", label:"Moving", min:-3, max:3, step:.5, value:0, fmt:v => v === 0 ? "still" : Math.abs(v) + "% of light speed, " + (v > 0 ? "away" : "toward us")},
      {type:"button", label:"New mystery star", click:S => { S.k = (S.k+1)%3; }}
    ],
    goals: [
      {text:"Match the mystery star: right gas, right kind", test:S => S.kind === "cool" && S.el === ["helium","sodium","hydrogen"][S.k] && S.z === [0,0,2][S.k]},
      {text:"Compare hot gas and cool gas. Do the lines move?", test:S => { (S.seen = S.seen||new Set()).add(S.kind); return S.seen.has("gas") && S.seen.has("cool"); }},
      {text:"Shift every line toward the red", test:S => S.z > 0 && S.kind !== "hot"}
    ],
    init(S){ S.k = 0; },
    draw(d,S){
      const {w,h} = d, X = l => 12+(l-390)/310*(w-24), strip = (y,H,kind,g,z) => { if(kind !== "gas") for(let l=390;l<700;l+=2) d.rect(X(l),y,X(l+2)-X(l)+.6,H,PhysSim.light(Math.max(400,l))); else d.rect(12,y,w-24,H,"#0d0906"); if(kind !== "hot") L[g].forEach((l,i) => { const q = l*(1+z/100); if(q > 392 && q < 698) d.rect(X(q)-1.5,y,3,H,kind === "gas" ? PhysSim.light(q) : "#0d0906"); }); };
      d.text("what you see",12,16,C.muted,"left",12); strip(24,h*.26,S.kind,S.el,S.z); const y = h*.52; d.text("mystery star",12,y,C.sun,"left",12); strip(y+8,h*.26,"cool",["helium","sodium","hydrogen"][S.k],[0,0,2][S.k]); [400,500,600,700].forEach(l => d.text(l === 700 ? "700 nm" : l,X(l > 690 ? 698 : l),h-8,C.muted,l === 700 ? "right" : "center",10));
      const a = L[S.el].filter((l,i) => S.el !== "sodium" || i).map(l => (l*(1+S.z/100)).toFixed(0)); return S.kind === "hot" ? "Hot and dense: <b>every colour, no lines</b>. It cannot tell you what it is made of." : `${S.kind === "gas" ? "Bright lines" : "Dark lines"} at ${a.join(", ")} nm${S.z ? ", all shifted by " + Math.abs(S.z) + "%" : ""}.<br>${S.kind === "gas" ? "The gas gives out only its own colours." : "The gas takes out only its own colours. Same places as its bright lines."}`;
    }
  });
});
