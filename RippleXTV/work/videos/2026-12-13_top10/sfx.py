"""Bruitages synthétisés (aucun échantillon extérieur, donc aucun droit à gérer).

Usage : python3 sfx.py sortie.wav [calage.js]
Les instants suivent la page (accroche, puis une fiche par titre) ; DUR = durée de la vidéo.
"""
import json
import sys
import wave

import numpy as np

SR = 48000
DUR = float(sys.argv[3]) if len(sys.argv) > 3 else 83.0
rng = np.random.default_rng(7)


def env(n, attack, release):
    t = np.arange(n) / SR
    a = np.clip(t / max(attack, 1e-4), 0, 1)
    r = np.exp(-np.maximum(t - attack, 0) / release)
    return a * r


def lowpass(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc = (1 - a) * v + a * acc
        y[i] = acc
    return y


def whoosh(d=0.42, gain=0.35):
    n = int(d * SR)
    noise = rng.standard_normal(n)
    t = np.arange(n) / n
    shape = np.sin(np.pi * t) ** 1.6
    band = lowpass(noise, 3200) - lowpass(noise, 500)
    return gain * band * shape / (np.abs(band).max() + 1e-9)


def impact(d=0.7, gain=0.8, f=52):
    n = int(d * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * f * t * (1 + 0.6 * np.exp(-t * 25))) * np.exp(-t * 6.5)
    click = rng.standard_normal(n) * np.exp(-t * 90) * 0.5
    return gain * (body + lowpass(click, 2500))


def tick(gain=0.25):
    n = int(0.07 * SR)
    t = np.arange(n) / SR
    return gain * np.sin(2 * np.pi * 2300 * t) * np.exp(-t * 70)


def blip(gain=0.12):
    n = int(0.45 * SR)
    t = np.arange(n) / SR
    f = 520 + 700 * (t / 0.45)
    return gain * np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.02, 0.12)


def riser(d=1.25, gain=0.25):
    n = int(d * SR)
    t = np.arange(n) / n
    noise = rng.standard_normal(n)
    band = lowpass(noise, 6000) - lowpass(noise, 800)
    return gain * band / (np.abs(band).max() + 1e-9) * t ** 2.2


def shimmer(gain=0.18):
    n = int(1.6 * SR)
    t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in ((1318, 2.2), (1760, 2.6), (2637, 3.4), (3520, 4.0)))
    return gain * s / 4 * env(n, 0.01, 1.0)


# --- partition --------------------------------------------------------------
# Les instants viennent du fichier de calage (align.py) s'il est donné, sinon des pauses de la voix v2.
LEAD = 0.12  # comme dans la page : l'image (et son bruitage) devance la voix
H = dict(h2=1.10, h3=2.88, h4=3.83, h5=5.80, h5b=7.55, h6=9.55, h6b=12.25)
ITEMS = [13.93, 20.42, 26.50, 31.95, 38.02, 44.74, 50.21, 58.05, 65.99, 72.88]
OUTRO = 80.05
OUTRO2 = None
if len(sys.argv) > 2:
    tm = json.loads(open(sys.argv[2]).read().split("=", 1)[1].strip().rstrip(";"))
    H = {k: v - LEAD for k, v in tm["hook"].items()}
    ITEMS = [it["start"] - LEAD for it in tm["items"]]
    OUTRO = tm["outro"] - LEAD
    OUTRO2 = tm.get("outro2", 0) - LEAD if tm.get("outro2") else None
EVENTS = [
    (0.00, impact(gain=0.55)),
    (H["h2"] - 0.02, whoosh(0.3, 0.25)), (H["h2"] + 0.02, impact(gain=0.7)),
    (H["h3"] - 0.06, whoosh()),
    (H["h4"] - 0.03, whoosh(0.3, 0.25)), (H["h4"] + 0.02, impact(gain=0.7)),
    (H["h5"] - 0.06, whoosh()),
    (H["h5b"], impact(gain=0.85, f=46)),
    (H["h6"] - 1.25, riser()), (H["h6"], impact(gain=0.9, f=44)),
    (H["h6b"], impact(gain=0.45, f=70)), (H["h6b"], shimmer(0.10)),
    (OUTRO - 0.05, whoosh(0.5, 0.25)), (OUTRO + 0.05, shimmer(0.12)),
]
if OUTRO2:
    EVENTS += [(OUTRO2 - 0.04, whoosh(0.3, 0.15))]  # la question de fin apparaît
for i, a in enumerate(ITEMS):
    EVENTS += [(a - 0.14, whoosh()), (a + 0.02, tick()), (a + 0.60, blip()), (a + 1.42, whoosh(0.3, 0.18))]  # dernier : zoom sur l'affiche
    if i >= 7:  # podium
        EVENTS += [(a + 0.02, impact(gain=0.5, f=60))]
EVENTS += [(ITEMS[-1] + 0.02, impact(gain=0.9, f=40)), (ITEMS[-1] + 0.07, shimmer(0.16))]  # n°1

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
