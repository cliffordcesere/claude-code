# Vidéo « Top 10 séries Netflix aussi brûlantes, et vraiment bonnes »

**v04 (à publier)** : la v03 avec une nouvelle fin. La question ouvre un débat (« Le public a mis Sense8 numéro un. Il a raison… ou il s'est trompé ? »),
avec une voix plus posée (nouvelle prise du propriétaire, balises [thoughtful] et [short pause]). 86,7 s, -13,6 LUFS (crête -0,7 dBFS).

**v03** : même vidéo que la v02, mais calée au mot près sur la voix
(alignement ElevenLabs) : chaque mot du résumé apparaît quand il est dit, le tampon « Mal notées » tombe sur « détestées »
(il arrivait 1,2 s trop tôt en v02), et les bruitages suivent. Si la v02 est déjà publiée, inutile de la remplacer.
Mise en page remontée pour l'interface TikTok : chaque fiche finit au-dessus de 1 440 px (la fin des résumés de la v02
passait sous le nom et la description), rien d'essentiel dans la colonne des boutons à droite.

**v02** : accroche écrite dès la première image (« Ces séries cartonnent. La critique les déteste. ») et
deuxième plan par série (zoom sur un détail de l'affiche au début du résumé, avec un souffle). Sinon identique à la v01.

`RXTV_FR_Top10-series-Netflix_VIDEO_fr_v03.mp4` (et v02, v01) : 1080 × 1920, 30 i/s, 83 s, H.264 + AAC 48 kHz, -13,6 LUFS.
Voix : ElevenLabs (Mathieu), générée par le propriétaire. Bruitages synthétisés (`work/videos/2026-12-13_top10/sfx.py`), sans droits à gérer.
Pas de musique : à ajouter dans TikTok au moment de publier, volume bas sous la voix.

## Titre et description

Titre : `10 séries Netflix aussi brûlantes, mais bien notées`

```text
La liste complète, à enregistrer pour ce soir :
10. Sexify
9. Sombre désir
8. Sky Rojo
7. Valeria
6. Intimité
5. Mon amie Adèle
4. Mask Girl
3. The Naked Director
2. Altered Carbon
1. Sense8

Il manque une série à cette liste ? Laquelle tu aurais mise ?

Notes IMDb et Rotten Tomatoes relevées le 13.12.2026.
#Netflix #SerieNetflix #QuoiRegarder #SeriesAVoir #RippleXTV
```

## Contrôles

- Images vérifiées sur 18 instants de la vidéo finale (accroche, chaque série, fin).
- Zone sûre TikTok (v03) : rien d'essentiel au-dessus de 160 px, sous 1 440 px, ni à droite de 940 px sous 840 px ;
  mesuré par script sur chaque fiche (bas le plus bas : 1 365 px) et contrôlé sur images avec un calque des zones.
  La v02 utilisait une marge du bas trop juste (1 600 px).
- Volume mesuré : -13,6 LUFS intégrés, crête -0,7 dBFS.

## Réserves

- v01 et v02 : calage sur les pauses de la voix, synopsis réparti sur la durée du bloc (approximation). Corrigé en v03.
- Mask Girl : IMDb 7,3 d'après une source secondaire. Altered Carbon : Rotten Tomatoes 65 à 82 % selon la saison.

Source et outils : `work/videos/2026-12-13_top10/` (`series.html`, `timings-series.js`, `align.py`, `frames.cjs`, `sfx.py`, `render.sh`, `voix-off.md`).
