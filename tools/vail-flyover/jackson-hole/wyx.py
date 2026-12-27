import json,sys
for k in ('lifts','runs'):
    d=json.load(open(k+'.geojson'))
    keep=[]
    for f in d['features']:
        g=f['geometry']
        cs=g['coordinates'] if g['type']=='LineString' else g['coordinates'][0] if g['type']=='Polygon' else []
        if cs and any(-111.06<c[0]<-104.05 and 41.0<c[1]<45.0 for c in cs): keep.append(f)
    json.dump({'type':'FeatureCollection','features':keep},open('wy_'+k+'.geojson','w'))
    print(k,len(keep),flush=True)
