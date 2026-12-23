# Turns the Standard Ebooks XHTML into a plain list of speeches. Changes no words apart from the four corrections listed at the end.
import re,json,sys
import xml.etree.ElementTree as ET
X='{http://www.w3.org/1999/xhtml}';T='{http://www.idpf.org/2007/ops}type'
R=sys.argv[1] if len(sys.argv)>1 else 'macbeth/src/epub/text/'   # folder with act-1.xhtml to act-5.xhtml from github.com/standardebooks/william-shakespeare_macbeth
def flat(el):
    # text with stage directions wrapped in [ ]
    out=el.text or ''
    for c in el:
        t=flat(c)
        if 'stage-direction' in (c.get(T) or ''): t='['+t+']'
        out+=t+(c.tail or '')
    return out
cl=lambda s:re.sub(r'\s+',' ',s.replace('\u2060','')).strip()
def scene(act,sid):
    root=ET.parse(R+act).getroot()
    sec=next(e for e in root.iter(X+'section') if e.get('id')==sid)
    out=[]
    for tr in sec.iter(X+'tr'):
        a,b=tr.findall(X+'td')
        sp=[]
        blocks=[q for q in b.iter(X+'p')]
        for q in blocks:
            spans=[s for s in q if s.tag==X+'span']
            if q in [r for bq in b.iter(X+'blockquote') for r in bq.iter(X+'p')]: sp.append(cl(flat(q)))   # a letter: prose, one block
            else: sp+=[cl(flat(s)) for s in spans]
        if not sp: sp=[cl(flat(b))]
        nz=lambda t:re.sub(r'\s+','',t)
        assert nz(''.join(sp))==nz(cl(flat(b))),('text lost',sid,sp[:2])   # nothing in the cell may be dropped
        out.append({'who':cl(flat(a)),'lines':sp})
    return {'place':cl(flat(sec.find(X+'p'))),'rows':out}
if __name__=='__main__':
    N={1:7,2:4,3:6,4:3,5:8}
    S={'%d.%d'%(a,i):scene('act-%d.xhtml'%a,'scene-%d-%d'%(a,i)) for a in N for i in range(1,N[a]+1)}
    # Four typing slips in the source file, put back to what the First Folio (1623) has. Each must be found exactly once.
    FIX=[('3.1',27,2,'set my lie on','set my life on'),('3.5',2,29,'He hopes','His hopes'),('4.1',12,3,'Live elves','Like elves'),('4.3',8,2,'dare not cheque thee','dare not check thee')]
    for k,r,i,a,b in FIX:
        L=S[k]['rows'][r]['lines'];assert L[i].count(a)==1,(k,r,i,L[i]);L[i]=L[i].replace(a,b)
    json.dump(S,open('source.json','w'),ensure_ascii=False,indent=1)
    for k,s in S.items():
        print('==',k,s['place'],sum(len(r['lines']) for r in s['rows']))
        if k in('1.3','2.3'):
            pass
