# Builds every finished play and the shelf page: python3 publish.py <docs/shakespeare folder>
import json,os,sys,subprocess,html
HERE=os.path.dirname(os.path.abspath(__file__));OUT=sys.argv[1];os.makedirs(OUT,exist_ok=True)
rd=lambda *p:open(os.path.join(HERE,*p),encoding='utf-8').read()
O=json.loads(rd('order.json'));L=[]
for s in O:
    if 'href' in s: L.append(s);continue
    d=os.path.join(HERE,'plays',s['slug'])
    if not os.path.exists(os.path.join(d,'hero.html')): continue
    subprocess.run([sys.executable,os.path.join(HERE,'build.py'),d,os.path.join(OUT,s['slug'])],check=True)
    L.append({**s,'href':s['slug']+'/'})
q=lambda t:html.escape(t,False).replace("'",'’')
T=rd('shelf.html').replace('{{START}}','Macbeth, which is short and fast'+(', or A Midsummer Night’s Dream, which is funny' if any(x.get('slug')=='a-midsummer-nights-dream' for x in L) else ''))
T=T.replace('{{LIST}}','\n'.join(f'<li><a href="{x["href"]}"><b>{q(x["title"])}<small>{q(x["kind"])}</small></b><span>{q(x["about"])}</span></a></li>' for x in L))
open(os.path.join(OUT,'index.html'),'w',encoding='utf-8').write(T)
for f in('play.css','play.js'): open(os.path.join(OUT,f),'w',encoding='utf-8').write(rd(f))
