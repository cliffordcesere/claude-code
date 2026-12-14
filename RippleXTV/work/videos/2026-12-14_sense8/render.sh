#!/bin/bash
# Rendu complet d'une vidéo : images (frames.cjs) + voix + bruitages → MP4 prêt pour TikTok.
# Usage : bash render.sh page.html voix.mp3 bruitages.wav durée sortie.mp4
# Mixage identique à la v02 des séries : bruitages à 0,55, +10,8 dB, limiteur à 0,80 (≈ -13,6 LUFS, crête ≈ -0,7 dBFS).
set -euo pipefail
cd "$(dirname "$0")"
page=$1 voix=$2 sfx=$3 dur=$4 out=$5
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
NODE_PATH=/opt/node22/lib/node_modules node frames.cjs "$page" "$tmp/f" 30 | tail -1
ffmpeg -y -hide_banner -loglevel error -i "$voix" -i "$sfx" -filter_complex \
  "[0:a]aresample=48000,apad=whole_dur=$dur[v];[1:a]volume=0.55[s];[v][s]amix=inputs=2:duration=first:normalize=0,volume=10.8dB,alimiter=limit=0.80:attack=3:release=60:level=false,aresample=48000[m]" \
  -map "[m]" -c:a pcm_s16le "$tmp/mix.wav"
ffmpeg -y -hide_banner -loglevel error -framerate 30 -i "$tmp/f/f_%05d.jpg" -i "$tmp/mix.wav" -c:v libx264 -preset medium -crf 18 \
  -pix_fmt yuv420p -r 30 -c:a aac -b:a 256k -ar 48000 -movflags +faststart -shortest "$out"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$out"
ffmpeg -hide_banner -nostats -i "$out" -af ebur128=peak=true -f null - 2>&1 | grep -A14 Summary | grep -E " I:|Peak:"
