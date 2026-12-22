// Two-step probability tree. Lines: first: A, chance | yes: B given A, chance | no: B given not A, chance | names: A, not A, B, not B. Used on: stat-multiply.
LW.widget("tree", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const a = +o.first, b = +o.yes, c = +o.no, N = o.names.split(",").map(s => s.trim()), f = v => String(+v.toFixed(4)), ends = [[a,b,N[0],N[2]],[a,1-b,N[0],N[3]],[1-a,c,N[1],N[2]],[1-a,1-c,N[1],N[3]]], ey = [30,86,150,206];
  let h = `<path class="ln" d="M10 118L118 58M10 118L118 178M176 58L272 30M176 58L272 86M176 178L272 150M176 178L272 206" style="opacity:.6"/><text x="56" y="78" text-anchor="end">${f(a)}</text><text x="56" y="172" text-anchor="end">${f(1-a)}</text><text x="147" y="62" text-anchor="middle">${N[0]}</text><text x="147" y="182" text-anchor="middle">${N[1]}</text>`;
  ends.forEach((e,i) => { h += `<text x="224" y="${ey[i]+(i%2 ? 0 : 6)-(i%2 ? -4 : 6)}" text-anchor="middle">${f(e[1])}</text><text x="278" y="${ey[i]+4}">${e[3]}</text><text x="392" y="${ey[i]+4}" text-anchor="end" style="fill:var(--accent)">${f(e[0]*e[1])}</text>`; });
  el.innerHTML = `<figure class="fig"><svg viewBox="0 0 400 226" role="img" aria-label="Tree. ${ends.map(e => `${e[2]} then ${e[3]}: ${f(e[0])} times ${f(e[1])} is ${f(e[0]*e[1])}`).join(". ")}.">${h}</svg><figcaption>${args.caption}</figcaption></figure>`;
});
