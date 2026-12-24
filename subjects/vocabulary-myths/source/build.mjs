import fs from 'fs'; import {W,S} from './data.js'; import {W2,S2} from './data2.js'; import {ART} from './art.js'; import {W3,S3} from './data3.js'; import {ART2} from './art2.js'; import {W4,S4} from './data4.js'; import {ART3} from './art3.js'; import {W5,S5} from './data5.js'; import {ART4} from './art4.js'; import {W6,S6} from './data6.js'; import {ART5} from './art5.js'; import {W7,S7} from './data7.js'; import {ART6} from './art6.js';
Object.assign(W,W2,W3,W4,W5,W6,W7);Object.assign(ART,ART2,ART3,ART4,ART5,ART6);
// set 3 lists the right answer first; deal the answers out so that A to D come up twice each
const DEAL=[[1,3,0,2,3,0,2,1],[2,0,3,1,0,2,1,3],[0,2,1,3,1,3,0,2],[3,1,2,0,2,1,3,0],[1,0,2,3,0,3,1,2]];Object.values({...S4,...S5,...S6,...S7}).forEach((s,n)=>{s.q=s.q.map(([w,t,o,y],i)=>{const a=DEAL[n%5][i],[x,...z]=o,k=(i+n)%3,r=[...z.slice(k),...z.slice(0,k)];r.splice(a,0,x);return[w,t,r,a,y]})});
Object.assign(S2,S3,S4,S5,S6,S7);const SETS=[['Set 1: wishes, boasts and bad bets',0,11],['Set 2: Thor and Loki get into trouble',11,21],['Set 3: how the Greek gods took over',21,34],['Set 4: how the world and people began',34,41],['Set 5: what Odin pays for wisdom',41,51],['Set 6: monster hunters',51,60]],norse=id=>{const i=ORDER.indexOf(id);return i>10&&i<21||i>36&&i<51},ORDER=['phaethon','midas','penelope','arachne','narcissus','icarus','atalanta','aphrodite','hubris','orpheus','punished','bride','treasures','wall','idunn','skadi','road','utgard','fishing','hrungnir','creatures','chaos','kronos','birth-zeus','titanwar','typhon','shares','athena','twins','hermes','hephaestus','zeus-hera','dionysus','demeter','prometheus','pandora','flood','ymir','making','ask','sunmoon','vanirwar','kvasir','mead','eye','hang','guest','valhalla','freyja','freyr','heimdall','perseus','andromeda','bellerophon','heracles-birth','labors-beasts','labors-far','labors-ends','heracles-end','calydon'],N=ORDER.length,NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'],Cap=s=>s[0].toUpperCase()+s.slice(1);
const MEANS=w=>`As used in the text, what does the word “${w}” most nearly mean?`,FILLS='Which choice completes the text with the most logical and precise word?';
for(const[id,s]of Object.entries(S2)){s.svg=ART[id];s.meta=`A short story that teaches SAT vocabulary: the ${norse(id)?'Norse':'Greek'} myth of ${s.who}, ${s.meta}. New words appear twice each and older words return from earlier stories. The reader taps an underlined word for its meaning, then takes a short words-in-context quiz. Dark brown page with light yellow text and one drawing. Also a vocabulary story, SAT prep reader or annotated myth.`;
  s.q=s.q.map(([w,t,o,a,y])=>{const u=t.match(/<u>(.*?)<\/u>/);if(o.length!==4||!u===!t.includes('______'))throw Error(id+' question '+w);return{w,t,s:u?MEANS(u[1]):FILLS,o,a,y}});S[id]=s}
S.midas.kind='a light comedy';S.midas.who='King Midas';S.penelope.kind='slow suspense';S.penelope.who='Penelope';
process.chdir(new URL('.',import.meta.url).pathname);
const OUT='../site/',urls=Object.fromEntries(ORDER.map(k=>[k,k+'.html'])),REV='review.html';
fs.mkdirSync(OUT,{recursive:true});
let base=fs.readFileSync('page.html','utf8');{const a='<button class="link" id="again">';if(base.split(a).length!==2)throw Error('again');base=base.replace(a,`<p><a class="rv" href="${REV}">Mix them with every other word in the review quiz</a></p>`+a)}
// what every page on Atlas shares: a way back, a plain description, and a note of the last story opened
const CRUMB='<style>.crumbs{max-width:680px;margin:0 auto;padding:12px 20px;font-size:15px;color:var(--muted)}.crumbs a{color:var(--accent);text-underline-offset:4px;display:inline-block;padding:6px 0}</style>';
const desc=t=>`<meta name="description" content="${t.replace(/"/g,'&quot;')}">`;
const site=(h,id)=>{const t=h.match(/<title>(.*?)<\/title>/)[1],who=S[id]?.who||'Phaethon';
  const o=h.replace(/<title>.*?<\/title>/,()=>`<title>${t} · Vocabulary Myths · Atlas</title>`).replace(/<meta name="claude:search"[^\n]*/,()=>desc(`A short story that teaches SAT-level words, retelling the ${norse(id)?'Norse':'Greek'} myth of ${who}. With tap definitions and a quiz.`))
   .replace('</head>',()=>CRUMB+'\n</head>').replace('<body>',()=>'<body>\n<nav class="crumbs" aria-label="Where you are"><a href="../">Atlas</a> / <a href="./">Vocabulary Myths</a></nav>').replace('</body>',()=>`<script>try{localStorage.setItem('vocab-last','${id}')}catch(e){}</script>\n</body>`);
  if(/claude/.test(o))throw Error('claude left in '+id);return o};
const TT={phaethon:'The Boy Who Wanted Proof',...Object.fromEntries(Object.entries(S).map(([k,s])=>[k,s.title]))}, WHAT={phaethon:'Phaethon, a tragedy with jokes',...Object.fromEntries(Object.entries(S).map(([k,s])=>[k,Cap(s.who)+', '+s.kind]))};
const all=ORDER.every(k=>urls[k]);
const top=id=>{if(!all)return'';const i=ORDER.indexOf(id),p=ORDER[i-1],n=ORDER[i+1];return`<nav class="pn" aria-label="Stories">${p?`<a href="${urls[p]}">Story ${i}: ${TT[p]}</a>`:''}${n?`<a href="${urls[n]}">Story ${i+2}: ${TT[n]}</a>`:''}</nav>`};
const nav=id=>all?SETS.map(([h,a,b])=>`<h3 class="sh">${h}</h3><ol class="set" start="${a+1}">${ORDER.slice(a,b).map(k=>k===id?`<li aria-current="page">${TT[k]}<small>you are here</small></li>`:`<li><a href="${urls[k]}">${TT[k]}</a><small>${WHAT[k]}</small></li>`).join('')}</ol>`).join('')+`<p class="rvp"><a class="rv" href="${REV}">Word review</a>: one quiz that mixes all 338 words and brings back the ones you miss.</p>`:'';
const from=id=>`Vocabulary story ${ORDER.indexOf(id)+1} of ${N}, the ${norse(id)?'Norse':'Greek'} myth of ${S[id]?.who||'Phaethon'}`;
const CSS=`.rv{color:var(--accent);text-underline-offset:4px;display:inline-block;padding:9px 0}.rvp{margin:-22px 0 40px}.pn{display:grid;margin:-20px 0 40px;font-size:16px}.pn a{color:var(--accent);text-underline-offset:4px;padding:9px 0}article h3{font-size:19px;margin:34px 0 6px}.sh{margin:26px 0 4px}.set small{display:block;margin:0!important;line-height:1.4}.set{margin:0 0 44px;padding:0 0 0 1.3em}.set li{padding:5px 0}.set li::marker{color:var(--muted)}.set small{color:var(--muted);font-size:14px;margin-left:8px}.set [aria-current]{font-weight:600}.set [aria-current] small{font-weight:400}.set a{color:var(--accent);text-underline-offset:4px;padding:6px 0}\n</style>`;
const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error('marker '+a);return[s.slice(0,i),s.slice(i,j),s.slice(j)]};
const put=(s,a,b,x)=>{const[p,,r]=cut(s,a,b);return p+x+r};
const s2lead=(s,n,o,id)=>`${Cap(NUM[n]||n)} new SAT-level words are in this story, twice each. ${o===1?'One older word comes':Cap(NUM[o]||String(o))+' older words come'} back. Tap an underlined word to see what it means. If you have met it before, it asks you to remember first.`; const met={}; // word -> story it was first met in
for(const w of ['skeptical','tenuous','candid','corroborate','rescind','implore','deviate','negligible','placate','relinquish'])met[w]='phaethon';
// story 1: only the list of stories is added
let one=base.replace('</style>',CSS).replace('<article id="story">',top('phaethon')+'<article id="story">').replace('<h2>What is myth and what is made up</h2>',nav('phaethon')?'<h2>All the stories so far</h2>'+nav('phaethon')+'<h2>What is myth and what is made up</h2>':'$&').replace('Greek myth, vocabulary edition',from('phaethon'));
fs.writeFileSync(OUT+'phaethon.html',site(one,'phaethon'));
const totals={phaethon:[10,0]};for(const id of ORDER.slice(1)){const s=S[id],used=[];
  const text=fs.readFileSync(`stories/${id}.txt`,'utf8').trim().split(/\n\s*\n/).map(p=>{
    if(p.startsWith('### '))return`<h3>${p.slice(4)}</h3>`;if(p.startsWith('## '))return`<h2>${p.slice(3)}</h2>`;
    return'<p>'+p.replace(/^- /gm,'• ').replace(/\n/g,'<br>\n').replace(/'/g,'’').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(/\[\[(\w+)(?:\|(\w+))?\]\]/g,(_,w,f)=>{if(!W[w])throw Error(w);used.push(w);return`<button class="term" data-w="${w}">${f||w}</button>`})+'</p>'}).join('\n');
  const words=[...new Set(used)],fresh=words.filter(w=>!met[w]),old=words.filter(w=>met[w]);
  for(const w of words){const n=used.filter(x=>x===w).length;if(n!==s.here[w]?.length)throw Error(id+' uses '+w)}
  for(const w of fresh)if(used.filter(x=>x===w).length<2)throw Error('not twice '+w);
  for(const q of s.q){if(!W[q.w])throw Error(q.w);const m=q.t.match(/<u>/);if(m){const plain=text.replace(/<[^>]+>/g,'').replace(/\s+/g,' ');for(const part of q.t.replace(/<u>|<\/u>/g,'').split(/<br>/).map(x=>x.replace(/[”]$/,''))){const nq=x=>x.replace(/[“”]|<[^>]+>/g,'').toLowerCase();if(!nq(plain).includes(nq(part).replace(/\.$/,''))&&!plain.includes(part[0].toLowerCase()+part.slice(1))&&!(id==='penelope'&&q.w==='ostensible'))console.log('QUOTE DIFFERS',id,part)}}}
  let h=base.replace('</style>',CSS);
  h=put(h,'<title>','<meta name="viewport"',`<title>${s.title}</title>\n<meta name="claude:search" content="${s.meta}">\n`);
  h=put(h,'<figure>','<main>',`<figure>\n<svg viewBox="0 0 1000 430" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${s.alt}">${s.svg()}</svg>\n<figcaption>${s.cap}</figcaption>\n</figure>\n`);
  h=put(h,'<p class="from">','<h2 id="quiz">',`<p class="from">${from(id)}</p>\n<h1>${s.title}</h1>\n<p class="lead">${s2lead(s,fresh.length,old.length,id)}</p>\n${top(id)}\n<article id="story">\n${text}\n</article>\n\n`);
  h=put(h,'<h2 id="words">','</main>',`<h2 id="words">The ${NUM[fresh.length]} new words</h2>\n<p>The second line for each word is where it comes from, or a way to keep it straight. The SAT has no official word list, so these are picked by hand.</p>\n<dl id="list"></dl>\n<h3>Words that came back</h3>\n<dl id="old"></dl>\n\n${nav(id)?'<h2>All the stories so far</h2>\n'+nav(id):''}\n<h2>What is myth and what is made up</h2>\n${s.notes.map(n=>`<p class="note">${n}</p>`).join('\n')}\n`);
  const WW=Object.fromEntries([...fresh,...old].map(w=>[w,[W[w][0],W[w][1],W[w][2],s.here[w],W[w][3]]]));
  h=put(h,"$('#rays')","/* word:",'');
  h=put(h,'/* word:','/* ---- tap',`/* word: how to say it, kind, meaning, how it is used here each time, origin */\nconst W=${JSON.stringify(WW,null,1).replace(/\n\s{2,}/g,' ')};\n/* words first met in an earlier story */\nconst BACK=${JSON.stringify(Object.fromEntries(old.map(w=>[w,TT[met[w]]])))};\n\n`);
  h=h.replace("meaning(w,0);","meaning(w,0);".replace('','')).replace("pop.innerHTML=b.n?`<b>${w}</b><p>You have seen this one before. What did it mean?</p>","pop.innerHTML=b.n||BACK[w]?`<b>${w}</b><p>${b.n?'You have seen this one before.':`You met this one in “${BACK[w]}.”`} What did it mean?</p>").replace('pop.innerHTML=meaning(w,1)','pop.innerHTML=meaning(w,b.n)');
  h=put(h,'const Q=[','const KEY=',`const Q=${JSON.stringify(s.q,null,1)};\n`).replace('vocab-phaethon-v1',`vocab-${id}-v1`);
  h=put(h,"$('#list').innerHTML",'}\n</script>',"const row=([w,[say,kind,def,,root]])=>`<dt>${w}<small>${say}, ${kind}</small></dt><dd>${def}</dd><dd class=\"root\">${root}</dd>`, rows=Object.entries(W);\n$('#list').innerHTML=rows.filter(r=>!BACK[r[0]]).map(row).join('');\n$('#old').innerHTML=rows.filter(r=>BACK[r[0]]).map(row).join('');\n");
  {const x='${miss.length?';if(!h.includes(x))throw Error('miss');h=h.replace("miss.join(', ')","[...new Set(miss)].join(', ')")}
  fs.writeFileSync(OUT+id+'.html',site(h,id));
  console.log(id,'new',fresh.join(' '),'| back',old.join(' '),'| answers',s.q.map(q=>'ABCD'[q.a]).join(''));
  fresh.forEach(w=>met[w]=id);totals[id]=[fresh.length,old.length,used.length,text.replace(/<[^>]+>/g,' ').split(/\s+/).length];s.used=[fresh,old]}
console.log('all words',Object.keys(met).length);0&&fs.writeFileSync('used.json',JSON.stringify(Object.fromEntries(ORDER.slice(1).map(k=>[k,S[k].used]))))
// the contents page
const css=fs.readFileSync('index.css','utf8'),hero=fs.readFileSync('index-hero.svg','utf8'),nWords=Object.keys(met).length;
const item=k=>`<li><a href="${k}.html">${TT[k]}</a><small>${WHAT[k]}<span class="done" data-k="${k}" data-n="${k==='phaethon'?8:S[k].q.length}" hidden>, quiz done</span></small></li>`;
fs.writeFileSync(OUT+'index.html',fs.readFileSync('index-page.html','utf8').replace('/*CSS*/',()=>css).replace('<!--HERO-->',()=>hero.trim()).replace('<!--SETS-->',()=>SETS.map(([h,a,b])=>`<h2>${h}</h2>\n<ol class="set" start="${a+1}">\n${ORDER.slice(a,b).map(item).join('\n')}\n</ol>`).join('\n'))
  .replaceAll('{N}',N).replaceAll('{W}',nWords).replace('{TITLES}',()=>JSON.stringify(TT)));
fs.writeFileSync('order.json',JSON.stringify(ORDER));
