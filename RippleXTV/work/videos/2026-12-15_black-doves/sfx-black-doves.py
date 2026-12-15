"""Bruitages synthétisés pour Black Doves (aucun échantillon extérieur, donc aucun droit à gérer).

Usage : python3 -I sfx-black-doves.py sortie.wav timings-black-doves.js montage.sh
Les coupes viennent de la liste des plans de montage.sh ; les mots, des repères de la voix (anchors.py).
"""
import json
import re
import sys
import wave

import numpy as np

SR = 48000
rng = np.random.default_rng(11)


def lowpass(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc = (1 - a) * v + a * acc
        y[i] = acc
    return y


def whoosh(d=0.4, gain=0.3):
    n = int(d * SR)
    noise = rng.standard_normal(n)
    shape = np.sin(np.pi * np.arange(n) / n) ** 1.6
    band = lowpass(noise, 3200) - lowpass(noise, 500)
    return gain * band * shape / (np.abs(band).max() + 1e-9)


def impact(d=0.8, gain=0.8, f=50):
    n = int(d * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * f * t * (1 + 0.6 * np.exp(-t * 25))) * np.exp(-t * 6)
    click = rng.standard_normal(n) * np.exp(-t * 90) * 0.5
    return gain * (body + lowpass(click, 2500))


def boom(d=1.6, gain=0.7):
    n = int(d * SR)
    t = np.arange(n) / SR
    noise = lowpass(rng.standard_normal(n), 400)
    return gain * (noise / (np.abs(noise).max() + 1e-9) * np.exp(-t * 2.8) + 0.6 * np.sin(2 * np.pi * 38 * t) * np.exp(-t * 3))


def tick(gain=0.2):
    n = int(0.07 * SR)
    t = np.arange(n) / SR
    return gain * np.sin(2 * np.pi * 2300 * t) * np.exp(-t * 70)


def shimmer(gain=0.12):
    n = int(1.6 * SR)
    t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in ((1318, 2.2), (1760, 2.6), (2637, 3.4), (3520, 4.0)))
    return gain * s / 4 * np.clip(t / 0.01, 0, 1)


LEAD = 0.12
tm = json.loads(open(sys.argv[2]).read().split("=", 1)[1].strip().rstrip(";"))
A = {k: v - LEAD for k, v in tm["anchors"].items()}
DUR = tm["dur"]
plans = re.search(r'plans="([^"]*)"', open(sys.argv[3]).read()).group(1).split("\n")
cuts, t = [], 0.0
for line in plans:
    a, b, v = map(float, line.split())
    cuts.append(t)
    t += (b - a) / v

EVENTS = [
    (0.00, impact(gain=0.85, f=46)),                     # l'arme sur la tempe
    (cuts[1], whoosh(0.3, 0.25)),
    (cuts[2], boom()),                                   # l'explosion
    (cuts[3], whoosh(0.3, 0.2)), (cuts[4], whoosh(0.3, 0.2)), (cuts[5], whoosh(0.3, 0.2)),
    (cuts[6] - 0.15, whoosh(0.5, 0.22)),                 # vers Londres
    (A["assassine"], impact(gain=0.6, f=44)),
    (A["tueur"], impact(gain=0.45, f=60)),
    (A["p4"] - 0.14, whoosh(0.45, 0.28)), (A["p4"], impact(gain=0.55, f=52)),
    (A["saisons"], tick()), (A["troisieme"], tick()),
    (A["p5"] - 0.1, shimmer(0.10)),
    (A["p6"] - 0.14, whoosh(0.45, 0.22)),
]
EVENTS += [(A["neuf"] - 0.1 + j * 0.05, tick(0.10)) for j in range(8)]
EVENTS += [(A["public"] - 0.1 + j * 0.05, tick(0.08)) for j in range(6)]
EVENTS += [(cuts[-1], impact(gain=0.8, f=46)), (A["qui"] + 0.05, shimmer(0.10))]

track = np.zeros(int(DUR * SR))
for start, sig in EVENTS:
    i = int(max(start, 0) * SR)
    j = min(len(track), i + len(sig))
    track[i:j] += sig[: j - i]
track = np.clip(track, -1, 1)
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((track * 32767).astype(np.int16).tobytes())
print("ok", len(EVENTS), "bruitages")
