# Large homes near the three villages: Overture footprints of 450-1800 m2 (about 4,800-19,000 sq ft on the ground floor),
# residential or unclassified, outside the commercial cores. Public footprints carry no build year, so "new" is not claimed.
import csv, json, numpy as np
from pyproj import Transformer
tr=Transformer.from_crs(4326,26913,always_xy=True)
def sc(lo,la): x,y=tr.transform(lo,la); return x-380731,y-4382425
CORES=[(-106.3925,39.6405,-106.3825,39.6450),  # Lionshead core
       (-106.3790,39.6390,-106.3685,39.6445),  # Vail Village core + Gondola One + Solaris
       (-106.3700,39.6370,-106.3640,39.6400),  # Golden Peak base
       (-106.4040,39.6365,-106.3960,39.6415),  # Cascade Village
       (-106.4300,39.6380,-106.3940,39.6480)]  # I-70 / West Vail commercial strip
CB=[(*sc(a,b),*sc(c,d)) for a,b,c,d in CORES]
ZONE=(*sc(-106.395,39.630),*sc(-106.340,39.655))
out=[]
for row in csv.DictReader(open('buildings.csv')):
    if row['subtype'] not in ('','residential') or row['class'] not in ('','residential','house','detached'): continue
    w=row['wkt']
    if not w.startswith('POLYGON'): continue
    pts=[tuple(map(float,q.split())) for q in w[len('POLYGON'):].strip().lstrip('(').split(')')[0].split(',')]
    x,y=tr.transform(np.array([p[0] for p in pts]),np.array([p[1] for p in pts])); x-=380731; y-=4382425
    a=0.5*abs(np.dot(x,np.roll(y,1))-np.dot(y,np.roll(x,1)))
    if not 450<=a<=1800: continue
    cx,cy=x.mean(),y.mean()
    if not (ZONE[0]<cx<ZONE[2] and ZONE[1]<cy<ZONE[3]): continue
    if any(c[0]<cx<c[2] and c[1]<cy<c[3] for c in CB): continue
    out.append([round(cx,1),round(cy,1),round(a)])
json.dump(out,open('ski/bighomes_vl.json','w'))
print(len(out),'large homes; median footprint',np.median([o[2] for o in out]) if out else 0,'m2')
