# Photoreal winter ground for the wide terrain: real NAIP tree crowns kept (cooled, snow-dusted), open
# ground snowed with real terrain shading lit by the same late-afternoon sun as the 3D scene.
import numpy as np, json
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
SUN_AZ, SUN_ALT = 235.0, 31.0          # degrees: from the south-west, late afternoon
def gf(x, r):
    if r <= 0: return x
    from scipy.ndimage import gaussian_filter
    return gaussian_filter(x, r) if x.ndim == 2 else np.stack([gaussian_filter(x[..., k], r) for k in range(x.shape[-1])], -1)
def hillshade(e, px_m, smooth_m=10):
    gy, gx = np.gradient(gf(e.astype(np.float32), max(0.0, smooth_m / px_m)), px_m)
    gy = -gy                                    # rows run north -> south
    az, alt = np.radians(SUN_AZ), np.radians(SUN_ALT)
    sx, sy, sz = np.sin(az) * np.cos(alt), np.cos(az) * np.cos(alt), np.sin(alt)
    nx, ny, nz = -gx, -gy, np.ones_like(gx); l = np.sqrt(nx * nx + ny * ny + 1)
    return np.clip((nx * sx + ny * sy + nz * sz) / l, 0, 1), np.degrees(np.arctan(np.hypot(gx, gy)))
SNOW_LIT = np.array([1.0, 0.975, 0.94], 'f4'); SNOW_SH = np.array([0.50, 0.60, 0.80], 'f4')
def snow_col(hs):
    k = np.clip(hs / 0.75, 0, 1)[..., None] ** 0.8
    return SNOW_SH + (SNOW_LIT - SNOW_SH) * k
def winter(rgb, e, px_m, seed=1, built_below=2650):
    a = rgb.astype('f4') / 255; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    v = a.max(-1); sat = (v - a.min(-1)) / (v + 1e-4)
    hs, slope = hillshade(e, px_m)
    vb = gf(v, max(0.6, 1.5 / px_m)); lowv = vb[e < 2900]
    thr = float(np.percentile(lowv, 38)) if lowv.size else 0.3
    conifer = np.clip((thr - vb) / 0.05 + 0.5, 0, 1) * np.clip((g - b) * 6 + 0.9, 0, 1)
    aspen = np.clip(((r + g) / 2 - b - 0.12) / 0.08, 0, 1) * np.clip((v - 0.3) / 0.1, 0, 1) * (e < 3300)
    conifer[e > 3520] = 0; conifer = gf(conifer, 0.5)
    lum = a @ np.array([0.3, 0.55, 0.15], 'f4')
    det = np.clip((lum - gf(lum, 3 / px_m + 0.5)) * 2.2, -0.25, 0.25)
    snow = np.clip(snow_col(hs) + det[..., None] * 0.5, 0, 1)
    tree = np.clip(a * np.array([0.72, 0.88, 0.92]) * 0.8, 0, 1)
    dust = np.clip((lum - gf(lum, 1.2)) * 6, 0, 1)[..., None] * 0.45
    tree = (tree * (1 - dust) + np.array([0.9, 0.92, 0.96]) * dust) * (0.6 + 0.55 * hs[..., None])
    # bare aspen stands: grey-violet twig haze over snow
    twig = snow * 0.62 + np.array([0.40, 0.37, 0.38]) * 0.38
    rock = np.clip((slope - 38) / 10, 0, 1) * np.clip((0.45 - lum) / 0.15, 0, 1) * np.clip((e - 3200) / 150, 0, 1) * (1 - conifer)
    rockc = np.clip(a * 0.9 + 0.05, 0, 1) * (0.6 + 0.5 * hs[..., None])
    built = ((sat < 0.12) & (e < built_below)).astype('f4') * np.clip((v - 0.2) / 0.1, 0, 1); built = gf(built, 0.8) * 0.6
    road = np.clip(a * 0.5 + 0.35, 0, 1) * (0.8 + 0.25 * hs[..., None])
    col = snow * (1 - aspen[..., None] * 0.8) + twig * (aspen[..., None] * 0.8)
    col = col * (1 - conifer[..., None]) + tree * conifer[..., None]
    col = col * (1 - rock[..., None]) + rockc * rock[..., None]
    col = col * (1 - built[..., None]) + road * built[..., None]
    return col
def save(c, f): Image.fromarray((np.clip(c, 0, 1) * 255).astype('u1')).save(f, quality=93)
if __name__ == '__main__':
    import sys
    from PIL import Image as I
    for k, n in (('ddem', 1230), ('mdem', 2001)):
        a = np.asarray(I.open(f'dl/{k}.tif'), dtype='<f4'); assert a.shape == (n, n); a.tofile(f'ski/{k}.f32')
    mos = I.new('RGB', (6144, 6144))
    for r in range(3):
        for c in range(3): mos.paste(I.open(f'dl/m_{r}_{c}.jpg').convert('RGB'), (c * 2048, (2 - r) * 2048))
    dem = np.fromfile('ski/ddem.f32', '<f4').reshape(1230, 1230)
    e = np.array(I.fromarray(dem).resize((6144, 6144), I.BILINEAR))
    save(winter(np.asarray(mos), e, 2.0), 'ski/d_tex.jpg'); print('d_tex', flush=True)
    mos = I.new('RGB', (4096, 4096))
    for r in range(2):
        for c in range(2): mos.paste(I.open(f'dl/w_{r}_{c}.jpg').convert('RGB'), (c * 2048, (1 - r) * 2048))
    dem = np.fromfile('ski/mdem.f32', '<f4').reshape(2001, 2001)
    e = np.array(I.fromarray(dem).resize((4096, 4096), I.BILINEAR))
    save(winter(np.asarray(mos), e, 40000 / 4096), 'ski/m_tex.jpg'); print('m_tex', flush=True)
