# Trail-map run labels for Steamboat (OpenSkiMap names), scene metres from UTM 13N (345000, 4478000)
import duckdb, json
from pyproj import Transformer
c=duckdb.connect(); c.execute("INSTALL spatial; LOAD spatial;")
rows=c.execute("""select name, difficulty,
 case when ST_GeometryType(geom)='LINESTRING' then ST_X(ST_LineInterpolatePoint(geom,0.4)) else ST_X(ST_Centroid(geom)) end x,
 case when ST_GeometryType(geom)='LINESTRING' then ST_Y(ST_LineInterpolatePoint(geom,0.4)) else ST_Y(ST_Centroid(geom)) end y,
 ST_Length(geom) L from ST_Read('../ski/runs.geojson') where ST_Intersects(geom, ST_MakeEnvelope(-106.80,40.43,-106.735,40.475))
 and name is not null and list_contains(uses,'downhill')""").fetchall()
t=Transformer.from_crs(4326,26913,always_xy=True); best={}
for n,d,x,y,L in rows:
    if any(k in n.lower() for k in ['catwalk','road','access','connector','trail to','lift line','liftline','bridge','traverse','cut off','loop']): continue
    if n not in best or L>best[n][4]: best[n]=(n,d,x,y,L)
out=[]
for n,d,x,y,L in best.values():
    X,Y=t.transform(x,y); out.append([n,d or '',round(X-345000),round(Y-4478000)])
json.dump(out,open('ski/runs_lbl.json','w')); print(len(out))

# Second cut: label only the runs the reel actually skis, at their midpoint on the route
# (a full trail-map label set cluttered the frame and bled into the lift graphics).
SKIED=[["Sideburn","advanced",6335,1359],["Rainbow Upper","intermediate",5862,1706],
       ["Why Not Upper","easy",5203,1551],["Why Not Lower","easy",4217,2694],["Right-o-Way","easy",3301,2767]]
json.dump(SKIED,open('ski/runs_lbl.json','w')); print('skied labels',len(SKIED))
