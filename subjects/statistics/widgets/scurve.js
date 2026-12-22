// Logistic curve with a movable center and steepness, and optionally a yes/no cutoff with counts. Lines: mode: curve | cutoff. Used on: stat-logistic, stat-confusion.
LW.widget("scurve", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const cut = o.mode === "cutoff", id = "sv" + Math.random().toString(36).slice(2,8), sc = [[.05,0],[.1,0],[.15,0],[.2,0],[.25,1],[.3,0],[.35,0],[.42,1],[.48,0],[.55,0],[.6,1],[.66,1],[.72,0],[.78,1],[.84,1],[.9,1],[.94,1],[.97,1]];
  const pts = [[1,0],[1.5,0],[2,0],[2.5,0],[3,1],[3.5,0],[4,0],[4.5,1],[5,1],[5.5,0],[6,1],[6.5,1],[7,1],[8,1]], S = cut ? [["Say yes at or above",.1,.9,.05,.5]] : [["Middle, in hours",2,7,.1,4.2],["Steepness",.2,3,.1,1.1]];
  el.innerHTML = `<div class="wcard"><h3>${cut ? "Move the cutoff" : "Shape the curve"}</h3><svg viewBox="0 0 400 ${cut?130:220}" role="img"></svg>${S.map((s,i) => `<label for="${id}${i}">${s[0]}: <b><output></output></b></label><input id="${id}${i}" type="range" min="${s[1]}" max="${s[2]}" step="${s[3]}" value="${s[4]}">`).join("")}<p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelectorAll("input"), outs = el.querySelectorAll("output"), read = el.querySelector(".read");
  function draw(){
    const v = [...sl].map((s,i) => (outs[i].textContent = +(+s.value).toFixed(2), +s.value));
    if (cut) {
      const X = p => 30+p*340, t = v[0]-1e-9, c = [0,0,0,0]; sc.forEach(([p,y]) => c[(p >= t ? 0 : 2)+(y ? 0 : 1)]++);
      svg.innerHTML = `<rect x="${X(v[0])}" y="10" width="${X(1)-X(v[0])+14}" height="84" style="fill:var(--accent);fill-opacity:.14"/>` + sc.map(([p,y]) => `<circle cx="${X(p)}" cy="${y?34:70}" r="6" style="fill:var(${y?"--good":"--warn"})"/>`).join("") + `<text class="mt" x="4" y="38">yes</text><text class="mt" x="4" y="74">no</text><path class="ax" fill="none" d="M26 98H388"/>` + [0,.25,.5,.75,1].map(p => `<text class="mt" x="${X(p)}" y="115" text-anchor="middle">${p}</text>`).join("");
      read.innerHTML = `Right yes: <b>${c[0]}</b>. False alarm: <b>${c[1]}</b>. Miss: <b>${c[2]}</b>. Right no: <b>${c[3]}</b>. Precision ${c[0]} ÷ ${c[0]+c[1]} = <b>${Math.round(100*c[0]/(c[0]+c[1]))}%</b>. Recall ${c[0]} ÷ ${c[0]+c[2]} = <b>${Math.round(100*c[0]/(c[0]+c[2]))}%</b>.`;
      svg.setAttribute("aria-label", "Predicted chances for 18 cases, with a cutoff. " + read.textContent);
    } else {
      const g = x => 1/(1+Math.exp(-v[1]*(x-v[0]))), X = x => 34+x/9*354, Y = p => 190-p*165; let d = ""; for (let i=0;i<=120;i++) d += (d?"L":"M")+X(9*i/120).toFixed(1)+" "+Y(g(9*i/120)).toFixed(1);
      svg.innerHTML = `<path class="cv" d="${d}"/>` + pts.map(([x,y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="5" style="fill:var(--ink)"/>`).join("") + '<path class="ax" fill="none" d="M34 14V190H390"/>' + [0,.5,1].map(p => `<text class="mt" x="28" y="${Y(p)+4}" text-anchor="end">${p}</text>`).join("") + [0,2,4,6,8].map(x => `<text class="mt" x="${X(x)}" y="206" text-anchor="middle">${x}</text>`).join("");
      read.innerHTML = `Chance of passing after 3 hours: <b>${Math.round(100*g(3))}%</b>. After 5 hours: <b>${Math.round(100*g(5))}%</b>.`;
      svg.setAttribute("aria-label", "S-shaped curve from 0 to 1. " + read.textContent);
    }
  }
  sl.forEach(s => s.addEventListener("input", draw)); draw();
});
