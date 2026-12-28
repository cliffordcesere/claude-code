"""Calage d'une voix off sans API (remplace l'alignement ElevenLabs, bloqué depuis le 20.12.2026).
Usage : python3 -I scripts/voix-locale.py voix.mp3 morceaux.json sortie.json [pause_min] [whisper.json]
- morceaux.json : liste des morceaux de phrase dans l'ordre, un par passage parlé (séparés par une pause dans l'audio).
- Détection des passages : silence sous -38 dBFS pendant au moins 0,18 s. Le script s'arrête si leur nombre diffère de celui des morceaux.
- Sortie : sousTitres (une ligne, 6 mots et 30 caractères au plus), visemes (mêmes classes que visemes.py),
  niveaux (volume de la voix par image à 30 i/s, de 0 à 1 : la bouche s'ouvre selon le vrai son).
"""
import json
import subprocess
import sys

import numpy as np

src, fmorceaux, out = sys.argv[1], sys.argv[2], sys.argv[3]
# 4e argument facultatif : pause minimale entre deux passages (0,18 s par défaut ; plus long pour une voix déjà espacée au montage).
SR, FPS, SEUIL, PAUSE = 16000, 30, -38.0, (float(sys.argv[4]) if len(sys.argv) > 4 else 0.18)
morceaux = json.load(open(fmorceaux, encoding="utf-8"))

pcm = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", src, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                     capture_output=True, check=True).stdout
x = np.frombuffer(pcm, dtype=np.float32)
duree = len(x) / SR


def db(seg):
    return 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9)


# Passages parlés : fenêtres de 10 ms, silence = sous le seuil pendant au moins PAUSE secondes.
pas = SR // 100
niv = np.array([db(x[i:i + pas]) for i in range(0, len(x) - pas, pas)])
parle = niv > SEUIL
passages, debut, i = [], None, 0
while i < len(parle):
    if parle[i] and debut is None:
        debut = i
    if not parle[i] and debut is not None:
        j = i
        while j < len(parle) and not parle[j]:
            j += 1
        if (j - i) / 100 >= PAUSE or j == len(parle):
            passages.append((debut / 100, i / 100))
            debut = None
        i = j
        continue
    i += 1
if debut is not None:
    passages.append((debut / 100, len(parle) / 100))
passages = [p for p in passages if p[1] - p[0] > 0.12]
if len(passages) != len(morceaux):
    sys.exit(f"{len(passages)} passages parlés pour {len(morceaux)} morceaux : {[(round(a, 2), round(b, 2)) for a, b in passages]}")


def poids(c):
    return 1.0 if c.isalpha() else (0.5 if c == " " else 0.0)


# Temps de chaque caractère : réparti dans son passage selon le poids des lettres.
chars = []
for (a, b), txt in zip(passages, morceaux):
    tot = sum(poids(c) for c in txt) or 1
    acc = 0.0
    for c in txt:
        chars.append({"text": c, "start": a + (b - a) * acc / tot})
        acc += poids(c)


def classe(c):
    c = c.lower()
    if c in "aàâ": return "A"
    if c in "oôuùûœ": return "O"
    if c in "eéèêëiîïy": return "E"
    if c in "mbp": return "M"
    if c in "fv": return "F"
    if c.isalpha(): return "C"
    return "R"


visemes = []
for k, ch in enumerate(chars):
    visemes.append({"t": round(ch["start"], 3), "f": classe(ch["text"])})
    nxt = chars[k + 1]["start"] if k + 1 < len(chars) else ch["start"] + 0.3
    if nxt - ch["start"] > 0.25:
        visemes.append({"t": round(ch["start"] + 0.12, 3), "f": "R"})


# Sous-titres : chaque morceau coupé en lignes de 6 mots et 30 caractères au plus, en un minimum de lignes équilibrées.
# Une ligne ne finit pas sur un petit mot (« le prix » reste ensemble) ; une coupure après une virgule est préférée.
PETITS = set("le la les l' de du des d' un une au aux à en dans sur pour par et ou sa son ses mon ma mes ton ta tes qu' que qui ne pas plus même très".split())


def couper(txt):
    mots = txt.split()
    nb = lambda m: sum(1 for w in m if any(c.isalnum() for c in w))   # « ? » seul ne compte pas comme un mot
    ok = lambda m: nb(m) <= 6 and len(" ".join(m)) <= 30
    best = None
    def rec(i, acc):
        nonlocal best
        if i == len(mots):
            fins = [m[-1].lower() for m in acc[:-1]]
            mauvaises = sum(1 for w in fins if w in PETITS or w.endswith("'"))
            virgules = sum(1 for w in fins if w[-1] in ",;:")
            # Une ligne n'enjambe pas la fin d'une phrase (« Trois indices. Trouve » est interdit).
            enjambe = sum(1 for m in acc for w in m[:-1] if w[-1] in ".?!…")
            cle = (len(acc) + 1.1 * mauvaises - 0.3 * virgules + 2.0 * enjambe, max(len(" ".join(m)) for m in acc))
            if best is None or cle < best[0]:
                best = (cle, [list(m) for m in acc])
            return
        for j in range(i + 1, len(mots) + 1):
            if not ok(mots[i:j]):
                break
            rec(j, acc + [mots[i:j]])
    rec(0, [])
    return [" ".join(m) for m in best[1]]


sous = []
for (a, b), txt in zip(passages, morceaux):
    lignes = couper(txt)
    tot = sum(len(l) for l in lignes)
    t = a
    for l in lignes:
        d = (b - a) * len(l) / tot
        sous.append({"debut": round(t, 2), "fin": round(t + d, 2), "texte": l})
        t += d
# Pas de clignotement : une ligne reste affichée jusqu'à la suivante si la pause fait moins de 0,45 s.
for k in range(len(sous) - 1):
    if sous[k + 1]["debut"] - sous[k]["fin"] < 0.45:
        sous[k]["fin"] = sous[k + 1]["debut"]
    elif sous[k]["fin"] - sous[k]["debut"] < 0.7:     # un mot court (« pas toi. ») reste lisible au moins 0,7 s
        sous[k]["fin"] = round(min(sous[k]["debut"] + 0.7, sous[k + 1]["debut"]), 2)
sous[-1]["fin"] = round(sous[-1]["fin"] + 0.3, 2)

# Volume par image : 0 sous -40 dBFS, 1 au 95e centile des passages parlés.
fen = SR // FPS
nv = np.array([db(x[i:i + fen]) for i in range(0, len(x), fen)])
haut = np.percentile(nv[nv > SEUIL], 95)
niveaux = np.clip((nv + 40) / (haut + 40), 0, 1)
niveaux = np.convolve(niveaux, [0.25, 0.5, 0.25], mode="same")
# 5e argument facultatif : la transcription Whisper de cette voix (transcrire.py). La bouche ne s'ouvre alors que pendant les mots :
# les souffles, soupirs et rires ajoutés par les balises d'ElevenLabs ([sighs], [laughs]…) ne la font plus bouger avant la parole.
if len(sys.argv) > 5:
    mots = [w for seg in json.load(open(sys.argv[5], encoding="utf-8"))["segments"] for w in seg["mots"]]
    t_img = np.arange(len(niveaux)) / FPS
    dans = np.zeros(len(niveaux), bool)
    for w in mots:
        dans |= (t_img >= w["debut"] - 0.04) & (t_img <= w["fin"] + 0.04)
    niveaux = np.where(dans, niveaux, 0.0)
# Syllabes appuyées : la voix monte nettement (de +0,4 en 0,2 s) au-dessus de 0,6 ; au moins 0,6 s entre deux.
accents, dern = [], -100
for i in range(6, len(niveaux)):
    if niveaux[i] > 0.6 and niveaux[i] - niveaux[i - 6:i].min() > 0.4 and (i - dern) / FPS >= 0.6:
        accents.append(round(i / FPS, 3))
        dern = i

json.dump({"duree": round(duree, 3), "passages": [[round(a, 2), round(b, 2)] for a, b in passages], "sousTitres": sous,
           "visemes": visemes, "accents": accents, "niveaux": [round(float(v), 2) for v in niveaux]}, open(out, "w", encoding="utf-8"), ensure_ascii=False)
print(f"{len(passages)} passages, {len(sous)} sous-titres, {len(visemes)} visèmes, {len(accents)} accents, {len(niveaux)} images")
for s in sous:
    print(f"  {s['debut']:6.2f} {s['fin']:6.2f}  {s['texte']}")
