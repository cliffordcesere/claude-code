"""Planches de poses n° 2 (20.12.2026, 2048 × 2048, 5 poses chacune) → poses détourées, sans logos, avec le X de la marque.
Usage : python3 -I work/avatar/poses2.py   (depuis RippleXTV/)
Tout est repéré automatiquement (pas de coordonnées à la loupe) :
- les poses : colonnes et rangées vides de la planche (les chiffres posés près des pieds sont trop étroits et ignorés) ;
- les yeux : les seuls pixels cyan du dessin → milieu des yeux, écart, inclinaison, d'où la bouche, le cou et la tête ;
- le swoosh des baskets : au-dessus de la semelle, tout le clair des baskets est repeint en cuir noir (semelle blanche gardée) ;
- les chiffres : tout ce qui n'est pas relié au personnage disparaît.
Sortie : assets/avatar/chat_pose_<nom>_v01.png, calques tête / corps (/ queue) pour les poses tenues longtemps,
et remotion/src/donnees/poses2.json (repères lus par Lucie.tsx).
"""
import json
import math

import numpy as np
from PIL import Image, ImageDraw

# (planche, échelle pour que le personnage fasse ≈ 620 px comme les 5 premières poses, noms dans l'ordre de lecture ; None = non retenue)
PLANCHES = [
    ("assets/avatar/chat_poses_planche2a_v01.png", 0.62, [None, "mains-jointes", None, None, "montre"]),
    ("assets/avatar/chat_poses_planche2b_v01.png", 0.6, ["mi-haussement", "bras-se-croisent", None, None, "montre-mi"]),
    # Planche 3 (expressions, 20.12) : deux versions générées ; on garde la meilleure de chaque expression.
    ("assets/avatar/chat_poses_planche3a_v01.png", 0.645, ["surprise", "fou-rire", None, "pop-corn", None]),
    ("assets/avatar/chat_poses_planche3b_v01.png", 1.0, [None, None, "consterne", None, "applaudit"]),
]
# Poses de réaction : pas de bouche animée par-dessus (fou rire bouche ouverte, pop-corn la patte devant la bouche).
SANS_BOUCHE = {"fou-rire", "pop-corn"}
# Poses tenues longtemps : découpées en calques (queue : boîte relevée sur la planche de contrôle, en coordonnées de la pose).
CALQUES = {"mains-jointes": None, "montre": None, "surprise": None, "consterne": None, "pop-corn": None, "applaudit": None}
X_MONO = "assets/logos/RXTV_monogramme_blanc_v01.png"


def dilate(m, n=1):
    for _ in range(n):
        m = m | np.roll(m, 1, 0) | np.roll(m, -1, 0) | np.roll(m, 1, 1) | np.roll(m, -1, 1)
    return m


def erode(m, n=1):
    for _ in range(n):
        m = m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)
    return m


def propage(depart, permis):
    zone = depart & permis
    while True:
        n = dilate(zone, 4) & permis
        if n.sum() == zone.sum():
            return n
        zone = n


def segments(profil, ecart, largeur_min):
    occ = profil > 0
    segs, debut, vide = [], None, 0
    for i, o in enumerate(occ):
        if o:
            if debut is None:
                debut = i
            vide = 0
        elif debut is not None:
            vide += 1
            if vide >= ecart:
                segs.append((debut, i - vide + 1))
                debut, vide = None, 0
    if debut is not None:
        segs.append((debut, len(occ)))
    return [s for s in segs if s[1] - s[0] >= largeur_min]


# Le X : le monogramme blanc (même fichier que poses.py), réduit à ≈ 15 px de large, à 85 % d'opacité.
X_IMG = Image.open(X_MONO).convert("RGBA")
_xa = np.asarray(X_IMG).copy(); _xa[..., 3] = (_xa[..., 3] * 0.85).astype(np.uint8); X_IMG = Image.fromarray(_xa)

donnees = {}
for chemin, echelle, noms in PLANCHES:
    sheet = Image.open(chemin).convert("RGB")
    sheet = sheet.resize((round(sheet.width * echelle), round(sheet.height * echelle)), Image.LANCZOS)
    a = np.asarray(sheet).astype(np.float32)
    L = a.mean(axis=2)
    encre = L < 120                      # le dessin est noir ; les ombres grises au sol ne comptent pas
    # Les rangées se chevauchent (oreilles du bas à hauteur des baskets du haut) : on sépare les personnages par composantes
    # connexes de l'encre (sur une image réduite de moitié), et on garde celles assez hautes (les chiffres sont petits).
    m = erode(encre[::2, ::2] & (L[::2, ::2] < 70), 1)
    boites = []
    while m.any():
        iy, ix = np.argwhere(m)[0]
        graine = np.zeros_like(m); graine[iy, ix] = True
        comp = propage(graine, m)
        m &= ~comp
        cy0, cx0 = np.argwhere(comp).min(axis=0) * 2
        cy1, cx1 = np.argwhere(comp).max(axis=0) * 2
        if cy1 - cy0 > 300:
            boites.append((max(0, cx0 - 20), max(0, cy0 - 12), min(sheet.width, cx1 + 22), min(sheet.height, cy1 + 26)))
    # Ordre de lecture : rangée (par le haut des têtes, à 150 px près), puis de gauche à droite.
    boites.sort(key=lambda b: (round(b[1] / 150), b[0]))
    assert len(boites) == len(noms), (chemin, boites)
    for nom, (x0, y0, x1, y1) in zip(noms, boites):
        if nom is None:
            continue
        p = a[y0:y1, x0:x1].copy()
        h, w, _ = p.shape
        l = p.mean(axis=2)
        yy = np.arange(h)[:, None] * np.ones((1, w))
        # Yeux : pixels cyan (bleu et vert forts, rouge faible).
        cyan = (p[..., 2] > 150) & (p[..., 1] > 130) & (p[..., 0] < 110)
        cy_, cx_ = np.nonzero(cyan)
        oeils = None
        if len(cx_) > 30:
            mid = np.median(cx_)
            g, d_ = (cx_ < mid), (cx_ >= mid)
            oeils = [(float(cx_[g].mean()), float(cy_[g].mean())), (float(cx_[d_].mean()), float(cy_[d_].mean()))]
            if math.dist(*oeils) < 15:
                oeils = None
        if oeils is None:
            # Yeux fermés (fou rire) : estimés d'après la tête (le haut du personnage, oreilles comprises).
            noir = l < 80
            yh = np.argmax(noir.any(axis=1))
            haut_tete = noir[yh:yh + int(0.13 * h)]
            xs_t = np.nonzero(haut_tete.any(axis=0))[0]
            cxh, e0 = (xs_t.min() + xs_t.max()) / 2, 0.06 * h
            oeils = [(cxh - e0 / 2, yh + 0.12 * h), (cxh + e0 / 2, yh + 0.12 * h)]
            print(f"  {nom} : yeux non visibles, position estimée")
        ecart = math.dist(*oeils)
        rot = math.degrees(math.atan2(oeils[1][1] - oeils[0][1], oeils[1][0] - oeils[0][0]))
        mx, my = (oeils[0][0] + oeils[1][0]) / 2, (oeils[0][1] + oeils[1][1]) / 2
        # Le X sur la poitrine (côté gauche du personnage, sous la chaîne).
        im = Image.fromarray(np.clip(p, 0, 255).astype(np.uint8))
        xi = X_IMG.resize((15, round(15 * X_IMG.height / X_IMG.width)), Image.LANCZOS)
        xx, xy = round(mx + 1.1 * ecart), round(my + 2.3 * ecart)
        im.paste(xi, (xx - xi.width // 2, xy - xi.height // 2), xi)
        p = np.asarray(im).astype(np.float32)
        l = p.mean(axis=2)
        # Détourage (même méthode que poses.py), puis on ne garde que ce qui est relié au personnage.
        bords = np.zeros((h, w), bool); bords[0, :] = bords[-1, :] = bords[:, 0] = bords[:, -1] = True
        fond = propage(bords, erode(l > 246) | bords)
        fond = propage(fond, erode((l > 110) & (l < 236) & (yy > h * 0.86)) | fond)
        fond = propage(fond, erode(l > 246) | fond)
        fond |= dilate(erode(erode((l > 246) & (yy < h * 0.85))), 2) & (l > 246)
        fond = dilate(fond, 1) & (l > 110)
        perso = propage(np.zeros((h, w), bool) | ((np.abs(np.arange(w)[None, :] - mx) < 3) & (np.abs(yy - my) < 3)), ~fond)
        fond |= ~perso
        rgba = np.dstack([p, np.full((h, w), 255, np.float32)])
        rgba[fond, :3] = 0
        rgba[fond, 3] = np.clip(255 - l[fond], 0, 255) * dilate(perso, 3)[fond]
        bord = dilate(fond, 2) & ~fond & (l > 60)
        rgba[bord, :3] = 0
        rgba[bord, 3] = np.clip(255 - l[bord], 0, 255)
        # Baskets sans logo : au-dessus de la semelle, tout ce qui est clair devient du cuir noir (le swoosh disparaît avec le pan
        # blanc qui le porte) ; la semelle blanche reste. Fait après le détourage, sur les seuls pixels du personnage.
        op = rgba[..., 3] > 200
        cols = np.where(op.any(axis=0), h - 1 - np.argmax(op[::-1], axis=0), -1)
        semelle = (yy >= cols[None, :] - 0.024 * h) & (cols[None, :] >= 0)
        dessus = (yy > h * 0.83) & op & ~semelle & (l > 110)
        rgba[dessus, :3] = [18, 18, 20]
        bouche_ = dessus
        sortie = Image.fromarray(rgba.astype(np.uint8), "RGBA")
        al = np.asarray(sortie)[..., 3]
        ys, xs = np.nonzero(al > 20)
        sortie.save(f"assets/avatar/chat_pose_{nom}_v01.png")
        cou = (mx, my + 0.86 * ecart)
        info = {"w": w, "h": h, "pieds": int(ys.max()), "haut": int(ys.min()), "yeux": round(mx, 1),
                "cou": [round(cou[0], 1), round(cou[1], 1)], "oeils": [[round(x, 1), round(y, 1)] for x, y in oeils],
                "bouche": None if nom in SANS_BOUCHE else {"x": round(mx + 0.02 * ecart, 1), "y": round(my + 0.65 * ecart, 1), "k": round(ecart / 100, 3), "rot": round(rot, 1)},
                "calques": nom in CALQUES}
        if nom in CALQUES:
            e = ecart
            tete = [(mx - 1.55 * e, 0), (mx + 1.55 * e, 0), (mx + 1.7 * e, my - 0.3 * e), (mx + 2.0 * e, my + 0.1 * e), (mx + 2.0 * e, cou[1] - 4),
                    (mx + 1.4 * e, cou[1]), (mx - 1.4 * e, cou[1]), (mx - 2.0 * e, cou[1] - 4), (mx - 2.0 * e, my + 0.1 * e), (mx - 1.7 * e, my - 0.3 * e)]
            mt = Image.new("L", (w, h), 0); ImageDraw.Draw(mt).polygon(tete, fill=255); mt = np.asarray(mt) > 0
            src = np.asarray(sortie)
            t_ = src.copy(); t_[~mt, 3] = 0
            Image.fromarray(t_).save(f"assets/avatar/chat_pose_{nom}_tete_v01.png")
            c_ = src.copy(); c_[mt, 3] = 0
            ci = Image.fromarray(c_)
            ImageDraw.Draw(ci).ellipse([cou[0] - 0.85 * e, cou[1] - 0.35 * e, cou[0] + 0.85 * e, cou[1] + 0.25 * e], fill=(12, 12, 14, 255))
            c2 = np.asarray(ci).copy(); c2[(src[..., 3] < 20) & ~mt, 3] = 0
            Image.fromarray(c2).save(f"assets/avatar/chat_pose_{nom}_corps_v01.png")
        donnees[nom] = info
        print(f"{nom:18s} {w}×{h}  personnage {ys.max() - ys.min()} px  yeux {oeils[0][0]:.0f},{oeils[0][1]:.0f} / {oeils[1][0]:.0f},{oeils[1][1]:.0f}  écart {ecart:.1f}  baskets repeintes {int(bouche_.sum())} px")

json.dump(donnees, open("remotion/src/donnees/poses2.json", "w"), ensure_ascii=False, indent=1)
