"""La scène — The Odyssey (2) : Ulysse et le roi mort, trahi et tué par sa femme à son retour de la guerre (contexte du propriétaire).
Écrit props.json pour la composition « LaScene ». Usage : python3 -I plan.py
Réplique (Whisper + correction du propriétaire, « couvert d'éloges »), un écran par morceau, calé sur les mots (stt.json).
"""
import json
from pathlib import Path

ICI = Path(__file__).parent
FPS = 30
n = round(14.97 * FPS)
duree_video = round(n / FPS, 3)
duree_carte = 4.0
props = {
    "video": "videos/2026-12-22_la-scene/source.mp4",
    "titre": "The Odyssey", "afficherTitre": False, "rubrique": "La scène",
    "plans": [{"debut": 0, "fin": duree_video, "image": 0, "a": 0}],
    "sousTitres": [
        {"debut": 0.05, "fin": 2.54, "texte": "Ne fais pas la même erreur,"},
        {"debut": 2.54, "fin": 3.08, "texte": "n'entre pas"},
        {"debut": 3.08, "fin": 4.40, "texte": "par la porte principale,"},
        {"debut": 4.40, "fin": 6.34, "texte": "prêt à être couvert d'éloges,"},
        {"debut": 6.34, "fin": 8.20, "texte": "dissimule ton apparence,"},
        {"debut": 8.68, "fin": 9.90, "texte": "prends ton temps,"},
        {"debut": 10.76, "fin": 12.20, "texte": "observe."},
    ],
    "accroche": {"lignes": ["Il est rentré de la guerre.", "Sa femme l'a tué."], "duree": 3.0},
    # Lucie muette : surprise à l'accroche (à gauche, sur l'avant-plan sombre, pour ne pas cacher le visage à droite),
    # puis songeuse au carton, à droite de la signature.
    "lucie": [
        {"pose": "surprise", "debut": 0.0, "fin": 3.0, "x": 230, "sol": 960, "hauteur": 470},
        {"pose": "main-menton", "debut": round(duree_video + 0.5, 2), "fin": round(duree_video + duree_carte + 1, 2), "x": 770, "sol": 1430, "hauteur": 420},
    ],
    "question": "Tu serais rentré par la grande porte ?",
    "dureeVideo": duree_video, "dureeCarte": duree_carte, "luminosite": 1.15,
}
json.dump(props, open(ICI / "props.json", "w", encoding="utf-8"), ensure_ascii=False)
print("durée", duree_video, "+", duree_carte, "s")
