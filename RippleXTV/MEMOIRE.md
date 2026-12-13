# RippleXTV — mémoire de travail

À lire en premier à chaque nouvelle session. Mise à jour à chaque décision du propriétaire.
Dernière mise à jour : 13.12.2026.

## Le propriétaire et ses contraintes

- Jeune créateur en Haïti, travaille seul avec un smartphone. **Ne pas le traiter comme une entreprise** : simple, concret, pas de processus lourd.
- Ne montre pas son visage. Voix off : **synthèse ElevenLabs générée par lui-même** à partir du texte qu'on lui fournit.
- TikTok n'est pas monétisable depuis Haïti (programme de rémunération ouvert dans 8 pays seulement). YouTube et Facebook : Haïti absent des listes trouvées (non confirmé).
- **Les vues du compte sont bloquées autour de 300 par vidéo** (dit par le propriétaire le 13.12). Priorité : gagner un public ; l'argent après (publications sponsorisées, ventes via WhatsApp).
- Compte principal : TikTok France (@ripplextv.france), 59,7 K abonnés en octobre 2026, construits sur des extraits de séries à accroches dramatiques.

## Ligne éditoriale actuelle

- **Aider les gens à trouver de bonnes séries et de bons films sur Netflix, peu connus mais aussi bons.**
- **Transparence par les notes** : on affiche la note du public (IMDb) et celle de la critique (Rotten Tomatoes).
  Règle de sélection : IMDb ≥ 6,4 et Rotten Tomatoes ≥ 60 % quand la note existe. Classement par note IMDb (à égalité : Rotten Tomatoes).
- Les titres connus mais mal notés servent d'**accroche au début** (« tout le monde les regarde, la critique les a détestés »), chiffres à l'appui, jamais « nuls » ni « pourris ».
- Chaque fait est vérifié (recherche web) ; ce qui ne l'est pas est signalé. Vérifier aussi que le titre est **encore sur Netflix**.
- Vouvoiement dans les textes. Titres de post courts, avec les mots que les gens cherchent (« séries Netflix »).

## Décisions de marque

- Monogramme X-Beam « A-signature », noir ou blanc, jamais en couleur. Avatar : X blanc sur noir. Fichiers : `assets/logos/`.
- Polices : Syne (titres), Inter (texte), Space Mono (métadonnées). Fichiers et licences OFL : `assets/fonts/`.
- Fond Abyss `#08090C`, filet cyan `#00D2FF`, cobalt `#0052FF` en accent seulement, gris des métadonnées `#8B949E`.
- Pas de logo Netflix, pas de vente d'abonnements sous la marque RippleXTV (conditions de Netflix, charte §1 et §2.5).
- Visuels : pas d'encadré blanc, pas d'emoji. Affiches en haut de page fondues dans le noir, texte sur fond uni (le texte posé sur l'affiche se mélangeait au sien).

## Méthode de production

- **Affiches** : le propriétaire les envoie par courriel (PDF joint) ; récupération avec le connecteur Gmail, extraction avec `pdfimages -j`.
  Le réseau de la session bloque Netflix, TMDB, IMDb, Wikipédia et les sites d'images : ne pas compter dessus.
- **Voix off** : texte parlé, phrases courtes, transitions variées (pas de « Numéro dix… numéro neuf… », jugé robotique),
  nombres écrits en lettres, **aucune balise** (`<break>` risque d'être lu à voix haute). Une ligne vide entre les blocs :
  les pauses permettent de caler la vidéo (détection des silences avec ffmpeg, pas de transcription possible ici).
- **Musique** : ajoutée par le propriétaire dans TikTok (sons sous licence TikTok). **Bruitages** : fabriqués par nous (souffles, impacts, tics), sans problème de droits.
- **Compétences de motion design** (GitHub, officielles) : `remotion-dev/skills`, `heygen-com/hyperframes` (le propriétaire accepte la note d'utilisation à HeyGen), `LottieFiles/motion-design-skill`.
  À réinstaller dans chaque nouveau conteneur :
  ```bash
  cd "$(mktemp -d)" && git clone -q --depth 1 https://github.com/remotion-dev/skills r && git clone -q --depth 1 https://github.com/heygen-com/hyperframes h \
    && git clone -q --depth 1 https://github.com/LottieFiles/motion-design-skill l && mkdir -p ~/.claude/skills \
    && cp -r r/skills/* h/skills/hyperframes h/skills/hyperframes-cli l/skills/* ~/.claude/skills/
  ```
- Rendu : HTML + Playwright (Chromium) + ffmpeg ; vidéo = page HTML dont `render(t)` fixe chaque image (`frames.cjs`), puis ffmpeg ; gabarits dans `work/`, livrables dans `exports/`, un `LISEZMOI.md` par livrable (description à coller, sources).

## En cours

- **Vidéo Top 10 séries v02 livrée le 13.12** (accroche écrite dès l'image 0, zoom sur l'affiche par série ; v01 jugée « excellente » par le propriétaire) (`exports/2026-12-13_top10-series/`) : voix ElevenLabs « Mathieu » (choisie par le propriétaire),
  83 s, calage sur les pauses de la voix, bruitages synthétisés, -13,6 LUFS. En attente de son retour (calage à l'écoute).
- **Vidéo Top 10 films** : 13 affiches reçues par courriel (`work/videos/2026-12-13_top10/affiches/films/`), texte v2 envoyé (`voix-off-films_v2.txt`, ~88 s ; accroche réduite à Fall for Me et Mea Culpa à la voix, Au plaisir de se faire trahir seulement à l'écran) ; en attente de l'audio ElevenLabs (voix Mathieu).
- Le propriétaire trouve la vidéo des séries « excellente » (13.12). Pistes d'amélioration proposées : texte d'accroche à l'écran dès la 1re image, un 2e plan par série (zoom sur l'affiche) pour que l'image change plus souvent, sous-titres au mot près si la voix est générée avec horodatage (clé ElevenLabs), juger la durée sur la rétention TikTok.
- Notes et listes validées : `work/videos/2026-12-13_top10/voix-off.md`.

## Livré

- 23.10.2026 : carrousels Coen, Minotaure, Moulin (`exports/2026-10-23_carrousels/`).
- 13.12.2026 : carrousel « Netflix, ce que disent les chiffres » en FR, HT, créole et anglais (`exports/2026-12-13_carrousel-netflix/`) ;
  carrousel « 5 séries à finir en un week-end », v02 avec affiches (`exports/2026-12-13_series-week-end/`).

## Audio « Tik_1796864101742.mp3 » (reçu le 13.12)

48,5 s, stéréo, qualité de téléchargement TikTok (coupure à 16 kHz), -13,2 LUFS, très compressé. Analyse (sans écoute ni transcription) :
probablement une voix parlée ou rappée sur une musique (rythme syllabique, hauteur médiane 161 Hz), tempo ≈ 76/152 BPM.
Usage à confirmer avec le propriétaire.

## Retours du propriétaire à retenir

- « J'ai l'impression que tu me prends pour une entreprise » : faire simple et utile d'abord.
- « Tu n'as pas gardé en mémoire » : relire ce fichier ; noter ici tout chiffre ou contexte qu'il donne.
- La voix « Numéro dix, numéro neuf… » sonnait robotique.
