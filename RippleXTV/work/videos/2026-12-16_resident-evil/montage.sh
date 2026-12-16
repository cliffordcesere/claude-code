#!/bin/bash
# Montage « La scène » Resident Evil : plans de plan.txt (python3 -I plan.py) + calque + carton final → MP4 1080 × 1920.
# Usage : bash montage.sh sortie.mp4
set -euo pipefail
cd "$(dirname "$0")"
out=$1
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
dur=$(grep -o 'DUR = [0-9.]*' sous-titres.js | cut -d' ' -f3)
f=""; n=0
while read a b; do
  d=$(python3 -c "print(round($b-$a,3))")
  f+="[0:v]trim=$a:$b,setpts=PTS-STARTPTS,eq=gamma=1.25:contrast=1.03:saturation=1.05[v$n];"
  f+="[0:a]atrim=$a:$b,asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st=$(python3 -c "print(max($d-0.03,0))"):d=0.03[a$n];"
  n=$((n+1))
done < plan.txt
for i in $(seq 0 $((n-1))); do f+="[v$i][a$i]"; done
f+="concat=n=$n:v=1:a=1[cv][ca];[cv]tpad=stop_mode=add:stop_duration=3:color=0x08090C,trim=0:$dur,setpts=PTS-STARTPTS[vv];[vv][1:v]overlay=0:0,format=yuv420p[v];"
f+="[ca]apad=whole_dur=$dur,loudnorm=I=-14:TP=-1.2:LRA=11,aresample=48000[a]"
NODE_PATH=/opt/node22/lib/node_modules node frames-alpha.cjs calque.html "$tmp/c" 30 | tail -1
ffmpeg -y -hide_banner -loglevel error -i extrait.mp4 -framerate 30 -i "$tmp/c/f_%05d.png" -filter_complex "$f" \
  -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 18 -r 30 -c:a aac -b:a 256k -ar 48000 -movflags +faststart -t "$dur" "$out"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$out"
ffmpeg -hide_banner -nostats -i "$out" -af ebur128=peak=true -f null - 2>&1 | grep -A14 Summary | grep -E " I:|Peak:"
