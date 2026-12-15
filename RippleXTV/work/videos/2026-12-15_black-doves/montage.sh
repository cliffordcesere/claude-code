#!/bin/bash
# Montage Black Doves : plans de la bande-annonce (liste ci-dessous) + calque de texte + voix → MP4 1080 × 1920.
# Usage : bash montage.sh sortie.mp4
set -euo pipefail
cd "$(dirname "$0")"
out=$1 src=ba-s1-hd.mp4 voix=voix-v1.mp3
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
# début source, fin source, vitesse (0.5 = ralenti)
plans="36.79 37.46 0.5
46.29 46.83 1
47.00 47.75 1
47.75 48.21 1
48.75 49.33 1
49.33 50.04 1
13.36 14.60 1
44.60 45.16 1
0.00 1.20 1
21.30 22.78 1
26.64 27.45 1
14.64 17.15 1
1.22 2.28 1
18.09 18.91 1
17.18 18.07 1
6.30 8.00 1
2.40 3.80 1
33.65 35.55 1
29.22 29.91 1
40.76 42.36 1
42.38 42.91 1
42.92 43.49 1
43.50 43.82 1
8.40 10.90 1
3.80 5.20 1
50.09 51.40 1
28.39 29.20 1
45.84 46.28 1
25.18 26.60 1
24.55 25.15 1
37.47 38.33 1
36.79 37.49 0.5"
f=""; n=0
while read a b v; do
  f+="[0:v]trim=$a:$b,setpts=(PTS-STARTPTS)/$v,fps=30,scale=1707:960,crop=1080:960,eq=gamma=1.3:contrast=1.04:saturation=1.08,setsar=1[p$n];"; n=$((n+1))
done <<< "$plans"
for i in $(seq 0 $((n-1))); do f+="[p$i]"; done
dur=$(python3 -c "import re;print(re.search(r'\"dur\": ([0-9.]+)',open('timings-black-doves.js').read()).group(1))")
f+="concat=n=$n:v=1:a=0,tpad=stop_mode=clone:stop_duration=3,trim=0:$dur[m];color=c=0x08090C:s=1080x1920:r=30:d=$dur[bg];[bg][m]overlay=0:240[v0];[v0][1:v]overlay=0:0,format=yuv420p[v]"
NODE_PATH=/opt/node22/lib/node_modules node frames-alpha.cjs calque.html "$tmp/c" 30 | tail -1
ffmpeg -y -hide_banner -loglevel error -i "$src" -framerate 30 -i "$tmp/c/f_%05d.png" -i "$voix" -i bruitages.wav -filter_complex "$f;[2:a]aresample=48000,apad=whole_dur=$dur[vo];[3:a]aresample=48000,volume=0.55[sx];[vo][sx]amix=inputs=2:duration=first:normalize=0,volume=10.5dB,alimiter=limit=0.89:attack=3:release=60:level=false[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 18 -r 30 -c:a aac -b:a 256k -ar 48000 -movflags +faststart -t "$dur" "$out"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$out"
ffmpeg -hide_banner -nostats -i "$out" -af ebur128=peak=true -f null - 2>&1 | grep -A14 Summary | grep -E " I:|Peak:"
