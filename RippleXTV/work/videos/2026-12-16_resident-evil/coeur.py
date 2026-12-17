"""Battement de cœur synthétisé (aucun échantillon extérieur) : subtil, grave, qui accélère doucement.
Usage : python3 -I coeur.py sortie.wav durée début fin
Demande du propriétaire (17.12) : tension dès que le pied de la fillette apparaît, jusqu'à l'attaque.
"""
import sys
import wave

import numpy as np

SR = 48000
out, dur, t0, t1 = sys.argv[1], *map(float, sys.argv[2:5])
track = np.zeros(int(dur * SR))


def coup(gain, f=60, d=0.16):
    # Fondamentale à 60 Hz + harmonique à 120 Hz : sans elle, un haut-parleur de téléphone ne rend presque rien.
    n = int(d * SR)
    t = np.arange(n) / SR
    ph = 2 * np.pi * f * t * (1 + 0.5 * np.exp(-t * 40))
    return gain * (np.sin(ph) + 0.45 * np.sin(2 * ph)) * np.exp(-t * 26) * np.clip(t / 0.004, 0, 1)


t = t0
while t < t1:
    x = (t - t0) / (t1 - t0)                      # 0 → 1 au fil de la scène
    bpm = 58 + 22 * x ** 1.5                       # 58 → 80 battements par minute
    g = 0.5 * min(1, (t - t0) / 2.5) * (0.85 + 0.15 * x)  # entrée en fondu sur 2,5 s
    for dt, s in ((0, coup(g)), (0.24, coup(0.7 * g, 55))):   # « poum-poum »
        i = int((t + dt) * SR); j = min(len(track), i + len(s))
        if i < len(track):
            track[i:j] += s[: j - i]
    t += 60 / bpm
with wave.open(out, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(track, -1, 1) * 32767).astype(np.int16).tobytes())
print("ok", round(t1 - t0, 1), "s de battements")
