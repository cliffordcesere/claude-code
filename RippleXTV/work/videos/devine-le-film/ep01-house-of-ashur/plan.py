"""Devine la série, épisode 1 : Spartacus: House of Ashur. Écrit props.json pour « LucieCritique » en mode plein écran.
Usage : python3 -I plan.py   (après la voix montée : voix-montee.wav, voix-calage.json)
Leçons de la vidéo à 2,6 M (09.02.2026) : image lumineuse et voix française dès 0:00, pas d'habillage, pas de carton final.
Le logo incrusté de la bande-annonce (en haut à droite) sort du cadre en plein écran (recadrage au centre).
"""
import json
from pathlib import Path

ICI = Path(__file__).parent
FPS = 30
cal = json.load(open(ICI / "voix-calage.json", encoding="utf-8"))
# (début dans la bande-annonce, durée, flou px, volume du son d'origine, cadre %)
PLANS = [
    (81.4, 3.80, 26, 0.08, 50), (63.6, 2.55, 26, 0.08, 50),      # 0:00 défi de Lucie, images floues en mouvement
    (1.3, 4.00, 0, 0.14, 50),                                     # indice 1 : la maison des gladiateurs (0,7–1,2 s : fondu au noir)
    (52.4, 4.00, 0, 0.14, 50),                                    # indice 2 : les combats
    (71.5, 4.00, 0, 0.14, 50),                                    # indice 3 : la gladiatrice dans l'arène (71,1–71,4 s : fondu au noir)
    (72.9, 1.55, 18, 0.12, 50),                                   # compte à rebours (le saut, flou ; 75,8 s = carton « THIS WINTER »)
    (97.6, 2.60, 0, 0.20, 50), (89.9, 2.00, 0, 0.20, 50), (81.4, 3.10, 0, 0.20, 50),   # la réponse
]
plans, cur = [], 0
for image, d, flou, vol, cadre in PLANS:
    n = round(d * FPS)
    plans.append({"debut": image, "fin": round(image + n / FPS, 3), "image": image, "a": round(cur / FPS, 3),
                  "flou": flou, "volume": vol, "cadre": cadre})
    cur += n
duree = round(cur / FPS, 3)

props = {
    "video": "videos/devine-le-film/ep01-house-of-ashur/bande-annonce.mp4",
    "voix": "videos/devine-le-film/ep01-house-of-ashur/voix-montee.wav",
    # Retour du 28.12 : coupes trop visibles → fondu enchaîné de 8 images ; série trop forte sous la voix → volumes baissés
    # (anglais, en fond) et son divisé par 2,5 quand Lucie parle ; accroche écrite ajoutée (petit texte en haut, 0–3,2 s).
    "fondu": 8, "sourdine": 0.4,
    "plein": True, "entete": "logo", "rubrique": "", "question": "", "fiches": [],
    "positions": {"sousTitres": 960, "sol": 1690, "x": 290},
    "plans": plans,
    "sousTitres": cal["sousTitres"], "visemes": cal["visemes"], "accents": cal["accents"], "niveaux": cal["niveaux"], "passages": cal["passages"],
    "etiquettes": [
        {"debut": 0.0, "fin": 3.2, "texte": "Les vrais fans trouvent\nau premier indice.", "style": "accroche"},
        {"debut": 6.35, "fin": 10.25, "texte": "Indice 1", "style": "indice"},
        {"debut": 10.35, "fin": 14.25, "texte": "Indice 2", "style": "indice"},
        {"debut": 14.35, "fin": 18.25, "texte": "Indice 3", "style": "indice"},
        {"debut": 18.35, "fin": 18.87, "texte": "3", "style": "compte"},
        {"debut": 18.87, "fin": 19.39, "texte": "2", "style": "compte"},
        {"debut": 19.39, "fin": 19.90, "texte": "1", "style": "compte"},
        {"debut": 20.90, "fin": duree, "texte": "House of Ashur", "sur": "Spartacus", "style": "titre"},
        {"debut": 22.00, "fin": duree, "texte": "Saison 2 confirmée", "style": "info"},
    ],
    "poses": [
        {"debut": 5.10, "fin": 6.35, "pose": "bras-croises"},   # « Je te regarde. »
        {"debut": 6.35, "fin": 10.25, "pose": "pop-corn"},      # indice 1 : elle regarde avec toi
        {"debut": 10.25, "fin": 14.25, "pose": "mains-poches"}, # « Là, ça devient facile. »
        {"debut": 14.25, "fin": 18.30, "pose": "consterne"},    # « Si tu ne trouves pas maintenant… »
        {"debut": 18.30, "fin": 20.90, "pose": "doigt-leve"},   # compte à rebours, « La réponse. »
        {"debut": 20.90, "fin": 23.10, "pose": "applaudit"},    # la réponse
        {"debut": 23.10, "fin": duree, "pose": "haussement"},   # « Alors, tu l'avais ? »
    ],
    "effets": [{"t": 0.05, "type": "exclamation"}, {"t": 19.95, "type": "impact"}, {"t": 21.0, "type": "eclat"}],
    "plisse": [[5.2, 6.1], [25.3, 27.0]],
    "clins": [1.4, 3.9, 8.6, 12.7, 16.9, 24.2],
    "inclinaisons": [{"debut": 0.5, "fin": 4.8, "angle": 3}],
    "dureeVideo": duree, "dureeCarte": 0, "luminosite": 1.15,
}
json.dump(props, open(ICI / "props.json", "w", encoding="utf-8"), ensure_ascii=False)
print("durée", duree, "s ;", len(plans), "plans")
