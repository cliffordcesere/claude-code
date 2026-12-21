"""Transcription locale et gratuite (Whisper via faster-whisper ; remplace la transcription ElevenLabs depuis le 20.12.2026).
Usage : python3 -I scripts/transcrire.py fichier.(mp4|mp3) sortie.json [modèle=small] [langue]
Le modèle est téléchargé une fois depuis huggingface.co (autorisé dans l'environnement RippleXTV le 21.12).
Sortie : langue détectée, segments et mots avec leurs temps (début, fin, probabilité).
"""
import json
import subprocess
import sys

import numpy as np

from faster_whisper import WhisperModel

src, out = sys.argv[1], sys.argv[2]
modele = sys.argv[3] if len(sys.argv) > 3 else "small"
langue = sys.argv[4] if len(sys.argv) > 4 else None

m = WhisperModel(modele, device="cpu", compute_type="int8")
# Le son est décodé par ffmpeg (16 kHz, mono) : la bibliothèque « av » installée ici n'est pas compatible avec faster-whisper.
pcm = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", src, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                     capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, dtype=np.float32)
segs, info = m.transcribe(audio, language=langue, word_timestamps=True, vad_filter=True, beam_size=5)
res = {"langue": info.language, "proba_langue": round(info.language_probability, 3), "duree": round(info.duration, 2), "segments": []}
for s in segs:
    res["segments"].append({"debut": round(s.start, 2), "fin": round(s.end, 2), "texte": s.text.strip(),
                            "mots": [{"t": w.word.strip(), "debut": round(w.start, 2), "fin": round(w.end, 2), "p": round(w.probability, 2)} for w in (s.words or [])]})
    print(f"{s.start:6.2f} {s.end:6.2f}  {s.text.strip()}")
json.dump(res, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("langue :", info.language, info.language_probability)
