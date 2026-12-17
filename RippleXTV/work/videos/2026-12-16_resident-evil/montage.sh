#!/bin/bash
# Montage « La scène » Resident Evil : plans de plan.txt (python3 -I plan.py) + calque + carton final → MP4 1080 × 1920.
# Usage : bash montage.sh sortie.mp4
set -euo pipefail
cd "$(dirname "$0")"
out=$1
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
dur=$(grep -o 'DUR = [0-9.]*' sous-titres.js | cut -d' ' -f3)
# Chaque plan est découpé à part (un seul graphe à trims multiples perdait des plans), puis recollé.
n=0; : > "$tmp/liste.txt"
while read a b va; do
  va=${va:-$a}   # début vidéo différent de l'audio (plan d'ouverture : on voit la fillette pendant qu'on l'entend)
  d=$(python3 -c "print(round($b-$a,3))")
  ffmpeg -nostdin -y -hide_banner -loglevel error -ss "$va" -t "$d" -i extrait.mp4 -ss "$a" -t "$d" -i extrait.mp4 -map 0:v -map 1:a \
    -vf "eq=gamma=1.25:contrast=1.03:saturation=1.05,fps=30" -af "afade=t=in:d=0.03,afade=t=out:st=$(python3 -c "print(max($d-0.03,0))"):d=0.03" \
    -c:v libx264 -preset veryfast -crf 14 -c:a pcm_s16le -ar 48000 "$tmp/p$n.mov"
  echo "file '$tmp/p$n.mov'" >> "$tmp/liste.txt"; n=$((n+1))
done < plan.txt
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i "$tmp/liste.txt" -c copy "$tmp/brut.mov"
f="[0:v]tpad=stop_mode=add:stop_duration=3:color=0x08090C,trim=0:$dur,setpts=PTS-STARTPTS[vv];[vv][1:v]overlay=0:0,format=yuv420p[v];"
python3 -I coeur.py "$tmp/coeur.wav" "$dur" 21.8 50.4
f+="[0:a]apad=whole_dur=$dur[fa];[2:a]aresample=48000,volume=0.35[ca];[fa][ca]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.2:LRA=11,aresample=48000[a]"
NODE_PATH=/opt/node22/lib/node_modules node frames-alpha.cjs calque.html "$tmp/c" 30 | tail -1
ffmpeg -y -hide_banner -loglevel error -i "$tmp/brut.mov" -framerate 30 -i "$tmp/c/f_%05d.png" -i "$tmp/coeur.wav" -filter_complex "$f" \
  -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 18 -r 30 -c:a aac -b:a 256k -ar 48000 -movflags +faststart -t "$dur" "$out"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$out"
ffmpeg -hide_banner -nostats -i "$out" -af ebur128=peak=true -f null - 2>&1 | grep -A14 Summary | grep -E " I:|Peak:"
