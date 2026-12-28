# RippleXTV — mémoire de travail

À lire en premier à chaque nouvelle session. Mise à jour à chaque décision du propriétaire.
Dernière mise à jour : 13.12.2026.

## Reprendre dans une nouvelle session (économie d'usage)

Une conversation très longue coûte cher : chaque message relit tout le contexte (le 14.12, cette session ouverte le 22.10 en était
à ~718 000 jetons de contexte, Opus en effort « xhigh », et la limite hebdomadaire du propriétaire à 77 %). Repartir d'une session neuve
sur la branche `claude/new-session-ijidqb`, **dans l'environnement cloud « RippleXTV »** (`env_01L632SvCzJAeN75YJzFqEJS`, celui qui
contient la clé ElevenLabs ; renommé le 15.12, il s'appelait « Default » comme un autre environnement sans la clé) ;
premier message : « Passe sur la branche claude/new-session-ijidqb, lis RippleXTV/MEMOIRE.md et reprends. » Limiter les captures d'écran et
les planches de contrôle au nécessaire.

## Vidéos lourdes du propriétaire (à mettre en place, 15.12)

L'appli mobile refuse les fichiers d'environ 30 Mo et plus ; le connecteur Gmail refuse les pièces jointes de plus de 12 Mo.
Piste à tester en premier : le propriétaire dépose la vidéo dans son **Google Drive** (l'appli Drive accepte les gros fichiers),
puis la session la récupère avec le **connecteur Google Drive** (`download_file_content`) ; limite de taille du connecteur inconnue,
**vérifié le 15.12 : le connecteur Drive refuse au-delà de 10 Mo** (bande-annonce Black Doves de 13 Mo refusée) ; le réseau de la session
bloque drive.google.com (pas de lien public possible sans changer l'environnement). Couper en deux ne marche pas (le téléphone ré-encode, les moitiés sont plus lourdes).
**Solution du 15.12** : drive.google.com et drive.usercontent.google.com ajoutés au réseau de l'environnement RippleXTV ; le propriétaire
partage la vidéo « Tous les utilisateurs disposant du lien » et colle le lien ; téléchargement :
`curl -L -o x.mp4 "https://drive.usercontent.google.com/download?id=ID&export=download&confirm=t"` ; puis il remet le partage en « Limité ».
Testé le 15.12 : OK (14,8 Mo, bande-annonce S2 1080p). Le fichier doit être réellement partagé, sinon page « Sign-in ». Repli simple : exporter la vidéo en 720p depuis le téléphone (CapCut ou l'éditeur de la galerie)
pour passer sous 30 Mo ; suffisant pour regarder et monter, pas pour un rendu final en haute qualité.

## Le propriétaire et ses contraintes

- Jeune créateur en Haïti, travaille seul avec un smartphone. **Ne pas le traiter comme une entreprise** : simple, concret, pas de processus lourd.
- Ne montre pas son visage. Voix off : **synthèse ElevenLabs générée par lui-même** à partir du texte qu'on lui fournit.
- TikTok n'est pas monétisable depuis Haïti (programme de rémunération ouvert dans 8 pays seulement). YouTube et Facebook : Haïti absent des listes trouvées (non confirmé).
- **Les vues du compte sont bloquées autour de 300 par vidéo** (dit par le propriétaire le 13.12). Priorité : gagner un public ; l'argent après (publications sponsorisées, ventes via WhatsApp).
- Compte principal : TikTok France (@ripplextv.france), 59,7 K abonnés en octobre 2026, construits sur des extraits de séries à accroches dramatiques.

## Sujet des tops Netflix (13-14.12) — un sujet, PAS la direction de la marque

- **Aider les gens à trouver de bonnes séries et de bons films sur Netflix, peu connus mais aussi bons.**
- **Transparence par les notes** : on affiche la note du public (IMDb) et celle de la critique (Rotten Tomatoes).
  Règle de sélection : IMDb ≥ 6,4 et Rotten Tomatoes ≥ 60 % quand la note existe. Classement par note IMDb (à égalité : Rotten Tomatoes).
- Les titres connus mais mal notés servent d'**accroche au début** (« tout le monde les regarde, la critique les a détestés »), chiffres à l'appui, jamais « nuls » ni « pourris ».
- Chaque fait est vérifié (recherche web) ; ce qui ne l'est pas est signalé. Vérifier aussi que le titre est **encore sur Netflix**.
- Tutoiement sur TikTok depuis le 14.12 (avant : vouvoiement). Titres de post courts, avec les mots que les gens cherchent (« séries Netflix »).

## Décisions de marque

- Monogramme X-Beam « A-signature », noir ou blanc, jamais en couleur. Un seul avatar : X blanc sur noir (variante cobalt retirée le 14.12). Fichiers : `assets/logos/`.
- Polices : Syne (titres), Inter (texte), Space Mono (métadonnées). Fichiers et licences OFL : `assets/fonts/`.
- Fond Abyss `#08090C`, filet cyan `#00D2FF`, cobalt `#0052FF` en accent seulement, gris des métadonnées `#8B949E`.
- Pas de logo Netflix, pas de vente d'abonnements sous la marque RippleXTV (conditions de Netflix, charte §1 et §2.5).
- Visuels : pas d'encadré blanc, pas d'emoji. Affiches en haut de page fondues dans le noir, texte sur fond uni (le texte posé sur l'affiche se mélangeait au sien).

## Méthode de production

- **Affiches** : le propriétaire les envoie par courriel (PDF joint) ; récupération avec le connecteur Gmail, extraction avec `pdfimages -j`.
  Le réseau de la session bloque Netflix, TMDB, IMDb, Wikipédia et les sites d'images : ne pas compter dessus.
- **Voix off** : texte parlé, phrases courtes, transitions variées (pas de « Numéro dix… numéro neuf… », jugé robotique),
  nombres écrits en lettres, **aucune balise `<break>`** (risque d'être lue à voix haute). En revanche, les **balises d'émotion entre crochets**
  que l'appli ElevenLabs ajoute elle-même (« [thoughtful] », « [short pause] ») sont comprises par le modèle : on peut les garder ou les choisir.
  Contrôle : aligner l'audio avec le texte **sans** les balises ; si une balise a été lue, l'alignement le montre.
  **Depuis le 14.12, c'est moi qui pose les balises** dans le texte fourni (demande du propriétaire ; « Améliorer » dans l'appli les ajoute sinon).
  Registre posé : [serious], [calm], [thoughtful], [short pause] ; jamais [excited]. Je garde deux fichiers : le texte balisé (à coller)
  et le texte sans balises (pour l'alignement), avec un contrôle qu'ils ont les mêmes mots. Une ligne vide entre les blocs :
  les pauses permettent de caler la vidéo (détection des silences avec ffmpeg, pas de transcription possible ici).
- **ElevenLabs** : clé enregistrée sur l'environnement de la session (formulaire sécurisé, jamais dans le chat ni le dépôt) ; le proxy l'ajoute à
  `api.elevenlabs.io` (en-tête `xi-api-key: proxy-injected`). Compte **gratuit** (10 000 caractères/mois) : **les voix de la bibliothèque
  (dont Mathieu, `GfDgTuUOHHSyKnQXhnYt`) sont refusées par l'API** (402 `paid_plan_required`) → le propriétaire génère la voix dans l'appli.
  L'**alignement forcé** (`POST /v1/forced-alignment`) marche en gratuit et ne consomme pas de caractères (vérifié le 13.12) :
  `python3 -I align.py voix.mp3 texte.txt plan.json timings.js` → temps de chaque mot ; la page et `sfx.py` s'y calent (l'image devance la voix de 0,12 s).
- **Zone sûre TikTok** (vidéo 1080 × 1920) : rien d'essentiel au-dessus de 160 px, sous 1 440 px, ni à droite de 940 px sous 840 px.
  Mesuré le 13.12 sur une capture du fil du propriétaire (téléphone 20:9) : onglets ≈ 50–130 px, colonne des boutons à partir de x ≈ 945 et
  y ≈ 1 040, nom et description à partir de ≈ 1 800 px ; nos marges sont plus prudentes pour les téléphones moins hauts.
  Contrôle : calque des zones sur les images + mesure des blocs de texte par script.
  **Règle du propriétaire (17.12) : sous-titres courts qui changent souvent** — une ligne par écran (≤ 6 mots, ≤ 30 caractères),
  morceaux équilibrés coupés après une ponctuation, jamais de long discours sur un écran (`plan.py`, fonction `couper`). Ils restent
  centrés sur l'écran (le propriétaire ne publie pas que sur TikTok : ne pas les décaler à gauche) ; courts, ils évitent d'eux-mêmes
  les boutons. Les autres blocs de texte sous y = 840 px restent ≤ 900 px. Contrôle obligatoire avant rendu : `node work/videos/verif-zone.cjs calque.html` (≤ 900).
  Barre de progression maison en haut de l'image : non retenue (17.12) — TikTok affiche déjà la sienne, elle tombe dans la zone des onglets,
  et aucune donnée fiable ne montre qu'elle retient ; à tester une fois au plus si le propriétaire le souhaite.
- **Transitions** (retour du propriétaire, 14.12, captures de Sense8 v01) : jamais deux scènes de texte superposées. Une scène sort
  complètement avant que la suivante entre (pas de fondu croisé). Contrôle : `node verif-superposition.cjs page.html` (dans
  `work/videos/2026-12-14_sense8/`) compte les images où deux scènes sont visibles. Les tops v04/v03 ont encore des fondus croisés (~0,4 s × 11).
- **Remotion installé le 18.12** (`remotion/`, version 4.0.550 figée, React 19.2.0) : rendu testé (extrait vidéo + titre animé, 3 s en 20 s).
  Navigateur : le Chrome sans interface du conteneur (`remotion.config.ts`), pas de téléchargement. `public/assets` et `public/videos`
  sont des liens vers `assets/` et `work/videos/`. Rendu : `cd remotion && npx remotion render src/index.ts <Composition> out/x.mp4`.
  Licence vérifiée (LICENSE.md) : gratuite pour un particulier ou une entreprise de 3 personnes au plus. Réinstallation : `npm ci` (12 s).
  Prochaine étape : construire le modèle « La scène » en Remotion sur la prochaine vidéo.
- **Rendu complet** : `bash render.sh page.html voix.mp3 bruitages.wav durée sortie.mp4` (images + mixage v02 + encodage + mesure du volume).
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

- **Vidéo Top 10 séries** (`exports/2026-12-13_top10-series/`) : v02 livrée le 13.12 (accroche écrite dès l'image 0, zoom sur l'affiche) ;
  **v03** le 13.12 = même vidéo, sous-titres et bruitages calés au mot près par l'alignement (v02 : tampon « Mal notées » 1,2 s trop tôt, synopsis approximés).
  Voix « Mathieu » eleven_v4 (choisie par le propriétaire), 83 s, -13,6 LUFS. Jugée « excellente » (v01).
- **Vidéo Top 10 films v01** (13.12) : voix Mathieu eleven_v4 du propriétaire (84,4 s), calée au mot près (512 mots), même mise en page
  que les séries v03 (`exports/2026-12-13_top10-films/`). Note critique de Monica, O My Darling : 81 % (16 critiques), vérifiée sur
  capture du propriétaire (*Monica*, 2023, 84 %, est un autre film). **Réserve : Atlantique sur Netflix France non vérifié**
  (droits France exclus de l'accord mondial, Netflix France prévu 36 mois après la sortie salle d'oct. 2019).
- Notes et listes validées : `work/videos/2026-12-13_top10/voix-off.md`.

- **Charte de marque v3** : le premier jet du 14.12 (https://claude.ai/artifact/FYLg1DVpBDNCHJuFGRfJnL) a été **refusé** :
  il résumait les vidéos Netflix au lieu de définir la marque. On repart des fondations (mission, public, ton, slogan)
  décidées avec le propriétaire ; base de travail : la charte v2.0 (média cinéma, analyse, « L'empreinte cinématographique »).
  **Fondations décidées le 14.12** (même document, réécrit) : mission = aider chacun à trouver ce qui vaut la peine d'être regardé, et à
  mieux l'apprécier ; 4 piliers (Vibrer, Choisir, Découvrir, Comprendre), une publication = un pilier ; public = grand public d'abord,
  cinéphiles ensuite ; ton = surtout « l'ami qui a tout vu », avec la précision de l'érudit et la franchise du critique ;
  slogan à revoir après la mission.
  **Décisions du 14.12 (mes 6 recommandations acceptées)** : slogans gardés comme signature ; bios = slogan + mission
  (FR « Films et séries qui valent le coup, et pourquoi. ») ; **tutoiement sur TikTok** (remplace le vouvoiement) ;
  3 publications/semaine (Vibrer, Choisir, Découvrir ou Comprendre) ; tout sur le compte France, Haïti et Official en pause ;
  cobalt réservé aux numéros des classements.
  14.12 : **variante d'avatar X noir sur cobalt retirée** (fichiers, générateur, planche) ; un seul avatar, X blanc sur noir.
  Charte : sections Logo (images, versions, règles), Couleurs (palette en image, contrastes WCAG) et Typographie ajoutées.
  Retour du propriétaire : la charte « parle encore de RippleXTV comme d'une marque de recommandation » et « n'est pas assez robuste ».
  **Validé le 14.12 : « l'empreinte » est l'idée centrale.** Mission : « RippleXTV cherche les films et les séries qui laissent une
  empreinte, et montre ce qui les rend marquants. » Piliers = 4 façons de parler de l'empreinte (Vibrer : la ressentir ; Choisir : trouver
  les œuvres qui en laissent une ; Découvrir : celles qu'on ne connaît pas ; Comprendre : ce qui la crée).
  **Test RippleXTV** (un « non » = ça ne passe pas) : 1) peut-on dire en une phrase ce que l'œuvre laisse ? 2) la publication tient-elle la
  promesse de son titre ? 3) le pilier est-il clair ? 4) tout est-il vérifié ?
  **Signatures** : phrase « Ce qui reste : … » ; rubriques à tester (« La scène », « Quoi lancer ce soir », « Sous les radars »,
  « Pourquoi ça marque ») ; bruitages maison ; cadre visuel (rang cobalt, jauges, grain, X final) ; fin tutoyée « Lequel vas-tu lancer ce soir ? ».

## Black Doves (15.12)

**v01 validée le 15.12, v02 = même vidéo éclaircie (« manque de luminosité »), v03 = source 1080p (ba-s1-hd.mp4, reçue par lien Drive), v04 = + bruitages (`sfx-black-doves.py`), accroche raccourcie, couverture ; v04 publiable ; v05 (17.12) = textes éloignés des boutons (accroche sur 2 lignes à 62 px)** (`exports/2026-12-15_black-doves/`, 34,4 s), premier essai du format « image en mouvement dès la 1re seconde » :
plans de la bande-annonce S1 (1280 × 720, version 7 Mo) dans une bande 1080 × 960 (y 240–1200), texte dessous sur fond Abyss.
Méthode nouvelle : `montage.sh` (liste des plans + calque HTML transparent `calque.html` rendu en PNG par `frames-alpha.cjs` + voix).
Voix choisie par le propriétaire : « Yann – Narrator » (eleven_v4). À comparer avec Sense8 : décrochage à 0:01, % regardé jusqu'au bout.

## Resident Evil, « La scène » (16–17.12)

Extrait vertical du propriétaire (163,7 s, VF, reçu par lien Drive) → **v01 livrée** (`exports/2026-12-16_resident-evil/`, 71 s) :
ouverture sur la réplique de la fillette, 9 plans, sous-titres mot à mot (transcription ElevenLabs), fin sur la transformation,
carton « Toi, tu l'aurais prise dans tes bras ? ». **v03** (17.12) : sous-titres d'une ligne (≤ 6 mots) + battement de cœur discret (`coeur.py`, 60 Hz + harmonique 120 Hz pour les haut-parleurs de téléphone, 58 → 80 bpm) de l'apparition du pied à l'attaque. Film exact non confirmé (probablement Zach Cregger, 2026). Risque de droits signalé.
Leçons techniques : `while read` + ffmpeg → mettre `-nostdin` ; le fichier de plans doit finir par un saut de ligne (sinon dernier plan perdu).

## Good Doctor, « La scène » (18.12) — premier rendu Remotion

Extrait vertical (84,5 s, VF, lien Drive) → **v01** (`exports/2026-12-18_good-doctor/`, 72,5 s). Modèle Remotion `LaScene`
(`remotion/src/LaScene.tsx`) : props produites par `work/videos/<sujet>/plan.py` (plans, sous-titres courts, accroche, question) ;
rendu final : `bash remotion/rendu.sh LaScene <props.json> <sortie.mp4>` (≈ 4–5 min pour 72 s).
**Pièges Remotion** : sortie en yuvj420p « pc » BT.601 → `rendu.sh` la convertit en BT.709 « tv » ; Remotion assombrit les extraits
d'environ 13 % → `luminosite` 1,35 ≈ +20 % sur la source. Typographie : espace insécable avant ? ! : ; (fonction `fr`).
**Règles du propriétaire (18.12)** : chaque « La scène » a une vraie accroche écrite dès l'image 0 (v04 : « Elle tenait à lui. Lui n'espérait plus. » — elle n'était pas amoureuse, elle tenait à lui plus qu'elle ne le pensait, question « Il a eu raison d'arrêter d'attendre ? »,
proposées par Kimi : une accroche ne désigne pas un coupable) ; **le titre de l'œuvre est caché** (vidéo, description, mots-dièse) pour que les gens le demandent en commentaire ;
on répond aux commentaires, puis on épingle. Le carton final : question + X + signature (pas de titre).

## Avatar (19.12) — prototype

Idée du propriétaire : un avatar **style manga** qui bouge, se déplace, réagit et parle avec la voix off (pas coincé dans un coin).
Choix : **silhouette encapuchonnée**, visage dans l'ombre (anonymat), deux reflets cyan pour les yeux, bas du visage éclairé qui parle,
X officiel sur la poitrine. Pas de faux humain réaliste (confiance, étiquetage IA, abonnements). Réservé aux vidéos avec voix off.
Prototype v01 (10 s, voix Black Doves) : `remotion/src/Avatar.tsx` (composition `AvatarEssai`), bouche synchronisée par
`remotion/scripts/visemes.py` (caractères alignés par ElevenLabs → formes A, O, E, M, F, C, repos) ; entrée avec lignes de vitesse,
geste du doigt et traits d'exclamation sur « détestent », haussement d'épaules, déplacement sur « Londres », regard plissé sur « parfaite ».
Retour sur v01 : « pas encore notre avatar », garder la base, plus anime et expressif, trop grand. **v02** : cape effilée aux bords déchirés qui flottent, écharpe cyan, capuche pointue rabattue, menton pointu, 5 expressions (neutre, fier, gêné, malin, surpris : yeux en arc, paupières mi-closes, sourire en coin avec croc), effets manga (« ! », goutte de sueur, éclat, onde d'impact, petit saut), ~500 px de haut (pieds à y 1440). En attente du retour.

Retour sur v02 : il voulait un rendu type illustration manga (images IA détaillées, exemple « Kai Musculation ») ; trop riche pour du
vectoriel fait main, génération d'images payante → **décision : rester en vectoriel, plus réaliste, et passer à un chat**.
**Chat v01** (`remotion/src/Chat.tsx`, composition `ChatEssai`) : chat noir assis, yeux cyan à pupille fendue (ronde quand surpris,
paupière qui plisse), collier cyan, médaille au X officiel, oreilles et moustaches qui bougent, queue qui balaie, bouche « ω » qui
s'ouvre avec crocs, mêmes 5 expressions et effets manga, sauts. En attente du retour.

**Mascotte retenue (19.12) : chat noir en hoodie, illustration générée par le propriétaire** (`assets/avatar/chat_source_v01.png`,
1024 × 1536 ; elle lui appartient). Logos effacés (couronne → X officiel, swoosh et marques des baskets) et détourage :
`work/avatar/nettoyage.py` → `chat_net_v01.png`, `chat_detoure_v01.png`. Calques animables (`work/avatar/calques.py`) : corps,
tête (pivot 540,262), queue (pivot 372,870). Animation « marionnette » : `remotion/src/ChatMascotte.tsx` (composition
`ChatMascotte`) — bonds, balancement, tête qui penche, queue qui balaie, paupières (clignement, regard plissé), bouche qui s'ouvre
sur la voix (visèmes), effets manga ; ≈ 600 px de haut. Repères du visage dans le cadre d'origine : yeux (495,167) et (591,195),
bouche (545,245). Limites : le bras tendu ne bouge pas ; léger liseré clair sur le contour de la tête.
**Validée par le propriétaire le 19.12 (« Oui c'est lui »).** Il génère d'autres poses (même chat, même tenue, fond blanc uni,
sans logos, bouche fermée, yeux ouverts, même cadrage plein pied) ; pour chacune : nettoyage.py + calques.py, puis alternance des
poses dans Remotion selon le texte. **5 poses reçues (19.12)** (planche 1254 × 1254, `assets/avatar/chat_poses_planche_v01.png`, identique au fichier Drive) :
bras croisés, doigt levé, mains dans les poches, main au menton, haussement d'épaules. `work/avatar/poses.py` → une image détourée par
pose (`assets/avatar/chat_pose_<nom>_v01.png`, ≈ 620 px de haut, taille d'affichage) : swooshs peints en noir, étiquettes des
languettes fondues, X officiel sur la poitrine. Les baskets restent un modèle reconnaissable (forme), sans logo.
**Nom décidé le 19.12 : Lucie, « elle »** (c'est une femelle ; son nom vient de Lucifer, le chat du propriétaire ; Lucifer reste un
clin d'œil discret). Section « Mascotte : Lucie » ajoutée à la charte. **Voix de Lucie** : féminine, drôle, sarcastique, à choisir
dans la bibliothèque ElevenLabs (le compte gratuit ne peut pas l'utiliser par l'API : le propriétaire génère dans l'appli).
Extraits français envoyés le 19.12 (`work/avatar/voix-lucie/`) : Charlotte (accent du Sud, « comédie », 1TLYDjqJQ2RtnaajKcoY),
Awa (Afrique de l'Ouest, enjouée, EXSbulqzBlzMUWQhag8z), Agathe (grave, théâtrale, kuhfKSumgV0xTgtZhfIY), Sylvie (grave, sûre d'elle,
parisienne, kwluiD8dM3kyU2lZqMbf), Rose (jeune, parisienne, réseaux sociaux, Eesh1YeUfxPcrjBtqr3X).
**Prochaine vidéo proposée (19.12) : « La bola negra »** (Los Javis), premier test de Lucie. Faits trouvés (à revérifier avant le
texte) : sortie en France le 16.12.2026 (ELLE, Wikipédia ; distributeur Le Pacte) ; en Espagne depuis le 25.09.2026, plus grosse recette
de 2026 (40,5 M€, 5,9 M de spectateurs, Infobae) ; prix de la mise en scène à Cannes 2026 ; présélectionné aux Oscars dans 5 catégories
(15.12) ; Guitarricadelafuente (premier rôle), Miguel Bernardeau, Carlos González, Milo Quifes, Lola Dueñas, Penélope Cruz (deux numéros
de cabaret), Glenn Close ; d'après une pièce inachevée de Lorca. Netflix aurait les droits hors d'Espagne (Infobae) : à éclaircir.
**Revérifié le 20.12** : France en salles le 16.12 par Le Pacte (Allociné, Pathé, Unifrance) ; Netflix seulement aux États-Unis et au
Canada (depuis le 02.12), pas en France ; shortlists Oscars du 15.12 confirmées (5 catégories), nominations le 21.01.2027. Bande-annonce
reçue (`work/videos/2026-12-20_la-bola-negra/`, VO espagnole) : zones à éviter (laurier, cartons, citations de presse dès ~1:42, logo
« original M+ » et bloc de logos à la fin) dans `notes.md`. L'audio TikTok de référence envoyé le 20.12 ne contient aucune parole.
**Voix de Lucie (20.12)** : le propriétaire la crée lui-même (création de voix d'ElevenLabs, dans l'appli ; l'API refuse la création sur le compte gratuit). Description v01 : `work/avatar/voix-lucie/description.md`. Netflix (capture du propriétaire, 19.12) : le film est sur Netflix dans son pays, durée affichée 2 h 39 (2 h 35 selon Allociné).

**ElevenLabs bloqué (20.12)** : « Unusual activity detected, Free Tier access disabled ». Cause la plus probable : nos appels API depuis le conteneur cloud (IP de proxy partagée avec d'autres comptes gratuits). L'aide ElevenLabs dit que le support ne peut rien débloquer ; seuls un abonnement payant ou une autre IP non signalée lèvent le blocage. **Règle : plus aucun appel à l'API ElevenLabs depuis le cloud tant que le compte est gratuit.** Ne pas créer d'autre compte gratuit (c'est ce que le filtre détecte). Rappel : le plan gratuit n'a pas de licence commerciale (attribution exigée) ; Starter l'inclut (1 $ le 1er mois puis 6 $/mois selon la page tarifs).
Le 20.12, le propriétaire décide de prendre **Starter** (6 $/mois ; l'offre à 1 $ a probablement pris fin le 15.12). Abonnement sur le web (elevenlabs.io/app/subscription) : l'appli mobile ne proposait que Créateur (11 $ puis 22 $). Une résiliation ramène au gratuit en fin de cycle, crédits perdus, et sans doute au blocage.
**Correction (20.12)** : le propriétaire ne peut pas payer 6 $/mois (aucun revenu pour l'instant) : **pas d'abonnement**. Pistes gratuites proposées : réessayer l'appli ElevenLabs sur une autre connexion sans VPN (son seul compte, jamais l'API depuis le cloud) ; voix d'une femme de son entourage (accord écrit) ; voix de synthèse libre testée ici (Kokoro, Apache 2.0). Le montage ne dépend plus d'ElevenLabs : la bouche peut se caler sur n'importe quel fichier audio avec des outils locaux.

**La bola negra v01 (20.12), premier test de Lucie** : voix générée par le propriétaire dans l'appli ElevenLabs (données mobiles, pas de VPN ; voix « Lucie », modèle eleven v4), 31,1 s. Modèle Remotion **LucieCritique** (`remotion/src/LucieCritique.tsx`, `Lucie.tsx`) : bande vidéo 250–970 px, sous-titres à 862 px, Lucie en bas à gauche (636 px, halo cyan et contour clair, sinon un chat noir disparaît sur le fond), fiches à droite (≤ 900 px), carton de la charte. Lucie alterne marionnette et poses ; la bouche est posée aussi sur les 5 poses. **Calage sans API** : `remotion/scripts/voix-locale.py` (passages détectés aux pauses, lettres réparties dans chaque passage, bouche ouverte selon le volume réel) ; `morceaux.json` liste un morceau par passage. Plan et props : `work/videos/2026-12-20_la-bola-negra/plan.py`. **Décidé le 20.12** : la rubrique affichée = la liste de lecture du contenu (ici « Quoi lancer ce soir », celle des films et séries à voir), jamais « Lucie » ; **Lucie sera dans toutes les publications** (charte mise à jour, rév. 46) ; une rubrique à elle se décidera plus tard. Retour du propriétaire : Lucie « parfaite », mais mouvements pas assez fluides (on voit 5 images qui se relaient). Titre affiché à l'écran (fiche « La bola negra ») : pas contesté. Plan gratuit d'ElevenLabs : citer ElevenLabs dans la légende.

**La bola negra v02 (20.12)** : Lucie animée « avec ce qu'on a » (choix du propriétaire, plutôt que des dessins intermédiaires) : les 5 poses découpées en calques tête / corps / queue (`work/avatar/calques-poses.py`, fichiers `chat_pose_<nom>_{tete,corps,queue}_v01.png`) ; respiration, report du poids, queue, clignements (aussi à chaque changement de pose), tête qui suit les syllabes appuyées (`accents` calculés par `voix-locale.py`) ; changement de pose en 0,18 s (l'ancienne opaque dessous, la nouvelle par-dessus, flou, compression puis étirement, traits de mouvement) ; moins de changements, tenus plus longtemps (6 au lieu de 7, 2,6 à 6,5 s). **Sous-titres : 54 px** (au lieu de 58, retour du propriétaire, les deux modèles). Rubrique « Quoi lancer ce soir ». **Mention ElevenLabs (décision du 20.12)** : chaque vidéo avec une voix ElevenLabs la cite. Règle officielle du plan gratuit : « elevenlabs.io » ou « 11.ai » dans le titre (sur TikTok, la légende ; sur YouTube, le titre) ; pas dans la voix off. En plus, petite mention « Voix : elevenlabs.io » sur le carton final (prop `credit`), qui suit la vidéo sur toutes les plateformes. Le propriétaire propose de générer 5 poses de plus : utile surtout si ce sont des intermédiaires de gestes et une pose qui montre la bande.

**Poses, planche 2 (20.12)** : le propriétaire a généré 10 dessins (`assets/avatar/chat_poses_planche2{a,b}_v01.png`) ; retenus 5 : `mains-jointes` et `montre` (poses tenues, calques tête / corps, sans queue animée), `mi-haussement`, `bras-se-croisent`, `montre-mi` (intermédiaires, image seule, vues ≈ 0,14 s au passage). Les 5 autres refaisaient des poses existantes. Détourage automatique `work/avatar/poses2.py` : personnages séparés par composantes connexes, yeux repérés par leur cyan (d'où bouche, cou, tête), chiffres supprimés, X ajouté sur la poitrine, **baskets : dessus repeint en noir au-dessus de la semelle (logo Nike supprimé)** ; repères dans `remotion/src/donnees/poses2.json`. Lucie insère l'intermédiaire au passage (table `INTER` dans LucieCritique). **v03** : retours du propriétaire pris en compte — tête moins robotique (mouvement lent irrégulier + hochements vers le bas sur les syllabes appuyées, amplitude variable, inclinaison de temps en temps ; 37 accents au lieu de 43) ; poses choisies selon le sens de chaque phrase (8 poses). Limite : baskets des nouvelles poses toutes noires (les anciennes ont un bout blanc).

**Expressions, planche 3 (20.12)** : consigne `work/avatar/prompt-expressions.md` ; l'IA a quand même mis le swoosh (le script repeint toujours les baskets) et fermé ou caché des yeux. Deux versions reçues (`chat_poses_planche3{a,b}_v01.png`), meilleure de chaque retenue : `surprise`, `fou-rire` (yeux fermés : position estimée, pas de bouche animée), `pop-corn` (pas de bouche animée), `consterne`, `applaudit` ; toutes en calques sauf le fou rire. Bibliothèque : 15 poses (12 tenues + 3 intermédiaires). **v04** : poses accordées au texte — applaudit sur Cannes, montre sur les Oscars, surprise sur « Cinq », consternée sur « Rien que ça », pop-corn sur « Au cinéma ». Le fou rire n'est pas utilisé dans cette vidéo.

**La scène — The Odyssey v01 (21.12)** : extrait vertical du propriétaire (sorcière qui change les soldats en porcs), monté de 101 à 71 s pour que la révélation arrive à 51 s ; accroche du propriétaire corrigée (« transformés », « porcs ») ; **Lucie muette dans « La scène »** (prop `lucie` de LaScene : consternée à l'accroche, pop-corn au carton) ; fondus sonores aux coupes. **Transcription locale gratuite** : Whisper (faster-whisper, modèle small) via `remotion/scripts/transcrire.py` ; hôtes Hugging Face autorisés le 21.12 (huggingface.co, cdn-lfs.hf.co, cas-bridge.xethub.hf.co, us.aws.cdn.hf.co, cas-server.xethub.hf.co) ; à installer dans une nouvelle session : `pip install faster-whisper` (le son est décodé par ffmpeg dans le script). Notes, légende et message WhatsApp : `work/videos/2026-12-21_la-scene/notes.md`.

**Typographie et couleurs (décision du 21.12)** : le propriétaire trouvait les accroches « trop grandes, trop longues, pourquoi tout en majuscules ». Comparé (planches `work/videos/2026-12-21_la-scene/comparaison-*.png`) : Instrument Serif, Playfair Display, Inter. **Choix : Inter seule, en minuscules** (accroche Inter 600 54 px, approche −2 % ; question 76 px ; signature Inter 500 38 px ; en-tête « RippleXTV » Inter 500 30 px, rubrique Inter 600 cyan ; fiches Inter 600). Syne et Space Mono abandonnées ; Inter 400/500 ajoutées dans `assets/fonts/` (OFL). Les deux modèles Remotion sont passés en Inter. **Couleurs : noir + cyan gardés** ; le rouge néon `#FF073A` proposé par le propriétaire (idée d'un 3e accent très discret) est **réservé, non utilisé** : jamais pour la marque, seulement un usage précis et rare (ex. future rubrique horreur), sur fond noir seulement (sur image il se perd dans les tons chauds, vérifié sur la planche). Charte mise à jour (rév. 47). The Odyssey v02 rendue en Inter.

**Règle des légendes (retour du propriétaire, 22.12)** : une légende ne répète ni l'accroche, ni les sous-titres, ni la question du carton (« paresseuse »). Elle ajoute ce que la vidéo ne dit pas (contexte, âge de l'histoire, un angle, un fait vérifié) et pose une **autre** question ; pour « La scène » (titre caché), « Tu as reconnu le film ? » pousse les commentaires. Le message WhatsApp, lu avant la vidéo, peut reprendre l'accroche. **Tics d'IA interdits** (relevé par le propriétaire le 22.12) : « ce n'est pas X, c'est Y » et ses variantes (« le plus dur, ce n'est pas… »), « plus qu'un X, un Y », « et si… », les énumérations en trois temps, les formules toutes faites (« n'a pas pris une ride », « parle encore de nous »). Écrire une phrase simple qui dit un fait ou une idée précise. **La scène — The Odyssey (2) v01 (22.12)** : roi mort qui conseille Ulysse, 15 s, réplique en 7 écrans, accroche « Il est rentré de la guerre. / Sa femme l'a tué. », Lucie surprise puis songeuse ; `work/videos/2026-12-22_la-scene/`.

**Diagnostic du 27.12 (« pourquoi nos vidéos ne sont que des bandes-annonces ? »)** : les deux The Odyssey sont publiées et ont « floppé » (chiffres non communiqués). Constat : presque toutes nos vidéos sont l'extrait ou la bande-annonce d'un autre, avec 3 s d'accroche, des sous-titres et un carton : plus de 90 % du temps à l'écran ne vient pas de nous, et rien ne dit « ce qui reste » (la promesse de la signature). Lucie est muette ou lit des faits de communiqué. Hypothèses (non vérifiées, sans données) : rien ne distingue nos versions des mêmes extraits postés partout ; risque de contenu « non original » pour TikTok ; sujets déjà vus. Proposition : un point de vue (Lucie qui juge, explique, compare), l'extrait réduit au rôle de preuve, au moins la moitié du temps venant de nous ; tester un seul changement à la fois ; demander les statistiques (rétention, sources de trafic) des deux The Odyssey.

**Statistiques The Odyssey (2), publiée le 22.12 à 19:11 (captures du 27.12)** : 112 vues, 18 j'aime (16 %), 0 commentaire, 0 partage, 0 enregistrement ; temps de visionnage moyen 8,0 s, 21 % de la vidéo en moyenne, **la plupart décrochent à 0:03**, 3,73 % jusqu'au bout ; trafic « Pour toi » 93,2 % (pic le 23.12 puis plus rien) ; spectateurs : 64 % récurrents, 68 % non abonnés ; 64 % d'hommes ; 18-34 ans : 73 %. **Pays : Haïti 42 %, Sénégal 18,6 %, Côte d'Ivoire 8,1 %, Jamaïque 5,6 %, Bénin 5 %, Mali 3,7 %, Togo 3,1 %, États-Unis 3,1 % ; la France n'apparaît pas.** Durée affichée par TikTok : 38,13 s : le propriétaire a ajouté une musique de fond et un autre extrait à la publication. Lecture : TikTok a bien proposé la vidéo (« Pour toi »), mais les 3 premières secondes ne retiennent pas les inconnus, donc la diffusion s'arrête ; la question du carton final n'est vue que par ≈ 4 % des spectateurs, d'où 0 commentaire. Le public réel est haïtien et d'Afrique francophone : « au cinéma en France » ne le concerne pas ; parler de ce qui est disponible chez eux.

**Recadrage du propriétaire (27.12)** : « tu ne fais que répéter que tout se joue dans les 3 premières secondes ; on le sait, le répéter n'a rien changé ». Juste : ne plus énoncer le principe, proposer des changements concrets et les mesurer. Méthode retenue en proposition : (1) choisir les sujets avec l'onglet « Inspiration » de TikTok Studio (tendances de son public) plutôt qu'à l'intuition ; (2) décortiquer image par image l'ouverture de 2 ou 3 vidéos qui marchent auprès du même public (Haïti, Afrique francophone) ; (3) tester une seule variable à la fois sur l'ouverture (avis dit par Lucie dès la 1re seconde / moment le plus fort en premier / question à l'écran) et comparer la part de spectateurs encore là à 0:03 dans TikTok Studio ; (4) publier exactement ce qu'on a monté (musique comprise) pour savoir ce qu'on mesure.

**Retour du 27.12** : la durée de 38 s vient d'une musique de fond et d'un autre extrait ajoutés par le propriétaire à la publication. Et surtout : « tu ne fais que répéter que tout se joue dans les 3 premières secondes, on le sait, le répéter n'a rien changé ». Juste : on n'a jamais changé le mécanisme d'ouverture (toujours une accroche écrite sur l'extrait), seulement le texte. **Ne plus énoncer ce principe : proposer un mécanisme concret, différent, et le tester.** Tests proposés : (A) « Devine le film » en jeu explicite (titre caché assumé, Lucie lance le défi à 0:00, indices, réponse à la fin) ; (B) Lucie en réaction par-dessus l'extrait, qui le met en pause et revient en arrière (point de vue). Mesure : part de spectateurs encore là à 0:03, et commentaires. Demandé : les 3 vidéos les plus vues du compte, pour savoir quels sujets marchent auprès de ce public.

**Ce qui a marché (dit par le propriétaire le 28.12)** : **Spartacus: House of Ashur** — c'est avec cette série que le compte a fait 2 M de vues et gagné ses abonnés. Premier épisode de « Devine le film » (en fait « Devine la série ») sur ce titre. Voix de la série modifiée : « trouve le titre » (films et séries). Demander la vidéo à 2 M pour comprendre ce qui a accroché (ouverture, durée, son).

**Format « Devine le titre » (28.12)** : épisode 1 « Devine la série » = Spartacus: House of Ashur, v01 rendue (`work/videos/devine-le-film/ep01-house-of-ashur/`). Modèle LucieCritique en mode plein écran (`plein`, `entete: 'logo'`, `etiquettes` indice / compte / titre / info, `positions`, son propre à chaque plan, `dureeCarte: 0`). Voix de Lucie commune à la série (`work/videos/devine-le-film/voix-lucie-serie-v01.mp3`, 19 s), espacée au montage selon les indices ; `voix-locale.py` accepte une pause minimale (4e argument) et n'enjambe plus deux phrases. **Vidéo de référence à 2,6 M** analysée : `work/videos/reference-2M/notes.md` (VF dès 0,7 s, image lumineuse, surnom « La déesse de la mort 💀 » en petit texte, aucun habillage, suspense final ; recherches « achillia », « la déesse de la mort »). Légende : ne jamais y mettre le titre d'un « Devine le titre ».

**Règles du 28.12 (retours sur « Devine le titre »)** : l'accroche garde **toujours** le style de la marque (Inter 54 px, deux lignes, la dernière en cyan, à 300 px), même dans un nouveau format ; fondus enchaînés de 8 images entre les plans ; son de l'œuvre bas sous la voix (et divisé par 2,5 quand Lucie parle). **Bouche de Lucie** : avec une voix ElevenLabs v3, les balises ajoutent souffles, soupirs et rires ; toujours caler la bouche sur les mots (transcrire.py sur la voix finale, puis 5e argument de voix-locale.py).

## Stockage (18.12)

**Les vidéos finies ne sont plus stockées dans le dépôt** (`RippleXTV/.gitignore` : `exports/**/*.mp4`, `.mov`). Elles sont envoyées au
propriétaire à la livraison ; pour en refaire une, on relance son rendu depuis `work/` (sources, plans, scripts restent suivis).
Les anciennes restent dans l'historique git (pas de réécriture de l'historique).

## Livré

- 23.10.2026 : carrousels Coen, Minotaure, Moulin (`exports/2026-10-23_carrousels/`).
- 13.12.2026 : carrousel « Netflix, ce que disent les chiffres » en FR, HT, créole et anglais (`exports/2026-12-13_carrousel-netflix/`) ;
  carrousel « 5 séries à finir en un week-end », v02 avec affiches (`exports/2026-12-13_series-week-end/`).

## Audio « Tik_1796864101742.mp3 » (reçu le 13.12)

48,5 s, stéréo, qualité de téléchargement TikTok (coupure à 16 kHz), -13,2 LUFS, très compressé. Analyse (sans écoute ni transcription) :
probablement une voix parlée ou rappée sur une musique (rythme syllabique, hauteur médiane 161 Hz), tempo ≈ 76/152 BPM.
Usage à confirmer avec le propriétaire.

## Audio « Tik_1795882702155.mp3 » (reçu le 14.12) — techniques de commentaires

Transcrit avec ElevenLabs (speech-to-text, sans toucher aux 10 000 caractères). Créateur qui enseigne à « préparer les commentaires » :
erreur volontaire, référence à compléter, second degré. Forme : question d'accroche + promesse simple (0–4 s), preuve chiffrée, question que
le spectateur se pose, liste comptée, exemple concret ; 4,8 mots/s sans pause (nous : 3,0 mots/s). Pour RippleXTV : **références à compléter
= oui** (ex. Sense8 → « les deux sœurs de la pilule rouge » ; Benedetta → Verhoeven, Basic Instinct ; Fair Play → Alden Ehrenreich, Han Solo) ;
**erreur volontaire = non** (contredit les règles de confiance) ; second degré = non pour l'instant (moquerie, public international).
Idée à garder : décider avant de publier quels commentaires on veut voir. → ajouté comme **5e question du test RippleXTV** dans la charte (14.12).

## Prochaines étapes proposées (14.12)

- Vidéo suivante proposée : **Sense8, la série que ses fans ont arrachée à Netflix** (pilier Comprendre, « Pourquoi ça marque ») :
  annulée le 1er juin 2017 après 2 saisons, pétition de plus de 500 000 signatures, Netflix accorde fin juin 2017 un épisode final de 2 h
  (diffusé en 2018 : date exacte à vérifier). Référence à compléter : « les deux sœurs de la pilule rouge » (Matrix).
- **Vidéo Sense8** (`work/videos/2026-12-14_sense8/`, livrable `exports/2026-12-14_sense8/`) : **v02 livrée le 14.12, à publier** (transitions
  sans superposition) ; v01 écartée. Les deux tops sont publiés (14.12) avec les anciennes transitions ;
  texte `voix-off-sense8_v1.txt` (843 caractères) ;
  page `sense8.html` prête (temps provisoires). Faits vérifiés : annulée le 1.6.2017 (23 épisodes, 16 villes, 13 pays selon Netflix),
  ~9 M$/épisode (estimation presse, non confirmée), pétition > 500 000, finale annoncée le 29.6.2017, « Amor Vincit Omnia » sortie le 8.6.2018
  (~2 h 31). À la réception de la voix : `anchors.py voix.mp3 texte plan-sense8.json timings-sense8.js`, `sfx-sense8.py`, `render.sh`.
- Idées du propriétaire : chaîne WhatsApp RippleXTV (avis : oui, mais seulement en reprenant ce qui est publié) ; liste de lecture TikTok
  pour les tops (avis : oui, coût nul, nom « Quoi lancer ce soir »).

## Résultats publiés (captures du 15.12, 15:53)

- Sense8 v02 (publiée le 15.12 à 15:03, 47 s) : 38 vues en 50 min, 7 j'aime, 0 commentaire, 1 partage ; visionnage moyen 12,8 s (27 %),
  7 % jusqu'au bout ; **la plupart décrochent à 0:01** ; 0 nouvel abonné. Trop tôt pour juger le total, pas le décrochage.
- Top films 97 vues, top séries 96, 5 séries week-end 133, carrousel Coen 188 ; **meilleur score récent : 362 vues, un extrait filmé
  (The Rookie, « Réal : Alexi Hawley »)**, l'ancien format du compte.
- Hypothèse (non prouvée) : nos vidéos ouvrent sur un écran de texte fixe, sans image en mouvement → décrochage à la première seconde.
  Le compte a grandi avec des extraits de séries. Bio du profil encore l'ancienne (« L'empreinte cinématographique… »).

## Retours du propriétaire à retenir

- 18.12 (même erreur que le 14.12, refaite pour la description du canal WhatsApp) : « tu donnes les trois dernières vidéos et les deux
  listes de lecture comme si c'était ça RippleXTV ». **Règle renforcée : un texte qui présente la marque (bio, canal, charte) part des
  fondations (mission, regard, ton, promesse de confiance), jamais des vidéos récentes, des rubriques ni des listes de lecture.**
  Accroche testée sur l'image WhatsApp v02 (proposée par Kimi, 18.12) : « Il y a ce qu'on regarde. Et ce qui reste. » ; bio TikTok proposée :
  « Des films et des séries qui restent. / Connus ou oubliés, d'ici ou d'ailleurs. » (ancienne proposition à 80 caractères, remplacée par la bio v02). Identifiant TikTok : **@ripplextv.france**
  (avec un point ; « Ripplextv_France » est le nom affiché, pas l'identifiant). **Signature validée le 18.12 : « Il y a ce qu'on regarde. Et ce qui reste. »** (mot pour mot, remplace « L'empreinte cinématographique » ; voir `brand/decisions.md`). Bio TikTok : `brand/bios.md` v02 (limite TikTok : 160 caractères, pas 80). Anciennes candidates (écartées : « L'empreinte cinématographique », « Pas seulement quoi regarder. Pourquoi ça reste. »,
  « Au-delà de la note » — cette dernière déconseillée : elle ramène la marque aux notes). Graphie recommandée : RippleXTV.

- 17.12 : **aucune vidéo faite depuis le 13.12 n'a dépassé 200 vues.** Vérification du compte passée ; **2 vidéos « restreintes et
  inéligibles »** : anciennes vidéos (une pour adultes sans la case cochée, une trop sensible) ; une archivée, l'autre supprimée. Pas liées au contenu « non original ». Compte RippleXTV_Haïti : n'existe pas,
  on attend (d'accord le 17.12). Canal WhatsApp : oui, en reprenant seulement ce qui est publié. Liste de lecture « La scène » proposée.

- 15.12 : « J'ai déjà publié les trois vidéos, elles ont floppé. »

- « J'ai l'impression que tu me prends pour une entreprise » : faire simple et utile d'abord.
- « Tu n'as pas gardé en mémoire » : relire ce fichier ; noter ici tout chiffre ou contexte qu'il donne.
- La voix « Numéro dix, numéro neuf… » sonnait robotique.
- 14.12 : « ce n'est plus une charte, c'est le résumé des deux vidéos… c'était juste un sujet pour ce soir ». **Règle : un sujet ou une
  série de posts n'est pas la direction de la marque ; la charte décrit RippleXTV dans la durée, et ses fondations se décident avec le propriétaire.**
- 14.12 : la fin des vidéos (« Lequel allez-vous lancer ce soir ? ») est trop générique et la voix trop excitée. **Règle : la question de fin
  ouvre un débat** (contester le n°1 : « Le public a mis X numéro un. Il a raison… ou il s'est trompé ? ») ; la description pose une autre
  question (« Il manque un film à cette liste ? Lequel tu aurais mis ? »). Le propriétaire régénère seulement la phrase de fin, voix plus posée.
  Fait le 14.12 : nouvelles fins reçues (balises non lues, vérifié par alignement), collées par `fin.py` (coupe dans le silence avant l'ancienne fin,
  même volume) → **séries v04 (86,7 s) et films v03 (94,1 s)**. À l'écran : l'affirmation, puis la question en cyan quand la voix la pose.
- 14.12 : « pourquoi les descriptions reprennent mot pour mot la voix off ? » Juste. **Règle : la description complète la vidéo**
  (1re ligne = raison d'enregistrer, liste des titres du 10 au 1, question différente de celle de la fin), elle ne répète pas la voix.
- 14.12 : « certains films n'ont rien à voir avec des films chauds » (ex. Kill Boksoon). Juste : pour compléter le top 10 films, j'avais fait
  passer le seuil de note avant le thème (ajouts Raat Akeli Hai, Kill Boksoon, The Power of the Dog). **Règle : le thème promis par le titre
  (« brûlants ») passe avant tout ; un titre hors thème ne rentre pas, même bien noté.** Vidéo films v01 à ne pas publier en l'état.
  Recherche confiée par le propriétaire à un autre agent (14.12). **Top 10 films v2 validé le 14.12** (IMDb · RT · intensité 1-3) :
  Monica 7,4·81 %·1 ; My Wonder Women 7,0·87 %·2 (Netflix France/Suisse seulement) ; Haseen Dillruba 6,9·62 %·2 ;
  Benedetta 6,7·84 %·3 (Netflix Canada seulement) ; L'Amant de Lady Chatterley 6,6·87 %·3 ; Cobalt Blue 6,6·(RT incohérent : 62 % sur 1 critique)·2 ;
  Fair Play 6,4·86 %·3 ; Newness 6,3·71 %·3 ; Lust Stories 6,3·100 %·2 ; L'Amour en laisse (Love and Leashes) 6,3·89 %·1.
  Écartés : Jessie (horreur), Carol, Loving Adults, La Dernière Lettre de son amant (intensité 1), Lust Stories 2 (5,7).
  Texte de la voix : `voix-off-films_v3.txt` (1 548 caractères) ; page `films.html` et `plan-films.json` à jour (points de zoom provisoires).
  Affiches reçues (PDF « lot 2 », 14.12) et voix v3 (88,3 s, 530 mots alignés) → **vidéo films v02** (`exports/2026-12-13_top10-films/`).
  Description à compléter : « Certains films ne sont pas disponibles dans tous les pays » (Benedetta : Canada ; My Wonder Women : France, Suisse).
