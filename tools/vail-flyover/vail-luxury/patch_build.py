# Neighbourhood patch: 0.4 m winter ground texture with baked sun shadows, roof/wall meshes from LiDAR,
# typed tree list (spruce/fir vs bare aspen).  usage: python3 patch_build.py area tiletag GX GY nr nc
import sys, csv, json, numpy as np
from scipy import ndimage as nd
from PIL import Image, ImageDraw
from pyproj import Transformer
from winter_tex import gf, SUN_AZ, SUN_ALT, snow_col
Image.MAX_IMAGE_PIXELS = None; csv.field_size_limit(10**9)
area, tag = sys.argv[1], sys.argv[2]; GX, GY, NR, NC = map(int, sys.argv[3:7])
X0, Y0 = 380731, 4382425; TILE = 1024; TP = 2560; PX = TILE / TP      # 0.4 m
meta = json.load(open(f'ski/{area}_meta.json')); E0, N0, E1, N1 = meta['ext']
dtm = np.load(f'ski/{area}_dtm.npy'); dsm = np.load(f'ski/{area}_dsm.npy'); lab = np.load(f'ski/{area}_bld.npy')
H1, W1 = dtm.shape
# photo mosaic cropped to the patch at 0.4 m
mos = Image.new('RGB', (NC * TP, NR * TP))
for r in range(NR):
    for c in range(NC): mos.paste(Image.open(f'dl/{tag}_{r}_{c}.jpg').convert('RGB'), (c * TP, (NR - 1 - r) * TP))
top = GY + NR * TILE
box = (int(round((E0 - GX) / PX)), int(round((top - N1) / PX)), int(round((E1 - GX) / PX)), int(round((top - N0) / PX)))
ph = np.asarray(mos.crop(box)).astype('f4') / 255; H, W = ph.shape[:2]
print(area, 'texture', W, H, flush=True)
up = lambda a, order=1: nd.zoom(a, (H / a.shape[0], W / a.shape[1]), order=order)
# --- baked sun shadows from the LiDAR surface (1 m grid) ---
az, alt = np.radians(SUN_AZ), np.radians(SUN_ALT)
dx, dy = np.sin(az), -np.cos(az)                 # step toward the sun in (col, row)
surf = nd.maximum_filter(dsm, 2)
sh = np.zeros_like(dsm); t = np.tan(alt)
for k in range(1, 140):
    oc, orow = dx * k, dy * k
    shifted = nd.shift(surf, (-orow, -oc), order=1, mode='nearest')
    sh = np.maximum(sh, np.clip((shifted - (dsm + 0.3) - k * t) / 1.5, 0, 1))
sh = nd.gaussian_filter(sh, 0.8)
ndsm = dsm - dtm; bld = lab > 0
canopy = (ndsm > 2.5) & ~bld
# --- ground: snow lit by the sun over the LiDAR terrain, photo detail kept ---
e = up(dtm); gy, gx = np.gradient(nd.gaussian_filter(e, 2.5 / PX), PX); gy = -gy
sx, sy, sz = np.sin(az) * np.cos(alt), np.cos(az) * np.cos(alt), np.sin(alt)
hs = np.clip((-gx * sx - gy * sy + sz) / np.sqrt(gx * gx + gy * gy + 1), 0, 1)
SH = up(sh); CAN = np.clip(up(nd.gaussian_filter(canopy.astype('f4'), 1.2)), 0, 1)
lum = ph @ np.array([0.3, 0.55, 0.15], 'f4'); v = ph.max(-1); sat = (v - ph.min(-1)) / (v + 1e-4)
det = np.clip((lum - nd.gaussian_filter(lum, 2.5)) * 1.6, -0.2, 0.2)
light = hs * (1 - 0.82 * SH)
SL = np.array([1.0, 0.965, 0.91], 'f4'); SS = np.array([0.58, 0.66, 0.83], 'f4')
snow = SS + (SL - SS) * np.clip(light / 0.7, 0, 1)[..., None] ** 0.8
snow = np.clip(snow + det[..., None] * 0.18 * (1 - CAN[..., None]), 0, 1)
# needle litter and tree wells under canopy
rng = np.random.default_rng(3); n = nd.gaussian_filter(rng.standard_normal((H, W)).astype('f4'), 2)
snow = snow * (1 - 0.10 * CAN[..., None]) + np.array([0.40, 0.42, 0.48]) * 0.10 * CAN[..., None] * (0.7 + 0.3 * np.clip(n, -1, 1)[..., None])
col = snow
# plowed pavement: Overture roads + driveways that read as pavement in the photo
T = Transformer.from_crs(4326, 26913, always_xy=True)
rm = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(rm)
WID = {'motorway': 22, 'trunk': 16, 'primary': 12, 'secondary': 10, 'tertiary': 9, 'residential': 7.5, 'service': 5, 'unclassified': 7}
for rrow in csv.DictReader(open('dl/roads.csv')):
    w = rrow['wkt']
    if not w.startswith('LINESTRING'): continue
    pts = [tuple(map(float, p.split())) for p in w[w.index('(') + 1:-1].split(',')]
    ex, ny = T.transform([p[0] for p in pts], [p[1] for p in pts])
    P = [((a - X0 - E0) / PX, (N1 - (b - Y0)) / PX) for a, b in zip(ex, ny)]
    if all(p[0] < -200 or p[0] > W + 200 for p in P) or all(p[1] < -200 or p[1] > H + 200 for p in P): continue
    dr.line(P, fill=255, width=max(2, int(WID.get(rrow['class'], 6) / PX)), joint='curve')
road = np.asarray(rm).astype('f4') / 255
ND = up(ndsm); BL = up(bld.astype('f4'), 0) > 0.5
drive = ((sat < 0.13) & (v > 0.38) & (v < 0.85) & (ND < 0.6) & ~BL).astype('f4')
drive = nd.binary_opening(drive > 0, iterations=2).astype('f4')
lab_d, nl = nd.label(drive > 0); sz_ = nd.sum(drive > 0, lab_d, range(1, nl + 1))
drive = np.isin(lab_d, 1 + np.where(sz_ > 120)[0]).astype('f4')
pave = np.clip(nd.gaussian_filter(road, 1.5), 0, 1)
tracks = np.clip(nd.gaussian_filter(rng.standard_normal((H, W)).astype('f4'), (0.6, 6)), -1, 1)[..., None]
asph = np.array([0.60, 0.61, 0.64]) * (0.62 + 0.45 * light[..., None]) + tracks * 0.05
edge = np.clip(nd.gaussian_filter(pave, 4) - pave, 0, 1)[..., None]   # plow berms
col = col * (1 - 0.85 * pave[..., None]) + asph * 0.85 * pave[..., None]
col = col + edge * 0.15
# Gore Creek and other streams: open dark water with snowy banks
wm = Image.new('L', (W, H), 0); dw = ImageDraw.Draw(wm)
for rv in [r for r in json.load(open('dl/rivers.json')) if r['n'] == 'Gore Creek']:
    P = [((a - E0) / PX, (N1 - b) / PX) for a, b in rv['c']]
    dw.line(P, fill=255, width=int((4.5 if rv['n'] == 'Gore Creek' else 1.5) / PX), joint='curve')
ice = np.clip(nd.gaussian_filter(rng.standard_normal((H, W)).astype('f4'), 8) * 3, 0, 1)
wat = (nd.gaussian_filter(np.asarray(wm).astype('f4') / 255, 2.0) * (1 - ice))[..., None]
col = col * (1 - wat) + np.array([0.20, 0.25, 0.29]) * wat
# soft fade at the patch edge so it melts into the wider terrain texture
fx = np.minimum(np.arange(W), W - 1 - np.arange(W)) * PX; fy = np.minimum(np.arange(H), H - 1 - np.arange(H)) * PX
alpha = np.clip(np.minimum(fx[None, :], fy[:, None]) / 40, 0, 1)
rgba = np.dstack([np.clip(col, 0, 1), alpha]); Image.fromarray((rgba * 255).astype('u1')).save(f'ski/{area}_tex.png')
Image.fromarray((np.clip(col, 0, 1) * 255).astype('u1')).save(f'{area}_tex_preview.jpg', quality=88)
# --- ground mesh (2 m) ---
g2 = dtm[::2, ::2].astype('f4'); np.save(f'ski/{area}_g2.npy', g2); g2.tofile(f'ski/{area}_g2.f32')
# --- buildings: roof heightfield on cell centres, walls on open edges ---
def planefit(z, m, k=5):
    # local least-squares plane through each roof cell's k x k neighbourhood (same building only)
    H_, W_ = z.shape; yy, xx = np.mgrid[0:H_, 0:W_].astype('f8'); w = m.astype('f8'); zz = np.where(m, z, 0).astype('f8')
    U = lambda a: nd.uniform_filter(a, k, mode='nearest')
    sw = U(w); sx = U(w * xx); sy = U(w * yy); sz = U(w * zz); sxx = U(w * xx * xx); syy = U(w * yy * yy); sxy = U(w * xx * yy); sxz = U(w * xx * zz); syz = U(w * yy * zz)
    A = np.stack([np.stack([sxx, sxy, sx], -1), np.stack([sxy, syy, sy], -1), np.stack([sx, sy, sw], -1)], -2)
    b = np.stack([sxz, syz, sz], -1)
    ok = sw > 6 / k ** 2
    A[~ok] = np.eye(3); b[~ok] = 0
    sol = np.linalg.solve(A + np.eye(3) * 1e-9, b[..., None])[..., 0]
    out = sol[..., 0] * xx + sol[..., 1] * yy + sol[..., 2]
    return np.where(ok & m, out, z).astype('f4')
roofz = nd.median_filter(dsm, 3)
for b_ in range(1, lab.max() + 1): pass
roofz = planefit(roofz, lab > 0, 3)
php = nd.zoom(nd.gaussian_filter(ph, (1.2, 1.2, 0)), (H1 / H, W1 / W, 1), order=1)   # photo at 1 m
pos, colr, wall, bid = [], [], [], []
rng = np.random.default_rng(7)
nb = lab.max()
cov = rng.uniform(0.7, 0.97, nb + 1)
def V(r, c): return [E0 + (c + 0.5), float(roofz[r, c]), -(N1 - (r + 0.5))]
for b in range(1, nb + 1):
    sl = nd.find_objects((lab == b).astype(int))[0]
    rr, cc = np.nonzero(lab[sl] == b); rr += sl[0].start; cc += sl[1].start
    S = set(zip(rr.tolist(), cc.tolist())); edges = {}
    tris = []
    for (r, c) in S:
        q = [(r, c), (r, c + 1), (r + 1, c + 1), (r + 1, c)]
        inn = [p in S for p in q]
        if all(inn): tris += [(q[0], q[3], q[1]), (q[1], q[3], q[2])]
        elif sum(inn) == 3:
            t3 = [p for p, i in zip(q, inn) if i]; tris.append(tuple(t3) if q.index(t3[1]) - q.index(t3[0]) == 1 else tuple(t3))
    gz = float(np.median(dtm[rr, cc]))
    cap = float(np.percentile(roofz[rr, cc], 97)); roofz[rr, cc] = np.minimum(roofz[rr, cc], cap)
    for t in tris:
        # consistent upward winding
        a, b2, c2 = [np.array(V(*p)) for p in t]
        nrm = np.cross(b2 - a, c2 - a)
        if nrm[1] < 0: t = (t[0], t[2], t[1]); nrm = -nrm
        for p in t:
            pos += V(*p)
            ph1 = php[p[0], p[1]]; flat = np.clip(nrm[1] / (np.linalg.norm(nrm) + 1e-6), 0, 1)
            k = np.clip(cov[b] * (0.35 + 0.65 * flat ** 3), 0, 1)
            roofc = np.clip(ph1 * 0.65, 0, 1)
            colr += list(roofc * (1 - k) + np.array([1.0, 1.0, 1.0]) * k)
            wall.append(0); bid.append(b)
        for i in range(3):
            e_ = tuple(sorted((t[i], t[(i + 1) % 3]))); edges[e_] = edges.get(e_, 0) + 1
    for (p, q_), n_ in edges.items():
        if n_ != 1: continue
        a, b2 = V(*p), V(*q_)
        ga, gb = float(dtm[p]) - 0.6, float(dtm[q_]) - 0.6
        quad = [a, b2, [b2[0], gb, b2[2]], a, [b2[0], gb, b2[2]], [a[0], ga, a[2]]]
        for vtx in quad:
            pos += vtx; colr += [0.5, 0.5, 0.5]; wall.append(1); bid.append(b)
pos = np.array(pos, 'f4'); colr = np.array(colr, 'f4'); wall = np.array(wall, 'f4'); bid = np.array(bid, 'f4')
# walls face outward: flip quads whose normal points into the building
P3 = pos.reshape(-1, 3, 3); Wm = wall.reshape(-1, 3)[:, 0] == 1
cen = np.zeros((nb + 1, 2))
for b in range(1, nb + 1):
    rr, cc = np.nonzero(lab == b); cen[b] = [E0 + cc.mean() + 0.5, -(N1 - rr.mean() - 0.5)]
B3 = bid.reshape(-1, 3)[:, 0].astype(int)
nrm = np.cross(P3[:, 1] - P3[:, 0], P3[:, 2] - P3[:, 0]); mid = P3.mean(1)
outv = mid[:, [0, 2]] - cen[B3]
flip = Wm & ((nrm[:, 0] * outv[:, 0] + nrm[:, 2] * outv[:, 1]) < 0)
P3[flip] = P3[flip][:, [0, 2, 1]]; pos = P3.reshape(-1)
pos.tofile(f'ski/{area}_bpos.f32'); colr.tofile(f'ski/{area}_bcol.f32'); wall.tofile(f'ski/{area}_bwall.f32'); bid.tofile(f'ski/{area}_bid.f32')
print('building tris', len(pos) // 9, flush=True)
# --- trees: type from the autumn photo (gold aspen vs dark evergreen) ---
tr = json.load(open(f'ski/{area}_trees_raw.json')); out = []
for e_, n_, z_, h in tr:
    c_ = int((e_ - E0) / PX); r_ = int((N1 - n_) / PX)
    if not (2 < c_ < W - 3 and 2 < r_ < H - 3): continue
    p = ph[r_ - 3:r_ + 4, c_ - 3:c_ + 4].reshape(-1, 3).mean(0)
    gold = ((p[0] + p[1]) / 2 - p[2]) > 0.13 and p.max() > 0.33
    out.append([e_, n_, round(z_, 2), h, 1 if gold else 0])
json.dump(out, open(f'ski/{area}_trees.json', 'w')); print('trees', len(out), 'aspen', sum(t[4] for t in out), flush=True)
