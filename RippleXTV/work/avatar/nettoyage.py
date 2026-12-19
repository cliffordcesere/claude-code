"""Mascotte chat : efface les logos d'autres marques et détoure l'image (fond blanc → transparent).
Usage : python3 -I nettoyage.py source.png sortie_nettoyee.png sortie_detouree.png monogramme_blanc.png
Zones (coordonnées de l'image 1024 × 1536 du 19.12.2026) repérées à la loupe :
- couronne blanche sur le hoodie → effacée, remplacée par le X officiel de RippleXTV ;
- swoosh noir sur le flanc de la basket gauche → effacé (panneau blanc) ;
- marques sur les languettes des deux baskets → effacées.
Remplissage : diffusion à partir des pixels voisins « sains » (sans OpenCV).
"""
import sys

import numpy as np
from PIL import Image, ImageDraw

src, out_net, out_det, mono = sys.argv[1:5]
im = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
H, W, _ = im.shape
lum = im.mean(axis=2)


def poly_mask(pts):
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).polygon(pts, fill=255)
    return np.asarray(m) > 0


def dilate(m, n=1):
    for _ in range(n):
        m = m | np.roll(m, 1, 0) | np.roll(m, -1, 0) | np.roll(m, 1, 1) | np.roll(m, -1, 1)
    return m


def remplir(img, trou, source, iters=400):
    """Diffusion : chaque pixel du trou prend la moyenne de ses voisins (sources saines ou déjà remplies)."""
    out = img.copy()
    connu = source & ~trou
    moy = img[connu & dilate(trou, 6)].mean(axis=0) if (connu & dilate(trou, 6)).any() else img[connu].mean(axis=0)
    out[trou] = moy
    poids = connu.astype(np.float32)
    actif = trou.copy()
    for _ in range(iters):
        acc = np.zeros_like(out)
        cnt = np.zeros((H, W), np.float32)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            v = np.roll(out, (dy, dx), (0, 1))
            w = np.roll(poids + actif, (dy, dx), (0, 1))[..., None]
            acc += v * w
            cnt += w[..., 0]
        nouv = acc / np.maximum(cnt, 1e-6)[..., None]
        out[actif] = nouv[actif]
    return out


img = im.copy()
# 1) Couronne (blanche sur tissu noir).
zone = poly_mask([(612, 414), (660, 414), (660, 472), (612, 472)])
trou = dilate(zone & (lum > 70), 2) & zone
img = remplir(img, trou, lum < 110)
# 2) Swoosh (noir sur panneau blanc) de la basket gauche.
zone = poly_mask([(517, 1383), (548, 1383), (548, 1429), (517, 1429)])
trou = dilate(zone & (lum < 120), 1) & zone
img = remplir(img, trou, lum > 150)
# 3) Languette gauche : marques noires sur l'étiquette blanche.
zone = poly_mask([(446, 1270), (477, 1270), (477, 1291), (446, 1291)])
trou = dilate(zone & (lum < 150), 1) & zone
img = remplir(img, trou, lum > 170)
# 4) Languette droite (étiquette en parallélogramme).
zone = poly_mask([(586, 1258), (591, 1248), (606, 1248), (602, 1258)])
trou = dilate(zone & (lum < 150), 1) & zone
img = remplir(img, trou, lum > 150)

net = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
# Le X officiel à la place de la couronne (blanc, un peu adouci pour se fondre dans le tissu).
x = Image.open(mono).convert("RGBA")
x = x.resize((34, int(34 * x.height / x.width)), Image.LANCZOS)
a = np.asarray(x).copy()
a[..., 3] = (a[..., 3] * 0.88).astype(np.uint8)
x = Image.fromarray(a)
net.paste(x, (636 - x.width // 2, 443 - x.height // 2), x)
net.save(out_net)

# Détourage : le fond blanc relié aux bords devient transparent ; les bords antialiasés deviennent du noir semi-transparent.
L = np.asarray(net.convert("L")).astype(np.float32)


def erode(m):
    return m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)


def propage(depart, permis):
    """Remplissage depuis `depart` à travers `permis` (érodé d'un pixel : ne passe pas par les petites brèches des contours)."""
    zone = depart & permis
    while True:
        n = dilate(zone, 4) & permis
        if n.sum() == zone.sum():
            return n
        zone = n


bords = np.zeros((H, W), bool)
bords[0, :] = bords[-1, :] = bords[:, 0] = bords[:, -1] = True
yy = np.arange(H)[:, None] * np.ones((1, W))
fond = propage(bords, erode(L > 248) | bords)                        # le blanc pur relié aux bords
fond = propage(fond, erode((L > 110) & (L < 236) & (yy > 1380)) | fond)   # puis l'ombre grise au sol (pas le blanc des baskets)
fond = dilate(fond, 1) & (L > 110)
rgba = np.dstack([np.asarray(net), np.full((H, W), 255, np.uint8)]).astype(np.float32)
# Fond et ombre au sol : noir, alpha selon la luminosité.
rgba[fond, :3] = 0
rgba[fond, 3] = np.clip((255 - L[fond]) * 1.0, 0, 255)
# Lisière (2 px) : un pixel gris = noir posé à moitié sur du blanc.
bord = dilate(fond, 2) & ~fond & (L > 60)
rgba[bord, :3] = 0
rgba[bord, 3] = np.clip(255 - L[bord], 0, 255)
Image.fromarray(rgba.astype(np.uint8), "RGBA").save(out_det)
print("ok", fond.mean().round(3), "du cadre est du fond")
