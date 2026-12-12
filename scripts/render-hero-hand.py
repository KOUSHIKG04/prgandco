"""Render the home hero illustration (a hand writing with a pen) with a small numpy
ray-marcher and Bayer-dither it in teal. Usage: python scripts/render-hero-hand.py public/hero-hand.png
Needs numpy and Pillow. Re-run only if the illustration should change."""
import sys
import numpy as np
from PIL import Image

W, H, SCALE = 260, 292, 2  # displayed at exactly 520px wide (see app/(site)/page.tsx)
OUT = sys.argv[1]


def capsule(p, a, b, r):
    a = np.array(a, float); b = np.array(b, float)
    pa = p - a; ba = b - a
    h = np.clip((pa @ ba) / (ba @ ba), 0, 1)
    return np.linalg.norm(pa - h[:, None] * ba, axis=1) - r


def chain(p, pts, r0, r1):
    d = None
    n = len(pts) - 1
    for i in range(n):
        r = r0 + (r1 - r0) * (i + 0.5) / n
        c = capsule(p, pts[i], pts[i + 1], r)
        d = c if d is None else smin(d, c, 0.02)
    return d


def ellipsoid(p, c, r):
    q = (p - np.array(c)) / np.array(r)
    k0 = np.linalg.norm(q, axis=1)
    k1 = np.linalg.norm(q / np.array(r), axis=1)
    return k0 * (k0 - 1) / np.maximum(k1, 1e-6)


def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b * (1 - h) + a * h - k * h * (1 - h)


def hand(p):
    palm = ellipsoid(p, (0.34, 0.02, 0.0), (0.22, 0.17, 0.09))
    arm = capsule(p, (0.45, 0.05, 0.0), (1.4, 0.55, 0.0), 0.15)
    d = smin(palm, arm, 0.12)
    thumb = chain(p, [(0.24, 0.10, 0.10), (0.08, 0.02, 0.14), (-0.08, -0.12, 0.10), (-0.17, -0.22, 0.05)], 0.06, 0.045)
    index = chain(p, [(0.20, 0.12, 0.02), (0.04, 0.06, 0.03), (-0.10, -0.08, 0.04), (-0.19, -0.20, 0.02)], 0.052, 0.04)
    middle = chain(p, [(0.22, 0.02, -0.06), (0.06, -0.10, -0.06), (-0.06, -0.22, -0.04), (-0.13, -0.29, -0.02)], 0.052, 0.04)
    ring = chain(p, [(0.27, -0.07, -0.08), (0.15, -0.22, -0.09), (0.12, -0.33, -0.06), (0.19, -0.37, -0.03)], 0.048, 0.038)
    pinky = chain(p, [(0.34, -0.12, -0.07), (0.25, -0.26, -0.08), (0.24, -0.34, -0.05), (0.30, -0.36, -0.02)], 0.04, 0.032)
    for f in (thumb, index, middle, ring, pinky):
        d = smin(d, f, 0.035)
    return d


def pen(p):
    body = capsule(p, (-0.30, -0.36, 0.03), (0.38, 0.62, 0.03), 0.032)
    nib = capsule(p, (-0.42, -0.53, 0.03), (-0.30, -0.36, 0.03), 0.012)
    return np.minimum(body, smin(nib, body, 0.04))


def scene(p):
    return np.minimum(hand(p), pen(p))


# Camera: orthographic, slightly rotated so the hand reads three-dimensionally.
ys, xs = np.mgrid[0:H, 0:W]
u = (xs - W * 0.55) / (W * 0.62)
v = -(ys - H * 0.5) / (W * 0.62)
yaw = np.radians(-18)
right = np.array([np.cos(yaw), 0, np.sin(yaw)])
up = np.array([0.0, 1.0, 0.0])
fwd = np.cross(right, up)
ro = (u.reshape(-1, 1) * right + v.reshape(-1, 1) * up) - fwd * 2.0
rd = np.tile(fwd, (ro.shape[0], 1))

t = np.zeros(ro.shape[0])
hit = np.zeros(ro.shape[0], bool)
for _ in range(120):
    pos = ro + rd * t[:, None]
    d = scene(pos)
    hit |= d < 0.0015
    t = np.where(hit, t, t + d * 0.9)
    if (t > 5).all():
        break
pos = ro + rd * t[:, None]

e = 0.002
n = np.stack([
    scene(pos + [e, 0, 0]) - scene(pos - [e, 0, 0]),
    scene(pos + [0, e, 0]) - scene(pos - [0, e, 0]),
    scene(pos + [0, 0, e]) - scene(pos - [0, 0, e]),
], 1)
n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9

light = np.array([-0.55, 0.7, -0.45]); light /= np.linalg.norm(light)
diff = np.clip(n @ light, 0, 1)
rim = np.clip(1 + n @ fwd, 0, 1) ** 3
shade = 0.04 + 0.85 * diff ** 1.4 + 0.3 * rim
# Fade the forearm out towards the right edge.
fade = np.clip((1.15 - pos[:, 0]) / 0.5, 0, 1)
shade = np.where(hit, np.clip(shade, 0, 1) * fade, 0).reshape(H, W)
hitmap = (hit.reshape(H, W)) & (fade.reshape(H, W) > 0.02)

bayer = np.array([[0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26],
                  [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22],
                  [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25],
                  [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21]]) / 64.0
thr = np.tile(bayer, (H // 8 + 1, W // 8 + 1))[:H, :W]
on = (shade > thr) & hitmap

img = np.zeros((H, W, 4), np.uint8)
img[on] = (63, 169, 163, 255)  # teal #3fa9a3
Image.fromarray(img).resize((W * SCALE, H * SCALE), Image.NEAREST).save(OUT, optimize=True)
print("saved", OUT, on.mean())
