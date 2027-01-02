#!/usr/bin/env python3
"""Puts the page, the sounds and the compiled sound code into one file that opens without the internet."""
import base64,os,json; H=os.path.dirname(os.path.abspath(__file__)); R=lambda f:open(H+'/'+f,encoding='utf8').read()
js=lambda s:s.replace('</script','<\\/script')
h=R('index.html'); core=R('core.js'); w=base64.b64encode(open(H+'/synth.wasm','rb').read()).decode()
host='const WASM_B64="%s";\nconst CORE_TEXT=%s;\n'%(w,json.dumps(core).replace('</','<\\/'))+core+R('host.js')
for k,v in (('/*CSS*/',R('style.css')),('/*PARAMS*/',js(R('params.js'))),('/*PRESETS*/',js(R('presets.js'))),('/*HOST*/',js(host)),('/*APP*/',js(R('app.js')))): assert k in h; h=h.replace(k,v)
site=h.replace('<header>','<header>\n  <a class="home" href="../">← Atlas</a>',1); os.makedirs(H+'/../site',exist_ok=True); open(H+'/../site/index.html','w',encoding='utf8').write(site)
os.makedirs(H+'/../dist',exist_ok=True); open(H+'/../dist/Allsorts synth.html','w',encoding='utf8').write(h); print(len(h)//1024,'KB')
