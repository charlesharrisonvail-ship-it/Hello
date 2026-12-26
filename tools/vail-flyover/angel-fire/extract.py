# Aspen lifts/runs from OpenSkiMap -> scene metres from UTM 13N (X0,Y0) below
import json
from pyproj import Transformer
T=Transformer.from_crs(4326,26913,always_xy=True)
X0,Y0=473521,4024801
def loc(c): x,y=T.transform(c[0],c[1]); return [round(x-X0,1),round(y-Y0,1)]
out={'runs':[],'lifts':[]}
for kind,fn in (('lifts','../ski/nm_lifts.geojson'),('runs','../ski/nm_runs.geojson')):
    d=json.load(open(fn))
    for f in d['features']:
        g=f['geometry'];p=f['properties']
        if g['type']=='LineString': cs=g['coordinates']
        elif g['type']=='Polygon': cs=g['coordinates'][0]
        else: continue
        if not any(-105.3289<c[0]<-105.1915 and 36.3318<c[1]<36.4429 for c in cs): continue
        areas=[(a.get('properties') or a).get('name') for a in p.get('skiAreas',[])]
        out[kind].append({'t':g['type'],'c':[loc(c) for c in cs],'z':[c[2] if len(c)>2 else None for c in cs],'n':p.get('name'),'d':p.get('difficulty'),'k':p.get('liftType') or p.get('type'),'a':areas,'st':p.get('status')})
    print(kind,len(out[kind]),flush=True)
json.dump(out,open('ski_local.json','w'))
