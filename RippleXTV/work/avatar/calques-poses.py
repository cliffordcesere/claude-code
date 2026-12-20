"""Découpe les 5 poses de Lucie en calques (tête, queue, corps) pour les animer comme la marionnette.
Usage : python3 -I work/avatar/calques-poses.py   (depuis RippleXTV/)
Coordonnées dans chaque image de pose (assets/avatar/chat_pose_<nom>_v01.png), relevées sur une planche quadrillée.
- tête : du haut des oreilles au menton, moustaches comprises ; pivot au cou ;
- queue : boîte autour de la queue, sans le pantalon ; pivot à sa base ;
- corps : le reste, avec une ellipse noire sous le menton pour qu'aucun trou n'apparaisse quand la tête tourne.
"""
import numpy as np
from PIL import Image, ImageDraw

POSES = {
    "bras-croises": {
        "tete": [(120, 0), (250, 0), (255, 60), (285, 78), (285, 104), (240, 108), (130, 108), (88, 104), (88, 78), (118, 60)],
        "queue": [(25, 302), (100, 302), (100, 360), (108, 380), (114, 392), (110, 408), (25, 408)],
        "cou": (184, 106),
    },
    "doigt-leve": {
        "tete": [(82, 0), (210, 0), (215, 60), (245, 78), (245, 106), (200, 110), (95, 110), (80, 104), (80, 60)],
        "queue": [(242, 328), (305, 328), (305, 440), (242, 440)],
        "cou": (148, 108),
    },
    "mains-poches": {
        "tete": [(66, 0), (195, 0), (200, 60), (252, 78), (252, 106), (185, 110), (80, 110), (38, 104), (38, 78), (64, 60)],
        "queue": [(230, 325), (295, 325), (295, 425), (230, 425)],
        "cou": (132, 108),
    },
    "main-menton": {
        "tete": [(60, 0), (190, 0), (195, 60), (250, 76), (250, 100), (150, 102), (80, 102), (40, 100), (40, 76), (60, 60)],
        "queue": [(224, 312), (292, 312), (292, 415), (224, 415)],
        "cou": (131, 100),
    },
    "haussement": {
        "tete": [(140, 0), (275, 0), (280, 58), (332, 74), (332, 102), (265, 108), (160, 108), (108, 102), (108, 76), (138, 58)],
        "queue": [(290, 318), (358, 318), (358, 418), (290, 418)],
        "cou": (211, 106),
    },
}


def masque(taille, poly):
    m = Image.new("L", taille, 0)
    ImageDraw.Draw(m).polygon(poly, fill=255)
    return np.array(m) > 0


for nom, p in POSES.items():
    src = Image.open(f"assets/avatar/chat_pose_{nom}_v01.png").convert("RGBA")
    a = np.array(src)
    mt, mq = masque(src.size, p["tete"]), masque(src.size, p["queue"])
    for part, m in (("tete", mt), ("queue", mq)):
        c = a.copy()
        c[~m, 3] = 0
        Image.fromarray(c).save(f"assets/avatar/chat_pose_{nom}_{part}_v01.png")
    corps = a.copy()
    corps[mt | mq, 3] = 0
    im = Image.fromarray(corps)
    cx, cy = p["cou"]
    ImageDraw.Draw(im).ellipse([cx - 34, cy - 14, cx + 34, cy + 10], fill=(12, 12, 14, 255))
    # L'ellipse ne déborde pas sur le fond : elle reste dans la silhouette d'origine.
    b = np.array(im)
    b[(a[:, :, 3] < 20) & ~mt, 3] = 0
    b[mt, 3] = np.where(np.array(Image.fromarray(b[:, :, 3]))[mt] > 0, b[mt, 3], 0)
    Image.fromarray(b).save(f"assets/avatar/chat_pose_{nom}_corps_v01.png")
    print(nom, "tête", int(mt.sum()), "px, queue", int((mq & (a[:, :, 3] > 20)).sum()), "px")
