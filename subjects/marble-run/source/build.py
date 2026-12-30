import os
d=os.path.dirname(os.path.abspath(__file__))
r=lambda n:open(os.path.join(d,n),encoding='utf-8').read()
e=r('engine.js').split("if(typeof module")[0]
open(os.path.join(d,'..','site','index.html'),'w',encoding='utf-8').write(r('page.html').replace('/*ENGINE*/',e).replace('/*UI*/',r('ui.js')))
