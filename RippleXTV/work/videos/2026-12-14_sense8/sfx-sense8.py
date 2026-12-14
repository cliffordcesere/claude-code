"""Bruitages synthétisés (aucun échantillon extérieur, donc aucun droit à gérer).

Usage : python3 -I sfx-sense8.py sortie.wav timings-sense8.js
Les instants suivent les repères de la voix (anchors.py).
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
LEAD = 0.12  # comme dans la page : l'image (et son bruitage) devance la voix
tm = json.loads(open(sys.argv[2]).read().split("=", 1)[1].strip().rstrip(";"))
A = {k: v - LEAD for k, v in tm["anchors"].items()}
DUR = tm["dur"]
EVENTS = [
    (0.00, impact(gain=0.55)),
    (A["annulee"], impact(gain=0.9, f=44)),
    (A["fans"], shimmer(0.10)),
    (A["s2"] - 0.14, whoosh()), (A["soeurs"], blip()),
    (A["s3"] - 0.14, whoosh()), (A["trop"], impact(gain=0.45, f=70)),
    (A["date1"] - 0.14, whoosh()), (A["stop"], impact(gain=0.9, f=44)),
    (A["s4"] - 0.14, whoosh()), (A["v500"] - 0.1, riser(1.6, 0.18)),
    (A["s5"] - 0.14, whoosh()), (A["cede"], impact(gain=0.7, f=52)), (A["cede"] + 0.05, shimmer(0.14)), (A["final"], blip()),
    (A["s6"] - 0.14, whoosh(0.5, 0.2)),
    (A["outro"] - 0.05, whoosh(0.5, 0.25)), (A["outro"] + 0.05, shimmer(0.12)),
]
EVENTS += [(A["huit"] + i * 0.12, tick(0.18)) for i in range(8)]          # les huit inconnus apparaissent
EVENTS += [(A["connect"] - 0.2, riser(0.6, 0.15)), (A["connect"] + 0.4, shimmer(0.10))]
for k in ("v16", "v13"):                                                      # compteurs
    EVENTS += [(A[k] - 0.1 + j * 0.05, tick(0.10)) for j in range(10)]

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
