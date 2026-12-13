# Vidéo « Top 10 films Netflix aussi brûlants, et vraiment bons »

**v01 (à publier)** : `RXTV_FR_Top10-films-Netflix_VIDEO_fr_v01.mp4` — 1080 × 1920, 30 i/s, 84,6 s, H.264 + AAC 48 kHz, -13,8 LUFS (crête -1,1 dBFS).
Voix : ElevenLabs (Mathieu, eleven_v4), générée par le propriétaire. Calage au mot près (alignement ElevenLabs, `align.py`).
Bruitages synthétisés (`sfx.py`), sans droits à gérer. Pas de musique : à ajouter dans TikTok, volume bas sous la voix.
Même moteur et même mise en page que la vidéo des séries v03 (zone sûre TikTok).

## Titre et description

Titre : `10 films Netflix aussi brûlants, mais bien notés`

```text
Tout le monde regarde Fall for Me. La critique l’a détesté. Voici 10 films Netflix aussi brûlants… et vraiment bons.

Classés selon la note du public (IMDb). Notes relevées le 13.12.2026.

Lequel allez-vous lancer ce soir ?
—
#Netflix #FilmNetflix #QuoiRegarder #Films #RippleXTV
```

## Contrôles

- Calage : 512 mots alignés ; chaque changement de film tombe dans une pause de la voix (vérifié avec la détection des silences).
- Zone sûre TikTok : rien d'essentiel au-dessus de 160 px, sous 1 440 px, ni à droite de 940 px sous 840 px
  (bas le plus bas : 1 430 px, Monica, O My Darling) ; contrôlé sur images avec un calque des zones.

## Notes (relevées le 13.12.2026)

| # | Film | IMDb | Rotten Tomatoes |
|---|---|---|---|
| 1 | Monica, O My Darling | 7,4 | 81 % (16 critiques) |
| 2 | Raat Akeli Hai | 7,2 | 100 % |
| 3 | Haseen Dillruba | 6,9 | 62 % |
| 4 | The Power of the Dog | 6,8 | 94 % |
| 5 | Atlantique | 6,7 | 96 % |
| 6 | The Lost Daughter | 6,7 | 94 % |
| 7 | L'Amant de Lady Chatterley | 6,6 | 86 % |
| 8 | Kill Boksoon | 6,6 | 79 % |
| 9 | Jessie | 6,5 | 91 % |
| 10 | Fair Play | 6,4 | 86 % |
| Accroche | Fall for Me · Mea Culpa · Au plaisir de se faire trahir | 4,8 · 4,2 · 4,2 | – · 19 % · – |

## Réserves

- **Atlantique en France** : Netflix a les droits mondiaux sauf en France (sortie salle chez Ad Vitam, droits Netflix France prévus
  36 mois après, soit à partir de fin 2022). Présence actuelle sur Netflix France **non vérifiée** : à contrôler avant de publier.
- Fall for Me : pas de note Rotten Tomatoes affichée (trop peu de critiques) ; accueil critique très négatif d'après la presse.
- Méta (pays · année) : pays principal de production ; plusieurs films sont des coproductions.

Source et outils : `work/videos/2026-12-13_top10/` (`films.html`, `timings-films.js`, `plan-films.json`, `align.py`, `sfx.py`, `render.sh`, `voix-off-films_v2.txt`).
