#!/bin/bash
# Rendu final d'une vidéo Remotion : composition + props → MP4 prêt pour TikTok.
# Usage : bash rendu.sh <Composition> <props.json> <sortie.mp4>
# 1) rendu Remotion ; 2) conversion des couleurs (Remotion sort du yuvj420p « pc » en BT.601 : on repasse en BT.709 « tv »,
#    sinon l'image paraît plus sombre que la source) ; 3) volume à -14 LUFS.
# Remotion assombrit les extraits d'environ 13 % : « luminosite » 1,35 donne environ +20 % par rapport à la source (mesuré le 18.12).
set -euo pipefail
cd "$(dirname "$0")"
comp=$1 props=$2 out=$3
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
npx remotion render src/index.ts "$comp" "$tmp/brut.mp4" --props="$props" 2>&1 | grep -vE "Rendered|Encoded|Memory|memory|docker" | tail -2
ffmpeg -v error -y -i "$tmp/brut.mp4" -vf "scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p" \
  -c:v libx264 -preset medium -crf 18 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -af "loudnorm=I=-14:TP=-1.2:LRA=11,aresample=48000" -c:a aac -b:a 256k -movflags +faststart "$out"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$out"
ffmpeg -hide_banner -nostats -i "$out" -af ebur128=peak=true -f null - 2>&1 | grep -A14 Summary | grep -E " I:|Peak:"
