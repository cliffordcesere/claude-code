"""Formes de bouche (visèmes) tirées de l'alignement ElevenLabs (temps de chaque caractère).
Usage : python3 -I scripts/visemes.py alignement.json debut fin sortie.json
Classes : A (a, à, â), O (o, u, ou), E (e, é, è, i, y), M (m, b, p : lèvres fermées), F (f, v), C (autres consonnes), R (repos).
"""
import json
import sys

src, t0, t1, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
chars = json.load(open(src))["characters"]


def classe(c):
    c = c.lower()
    if c in "aàâ": return "A"
    if c in "oôuùûœ": return "O"
    if c in "eéèêëiîïy": return "E"
    if c in "mbp": return "M"
    if c in "fv": return "F"
    if c.isalpha(): return "C"
    return "R"


cles, prec = [], None
for ch in chars:
    if ch["start"] < t0 or ch["start"] >= t1:
        continue
    k = classe(ch["text"])
    if k == "C" and prec in ("A", "O", "E"):   # une consonne après une voyelle : la bouche reste mi-ouverte
        k = "C"
    cles.append({"t": round(ch["start"] - t0, 3), "f": k})
    prec = k
# Repos pendant les silences de plus de 0,25 s.
final = []
for i, c in enumerate(cles):
    final.append(c)
    nxt = cles[i + 1]["t"] if i + 1 < len(cles) else c["t"] + 0.3
    if nxt - c["t"] > 0.25:
        final.append({"t": round(c["t"] + 0.12, 3), "f": "R"})
json.dump(final, open(out, "w"))
print(len(final), "clés")
