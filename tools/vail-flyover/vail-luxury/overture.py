# Overture buildings, roads and streams for Vail (anonymous S3; unset AWS_* first)
import duckdb, json
from pyproj import Transformer
c=duckdb.connect(); c.execute("INSTALL spatial; LOAD spatial; INSTALL httpfs; LOAD httpfs; SET s3_region='us-west-2'; CREATE SECRET (TYPE s3, PROVIDER config, KEY_ID '', SECRET '', REGION 'us-west-2');")
a,b,cc,d=-106.4253,39.5468,-106.2800,39.6592
c.execute("SET threads=8")
R='s3://overturemaps-us-west-2/release/2026-11-18.0'
c.execute(f"""COPY (SELECT class, names.primary nm, ST_AsText(geometry) wkt FROM read_parquet('{R}/theme=transportation/type=segment/*',hive_partitioning=1)
WHERE bbox.xmin<{cc} AND bbox.xmax>{a} AND bbox.ymin<{d} AND bbox.ymax>{b} AND subtype='road') TO 'dl/roads.csv' (HEADER)""")
c.execute(f"""COPY (SELECT id, height, num_floors, subtype, class, ST_AsText(geometry) wkt FROM read_parquet('{R}/theme=buildings/type=building/*', hive_partitioning=1)
WHERE bbox.xmin > {a} AND bbox.xmax < {cc} AND bbox.ymin > {b} AND bbox.ymax < {d}) TO 'dl/buildings.csv' (HEADER)""")
w=c.execute(f"""SELECT names.primary, ST_AsText(geometry) FROM read_parquet('{R}/theme=base/type=water/*',hive_partitioning=1)
WHERE bbox.xmin<{cc} AND bbox.xmax>{a} AND bbox.ymin<{d} AND bbox.ymax>{b} AND ST_GeometryType(geometry) IN ('LINESTRING','MULTILINESTRING')""").fetchall()
t=Transformer.from_crs(4326,26913,always_xy=True); out=[]
for n,wkt in w:
    parts=wkt[len('MULTILINESTRING'):].strip()[1:-1].split('),') if wkt.startswith('MULTILINESTRING') else [wkt[len('LINESTRING'):].strip()]
    for p in parts:
        pts=[tuple(map(float,q.split())) for q in p.strip().strip('()').split(',')]
        x,y=t.transform([q[0] for q in pts],[q[1] for q in pts])
        out.append({'n':n,'c':[[round(a-380731,1),round(b-4382425,1)] for a,b in zip(x,y)]})
json.dump(out,open('dl/rivers.json','w'))
print(c.execute("select count(*) from 'dl/roads.csv'").fetchall(), c.execute("select count(*),count(height),count(num_floors) from 'dl/buildings.csv'").fetchall(), len(out), sorted(set(o['n'] for o in out if o['n'])))
