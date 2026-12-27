import json,sys
for k in ('lifts','runs'):
    d=json.load(open(k+'.geojson'))
    keep=[]
    for f in d['features']:
        g=f['geometry']
        cs=g['coordinates'] if g['type']=='LineString' else g['coordinates'][0] if g['type']=='Polygon' else []
        if cs and any(-116.05<c[0]<-104.04 and 44.36<c[1]<49.0 for c in cs): keep.append(f)
    json.dump({'type':'FeatureCollection','features':keep},open('mt_'+k+'.geojson','w'))
    print(k,len(keep),flush=True)
