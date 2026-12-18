# Aspen lifts/runs from OpenSkiMap -> scene metres from UTM 12N (X0,Y0) below
import json
from pyproj import Transformer
T=Transformer.from_crs(4326,26912,always_xy=True)
X0,Y0=335042,4171299
def loc(c): x,y=T.transform(c[0],c[1]); return [round(x-X0,1),round(y-Y0,1)]
out={'runs':[],'lifts':[]}
for kind,fn in (('lifts','../ski/ut_lifts.geojson'),('runs','../ski/ut_runs.geojson')):
    d=json.load(open(fn))
    for f in d['features']:
        g=f['geometry'];p=f['properties']
        if g['type']=='LineString': cs=g['coordinates']
        elif g['type']=='Polygon': cs=g['coordinates'][0]
        else: continue
        if not any(-112.9064<c[0]<-112.7644 and 37.6375<c[1]<37.7504 for c in cs): continue
        areas=[(a.get('properties') or a).get('name') for a in p.get('skiAreas',[])]
        out[kind].append({'t':g['type'],'c':[loc(c) for c in cs],'z':[c[2] if len(c)>2 else None for c in cs],'n':p.get('name'),'d':p.get('difficulty'),'k':p.get('liftType') or p.get('type'),'a':areas,'st':p.get('status')})
    print(kind,len(out[kind]),flush=True)
json.dump(out,open('ski_local.json','w'))
