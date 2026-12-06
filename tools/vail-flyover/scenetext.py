"""Fill a cloned scene (<tag>.html and thumb.html) with one resort's words and points.
usage: scenetext.py <workdir> <tag> <config.json>
config: pin, title, subtitle, closing, closing_sub, place (START/FINISH pin), miles, steps[4], tops[[label,stepIndex]],
thumb_labels[[label,stepIndex|[e,n]]], badge"""
import json, sys
w,tag,cf=sys.argv[1:4]; C=json.load(open(cf))
R=json.load(open(f'{w}/ski/route_{tag}.json'))
lifts=[s for s in R if s['kind']=='lift']
def top(i): p=R[i]['pts'][-1]; return [p[0],p[1]]
def pt(x): return x if isinstance(x,list) else top(x)
for fn in (f'{tag}.html','thumb.html'):
    s=open(f'{w}/{fn}').read()
    s=s.replace('📍 Durango, Colorado','📍 '+C['pin'])
    a=s.index('const LB=['); b=s.index('\n',a)
    if fn=='thumb.html':
        lb=[[t,pt(p),60,[[0,1]],1] for t,p in C['thumb_labels']]
        s=s[:a]+'const LB='+json.dumps(lb,ensure_ascii=False)+';'+s[b:]
        a=s.index('const SHOW=['); b=s.index('\n',a); s=s[:a]+'const SHOW='+json.dumps([t for t,_ in C['thumb_labels']],ensure_ascii=False)+';'+s[b:]
        s=s.replace('<h1>Purgatory</h1><h2>Front side, back side and home</h2>',f"<h1>{C['title']}</h1><h2>{C['subtitle']}</h2>")
        s=s.replace('▶ 5.9 miles','▶ '+C['badge'])
    else:
        W=[[[520,640]],[[1095,1175]]]
        lb=[[t,top(i),60,W[k],2] for k,(t,i) in enumerate(C['tops'])]
        s=s[:a]+'const LB='+json.dumps(lb,ensure_ascii=False)+';'+s[b:]
    a=s.index('const ST=['); b=s.index('];',a)+2
    rng=[[335,565],[570,875],[880,1100],[1105,1835]]
    s=s[:a]+'const ST='+json.dumps([[r[0],r[1],f'<b>{"①②③④"[k]}</b> '+t] for k,(r,t) in enumerate(zip(rng,C['steps']))],ensure_ascii=False)+';'+s[b:]
    a=s.index('const T=[[14'); b=s.index('];',a)+2
    s=s[:a]+'const T='+json.dumps([[14,140,C['title'],C['subtitle']],[1950,2100,C['closing'],C['closing_sub'],True]],ensure_ascii=False)+';'+s[b:]
    s=s.replace('START &amp; 🏁 FINISH · Purgatory Village','START &amp; 🏁 FINISH · '+C['place'])
    s=s.replace("' of 5.9'","' of "+C['miles']+"'")
    s=s.replace('<div class="pl">Base</div>','<div class="pl">'+C.get('bar','Base')+'</div>').replace('<div class="pr">Base</div>','<div class="pr">'+C.get('bar','Base')+'</div>')
    open(f'{w}/{fn}','w').write(s)
print('ok')
