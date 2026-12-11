# clear the 3D spruce off the old runs, lift lines and the base clearing
import json, numpy as np
R=json.load(open('ski/ghostruns_gb.json')); L=json.load(open('ski/ghostlifts_gb.json'))
segs=[]
for r in R:
    w=(24 if r['d']=='easy' else 34)/2+4
    for a,b in zip(r['c'],r['c'][1:]): segs.append((a,b,w))
for l in L: segs.append((l['c'][0],l['c'][1],9))
def keep(t):
    p=np.array(t[:2])
    if 2020<p[0]<2160 and 1950<p[1]<2100: return False
    for a,b,w in segs:
        a=np.array(a,float); b=np.array(b,float); d=b-a; q=np.clip(np.dot(p-a,d)/max(1e-6,d@d),0,1)
        if np.hypot(*(a+q*d-p))<w: return False
    return True
for f in ('ski/ftrees_gb.json','ski/vtrees_gb.json'):
    try: T=json.load(open(f))
    except FileNotFoundError: continue
    K=[t for t in T if keep(t)]; json.dump(K,open(f,'w'),separators=(',',':')); print(f,len(T),'->',len(K))
