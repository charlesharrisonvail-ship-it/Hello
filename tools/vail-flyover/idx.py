import json,collections
agg=collections.defaultdict(lambda:{'lifts':0,'runs':0,'km':0.0,'status':None})
import math
def L(cs):
    t=0
    for a,b in zip(cs,cs[1:]):
        t+=math.hypot((b[0]-a[0])*111.32*math.cos(math.radians(a[1])),(b[1]-a[1])*110.57)
    return t
for k in ('lifts','runs'):
    d=json.load(open(k+'.geojson')); keep=[]
    for f in d['features']:
        p=f['properties']
        if not any(pl.get('iso3166_2')=='US-ID' for pl in (p.get('places') or [])): continue
        keep.append(f)
        g=f['geometry']; cs=g['coordinates'] if g['type']=='LineString' else []
        for sa in p.get('skiAreas') or []:
            a=agg[sa['properties']['name']]; a[k]+=1; a['status']=sa['properties'].get('status')
            if k=='runs' and cs: a['km']+=L(cs)
    json.dump({'type':'FeatureCollection','features':keep},open('id_'+k+'.geojson','w'))
for n,a in sorted(agg.items(),key=lambda x:-x[1]['km']): print(f"{str(n):40s} {a['status']} lifts {a['lifts']:3d} runs {a['runs']:4d} km {a['km']:.0f}")
