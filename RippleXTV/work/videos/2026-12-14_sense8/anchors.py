"""Calage d'une vidéo « histoire » sur sa voix off : instants de mots-repères et sous-titres mot à mot.

Usage : python3 -I anchors.py voix.mp3|- texte.txt plan.json sortie.js
- voix.mp3 : la voix ; « - » = estimation sans voix (3 mots/s, 0,45 s par saut de paragraphe), pour monter la page avant l'audio ;
- plan.json : {"anchors": {"clé": "Mot#n"}, "captions": {"clé": ["Mot#n début", "Mot#n fin exclue"]}} ;
  « Mot#n » = n-ième mot (à partir de 0) qui commence par « Mot » ;
- sortie.js : window.TIMINGS = {anchors, captions, dur}.
L'alignement vient d'ElevenLabs (POST /v1/forced-alignment) ; la clé est ajoutée par le proxy de la session.
"""
import json
import subprocess
import sys

audio, text_path, plan_path, out_path = sys.argv[1:5]
text = open(text_path).read().strip()
tokens = text.split()

if audio == "-":
    words, t = [], 0.3
    for para in text.split("\n\n"):
        for w in para.split():
            words.append({"text": w, "start": t, "end": t + 0.28})
            t += 1 / 3.0
        t += 0.45
    dur = t + 1.2
else:
    cache = out_path.replace(".js", "_alignement.json")
    try:
        data = json.load(open(cache))
    except FileNotFoundError:
        raw = subprocess.run(
            ["curl", "-s", "--max-time", "180", "-X", "POST", "https://api.elevenlabs.io/v1/forced-alignment",
             "-H", "xi-api-key: proxy-injected", "-F", f"file=@{audio}", "--form-string", f"text={text}"],
            capture_output=True, text=True, check=True).stdout
        data = json.loads(raw)
        if "words" not in data:
            sys.exit(f"alignement refusé : {raw[:300]}")
        json.dump(data, open(cache, "w"), ensure_ascii=False)
    words = [w for w in data["words"] if w["text"].strip()]
    assert len(words) == len(tokens), f"{len(tokens)} mots dans le texte, {len(words)} alignés"
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", audio],
                               capture_output=True, text=True, check=True).stdout) + 0.6


def idx(token):
    """« Mot#n » : n-ième mot qui commence par « Mot » ; « =Mot#n » : n-ième mot exactement égal à « Mot »."""
    start, _, n = token.partition("#")
    exact = start.startswith("=")
    start = start.lstrip("=")
    hits = [i for i, w in enumerate(words) if (w["text"].strip() == start if exact else w["text"].strip().startswith(start))]
    if len(hits) <= int(n or 0):
        sys.exit(f"repère introuvable : {token} ({len(hits)} occurrence(s))")
    return hits[int(n or 0)]


plan = json.load(open(plan_path))
out = {"anchors": {k: round(words[idx(v)]["start"], 3) for k, v in plan["anchors"].items()},
       "captions": {k: [round(words[i]["start"], 3) for i in range(idx(a), idx(b))] for k, (a, b) in plan.get("captions", {}).items()},
       "dur": round(dur, 2)}
open(out_path, "w").write("window.TIMINGS = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
for k, v in sorted(out["anchors"].items(), key=lambda kv: kv[1]):
    print(f"{k:<10} {v:6.2f}")
print("durée", out["dur"], "· sous-titres", {k: len(v) for k, v in out["captions"].items()})
