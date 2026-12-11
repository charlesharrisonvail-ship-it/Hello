# USGS 3DEP LiDAR (CO Central Western 2016, public domain) from the open EPT copy on AWS.
# Fetches every point in a lon/lat box and saves scene-frame arrays (UTM 13N minus origin).
# usage: python3 fetch_lidar.py lon0 lat0 lon1 lat1 out.npz [count-only]
import sys, json, os, io, urllib.request, numpy as np, laspy
from concurrent.futures import ThreadPoolExecutor
from pyproj import Transformer
U = 'https://s3-us-west-2.amazonaws.com/usgs-lidar-public/USGS_LPC_CO_Central_Western_2016_LAS_2018'
X0, Y0 = 380731, 4382425
lon0, lat0, lon1, lat1 = map(float, sys.argv[1:5]); out = sys.argv[5]; MAXD = int(sys.argv[6]); count_only = len(sys.argv) > 7
to3857 = Transformer.from_crs(4326, 3857, always_xy=True)
mx0, my0 = to3857.transform(lon0, lat0); mx1, my1 = to3857.transform(lon1, lat1)
ept = json.load(urllib.request.urlopen(U + '/ept.json', timeout=60))
B = ept['bounds']

def get(url, tries=6):
    for k in range(tries):
        try: return urllib.request.urlopen(url, timeout=120).read()
        except Exception as e: err = e
    raise err

def hier(key): return json.loads(get(f'{U}/ept-hierarchy/{key}.json'))

def nb(d, x, y, z):
    s = (B[3] - B[0]) / 2 ** d
    return B[0] + x * s, B[1] + y * s, B[0] + (x + 1) * s, B[1] + (y + 1) * s

nodes = []; H = hier('0-0-0-0'); todo = [(0, 0, 0, 0)]
while todo:
    d, x, y, z = todo.pop(); k = f'{d}-{x}-{y}-{z}'
    if k not in H or d > MAXD: continue
    a, b_, c, e = nb(d, x, y, z)
    if c < mx0 or a > mx1 or e < my0 or b_ > my1: continue
    n = H[k]
    if n == -1: H.update(hier(k)); n = H[k]
    if n > 0: nodes.append((k, n))
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1): todo.append((d + 1, 2 * x + dx, 2 * y + dy, 2 * z + dz))
print('nodes', len(nodes), 'points<=', sum(n for _, n in nodes), flush=True)
if count_only: sys.exit()
toU = Transformer.from_crs(3857, 26913, always_xy=True)
C='laz_'+os.path.basename(out).split('.')[0]; os.makedirs(C, exist_ok=True)
def load(kn):
    k, n = kn; f = f'{C}/{k}.npz'
    if os.path.exists(f): return f
    las = laspy.read(io.BytesIO(get(f'{U}/ept-data/{k}.laz')))
    x, y, z = np.asarray(las.x), np.asarray(las.y), np.asarray(las.z)
    m = (x >= mx0) & (x <= mx1) & (y >= my0) & (y <= my1)
    cl = np.asarray(las.classification)[m]; rn = np.asarray(las.return_number)[m]; nr = np.asarray(las.number_of_returns)[m]
    ux, uy = toU.transform(x[m], y[m])
    np.savez(f, x=(ux - X0).astype('f4'), y=(uy - Y0).astype('f4'), z=z[m].astype('f4'), c=cl.astype('u1'), r=rn.astype('u1'), n=nr.astype('u1'))
    return f
done = 0
with ThreadPoolExecutor(16) as ex:
    fs = []
    for f in ex.map(load, nodes):
        fs.append(f); done += 1
        if done % 200 == 0: print('got', done, flush=True)
if os.environ.get("NOCAT"): print("cached", len(fs)); sys.exit()
P = {k: np.concatenate([np.load(f)[k] for f in fs]) for k in 'xyzcrn'}
np.savez(out, **P); print('saved', out, len(P['x']), 'classes', np.unique(P['c'], return_counts=True))
