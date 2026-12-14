# Vidéo « Top 10 films Netflix aussi brûlants, et vraiment bons »

**v03 (à publier)** : la v02 avec une nouvelle fin. La question ouvre un débat (« Le public a mis Monica, O My Darling devant Benedetta et
Lady Chatterley. Il a raison… ou il s'est trompé ? »), avec une voix plus posée (nouvelle prise du propriétaire). 94,1 s, -13,9 LUFS (crête -1,1 dBFS).

**v02** : `RXTV_FR_Top10-films-Netflix_VIDEO_fr_v02.mp4` — 1080 × 1920, 30 i/s, 88,5 s, H.264 + AAC 48 kHz, -13,8 LUFS (crête -0,6 dBFS).
Nouvelle liste validée le 14.12 : 8 films sur 10 vraiment chauds (la v01 n'en avait que 2).
Voix : ElevenLabs (Mathieu, eleven_v4), générée par le propriétaire (`voix-off-films_v3.txt`). Calage au mot près (alignement ElevenLabs, 530 mots).
Bruitages synthétisés (`sfx.py`), sans droits à gérer. Pas de musique : à ajouter dans TikTok, volume bas sous la voix.

**v01 : ne pas publier.** La moitié des films n'étaient pas « brûlants » (Kill Boksoon, Raat Akeli Hai, The Power of the Dog,
Atlantique, The Lost Daughter) : le titre aurait trompé les spectateurs.

## Titre et description

Titre : `10 films Netflix aussi brûlants, mais bien notés`

```text
La liste complète, à enregistrer pour ce soir :
10. L’Amour en laisse
9. Lust Stories
8. Newness
7. Fair Play
6. Cobalt Blue
5. L’Amant de Lady Chatterley
4. Benedetta
3. Haseen Dillruba
2. My Wonder Women
1. Monica, O My Darling

Il manque un film à cette liste ? Lequel tu aurais mis ?

Notes IMDb et Rotten Tomatoes relevées le 14.12.2026. Certains films ne sont pas disponibles dans tous les pays.
#Netflix #FilmNetflix #QuoiRegarder #FilmsAVoir #RippleXTV
```

## Notes (relevées le 14.12.2026)

| # | Film | IMDb | Rotten Tomatoes | Chaud (1-3) | Netflix |
|---|---|---|---|---|---|
| 1 | Monica, O My Darling | 7,4 | 81 % (16) | 1 | sortie Netflix |
| 2 | My Wonder Women | 7,0 | 87 % (180) | 2 | France et Suisse seulement |
| 3 | Haseen Dillruba | 6,9 | 62 % (13) | 2 | sortie Netflix |
| 4 | Benedetta | 6,7 | 84 % (201) | 3 | Canada seulement |
| 5 | L'Amant de Lady Chatterley | 6,6 | 87 % (90) | 3 | sortie Netflix |
| 6 | Cobalt Blue | 6,6 | trop peu de critiques | 2 | sortie Netflix |
| 7 | Fair Play | 6,4 | 86 % (233) | 3 | sortie Netflix |
| 8 | Newness | 6,3 | 71 % (17) | 3 | droits Netflix mondiaux (selon l'agent de recherche) |
| 9 | Lust Stories | 6,3 | 100 % (12) | 2 | sortie Netflix |
| 10 | L'Amour en laisse (Love and Leashes) | 6,3 | 89 % (9) | 1 | sortie Netflix |
| Accroche | Fall for Me · Mea Culpa · Au plaisir de se faire trahir | 4,8 · 4,2 · 4,2 | – · 19 % · – | | |

Égalités départagées par le nombre de votes IMDb. Notes fournies par un autre agent de recherche (IMDb et Rotten Tomatoes
sont bloqués depuis la session) ; recoupées avec nos relevés pour Monica, Haseen Dillruba, Love and Leashes et Jessie.
Cobalt Blue : l'agent annonçait « 62 % sur 1 critique », impossible ; affiché « trop peu de critiques ».

## Contrôles

- Calage : 530 mots alignés ; chaque changement de film tombe dans une pause de la voix (détection des silences).
- Zone sûre TikTok : rien d'essentiel au-dessus de 160 px, sous 1 440 px, ni à droite de 940 px sous 840 px
  (bas le plus bas : 1 430 px, Monica, O My Darling).
- Affiches vérifiées une à une (courriel du 14.12, PDF « lot 2 ») ; L'Amour en laisse : affiche coréenne (모럴센스).

## Réserves

- Disponibilité : seuls Benedetta (Canada) et My Wonder Women (France, Suisse) ont été relevés pays par pays ; pour les sorties Netflix,
  pas de contrôle pays par pays. D'où la phrase dans la description.

Source et outils : `work/videos/2026-12-13_top10/` (`films.html`, `timings-films.js`, `plan-films.json`, `align.py`, `sfx.py`, `render.sh`, `voix-off-films_v3.txt`).
