import fs from 'fs';process.chdir(new URL('.',import.meta.url).pathname);const O=JSON.parse(fs.readFileSync('order.json'));
const met={},out=[];const PICK=JSON.parse(fs.existsSync('pick.json')?fs.readFileSync('pick.json'):'{}');
for(const id of O){const h=fs.readFileSync(`../site/${id}.html`,'utf8'),a=h.split('<article id="story">')[1].split('</article>')[0];const uses={};
 for(const p of a.match(/<(p|h2|h3|li)[ >][\s\S]*?<\/\1>/g)||[]){for(const m of p.matchAll(/<button class="term" data-w="(\w+)">([^<]*)<\/button>/g)){
  const w=m[1];let t=p.slice(0,m.index)+'\u0001'+m[2]+'\u0002'+p.slice(m.index+m[0].length);t=t.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
  const S=t.match(/[^.!?]+[.!?]+[”’)]*\s*|[^.!?]+$/g);let i=S.findIndex(x=>x.includes('\u0001')),b=i,e=i;const L=()=>S.slice(b,e+1).join('').trim();
  while(L().length<90&&(b>0||e<S.length-1)){if(b>0)b--;else e++}
  if(e<S.length-1&&(L()+S[e+1]).length<190)e++;
  (uses[w]??=[]).push(L())}}
 for(const w in uses)if(!met[w]){met[w]=id;out.push({w,id,l:uses[w][PICK[w]??0]??uses[w][0],all:uses[w]})}}
fs.writeFileSync('lines.json',JSON.stringify(out));if(process.argv[2])for(const o of out)console.log(o.w,o.all.map((x,i)=>`\n  ${i}: ${x.replace('\u0001','[').replace('\u0002',']')}`).join(''))
