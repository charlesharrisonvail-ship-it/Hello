import json,sys
for k in ('lifts','runs'):
    d=json.load(open(k+'.geojson'))
    keep=[]
    for f in d['features']:
        g=f['geometry']
        cs=g['coordinates'] if g['type']=='LineString' else g['coordinates'][0] if g['type']=='Polygon' else []
        if cs and any(-109.05<c[0]<-103 and 31.3<c[1]<37.0 for c in cs): keep.append(f)
    json.dump({'type':'FeatureCollection','features':keep},open('nm_'+k+'.geojson','w'))
    print(k,len(keep),flush=True)
