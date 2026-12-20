"""La bola negra — premier test de Lucie. Écrit props.json pour la composition Remotion « LucieCritique ».
Usage : python3 -I plan.py   (après remotion/scripts/voix-locale.py, qui écrit voix-calage.json)
"""
import json
from pathlib import Path

ICI = Path(__file__).parent
DOSSIER = "videos/2026-12-20_la-bola-negra"
FPS = 30
cal = json.load(open(ICI / "voix-calage.json", encoding="utf-8"))

# Plans de la bande-annonce (début dans la source, durée), dans l'ordre. Aucun carton, citation ni logo (voir notes.md).
PLANS = [
    (35.44, 0.92),   # horloge — « Plus de deux heures et demie »
    (3.20, 1.50),    # drapeau espagnol dans un hall — « En espagnol »
    (28.95, 1.97),   # femme à table — « Je sais »
    (39.40, 0.75),   # homme allongé — « Tu fatigues déjà »
    (36.45, 1.20),   # jeune homme et soldat — « Reste »
    (47.80, 1.73),   # hall à verrière — Cannes
    (84.30, 1.05),   # cabaret, plumes (de dos) — Oscars
    (88.03, 1.02),   # cabaret, plumes (de face)
    (86.10, 0.80),   # foule
    (80.25, 0.90),   # feux d'artifice — « Cinq »
    (57.40, 1.28),   # costume blanc, pose — « concours du plus beau chat »
    (42.20, 1.10),   # marins torse nu
    (77.55, 1.10),   # homme torse nu allongé
    (32.50, 1.35),   # paysage — Vanity Fair
    (89.30, 2.45),   # guerre, incendie — « fresque historique »
    (98.45, 1.00),   # Glenn Close — « Rien que ça »
    (55.32, 1.15),   # la boule noire — « Le titre ? La boule noire »
    (58.75, 0.76),   # la boule noire (2)
    (50.75, 1.62),   # hommes en costume dans un salon — « l'urne »
    (33.95, 1.10),   # jeune homme qui se détourne — « pas toi »
    (23.65, 2.70),   # train en gare — « au cinéma, sur Netflix »
    (139.75, 3.84),  # face-à-face des deux hommes — la question
]
plans, cur = [], 0
for image, d in PLANS:
    n = round(d * FPS)
    plans.append({"debut": image, "fin": round(image + n / FPS, 3), "image": image, "a": round(cur / FPS, 3)})
    cur += n
duree_video = round(cur / FPS, 3)
duree_carte = 4.0

props = {
    "video": f"{DOSSIER}/bande-annonce.mp4",
    "voix": f"{DOSSIER}/voix-lucie-v01.mp3",
    # Son de la bande-annonce sous la voix : sa fin tombe sur la fin du carton.
    "fond": {"debut": round(146.2 - duree_video - duree_carte, 2), "volume": 0.12},
    "plans": plans,
    "sousTitres": cal["sousTitres"], "visemes": cal["visemes"], "accents": cal["accents"], "niveaux": cal["niveaux"], "passages": cal["passages"],
    # Chaque pose suit ce que dit Lucie (retour du 20.12 : « parfois sa pose n'a rien à voir »). Les poses intermédiaires
    # (mi-haussement, bras-se-croisent, montre-mi) sont insérées automatiquement au passage.
    "poses": [
        {"debut": 2.75, "fin": 5.40, "pose": "haussement"},     # « Je sais. Tu fatigues déjà. » : fataliste
        {"debut": 5.40, "fin": 6.35, "pose": "doigt-leve"},     # « Reste. » : l'injonction
        {"debut": 6.35, "fin": 8.15, "pose": "applaudit"},      # Cannes, prix de la mise en scène
        {"debut": 8.15, "fin": 10.95, "pose": "montre"},        # les Oscars : elle montre la fiche
        {"debut": 10.95, "fin": 11.85, "pose": "surprise"},     # « Cinq. » : faussement épatée
        {"debut": 11.85, "fin": 15.30, "pose": "bras-croises"}, # « on m'a même pas retenue… » : vexée
        {"debut": 15.30, "fin": 19.10, "pose": "mains-jointes"},# Vanity Fair : citation solennelle, faussement sérieuse
        {"debut": 19.10, "fin": 20.10, "pose": "consterne"},    # « Rien que ça. » : les yeux au ciel
        {"debut": 20.10, "fin": 22.00, "pose": "main-menton"},  # « Le titre ? La boule noire. » : songeuse
        {"debut": 24.76, "fin": 27.60, "pose": "pop-corn"},     # « Au cinéma en France, sur Netflix… »
        {"debut": 27.60, "fin": duree_video, "pose": "haussement"},  # la question : à toi de voir
    ],
    "fiches": [
        {"debut": 6.35, "fin": 8.15, "etiquette": "Cannes 2026", "lignes": ["Prix de la", "mise en scène"]},
        {"debut": 8.15, "fin": 10.95, "etiquette": "Oscars 2027", "lignes": ["Présélectionné", "dans 5", "catégories"]},
        {"debut": 20.10, "fin": 22.05, "etiquette": "Le titre", "lignes": ["La bola", "negra"], "grand": True},
    ],
    "effets": [
        {"t": 0.05, "type": "exclamation"}, {"t": 4.45, "type": "goutte"},
        {"t": 11.0, "type": "impact"}, {"t": 11.0, "type": "exclamation"},
        {"t": 15.5, "type": "eclat"}, {"t": 17.1, "type": "eclat"},
    ],
    "plisse": [[23.9, 24.75], [27.6, 28.5]],
    "clins": [1.6, 4.4, 7.9, 10.4, 13.6, 17.4, 20.8, 25.6, 27.2, 30.3],
    "inclinaisons": [{"debut": 6.3, "fin": 8.1, "angle": 4}, {"debut": 23.9, "fin": 24.75, "angle": -6}, {"debut": 24.8, "fin": 27.4, "angle": 3}],
    "question": "Sa chance ou la boule noire ?",
    "rubrique": "Quoi lancer ce soir",   # liste de lecture des films et séries à voir (décision du 20.12)
    "credit": "Voix : elevenlabs.io",
    "dureeVideo": duree_video, "dureeCarte": duree_carte, "luminosite": 1.3,
}
json.dump(props, open(ICI / "props.json", "w", encoding="utf-8"), ensure_ascii=False)
print("durée", duree_video, "+", duree_carte, "s ;", len(plans), "plans ; voix", cal["duree"], "s")
