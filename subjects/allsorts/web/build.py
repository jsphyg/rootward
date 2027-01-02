#!/usr/bin/env python3
"""Puts the page, the sounds and the compiled sound code into one file that opens without the internet.
The look is the data-look name on <html> in index.html; looks.js and looks.css hold them all.
With --looks it also writes a page with a bar that switches between every look."""
import base64,os,json,sys; H=os.path.dirname(os.path.abspath(__file__)); R=lambda f:open(H+'/'+f,encoding='utf8').read()
js=lambda s:s.replace('</script','<\\/script')
def put(f,t): os.makedirs(os.path.dirname(f),exist_ok=True); open(f,'w',encoding='utf8').write(t)
h=R('index.html'); core=R('core.js'); w=base64.b64encode(open(H+'/synth.wasm','rb').read()).decode()
host='const WASM_B64="%s";\nconst CORE_TEXT=%s;\n'%(w,json.dumps(core).replace('</','<\\/'))+core+R('host.js')
for k,v in (('/*CSS*/',R('style.css')+R('looks.css')),('/*PARAMS*/',js(R('params.js')+R('paths.js').split('if (typeof module')[0])),('/*PRESETS*/',js(R('presets.js'))),('/*HOST*/',js(host)),('/*LESSONS*/',js(R('lessons.js')+R('lesson-levels.js'))),('/*LOOKS*/',js(R('looks.js'))),('/*APP*/',js(R('app.js').replace('/*LEARN*/',R('learn.js'))))): assert k in h; h=h.replace(k,v)
put(H+'/../site/index.html',h.replace('<header>','<header>\n  <a class="home" href="../">← Atlas</a>',1))
put(H+'/../dist/Allsorts synth.html',h); print(len(h)//1024,'KB')
if '--looks' in sys.argv: put(H+'/../dist/Allsorts looks.html',h.replace('<title>Allsorts synth</title>','<title>Allsorts looks</title>',1).replace('</head><body>','</head><body>\n<nav id="looks" aria-label="Looks"><b>Look</b></nav>',1).replace('whose edges move with the sound.','whose edges move with the sound. A bar at the top switches between this and seven other looks.',1))
