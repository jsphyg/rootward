{
const N=window.NOTES;
const KIND={o:['Old word','word'],w:['Untangling the sentence','word'],t:['Trap: it meant something else','trap'],j:['Joke or insult','joke'],p:['The picture','deep'],b:['Background','deep']};
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const PLAY=document.body.dataset.play,pop=$('#pop'),terms=all('.n'),phone=matchMedia('(max-width:760px)');let cur=-1;
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
/* note window */
function place(){if(cur<0||phone.matches)return;const rs=terms[cur].getClientRects(),r=rs[rs.length-1],w=pop.offsetWidth,h=pop.offsetHeight;
 pop.style.left=Math.max(12,Math.min(r.left+r.width/2-w/2,document.documentElement.clientWidth-w-12))+'px';
 pop.style.top=(r.bottom+10+h<innerHeight?r.bottom+10:Math.max(12,terms[cur].getClientRects()[0].top-h-10))+'px'}
function shut(back){if(cur<0)return;const t=terms[cur];cur=-1;t.classList.remove('on');t.setAttribute('aria-expanded','false');pop.hidden=true;if(back)t.focus({preventScroll:true})}
function show(i){shut();const t=terms[i];if(!t)return;cur=i;t.classList.add('on');t.setAttribute('aria-expanded','true');
 const n=N[t.dataset.n],k=KIND[n.k];
 pop.innerHTML=`<p class="kind" style="color:var(--${k[1]})">${k[0]}</p><h3>${esc(n.p)}</h3><p>${esc(n.b)}</p>${n.u?'<p class="un">Nobody is certain about this one.</p>':''}<nav><button id="pv"${i?'':' disabled hidden'}>Previous note</button><button id="cl">Close</button><button id="nx"${terms[i+1]?'':' disabled hidden'}>Next note</button></nav>`;
 pop.hidden=false;pop.scrollTop=0;
 const r=t.getBoundingClientRect(),low=phone.matches?innerHeight-pop.offsetHeight-14:innerHeight-20;
 if(r.bottom>low||r.top<120)scrollBy({top:r.bottom>low&&phone.matches?r.bottom-low:r.top-innerHeight*.35,behavior:'instant'});
 place();
 /* the keyboard follows the note: into the window, along with Previous and Next, and back to the word on closing */
 const go=(id,d)=>{$(id).onclick=()=>{show(i+d);const b=$(id);b.hidden?pop.focus({preventScroll:true}):b.focus({preventScroll:true})}};
 pop.focus({preventScroll:true});go('#pv',-1);go('#nx',1);$('#cl').onclick=()=>shut(true)}
terms.forEach(t=>{t.setAttribute('aria-haspopup','dialog');t.setAttribute('aria-expanded','false')});
const off=()=>document.body.dataset.mode==='play';
document.addEventListener('click',e=>{const t=e.target.closest('.n');if(t&&!off()){const i=terms.indexOf(t);i===cur?shut():show(i)}else if(e.target.isConnected&&!pop.contains(e.target))shut();
 const p=e.target.closest('.peek');if(p){const d=p.nextElementSibling,o=d.classList.toggle('open');p.textContent=o?'Hide plain words':'Plain words';p.setAttribute('aria-expanded',o)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut(true);else if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('n')&&!off()){e.preventDefault();show(terms.indexOf(e.target))}
 else if(cur>=0&&e.key==='ArrowRight')show(Math.min(cur+1,terms.length-1));else if(cur>0&&e.key==='ArrowLeft')show(cur-1)});
addEventListener('scroll',place,{passive:true});addEventListener('resize',place);
/* how much help */
const KEY='atlas-shakespeare-help';
function mode(m,keep){shut();
 /* keep the same speech in view when the page changes length */
 const a=keep&&all('.beat').find(b=>b.getBoundingClientRect().bottom>130),y=a&&a.getBoundingClientRect().top;
 document.body.dataset.mode=m;all('.mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
 terms.forEach(t=>t.tabIndex=m==='play'?-1:0);
 if(a&&scrollY>$('.scene').offsetTop-200)scrollBy({top:a.getBoundingClientRect().top-y,behavior:'instant'});
 try{localStorage.setItem(KEY,m)}catch(e){}}
all('.mode button').forEach(b=>b.onclick=()=>mode(b.dataset.m,true));
let saved='full';try{saved=localStorage.getItem(KEY)||'full'}catch(e){}
mode(['full','notes','play'].includes(saved)?saved:'full');
/* which scene am I in */
let at=-1;const links=all('.bar nav a[href^="#"]'),secs=links.map(a=>$(a.getAttribute('href')));
function where(){let k=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<200)k=i});if(k>=0&&k!==at){at=k;try{localStorage.setItem('atlas-'+PLAY+'-place',links[k].href.split('/').pop())}catch(e){}}links.forEach((a,i)=>{a.classList.toggle('on',i===k);i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}
addEventListener('scroll',where,{passive:true});where();
}
