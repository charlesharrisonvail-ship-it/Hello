# LiDAR -> 1 m ground (DTM), surface (DSM), building mask, tree list for one neighbourhood patch.
# usage: python3 lidar_prep.py area E0 N0 E1 N1      (scene metres)
import sys, csv, json, numpy as np
from scipy import ndimage as nd
from PIL import Image, ImageDraw
from pyproj import Transformer
csv.field_size_limit(10**9)
area = sys.argv[1]; E0, N0, E1, N1 = map(float, sys.argv[2:6]); R = 1.0
X0, Y0 = 380731, 4382425
d = np.load(f'{area}.npz'); x, y, z, c, rn, nr = [d[k] for k in 'xyzcrn']
keep = (c != 7) & (c != 18) & (x >= E0) & (x < E1) & (y >= N0) & (y < N1)
x, y, z, c, rn, nr = x[keep], y[keep], z[keep], c[keep], rn[keep], nr[keep]
W, H = int((E1 - E0) / R), int((N1 - N0) / R)
col = ((x - E0) / R).astype(int).clip(0, W - 1); row = ((N1 - y) / R).astype(int).clip(0, H - 1)
idx = row * W + col
def agg(v, m, fn, fill):
    a = np.full(W * H, fill, 'f4'); fn.at(a, idx[m], v[m]); return a.reshape(H, W)
g = c == 2
dtm = agg(z, g, np.minimum, 1e9); has = dtm < 1e8
# fill holes from nearest ground, then gentle smooth
ii = nd.distance_transform_edt(~has, return_distances=False, return_indices=True)
dtm = dtm[tuple(ii)]; dtm = nd.gaussian_filter(dtm, 0.7)
dsm = agg(z, np.ones_like(g), np.maximum, -1e9); dsm[dsm < -1e8] = dtm[dsm < -1e8]
hag = z - dtm.ravel()[idx]
hi = hag > 2.0
cnt_hi = np.bincount(idx[hi], minlength=W * H).reshape(H, W).astype('f4')
single_hi = np.bincount(idx[hi & (nr == 1)], minlength=W * H).reshape(H, W).astype('f4')
frac1 = nd.uniform_filter(single_hi, 3) / np.maximum(nd.uniform_filter(cnt_hi, 3), 1e-3)
ndsm = dsm - dtm
# Overture footprints
T = Transformer.from_crs(4326, 26913, always_xy=True)
fp = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(fp); nfp = 0
for b in csv.DictReader(open('dl/buildings.csv')):
    w = b['wkt']
    if not w.startswith('POLYGON'): continue
    ring = w[w.index('((') + 2:].split(')')[0]
    pts = [tuple(map(float, p.split())) for p in ring.split(',')]
    ex, ny = T.transform([p[0] for p in pts], [p[1] for p in pts])
    P = [((e - X0 - E0) / R, (N1 - (n - Y0)) / R) for e, n in zip(ex, ny)]
    if all(0 <= p[0] < W and 0 <= p[1] < H for p in P): dr.polygon(P, fill=255); nfp += 1
fp = np.asarray(fp) > 0
rough = nd.generic_filter(ndsm, np.std, size=3) if False else np.abs(ndsm - nd.median_filter(ndsm, 3))
lid = (ndsm > 2.5) & (frac1 > 0.72) & (rough < 0.8)
lid = nd.binary_opening(lid, iterations=1)
bld = (fp & (ndsm > 1.8)) | lid
bld = nd.binary_closing(bld, iterations=1); bld = nd.binary_fill_holes(bld)
lab, nl = nd.label(bld); sz = nd.sum(bld, lab, range(1, nl + 1))
bld = np.isin(lab, 1 + np.where(sz >= 35)[0])
lab, nl = nd.label(bld)
# drop tall, small 'buildings' that are really tree clumps
for b_ in range(1, nl + 1):
    m_ = lab == b_; h_ = np.percentile(ndsm[m_], 90); a_ = m_.sum()
    if (h_ > 20 and a_ < 600) or h_ > 30: bld[m_] = False
lab, nl = nd.label(bld)
print(area, 'grid', W, H, 'footprints', nfp, 'buildings', nl, flush=True)
# trees: canopy outside buildings, local maxima
chm = np.where(bld, 0, ndsm); chm = nd.gaussian_filter(np.clip(chm, 0, 45), 0.8)
veg = (chm > 3) & ~nd.binary_dilation(bld, iterations=1)
mx = nd.maximum_filter(chm, size=5)
tops = veg & (chm >= mx - 1e-3)
tr, tc = np.nonzero(tops)
trees = []
for r_, c_ in zip(tr, tc):
    h = float(chm[r_, c_]); e = E0 + (c_ + 0.5) * R; n = N1 - (r_ + 0.5) * R
    trees.append([round(e, 1), round(n, 1), round(float(dtm[r_, c_]), 2), round(h, 1)])
print('trees', len(trees), flush=True)
np.save(f'ski/{area}_dtm.npy', dtm.astype('f4')); np.save(f'ski/{area}_dsm.npy', dsm.astype('f4'))
np.save(f'ski/{area}_bld.npy', lab.astype('i4'))
json.dump({'ext': [E0, N0, E1, N1], 'res': R, 'W': W, 'H': H}, open(f'ski/{area}_meta.json', 'w'))
json.dump(trees, open(f'ski/{area}_trees_raw.json', 'w'))
v = np.zeros((H, W, 3), 'u1'); v[..., 0] = (np.clip(chm / 25, 0, 1) * 255).astype('u1'); v[bld] = (255, 255, 255)
v[..., 1] = np.maximum(v[..., 1], (fp * 120).astype('u1')); Image.fromarray(v).save(f'{area}_masks.png')
