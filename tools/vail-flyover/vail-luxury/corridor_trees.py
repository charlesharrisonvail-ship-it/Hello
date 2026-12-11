# Hillside forest around the neighbourhoods: tree tops from the LiDAR canopy (2 m grid), typed from the 2 m photo.
import glob, json, csv, numpy as np
from scipy import ndimage as nd
from PIL import Image, ImageDraw
from pyproj import Transformer
Image.MAX_IMAGE_PIXELS = None; csv.field_size_limit(10**9)
E0, N0, E1, N1, R = -1500, 4600, 7600, 9000, 2.0
W, H = int((E1 - E0) / R), int((N1 - N0) / R)
gmin = np.full(W * H, 1e9, 'f4'); smax = np.full(W * H, -1e9, 'f4')
hi_n = np.zeros(W * H, 'f4'); hi_1 = np.zeros(W * H, 'f4')
fs = glob.glob('laz_corr/*.npz'); print('nodes', len(fs), flush=True)
for i, f in enumerate(fs):
    d = np.load(f); x, y, z, c, nr = d['x'], d['y'], d['z'], d['c'], d['n']
    m = (x >= E0) & (x < E1) & (y >= N0) & (y < N1) & (c != 7) & (c != 18)
    x, y, z, c, nr = x[m], y[m], z[m], c[m], nr[m]
    idx = ((N1 - y) / R).astype(int).clip(0, H - 1) * W + ((x - E0) / R).astype(int).clip(0, W - 1)
    g = c == 2; np.minimum.at(gmin, idx[g], z[g]); np.maximum.at(smax, idx, z)
    if i % 500 == 0: print(i, flush=True)
gmin = gmin.reshape(H, W); smax = smax.reshape(H, W)
has = gmin < 1e8; ii = nd.distance_transform_edt(~has, return_distances=False, return_indices=True)
dtm = nd.gaussian_filter(gmin[tuple(ii)], 0.8); smax[smax < -1e8] = dtm[smax < -1e8]
chm = np.clip(smax - dtm, 0, 45)
# exclude the LiDAR patches (their trees come from 1 m data) and building footprints
mask = np.ones((H, W), bool)
for a in ('west', 'booth'):
    m = json.load(open(f'ski/{a}_meta.json'))['ext']; pad = 30
    c0, c1 = int((m[0] + pad - E0) / R), int((m[2] - pad - E0) / R); r0, r1 = int((N1 - m[3] + pad) / R), int((N1 - m[1] - pad) / R)
    mask[max(r0, 0):r1, max(c0, 0):c1] = False
T = Transformer.from_crs(4326, 26913, always_xy=True); X0, Y0 = 380731, 4382425
fp = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(fp)
for b in csv.DictReader(open('dl/buildings.csv')):
    w = b['wkt']
    if not w.startswith('POLYGON'): continue
    pts = [tuple(map(float, p.split())) for p in w[w.index('((') + 2:].split(')')[0].split(',')]
    ex, ny = T.transform([p[0] for p in pts], [p[1] for p in pts])
    dr.polygon([((e - X0 - E0) / R, (N1 - (n - Y0)) / R) for e, n in zip(ex, ny)], fill=255)
fpm = nd.binary_dilation(np.asarray(fp) > 0, iterations=2)
roads = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(roads)
for r in csv.DictReader(open('dl/roads.csv')):
    w = r['wkt']
    if not w.startswith('LINESTRING'): continue
    pts = [tuple(map(float, p.split())) for p in w[w.index('(') + 1:-1].split(',')]
    ex, ny = T.transform([p[0] for p in pts], [p[1] for p in pts])
    dr.line([((e - X0 - E0) / R, (N1 - (n - Y0)) / R) for e, n in zip(ex, ny)], fill=255, width=6 if r['class'] == 'motorway' else 3)
ok = mask & ~fpm & (np.asarray(roads) == 0)
cs = nd.gaussian_filter(chm, 0.6)
tops = (cs > 4) & (cs >= nd.maximum_filter(cs, 3) - 1e-3) & ok
# photo for type: 2 m detail mosaic, D box (-3000,-4000)-(9288,8288)
mos = Image.new('RGB', (6144, 6144))
for r in range(3):
    for c in range(3): mos.paste(Image.open(f'dl/m_{r}_{c}.jpg').convert('RGB'), (c * 2048, (2 - r) * 2048))
ph = np.asarray(mos).astype('f4') / 255
rr, cc = np.nonzero(tops); out = []
for r_, c_ in zip(rr, cc):
    e = E0 + (c_ + 0.5) * R; n = N1 - (r_ + 0.5) * R
    pr, pc = int((8288 - n) / 2), int((e + 3000) / 2)
    p = ph[pr - 1:pr + 2, pc - 1:pc + 2].reshape(-1, 3).mean(0)
    gold = ((p[0] + p[1]) / 2 - p[2]) > 0.12 and p.max() > 0.30
    out.append([round(e, 1), round(n, 1), round(float(dtm[r_, c_]), 1), round(float(cs[r_, c_]), 1), 1 if gold else 0])
json.dump(out, open('ski/corr_trees.json', 'w')); print('corridor trees', len(out), 'aspen', sum(t[4] for t in out), flush=True)
np.save('ski/corr_dtm.npy', dtm.astype('f4'))
