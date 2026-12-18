"""Plan « La scène » pour Remotion : plans + sous-titres courts → props.json.
Usage : python3 -I plan.py  (lit stt.json, écrit props.json dans ce dossier)
Règle des sous-titres (17.12) : une ligne par écran, ≤ 6 mots et ≤ 30 caractères, coupée après une ponctuation.
"""
import json

FPS = 30
VIDEO = "videos/2026-12-18_good-doctor/extrait.mp4"   # chemin dans remotion/public
# (début audio, fin, début image si différent) — ouverture : sa réplique la plus dure, puis la scène depuis le début.
PLANS = [(57.10, 58.65, None), (9.0, 76.5, None)]
CARTE = 3.4   # carton final : question + X + signature
MAXW, MAXC = 6, 30

words = [w for w in json.load(open("stt.json"))["words"] if w.get("type") == "word"]
segs, t = [], 0.0
for a, b, v in PLANS:
    segs.append({"debut": a, "fin": b, "image": v if v is not None else a, "a": round(t, 3)})
    t += b - a
VID = round(t, 3)


def tient(ws):
    return len(ws) <= MAXW and len(" ".join(x["w"] for x in ws)) <= MAXC


def couper(ws):
    if tient(ws) or len(ws) < 4:
        return [ws]
    mid = len(ws) / 2
    best = min(range(2, len(ws) - 1), key=lambda i: abs(i - mid) - (2.5 if ws[i - 1]["w"][-1] in ",.?!" else 0))
    return couper(ws[:best]) + couper(ws[best:])


groupes = []
for s in segs:
    cur = []
    for w in words:
        if not (s["debut"] <= w["start"] < s["fin"]):
            continue
        x = {"w": w["text"], "t": s["a"] + w["start"] - s["debut"], "e": s["a"] + min(w["end"], s["fin"]) - s["debut"]}
        if cur and x["t"] - cur[-1]["e"] > 0.9:
            groupes.append(cur); cur = []
        cur.append(x)
        if w["text"][-1] in ".?!":
            groupes.append(cur); cur = []
    if cur:
        groupes.append(cur)
caps = []
for g in groupes:
    parts = couper(g)
    for k, ws in enumerate(parts):
        fin = parts[k + 1][0]["t"] if k + 1 < len(parts) else ws[-1]["e"] + 0.5
        caps.append({"debut": round(ws[0]["t"], 2), "fin": round(fin, 2), "texte": " ".join(x["w"] for x in ws)})
for i in range(len(caps) - 1):
    caps[i]["fin"] = min(caps[i]["fin"], caps[i + 1]["debut"])
props = {"video": VIDEO, "titre": "The Good Doctor", "rubrique": "La scène", "plans": segs, "sousTitres": caps,
         "question": "Il a eu raison d'arrêter d'attendre ?", "dureeVideo": VID, "dureeCarte": CARTE, "luminosite": 1.35,
         "afficherTitre": False, "accroche": {"lignes": ["Elle tenait à lui.", "Lui n'espérait plus."], "duree": 3.8}}
json.dump(props, open("props.json", "w"), ensure_ascii=False, indent=1)
print("vidéo", VID, "s + carton", CARTE, "s ·", len(caps), "sous-titres")
for c in caps:
    print(f"{c['debut']:6.2f}-{c['fin']:6.2f} {c['texte']}")
