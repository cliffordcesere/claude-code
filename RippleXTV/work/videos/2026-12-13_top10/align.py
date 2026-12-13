"""Calage au mot près à partir de l'alignement ElevenLabs (POST /v1/forced-alignment).

Usage : python3 align.py voix.mp3 texte.txt plan.json sortie.js
- texte.txt : le texte dit, un bloc par paragraphe (accroche, une série par bloc, fin) ;
- plan.json : pour chaque bloc de série, le dernier mot dit du titre (« Sexify. ») et le synopsis affiché ;
- sortie.js : window.TIMINGS = {...}, lu par la page de la vidéo.
La clé est injectée par le proxy de la session ; elle ne figure ni ici ni dans la requête écrite.
"""
import json
import subprocess
import sys

audio, text_path, plan_path, out_path = sys.argv[1:5]
text = open(text_path).read().strip()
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
blocks = [p.split() for p in text.split("\n\n") if p.strip()]
assert sum(map(len, blocks)) == len(words), f"{sum(map(len, blocks))} mots dans le texte, {len(words)} alignés"

timed, i = [], 0
for b in blocks:
    timed.append(words[i:i + len(b)])
    i += len(b)

plan = json.load(open(plan_path))
hook = timed[0]


def at(block, token):
    """Début du mot qui commence par token ; « Quatre#1 » = sa 2e occurrence."""
    start, _, nth = token.partition("#")
    hits = [w for w in block if w["text"].strip().startswith(start)]
    return hits[int(nth or 0)]["start"]


dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", audio],
                           capture_output=True, text=True, check=True).stdout)
out = {"hook": {k: at(hook, v) for k, v in plan["hook"].items()}, "items": [], "outro": timed[-1][0]["start"],
       "dur": round(dur + 0.15, 2)}
for k, item in enumerate(plan["items"]):
    blk = timed[k + 1]
    end_title = next(j for j, w in enumerate(blk) if w["text"].strip() == item["title_end"])
    spoken = blk[end_title + 1:]
    shown = item["syn"].split()
    n, m = len(shown), len(spoken)
    times = [spoken[round(j * (m - 1) / max(n - 1, 1))]["start"] for j in range(n)]
    nxt = timed[k + 2][0]["start"]
    out["items"].append({"start": blk[0]["start"], "title": blk[end_title]["start"], "end": nxt, "words": times})

open(out_path, "w").write("window.TIMINGS = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
for k, it in enumerate(out["items"]):
    print(f"{plan['items'][k]['title_end']:<12} bloc {it['start']:6.2f}  titre {it['title']:6.2f}  fin {it['end']:6.2f}")
print("accroche", out["hook"], " fin", out["outro"], " durée", out["dur"])
