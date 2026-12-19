"""Découpe la mascotte détourée en trois calques animables (même cadre 1024 × 1536) : corps, tête, queue.
Usage : python3 -I calques.py chat_detoure.png dossier_sortie
Pivots (pour Remotion) : tête autour de (540, 262), queue autour de (372, 870).
"""
import sys

import numpy as np
from PIL import Image, ImageDraw

src, out = sys.argv[1:3]
im = Image.open(src).convert("RGBA")
W, H = im.size


def masque(pts):
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).polygon(pts, fill=255)
    return np.asarray(m) > 0


a = np.asarray(im).copy()
tete = masque([(340, 0), (730, 0), (730, 215), (655, 250), (565, 270), (470, 266), (405, 242), (340, 205)])
queue = masque([(80, 760), (372, 760), (372, 1000), (80, 1000)])

calque_tete = a.copy(); calque_tete[~tete, 3] = 0
calque_queue = a.copy(); calque_queue[~queue, 3] = 0
corps = a.copy(); corps[tete | queue, 3] = 0
# Le cou : un peu de noir sous la tête pour qu'aucun jour n'apparaisse quand elle penche.
c = Image.fromarray(corps)
ImageDraw.Draw(c).ellipse((455, 225, 625, 285), fill=(10, 10, 12, 255))
c.save(f"{out}/chat_corps_v01.png")
Image.fromarray(calque_tete).save(f"{out}/chat_tete_v01.png")
Image.fromarray(calque_queue).save(f"{out}/chat_queue_v01.png")
print("ok")
