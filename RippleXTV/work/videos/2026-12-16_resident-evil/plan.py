"""Plan de montage + sous-titres (mots horodatés d'ElevenLabs) ramenés sur la ligne de temps du montage.
Usage : python3 -I plan.py  → plan.txt (début fin) et sous-titres.js
"""
import json

PLANS = [(81.0, 82.6), (35.8, 43.4), (44.2, 47.0), (58.0, 67.2), (71.8, 86.6), (87.8, 91.4), (93.3, 98.6), (102.5, 104.0), (108.8, 131.0)]
VIDEO_START = {81.0: 83.2}  # ouverture : image de la fillette (83,2 s) sous sa réplique (81,0 s)
CARD = 2.4  # carton final (question)
words = [w for w in json.load(open("stt.json"))["words"] if w.get("type") == "word"]

segs, t = [], 0.0
for a, b in PLANS:
    segs.append((a, b, t))
    t += b - a
DUR = round(t + CARD, 2)


chunks = []
for a, b, o in segs:  # chaque plan garde ses propres mots (un même passage peut servir deux fois)
    cur = []
    for w in words:
        if not (a <= w["start"] < b):
            continue
        tl = o + w["start"] - a
        if cur and tl - cur[-1]["t"] > 1.2:
            chunks.append(cur); cur = []
        cur.append({"w": w["text"], "t": round(tl, 2), "e": round(o + min(w["end"], b, w["start"] + 1.5) - a, 2)})
        # La fin de la scène (cris) est mal horodatée : tous les mots à 119,5 s restent dans un seul groupe, affiché ~5 s.
        if w["text"][-1] in ".?!" and w["start"] < 119 and (len(cur) > 1 or w["text"] not in ("?", "!")):
            chunks.append(cur); cur = []
    if cur:
        chunks.append(cur)
# Ponctuation isolée (« ? », « ! ») collée au mot précédent.
out = []
for c in chunks:
    ws = []
    for w in c:
        if w["w"] in ("?", "!") and ws:
            ws[-1]["w"] += "\u00a0" + w["w"]
        else:
            ws.append(w)
    if ws:
        late = ws[0]["t"] > 55 and ws[-1]["t"] - ws[0]["t"] < 0.1
        out.append({"start": ws[0]["t"], "end": ws[0]["t"] + 5.0 if late else max(x["e"] for x in ws) + 0.5, "words": ws})
# Sous-titres courts (retour du propriétaire, 17.12) : une ligne courte par écran (≤ 6 mots, ≤ 30 caractères),
# coupée en morceaux équilibrés, de préférence après une ponctuation, sans mot isolé. Chaque morceau reste jusqu'au suivant.
MAXW, MAXC = 6, 30


def tient(ws):
    return len(ws) <= MAXW and len(" ".join(x["w"] for x in ws)) <= MAXC


def couper(ws):
    if tient(ws) or len(ws) < 4:
        return [ws]
    mid = len(ws) / 2
    cands = range(2, len(ws) - 1)  # au moins 2 mots de chaque côté
    best = min(cands, key=lambda i: abs(i - mid) - (2.5 if ws[i - 1]["w"][-1] in ",.?!" else 0))
    return couper(ws[:best]) + couper(ws[best:])


court = []
for c in out:
    parts = couper(c["words"])
    same = len(parts) > 1 and parts[-1][0]["t"] == parts[0][0]["t"]  # cris mal horodatés : répartis sur la durée du groupe
    for k, ws in enumerate(parts):
        if same:
            st = c["start"] + k * (c["end"] - c["start"]) / len(parts)
            en = c["start"] + (k + 1) * (c["end"] - c["start"]) / len(parts)
        else:
            st = ws[0]["t"]
            en = parts[k + 1][0]["t"] if k + 1 < len(parts) else c["end"]
        court.append({"start": round(st, 2), "end": round(en, 2), "words": ws})
out = court
for i in range(len(out) - 1):
    out[i]["end"] = min(out[i]["end"], out[i + 1]["start"])
# Coupe au premier plan (réplique d'ouverture) : le sous-titre ne déborde pas sur le plan suivant.
open("plan.txt", "w").write("\n".join(f"{a} {b}" + (f" {VIDEO_START[a]}" if a in VIDEO_START else "") for a, b, _ in segs) + "\n")
open("sous-titres.js", "w").write("window.DUR = %s; window.VID = %s;\nwindow.CAPS = %s;\n" % (DUR, round(t, 2), json.dumps(out, ensure_ascii=False)))
print("durée", DUR, "vidéo", round(t, 2), "· groupes", len(out))
for c in out:
    print(f"{c['start']:6.2f}-{c['end']:6.2f}", " ".join(w["w"] for w in c["words"]))
