"""Planche de 5 poses (1254 × 1254) → 5 images détourées, sans logos, avec le X de la marque sur le hoodie.
Usage : python3 -I poses.py planche.png monogramme_blanc.png dossier_sortie
Swoosh : sur ces baskets, c'est une forme noire posée sur un pan blanc ; on peint le pan blanc en noir dans un cadre
serré autour du swoosh (la basket devient noire sur le côté, sans logo). Languettes : l'étiquette est fondue dans sa couleur moyenne.
"""
import sys

import numpy as np
from PIL import Image

src, mono, out = sys.argv[1:4]
im = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
H, W, _ = im.shape
L = im.mean(axis=2)

# Cadres serrés autour des swooshs (x0, y0, x1, y1), repérés à la loupe.
SWOOSH = [(170, 571, 188, 593), (277, 566, 299, 588), (607, 569, 626, 589), (691, 572, 706, 593),
          (996, 567, 1014, 588), (1082, 566, 1099, 598), (362, 1176, 384, 1198), (461, 1189, 481, 1214),
          (817, 1179, 839, 1203), (904, 1186, 926, 1213)]
# Étiquettes des languettes (petites, marques à peine lisibles) : fondues.
ETIQ = [(152, 531, 170, 542), (291, 528, 307, 540), (726, 528, 742, 539), (708, 533, 725, 546),
        (1024, 530, 1040, 541), (1135, 533, 1152, 545), (343, 1140, 362, 1150), (490, 1150, 508, 1162),
        (800, 1143, 818, 1153), (940, 1150, 958, 1162)]
img = im.copy()
for x0, y0, x1, y1 in SWOOSH:
    z = img[y0:y1, x0:x1]
    lz = L[y0:y1, x0:x1]
    z[lz > 30] = [18, 18, 20]            # le pan blanc et le swoosh deviennent du cuir noir uni
for x0, y0, x1, y1 in ETIQ:
    z = img[y0:y1, x0:x1]
    lz = L[y0:y1, x0:x1]
    clair = lz > 120
    if clair.any():
        z[clair] = z[clair].mean(axis=0)   # étiquette unie, sans marque

# Découpe des 5 poses (avec marge) et position du X sur la poitrine (dans les coordonnées de la planche).
POSES = {
    "bras-croises": ((60, 0, 420, 622), (285, 150)),
    "doigt-leve": ((480, 0, 800, 622), (672, 178)),
    "mains-poches": ((880, 0, 1200, 622), (1072, 178)),
    "main-menton": ((270, 622, 600, 1254), (440, 795)),
    "haussement": ((640, 622, 1090, 1254), (892, 792)),
}
x_img = Image.open(mono).convert("RGBA")
x_img = x_img.resize((15, int(15 * x_img.height / x_img.width)), Image.LANCZOS)
xa = np.asarray(x_img).copy(); xa[..., 3] = (xa[..., 3] * 0.85).astype(np.uint8); x_img = Image.fromarray(xa)


def dilate(m, n=1):
    for _ in range(n):
        m = m | np.roll(m, 1, 0) | np.roll(m, -1, 0) | np.roll(m, 1, 1) | np.roll(m, -1, 1)
    return m


def erode(m):
    return m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)


def propage(depart, permis):
    zone = depart & permis
    while True:
        n = dilate(zone, 4) & permis
        if n.sum() == zone.sum():
            return n
        zone = n


for nom, ((x0, y0, x1, y1), (cx, cy)) in POSES.items():
    p = Image.fromarray(np.clip(img[y0:y1, x0:x1], 0, 255).astype(np.uint8))
    p.paste(x_img, (cx - x0 - x_img.width // 2, cy - y0 - x_img.height // 2), x_img)
    a = np.asarray(p)
    h, w, _ = a.shape
    l = a.mean(axis=2)
    bords = np.zeros((h, w), bool); bords[0, :] = bords[-1, :] = bords[:, 0] = bords[:, -1] = True
    yy = np.arange(h)[:, None] * np.ones((1, w))
    fond = propage(bords, erode(l > 246) | bords)
    fond = propage(fond, erode((l > 110) & (l < 236) & (yy > h * 0.86)) | fond)   # ombre au sol
    fond = propage(fond, erode(l > 246) | fond)                                     # puis le blanc atteint par l'ombre (entre les chevilles)
    # Le blanc enfermé (entre les jambes, entre le bras et le corps) : au-dessus des baskets, tout blanc pur assez large est du fond.
    fond |= dilate(erode(erode((l > 246) & (yy < h * 0.85))), 2) & (l > 246)
    fond = dilate(fond, 1) & (l > 110)
    rgba = np.dstack([a, np.full((h, w), 255, np.uint8)]).astype(np.float32)
    rgba[fond, :3] = 0
    rgba[fond, 3] = np.clip(255 - l[fond], 0, 255)
    bord = dilate(fond, 2) & ~fond & (l > 60)
    rgba[bord, :3] = 0
    rgba[bord, 3] = np.clip(255 - l[bord], 0, 255)
    Image.fromarray(rgba.astype(np.uint8), "RGBA").save(f"{out}/chat_pose_{nom}_v01.png")
    print(nom, w, "×", h)
