# corridor lifts/runs from OpenSkiMap, to scene metres
import json,sys
from pyproj import Transformer
T=Transformer.from_crs(4326,26913,always_xy=True)
X0,Y0=360123,4380285
B=(-4000,-15000,54000,13000)
def loc(c): x,y=T.transform(c[0],c[1]); return [round(x-X0,1),round(y-Y0,1)]
out={'runs':[],'lifts':[]}
for kind,fn in (('lifts','../ski/lifts.geojson'),('runs','../ski/runs.geojson')):
    d=json.load(open(fn))
    for f in d['features']:
        g=f['geometry'];p=f['properties']
        if g['type']=='LineString': cs=[g['coordinates']]
        elif g['type']=='Polygon': cs=[g['coordinates'][0]]
        else: continue
        c0=cs[0][0]
        if not(-106.75<c0[0]<-105.9 and 39.35<c0[1]<39.75): continue
        L=[loc(c) for c in cs[0]]
        if not any(B[0]<x<B[2] and B[1]<y<B[3] for x,y in L): continue
        areas=[ (a.get('properties') or a).get('name') for a in p.get('skiAreas',[])]
        out[kind].append({'t':g['type'],'c':L,'n':p.get('name'),'d':p.get('difficulty'),'k':p.get('liftType') or p.get('type'),'a':areas,'st':p.get('status')})
    print(kind,len(out[kind]),flush=True)
json.dump(out,open('corr_local.json','w'))
