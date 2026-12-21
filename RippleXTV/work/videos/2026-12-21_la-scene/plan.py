"""La scène — The Odyssey (la sorcière qui change les soldats en porcs). Écrit props.json pour la composition « LaScene ».
Usage : python3 -I plan.py
Montage : 101 s → 71 s. On retire deux passages répétitifs (gros plans flous du repas 17,6–32,2 s ; caresses 51,6–66,1 s) et
un plan d'une seconde (38,8–39,8 s), coupes sur des changements de plan : la tête de porc arrive à 51 s au lieu de 81 s.
"""
import json
from pathlib import Path

ICI = Path(__file__).parent
FPS = 30
GARDES = [(0.0, 17.6), (32.2, 38.8), (39.8, 51.6), (66.1, 101.3)]   # passages gardés (début, fin) dans l'extrait

plans, cur = [], 0
for a, b in GARDES:
    n = round((b - a) * FPS)
    plans.append({"debut": a, "fin": round(a + n / FPS, 3), "image": a, "a": round(cur / FPS, 3)})
    cur += n
duree_video = round(cur / FPS, 3)
duree_carte = 4.0

props = {
    "video": "videos/2026-12-21_la-scene/extrait.mp4",
    "titre": "The Odyssey", "afficherTitre": False, "rubrique": "La scène",
    "plans": plans,
    # Une seule réplique, en trois écrans calés sur la voix (demande du propriétaire, 21.12) : chaque morceau apparaît quand elle le dit.
    # Temps relevés en transcrivant la réplique par tranches (Whisper) et sur l'énergie de la voix : « Les hommes » vers 2,85 s,
    # « et » à 6,4 s (pas à 3,5 s comme dans la transcription d'ensemble), « vous » à 9,75 s.
    # Texte : « vous en voulez » (entendu par le propriétaire ; Whisper comprend « nous en voulons »).
    "sousTitres": [
        {"debut": 2.85, "fin": 6.38, "texte": "Les hommes,"},
        {"debut": 6.38, "fin": 8.8, "texte": "et leurs appétits."},
        {"debut": 9.72, "fin": 11.6, "texte": "Vous en voulez toujours plus."},
    ],
    "accroche": {"lignes": ["Elle les a tous", "transformés en porcs."], "duree": 3.4},
    # Lucie muette : consternée à côté de l'accroche, puis au carton avec son pop-corn (« festin »), à droite de la signature
    # (placements demandés par le propriétaire le 21.12 : plus haut ; au carton, plus haut et à droite).
    "lucie": [
        {"pose": "consterne", "debut": 0.0, "fin": 3.4, "x": 780, "sol": 860, "hauteur": 470},
        {"pose": "pop-corn", "debut": round(duree_video + 0.5, 2), "fin": round(duree_video + duree_carte + 1, 2), "x": 770, "sol": 1430, "hauteur": 420},
    ],
    "question": "Tu aurais touché au festin ?",
    "dureeVideo": duree_video, "dureeCarte": duree_carte, "luminosite": 1.15,
}
json.dump(props, open(ICI / "props.json", "w", encoding="utf-8"), ensure_ascii=False)
print("durée", duree_video, "+", duree_carte, "s ; tête de porc vers", round(81.3 - (32.2 - 17.6) - 1.0 - (66.1 - 51.6), 1), "s")
