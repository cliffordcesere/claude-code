"""Remplace la phrase de fin d'une voix off par une nouvelle prise, au même volume, et met à jour le calage.

Usage : python3 -I fin.py voix.mp3 calage.js fin.mp3 fin_alignement.json mot_question sortie.wav
- voix.mp3 : la voix complète d'origine ; calage.js : son calage (align.py), dont « outro » = début de l'ancienne fin ;
- fin.mp3 + fin_alignement.json : la nouvelle phrase et son alignement ElevenLabs ;
- mot_question : le premier mot de la question (ex. « Il ») ; son instant devient « outro2 » dans le calage ;
- sortie.wav : la voix complète avec la nouvelle fin (48 kHz). Le calage est réécrit (outro2, dur).
"""
import json
import re
import subprocess
import sys

voix, calage, fin, fin_al, mot, sortie = sys.argv[1:7]


def loudness(path):
    err = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "ebur128", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", err)[-1])


src = open(calage).read()
tm = json.loads(src.split("=", 1)[1].strip().rstrip(";"))
words = [w for w in json.load(open(fin_al))["words"] if w["text"].strip()]
first = words[0]["start"]
q = next(w["start"] for w in words if w["text"].strip() == mot)

lead_in = min(0.10, first)            # garder 0,1 s de silence avant le premier mot de la nouvelle prise
cut = tm["outro"] - lead_in           # l'ancienne voix s'arrête juste avant l'ancienne fin
gain = loudness(voix) - loudness(fin)  # même volume intégré que la voix d'origine
subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", voix, "-i", fin, "-filter_complex",
                f"[0:a]aresample=48000,atrim=0:{cut:.3f},asetpts=N/SR/TB[a];"
                f"[1:a]aresample=48000,atrim={first - lead_in:.3f},asetpts=N/SR/TB,volume={gain:.2f}dB[b];"
                "[a][b]concat=n=2:v=0:a=1[o]", "-map", "[o]", "-ac", "1", sortie], check=True)
total = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", sortie],
                             capture_output=True, text=True, check=True).stdout)
tm["outro2"] = round(tm["outro"] + (q - first), 2)
tm["dur"] = round(total + 0.5, 2)
open(calage, "w").write("window.TIMINGS = " + json.dumps(tm, ensure_ascii=False, indent=1) + ";\n")
print(f"coupe {cut:.2f} s, gain {gain:+.1f} dB, question à {tm['outro2']} s, durée {total:.2f} s → vidéo {tm['dur']} s")
