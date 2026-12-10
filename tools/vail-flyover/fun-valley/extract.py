# Aspen lifts/runs from OpenSkiMap -> scene metres from UTM 13N (X0,Y0) below
import json
from pyproj import Transformer
T=Transformer.from_crs(4326,26913,always_xy=True)
X0,Y0=480944,4375205
def loc(c): x,y=T.transform(c[0],c[1]); return [round(x-X0,1),round(y-Y0,1)]
out={'runs':[],'lifts':[]}
for kind,fn in (('lifts','../ski/co_lifts.geojson'),('runs','../ski/co_runs.geojson')):
    d=json.load(open(fn))
    for f in d['features']:
        g=f['geometry'];p=f['properties']
        if g['type']=='LineString': cs=g['coordinates']
        elif g['type']=='Polygon': cs=g['coordinates'][0]
        else: continue
        if not any(-105.2569<c[0]<-105.1136 and 39.4902<c[1]<39.6011 for c in cs): continue
        areas=[(a.get('properties') or a).get('name') for a in p.get('skiAreas',[])]
        out[kind].append({'t':g['type'],'c':[loc(c) for c in cs],'z':[c[2] if len(c)>2 else None for c in cs],'n':p.get('name'),'d':p.get('difficulty'),'k':p.get('liftType') or p.get('type'),'a':areas,'st':p.get('status')})
    print(kind,len(out[kind]),flush=True)
json.dump(out,open('ski_local.json','w'))
