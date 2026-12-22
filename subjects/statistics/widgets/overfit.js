// Fits polynomials of rising degree to 10 training points and scores them on 10 new points. Used on: stat-overfit, stat-holdout.
LW.widget("overfit", function(el, lw, args){
  const id = "of" + Math.random().toString(36).slice(2,8), f = v => 2+3*v-2.6*v*v, e1 = [.18,-.22,.1,.26,-.2,.06,-.24,.2,-.1,.14], e2 = [-.12,.2,.16,-.24,.08,-.18,.22,-.06,.18,-.2];
  const tr = e1.map((e,i) => [i/9, f(i/9)+e]), te = e2.map((e,i) => [(i+.45)/9.6, f((i+.45)/9.6)+e]);
  const cheb = (x,k) => Math.cos(k*Math.acos(Math.max(-1,Math.min(1,2*x-1))));
  function fit(D){ const k = D+1, A = Array.from({length:k}, (_,i) => Array.from({length:k+1}, (_,j) => tr.reduce((s,[x,y]) => s+cheb(x,i)*(j<k ? cheb(x,j) : y), 0))); for (let i=0;i<k;i++) { let b = i; for (let r=i;r<k;r++) if (Math.abs(A[r][i]) > Math.abs(A[b][i])) b = r; [A[i],A[b]] = [A[b],A[i]]; for (let r=0;r<k;r++) if (r!==i) { const q = A[r][i]/A[i][i]; for (let c=i;c<=k;c++) A[r][c] -= q*A[i][c]; } } const w = A.map((r,i) => r[k]/r[i]); return x => w.reduce((s,v,i) => s+v*cheb(x,i), 0); }
  el.innerHTML = `<div class="wcard"><h3>Let the curve bend more</h3><svg viewBox="0 0 400 230" role="img"></svg><label for="${id}">How freely it can bend (degree): <b><output></output></b></label><input id="${id}" type="range" min="1" max="9" step="1" value="1"><p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelector("input"), X = v => 16+v*368, Y = v => 216-(v-1.4)/2.0*200, err = (g,a) => Math.sqrt(a.reduce((s,[x,y]) => s+(y-g(x))**2, 0)/a.length);
  function draw(){
    const D = +sl.value, g = fit(D); let p = ""; for (let i=0;i<=200;i++) { const x = i/200; p += (p?"L":"M")+X(x).toFixed(1)+" "+Math.max(-40,Math.min(270,Y(g(x)))).toFixed(1); }
    svg.innerHTML = `<path class="cv" d="${p}"/>` + tr.map(([x,y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="5" style="fill:var(--ink)"/>`).join("") + te.map(([x,y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" style="fill:none;stroke:var(--warn);stroke-width:2"/>`).join("") + '<path class="ax" fill="none" d="M10 218H390"/>';
    el.querySelector("output").textContent = D; svg.setAttribute("aria-label", `Degree ${D} curve through training points.`);
    el.querySelector(".read").innerHTML = `Typical miss on the 10 points it learned from (filled): <b>${err(g,tr).toFixed(2)}</b>. On 10 new points (<span style="color:var(--warn)">rings</span>): <b>${err(g,te).toFixed(2)}</b>.`;
  }
  sl.addEventListener("input", draw); draw();
});
