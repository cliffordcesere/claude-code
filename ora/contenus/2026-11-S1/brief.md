# ORA — semaine 1 (à partir du 2026-11-04)

Règle du propriétaire (2026-11-04) : **toujours montrer le produit vendu**, de préférence en photo maison.

## Livré — câble USB-C coudé 90° (100 W, 1 m)

| Fichier | Canal | Contenu |
|---|---|---|
| `ORA_PRODUIT_CABLE-USBC-90_REEL_261104_v02.mp4` | TikTok, Reels, statut WhatsApp | 15,5 s avec son : coude → embout droit → « 1 mètre » (règle 0→100 cm) → « 100 W » → fin |
| `ORA_PRODUIT_CABLE-USBC-90_REEL-MUET_261104_v02.mp4` | Idem | Même vidéo sans son, pour poser un son TikTok/Instagram à la place |
| `ORA_PRODUIT_CABLE-USBC-90_POST_261104_v02.png` | Instagram, chaîne WhatsApp | Embout coudé, « Coudé à 90°. », 100 W · 1 mètre · USB-C des deux côtés |

Sources : `cable-reel-v2.html`, `cable-post-v2.html`. Photos : `ora/produits/cable-usbc-90/` (photos maison 1 et 2, détourées par IA en local, plaque retirée).
La v1 (photo fournisseur) est retirée : elle faisait croire à un câble court.

## Captions

**TikTok**
```
Coudé à 90°. 100 W. Un mètre. Disponible à Delmas.
```

**Instagram / Reels**
```
Le connecteur coudé garde le câble le long du téléphone. USB-C des deux côtés, 100 W, un mètre. Disponible à Delmas, réponse sur WhatsApp.
#ORA #PortauPrince #USBC
```

**Statut WhatsApp** : la vidéo avec son, sans texte.

## Son

Synthétisé (`tools/son.py`) : nappe discrète, souffles aux transitions, crans pendant les compteurs, note grave au logo. Aucun droit à gérer.
Non écouté avant livraison : vérifier au casque et sur le haut-parleur du téléphone.

## Prochaines photos (pour aller plus loin)

1. Le câble **entier**, posé en S sur une feuille ou un sol uni : montre le mètre pour de vrai.
2. Le coude **branché** dans un téléphone tenu à l'horizontale : montre l'usage.
3. Lumière du jour, sans soleil direct, appareil stable : moins de bruit sur le métal de l'embout.

## Tuto — « Avant d'acheter un iPhone d'occasion » (37 s)

Fichiers : `ORA_EDUCATION_IPHONE-OCCASION_TUTO_261104_v01.mp4` (avec son), `…TUTO-MUET…` (sans son). Source : `tuto-iphone-occasion.html`.
Interface iOS 27 reconstruite d'après les captures du propriétaire (Réglages FR avec bloc compte Apple, bouton retour rond, recherche flottante ; Informations iOS 27 avec référence affichée directement). Compte « Jean M. » et valeurs fictifs ; IMEI et numéro de série floutés.

TikTok : `Trois vérifications avant d'acheter un iPhone d'occasion.`
Instagram : `Batterie, référence, IMEI. Trois écrans à regarder avant de payer un iPhone d'occasion. Chez ORA, l'état de chaque appareil est dit avant la vente. #ORA #PortauPrince #iPhone`

À faire vérifier sur un vrai iPhone : page Batterie d'iOS 27 (faite d'après iOS 26, aucune capture) ; règle M / F / N ; seuil de 80 % ; cycles affichés à partir de l'iPhone 15.

### Écran de fin
Logo vertical centré + WhatsApp en cuivre + « Delmas, Haïti ». Écart à la charte à valider (§5 : logo centré réservé au pilier MARQUE ; taille 5–8 %).

### Voix off — texte à lire (~40 s)
- [Intro] Avant d'acheter un iPhone d'occasion, faites ces trois vérifications.
- [1] Un : la batterie. Réglages, Batterie, État de la batterie. Sous 80 % de capacité maximale, elle est usée. Sur iPhone 15 et plus récents, regardez aussi le nombre de cycles.
- [2] Deux : neuf ou reconditionné. Réglages, Général, Informations. Regardez le numéro de modèle. M, c'est neuf. F, reconditionné. N, un appareil de remplacement.
- [3] Trois : l'IMEI. Tapez étoile, dièse, zéro, six, dièse. Le numéro doit être le même que sur la boîte et sur la facture.
- [Fin] Chez ORA, neuf ou occasion, c'est toujours dit clairement.

Enregistrement : pièce calme, téléphone à 20 cm, une partie à la fois avec 2 s de silence, voix calme, fichier d'origine (pas de vocal WhatsApp). La vidéo sera recalée sur la voix.

### Version voix off (2026-11-05)
`ORA_EDUCATION_IPHONE-OCCASION_TUTO-VOIX_261104_v01.mp4` — 43 s. Rendu : `tuto-iphone-occasion.html?voix`.
La voix et cette vidéo restent en local (exclues du dépôt via .gitignore) tant que le propriétaire n'a pas dit qu'il veut les y mettre.
Écrans recalés sur la voix (repères `VOIX.reperes` dans la page), nappe baissée de 11 dB pendant la voix.
À noter : « va dans Réglages » (0:06) tutoie ; vers 0:20, peut-être aussi (transcription incertaine).
ElevenLabs en direct : bloqué par le réseau de la session (api.elevenlabs.io). Le Voice Changer d'ElevenLabs garde le minutage : la synchro resterait valable.

### Voix off v02 (2026-11-05)
`ORA_EDUCATION_IPHONE-OCCASION_TUTO-VOIX_261104_v02.mp4` — 37 s (43 s en v01). Voix v2 : pauses plafonnées à 0,26 s (0,5 s entre parties), +7 % sans changer la hauteur, égalisation (-4,5 dB à 250 Hz, +3,5 dB à 3,5 kHz), atténuation de la résonance entre les mots, -14 LUFS. Repères recalculés par `tools/resserrer_voix.py`.
Retour propriétaire : voix trop lente, effet « chambre vide ». La résonance est atténuée, pas supprimée. Prochaine étape envisagée : ElevenLabs (clone de la voix du propriétaire ou Voice Changer).

### v03 (2026-11-05) — après les stats TikTok du reel câble (décrochage à 0:02)
- Accroche : plus de fondu au noir ; 1re image = titre affiché + « Capacité maximale 87 % » en surbrillance, poussée lente ; passage à Réglages à 3,6 s.
- Référence : la 1re lettre change avec la voix — **M**YE73ZD/A → **F**YE73ZD/A → **N**YE73ZD/A (lettre en cuivre).
- Fichiers : `…TUTO-VOIX_261104_v03.mp4` (local, hors dépôt), `…TUTO_261104_v02.mp4` et `…TUTO-MUET_261104_v02.mp4` (sans voix, mêmes corrections).

### v04 (2026-11-05) — pour un public débutant
- Étape 1 : écran d'accueil de l'iPhone, appui sur l'icône Réglages (entourée de cuivre) quand la voix dit « Réglages », puis ouverture de l'app.
- Étape 3 : même chose avec l'app Téléphone dans le dock.
- Étape 2 inchangée : on est déjà dans Réglages, retour à sa page principale.
- Accueil et clavier en zoom 0,72 : tout reste au-dessus des 320 px du bas (interface TikTok).
- Fichiers : `…TUTO-VOIX_261104_v04.mp4` (local, hors dépôt) ; `…TUTO_261104_v03.mp4` et `…TUTO-MUET_261104_v03.mp4` (sans voix).

### Publication du tuto
TikTok : `Avant d'acheter un iPhone en Haïti : comment repérer un zaza. #iphone #zaza #haiti` — en journée (16 h conseillé), programmable dans TikTok Studio.

## Tuto « iPhone plein » 1/3 — Supprimées récemment (2026-11-06)
- `ORA_EDUCATION_IPHONE-PLEIN-1_TUTO_261106_v01.mp4` (habillage sonore) et `…TUTO-MUET…` (base voix off). 17,6 s. Source : `stockage-supprimees.html` + moteur `templates/moteur-tuto-ios.js`.
- Déroulé : jauge 61,2/64 Go → accueil, appui sur Photos → défilement jusqu'à « Autres » → Supprimées récemment (verrouillé, « Afficher l'album ») → Sélectionner → Tout supprimer → confirmation → album vide → jauge 55,8/64 Go → signature « La tech, en clair. » + Partie 1 sur 3.
- Libellés vérifiés (captures + recherche web) : « Supprimées récemment », verrouillage par code, Sélectionner, Tout supprimer / Tout récupérer, jusqu'à 30 jours. Non vérifiés : fenêtre de confirmation, album vide.
- TikTok : `iPhone plein : vos photos supprimées sont encore là. #iphone #stockage #haiti`
- Voix off : Vous supprimez vos photos. Votre iPhone, lui, les garde. / Jusqu'à trente jours, dans Supprimées récemment. / Ouvrez Photos. Descendez jusqu'à Supprimées récemment. Entrez votre code. / Touchez Sélectionner, puis Tout supprimer. / L'espace revient tout de suite. / Partie 1 sur 3. La suite : les doublons.

### Voix off, version parlée (2026-11-06)
Vous venez d'effacer deux cents photos, et votre iPhone affiche encore : stockage plein. / C'est normal : elles ne sont pas parties. L'iPhone les garde trente jours, au cas où vous changeriez d'avis. / Pour vraiment faire de la place : ouvrez Photos, descendez tout en bas, Supprimées récemment. / Il vous demande votre code, c'est normal. / Touchez Sélectionner, puis Tout supprimer. Et là, la place revient vraiment. / Dans la prochaine vidéo, je vous montre les doublons.
Tout se dit, avec vos mots. Seuls les mots-clés (Photos, Supprimées récemment, Tout supprimer), la 1re et la dernière phrase restent exacts.

### v02 (2026-11-06) — interface iOS 27.1 d'après captures réelles
`ORA_EDUCATION_IPHONE-PLEIN-1_TUTO_261106_v02.mp4` (+ MUET), 18,8 s. Parcours : Photos › Collections › Suppr. récemment (Face ID ou code) › Sélect. › glisser › « ··· » › Supprimer › Supprimer de tous les appareils.
Voix off : … ouvrez Photos, touchez Collections, descendez jusqu'à Supprimées récemment. Il vous demande Face ID ou votre code, c'est normal. Touchez Sélectionner, glissez le doigt sur vos photos, puis les trois petits points, et Supprimer. …
À confirmer : sélection de tout l'album ; confirmation au pluriel.

### v03 (2026-11-06) — flux exact d'après une vidéo d'écran iOS 27.1
`ORA_EDUCATION_IPHONE-PLEIN-1_TUTO_261106_v03.mp4` (+ MUET), 17,8 s. Sélect. → « ··· » → Tout supprimer → Supprimer de tous les appareils (sans cocher ni glisser).
Voix off : … Touchez Sélectionner, puis les trois petits points, et Tout supprimer. …

### v04 (2026-11-07) — icônes iOS redessinées à l'identique (monochrome)
`ORA_EDUCATION_IPHONE-PLEIN-1_TUTO_261107_v04.mp4` (+ MUET). Écran d'accueil d'après la capture iOS 27.1 : widgets Météo/Photos, 4 rangées, dessins fidèles ; TV remplacée par Calculette (pas de logo Apple).

### Version avec voix (2026-11-07) — À PUBLIER
`ORA_EDUCATION_IPHONE-PLEIN-1_TUTO-VOIX_261107_v01.mp4` — 28,4 s, voix du propriétaire, écrans calés sur les mots-clés ; icône TV avec la pomme remise. Hors dépôt (voix).
Rendu : `stockage-supprimees.html?voix` (repères dans `voix.reperes`). Sans voix : `…TUTO_261107_v05.mp4` (+ MUET).
TikTok : `iPhone plein : vos photos supprimées sont encore là. #iphone #stockage #haiti`

### Version avec voix v02 (2026-11-07) — À PUBLIER
`ORA_EDUCATION_IPHONE-PLEIN-1_TUTO-VOIX_261107_v02.mp4` — 25,6 s. Voix +8 % (24,6 s), début animé : jauge qui se remplit (0–4 s), ligne Photos (4–6 s), « Pourquoi · Gardées 30 jours » sur l'album avec « 29 jours » (6–9 s), puis le parcours. Sans voix : `…TUTO_261107_v06.mp4` (+ MUET).

### Version avec voix v03 (2026-11-07) — À PUBLIER
`ORA_EDUCATION_IPHONE-PLEIN-1_TUTO-VOIX_261107_v03.mp4` — 25,6 s. Ouverture « poubelle » (0–2,4 s) : 8 photos tombent dans la corbeille, « 29 jours · avant la suppression définitive », puis le téléphone monte sur « iPhone ». Sans voix : `…TUTO_261107_v07.mp4` (+ MUET).

### v04 voix / v08 sans voix (2026-11-07) — logos des apps
Liste « Stockage iPhone » : logos Photos (fleur), WhatsApp, TikTok, Facebook, YouTube en monochrome. `…TUTO-VOIX_261107_v04.mp4` (hors dépôt), `…TUTO_261107_v08.mp4` (+ MUET).

## Tuto « iPhone plein » 2/3 — Doublons (2026-11-07)

v02 sans voix, 21,8 s : `ORA_EDUCATION_IPHONE-PLEIN-2_TUTO_261107_v02.mp4` (sera recalée sur la voix).
Écrans d'après la vidéo d'écran iOS 27.1 (2026-11-07) : Photos › Collections › Doublons › Sélect. › Tout sélectionner › Fusionner (186) › « Fusionner 186 éléments… » › « Fusionner 186 éléments », puis « 0 élément », « Aucune photo ou vidéo ». Valeurs fictives.

- TikTok : `iPhone plein : la même photo, en double. Partie 2/3. #iphone #stockage #haiti`
- Commentaire à épingler :
  > Photos › Collections › Doublons › Sélect. › Tout sélectionner › Fusionner.
  > Deux choix s'affichent : « Fusionner … éléments » fusionne tout ; « … copies exactes uniquement » ne touche qu'aux photos identiques (plus prudent).
  > L'iPhone garde la meilleure version de chaque photo. Le reste va dans Supprimés récemment : videz-le pour libérer l'espace (partie 1).
  > Album Doublons absent : votre iPhone n'en a pas trouvé, ou il les cherche encore.

### Voix off — à dire avec vos mots

> Votre iPhone garde souvent la même photo en double. Parfois en triple.
> Ouvrez Photos, touchez Collections, puis Doublons.
> Touchez Sélectionner, puis Tout sélectionner.
> En bas, touchez Fusionner. Il vous propose deux choix : prenez celui du bas, puis confirmez.
> L'iPhone garde la meilleure version de chaque photo.
> Le reste part dans Supprimés récemment : videz-le, comme dans la partie 1, sinon l'espace ne revient pas.
> Partie 2 sur 3. La suite : WhatsApp.

Tout se dit, avec vos mots. Restent exacts (l'écran change dessus) : Photos, Collections, Doublons, Sélectionner, Tout sélectionner, Fusionner, Supprimés récemment ; et la 1re et la dernière phrase.

### Version avec voix (2026-11-08) — À PUBLIER

`ORA_EDUCATION_IPHONE-PLEIN-2_TUTO-VOIX_261108_v02.mp4` (24,7 s, hors dépôt) — fichier Adobe Podcast « optimisé v2 » (la v01 avait été faite sur le mauvais fichier, supprimée). Voix +8 %, pauses resserrées, traitement « pièce vide », -14,7 LUFS. Écrans calés sur : en double, triple, Photos, Collections, Doublons, Sélectionner, tout, Fusionner, celui du bas, confirmez, meilleure version, Supprimés récemment.
La dernière phrase (« Partie 2 sur 3. La suite : WhatsApp. ») n'est pas dans la prise ; l'écran de fin l'affiche en texte.

## Tuto « iPhone plein » 3/3 — WhatsApp (lancé le 2026-11-08)

v05 sans voix (20 s) : `ORA_EDUCATION_IPHONE-PLEIN-3_TUTO_261116_v05.mp4`. Ouverture sur le vrai chiffre : 19,32 Go de gros fichiers WhatsApp (iPhone de la copine, avec son accord) ; tailles et totaux réels, noms fictifs. Écrans vérifiés (vidéo du 15 nov., captures du 16 nov.) ; seule la fenêtre de suppression reste reconstruite.

- TikTok : `iPhone plein : 19 Go de gros fichiers WhatsApp, sur un seul iPhone. Partie 3/3. #iphone #stockage #whatsapp #haiti`
- Commentaire à épingler :
  > WhatsApp › Vous › Stockage et données › Libérer de l’espace de stockage › Plus de 5 Mo › Sélectionner › Supprimer.
  > Ici, l’espace revient tout de suite, sans attendre 30 jours comme dans Photos.
  > Les copies déjà enregistrées dans Photos, elles, restent : c’est le bonus de demain.

### Voix off — à dire avec vos mots (version du 2026-11-16, moins générique)

> Dix-neuf gigas de gros fichiers WhatsApp, sur un seul iPhone vérifié cette semaine.
> Le plus gros : près de neuf cents mégas.
> Enregistrez cette vidéo, vous en aurez besoin.
> Ouvrez WhatsApp, touchez Vous en bas à droite, puis Stockage et données, puis Libérer de l’espace de stockage.
> Touchez Plus de 5 Mo. Les plus lourds sont en haut.
> Touchez Sélectionner, cochez ce dont vous n’avez plus besoin, et supprimez.
> Et là, l’espace revient tout de suite.
> Demain, le bonus : le réglage qui remplit votre iPhone en cachette.

Restent exacts : Vous, Stockage et données, Libérer de l’espace de stockage, Plus de 5 Mo, Sélectionner ; 1re et dernière phrase.

### Version avec voix (2026-11-16) — À PUBLIER

`ORA_EDUCATION_IPHONE-PLEIN-3_TUTO-VOIX_261116_v02.mp4` (27,3 s, hors dépôt). Prise « Enregistrement_standard_80 » (Adobe Podcast), +8 %, traitement « pièce vide », **-9,9 LUFS** (v01 à -14,5 jugée trop basse, supprimée). Écrans calés sur : dix-neuf gigas, gros fichiers, vérifié, le plus gros (896,3 Mo ressort), Enregistrez (étiquette « ENREGISTREZ CETTE VIDÉO »), WhatsApp, Vous, Stockage et données, Libérer, Plus de 5 Mo, Sélectionner, cochez, supprimez, l'espace revient, Demain le bonus.

## Bonus « iPhone plein » — le réglage qui le remplit en cachette (validé le 2026-11-08)

WhatsApp › Vous › Discussions › « Enregistrer (Photos) » désactivé. À faire après la partie 3.
Sans voix v02 (17,2 s, ouverture allongée) : `ORA_EDUCATION_IPHONE-PLEIN-BONUS_TUTO_261125_v02.mp4` (`stockage-whatsapp-bonus.html`). **À PUBLIER** (après la partie 3) : `ORA_EDUCATION_IPHONE-PLEIN-BONUS_TUTO-VOIX_261125_v05.mp4` (23,1 s, hors dépôt ; v05 : principes LottieFiles motion-design — anticipation, impacts, fond vivant, mise en scène ; v04 : ouverture découpée en plans — WhatsApp en grand, coup de caméra vers Photos, gros plan sur chaque chose nommée, doublon ; sous-titres mot à mot), voix du propriétaire (prise « Enregistrement_standard_100 », Adobe Podcast), +8 %, traitement « pièce vide », -9,9 LUFS. La version avec voix ElevenLabs (v01) est remplacée et supprimée. Ouverture illustrée : affiche, image de bonjour, vidéo recopiées de WhatsApp vers Photos ; la même affiche arrive deux fois → « ×2 ».
- TikTok : `iPhone plein, le bonus : le réglage WhatsApp qui le remplit en cachette. #iphone #stockage #whatsapp #haiti`
- Commentaire : WhatsApp › Vous › Discussions › Enregistrer (Photos) : désactivé. / Les photos reçues restent dans WhatsApp. Celles que vous voulez garder, enregistrez-les vous-même. / La série complète : Supprimés récemment, Doublons, WhatsApp.
- Voix (version du 2026-11-16, moins générique) : Tout ce qu'on vous envoie sur WhatsApp, votre iPhone le recopie dans vos photos. Sans vous demander. / Les affiches de l'église, les images de bonjour, les vidéos des groupes : tout. / C'est comme ça que les doublons arrivent. / Ouvrez WhatsApp, touchez Vous, puis Discussions. / Désactivez Enregistrer, Photos. / Les photos restent dans WhatsApp. Celles que vous aimez, enregistrez-les vous-même. / Et envoyez ça à quelqu'un qui est dans dix groupes.
- Vérifié (vidéo d'écran, 15 nov.) : « Enregistrer (Photos) » — « Enregistrez automatiquement les photos et vidéos que vous recevez dans Photos. » Activé chez la copine. Voix enregistrable.

## Tuto « Programmer un message WhatsApp » (Android, idée du propriétaire, 2026-11-25)

**À PUBLIER** : `ORA_EDUCATION_WHATSAPP-PROGRAMMER_TUTO-VOIX_261127_v01.mp4` (34,3 s, hors dépôt) — prise du 26 nov. (vocal WhatsApp passé dans Adobe Podcast), +8 %, traitement « pièce vide », -10 LUFS ; scénario réécrit en temps voix, ouverture en plans (bulle qui part, heure jusqu'à minuit, « sans réseau »), sous-titres mot à mot. Sans voix : `ORA_EDUCATION_WHATSAPP-PROGRAMMER_TUTO_261125_v03.mp4`. Écarts de la prise : « Planifiez votre message » ; « sans avoir resté éveillé » (sous-titre corrigé en « sans rester éveillé », phrase à réenregistrer si le propriétaire le souhaite). Écrans d'après l'enregistrement Android du 25 nov. ; contact et fond fictifs. Test en mode avion : le message est parti.
- TikTok : `Programmer un message WhatsApp : il part tout seul, à l’heure choisie. #whatsapp #astuce #haiti`
- Commentaire : Écrivez › gardez le doigt sur la flèche d’envoi › Planifier un message › le jour › l’heure › Envoyer. Retrouvez-le avec « Voir ». / Important : vous pouvez le programmer sans internet, mais votre téléphone doit se connecter au moins une fois avant l’heure prévue. Ensuite, même en mode avion, il part à l’heure (testé). / Option absente : mettez WhatsApp à jour, elle arrive progressivement (vérifiée sur Android).
- Voix : Un message WhatsApp qui part tout seul, à l’heure que vous voulez. Même sans réseau. / Écrivez votre message, comme d’habitude. / Mais au lieu d’envoyer, gardez le doigt appuyé sur la flèche. / Planifier un message : choisissez le jour, l’heure, puis touchez Envoyer. C’est programmé. / Pour le retrouver, touchez Voir. / On a testé : même en mode avion, il est parti. / La bonne fête à minuit, sans rester éveillé. Le rappel du sòl, le 1er du mois. / Enregistrez cette vidéo, et rejoignez notre chaîne WhatsApp : le lien est dans la bio.

## Tuto « Récupérer une photo supprimée par erreur » (iPhone, en préparation, 2026-11-27)

Sujet tiré des recherches TikTok du public (« recupere photo », « photo supprimer iphone »). Écrans de la partie 1 « iPhone plein » (vérifiés). Avec voix : `ORA_EDUCATION_PHOTO-RECUPERER_TUTO-VOIX_261130_v01.mp4` (31,5 s, hors dépôt) — prise du 29 nov. (vocal WhatsApp passé dans Adobe Podcast), +8 %, « pièce vide », -10 LUFS ; scénario réécrit en temps voix (ouverture : la photo tombe sur « effacée par erreur », ressort sur « pas totalement perdue », « 30 jours » sur « trente jours ») ; sous-titres mot à mot. À réécouter : « Après trente jours » (~0:23), entendu « trois / quatre jours » par la transcription automatique. Sans voix : `ORA_EDUCATION_PHOTO-RECUPERER_TUTO_261127_v02.mp4`. **Publier seulement après la vérification de la copine.**
**À vérifier sur l'iPhone de la copine (un coup d'œil)** : 1. une photo cochée → « ··· » propose « Récupérer » ; 2. la confirmation qui suit et son texte ; 3. la photo revient à sa date dans Photothèque. Vérifié : Collections › Suppr. récemment, Face ID, Sélect., « Tout récupérer », jours restants sous chaque photo. Source 30 jours : fiche Apple 104967.
- TikTok : `Photo effacée par erreur sur iPhone : vous avez 30 jours pour la récupérer. #iphone #astuce #photos #haiti`
- Commentaire : Photos › Collections › Supprimés récemment › Face ID › Sélectionner › la photo › ··· › Récupérer. / Sous chaque photo : le nombre de jours qu’il lui reste. / Après 30 jours, ou si l’album a été vidé, elle n’est plus là.
- Voix : Une photo effacée par erreur n’est pas perdue. Vous avez trente jours pour la récupérer. / Ouvrez Photos, touchez Collections, puis Supprimés récemment. / Face ID ou votre code, et l’album s’ouvre. / Sous chaque photo : les jours qu’il lui reste. / Touchez Sélectionner, puis la photo. / Les trois points, puis Récupérer. / Elle revient dans vos photos, à la date où elle a été prise. / Après trente jours, ou si l’album a été vidé, c’est fini. / Enregistrez cette vidéo, et envoyez-la à quelqu’un qui efface trop vite.
- Restent exacts : Collections, Supprimés récemment, Sélectionner, Récupérer ; 1re et dernière phrase.

## Chaîne WhatsApp — câble USB-C, câble Lightning, chargeur 35 W (2026-11-27)

Trois posts distincts. **Modèles compatibles** (réponse du propriétaire) : aucune boîte ni aucun logo Apple / Samsung sur les visuels. Visuels en attente des photos produits sorties de la boîte (câbles enroulés, embouts visibles ; chargeur côté ports, pas la face imprimée « Samsung »). Prix : `[PRIX]` tant qu'ils ne sont pas donnés.
- Post 1 : USB-C des deux côtés. Câble 1 mètre. Disponible. / Pour les iPhone 15 et suivants, et les téléphones USB-C. / Modèle compatible, neuf. [PRIX] / Pour commander : WhatsApp +509 4630 2424 · Gérald Bataille.
- **Post 2 — visuel prêt (2026-11-27)** : `ORA_PRODUIT_CABLE-USBC-LIGHTNING_POST_261127_v03.png` (`cable-lightning-post.html`), photo du fournisseur agrandie ×4 par IA (Real-ESRGAN, `tools/agrandir_ia.py`) puis détourée, sans boîte ni logo ; prix : 750 gourdes (dans le texte), titre « Lightning d’un côté. / USB-C de l’autre. », sous-titre « 1 mètre · iPhone 5 à 14 Pro Max · Compatible, neuf ». Texte : Lightning d’un côté, USB-C de l’autre. Câble 1 mètre. Disponible. / Pour les iPhone à port Lightning, de l’iPhone 5 à l’iPhone 14 Pro Max. Il se branche sur un chargeur USB-C. / Modèle compatible, neuf. 750 gourdes. / Pour commander : WhatsApp +509 4630 2424 · Gérald Bataille.
- Post 3 : Deux ports, un seul chargeur. 35 W. Disponible. / USB-C jusqu’à 35 W, USB-A jusqu’à 15 W. Prise plate, comme les prises d’ici. / Modèle compatible, neuf. [PRIX] / Pour commander : WhatsApp +509 4630 2424 · Gérald Bataille.

## WhatsApp Business — message d’accueil (2026-11-29)

À coller dans Outils professionnels › Message d’accueil ; `[LIEN DE LA CHAÎNE]` à remplacer.
- Courte : Bonjour, ici ORA. Votre message est bien reçu, nous vous répondons ici même. / En attendant, nos produits disponibles et nos astuces sont sur la chaîne WhatsApp ORA : [LIEN DE LA CHAÎNE]
- Avec la promesse de clarté : Bonjour, ici ORA. Votre message est bien reçu, nous vous répondons ici même. / En attendant, nos produits disponibles sont sur la chaîne WhatsApp ORA, avec pour chacun son état et son origine : original ou compatible. / [LIEN DE LA CHAÎNE]

## Tuto série « Zaza », épisode 2 — full ou pas full (proposé et lancé le 2026-12-02)

**2026-12-07 — texte final (ajustements du propriétaire : « complètement décodé » au lieu de « full » ; « il marche avec votre puce » jugé peu clair, réécrit) :** Un iPhone qui passe un appel n’est pas forcément complètement décodé. / Ouvrez Réglages, touchez Général, puis Informations. Descendez jusqu’à Verrouillage de l’opérateur. / Aucune restriction : là, il est complètement décodé. / Si c’est écrit autre chose, il est bloqué, ou semi-unlock : aujourd’hui, votre puce fonctionne dedans, mais après une mise à jour ou une réinitialisation, il peut se bloquer. / Avant de payer, regardez cette ligne. / Enregistrez cette vidéo, et envoyez-la à quelqu’un qui cherche un iPhone.
Commentaire : Réglages › Général › Informations › Verrouillage de l’opérateur. / « Aucune restriction » : il est complètement décodé. Autre chose : bloqué, ou semi-unlock. / Un appel qui passe ne prouve rien : regardez cette ligne avant de payer.
TikTok : Avant d’acheter un iPhone en Haïti : vérifiez qu’il est complètement décodé. #iphone #zaza #haiti
**À PUBLIER** : `ORA_EDUCATION_ZAZA-2-FULL_TUTO-VOIX_261207_v03.mp4` (30,6 s, hors dépôt ; v02 = vitesse naturelle ; v03 = retour sur la ligne à « Avant de payer, regardez cette ligne », idée du propriétaire) — prise « Enregistrement_standard_115 » (Adobe Podcast), laissée sans traitement à la demande du propriétaire (« la voix est correcte ») : +8 %, pauses resserrées, -10 LUFS ; scénario réécrit en temps voix ; sous-titres mot à mot. Sans voix : `ORA_EDUCATION_ZAZA-2-FULL_TUTO_261202_v04.mp4`.

~~2026-12-03 — texte en révision~~ : le propriétaire précise qu'un appel ne prouve pas qu'un iPhone est full (semi-unlock : appels possibles, mais réinitialisation et mise à jour risquées ; parfois un identifiant caché).
Proposition révisée (dépend des réponses du propriétaire) : Un iPhone qui passe un appel n’est pas forcément full. / Ouvrez Réglages, touchez Général, puis Informations. Descendez jusqu’à Verrouillage de l’opérateur. / Aucune restriction : il est full. / Si c’est écrit autre chose, il est bloqué, ou semi-unlock : il marche avec votre puce, mais une mise à jour ou une réinitialisation peut le bloquer. / Avant de payer, regardez cette ligne. / Enregistrez cette vidéo, et envoyez-la à quelqu’un qui cherche un iPhone.

Suite de la vidéo zaza (batterie, référence, IMEI ; 855 vues). **Attention : « 1/3 La batterie » n'annonçait pas une série ; c'était l'étiquette interne de la 1re des 3 vérifications de la même vidéo.** L'épisode 2 ne porte donc pas d'étiquette « 2/3 ».
**Libellés vérifiés** (captures iOS 27.0.1 de la copine, 2 déc.) : Réglages › Général › Informations › « Verrouillage de l'opérateur » → « Aucune restriction » (Apple écrit « Aucune restriction de SIM » : l'écran, non). Brouillon sans voix : `ORA_EDUCATION_ZAZA-2-FULL_TUTO_261202_v01.mp4` (`zaza-full.html`, 18 s) ; valeurs personnelles fictives ou floutées.
- TikTok : Avant d’acheter un iPhone en Haïti : vérifiez qu’il est full. #iphone #zaza #haiti
- Commentaire : Réglages › Général › Informations › Verrouillage de l’opérateur. / « Aucune restriction » : il est full. Sinon, il est bloqué sur un opérateur, et seul cet opérateur peut le débloquer. / Avant de payer : votre puce dedans, et un appel.
- Voix : Avant d’acheter un iPhone d’occasion, vérifiez qu’il est full. Ça prend dix secondes. / Ouvrez Réglages, touchez Général, puis Informations. / Descendez jusqu’à Verrouillage de l’opérateur. / Aucune restriction : il est full, votre puce Digicel ou Natcom va marcher. / Si c’est écrit autre chose, il est bloqué sur un opérateur. Et seul cet opérateur peut le débloquer. / Le plus simple : mettez votre puce dedans, et passez un appel avant de payer. / Enregistrez cette vidéo, et envoyez-la à quelqu’un qui cherche un iPhone.

## Tuto série « Zaza », épisode 3 — votre iPhone sait si une pièce a été changée (brouillon le 2026-12-04)

**À PUBLIER** : `ORA_EDUCATION_ZAZA-3-PIECES_TUTO-VOIX_261207_v02.mp4` (31,4 s, hors dépôt ; v02 = vitesse naturelle) — prise « Enregistrement_standard_110 » (Adobe Podcast), sans traitement ajouté, +8 %, -10 LUFS ; scénario en temps voix ; sous-titres. Sans voix : `ORA_EDUCATION_ZAZA-3-PIECES_TUTO_261204_v02.mp4` (`zaza-pieces.html`). Le propriétaire a gardé la phrase « Chez ORA, on vous le dit avant » : promesse validée. D'après Apple (support 102658) : rubrique « Historique des pièces et des réparations » (Réglages › Général › Informations), seulement après une réparation, iPhone 11 et plus récents sauf SE ; mentions « Pièce d'origine », « Pièce inconnue » (non authentifiée), « Finaliser la réparation », « Réutilisé(e) » (iPhone 15+, iOS 18). **À vérifier** sur un iPhone réparé : place de la rubrique, présentation des lignes. **À valider** : la phrase promesse sur ORA.
- TikTok : Votre iPhone sait si une pièce a été changée. Avant d’acheter, regardez. #iphone #zaza #haiti
- Commentaire : Réglages › Général › Informations › Historique des pièces et des réparations (iPhone 11 et plus récents, sauf SE). / Pièce d’origine : pièce Apple. Pièce inconnue : l’iPhone ne peut pas la vérifier. / Sans cette rubrique, rien ne prouve que tout est d’origine.
- Voix : Votre iPhone sait si une pièce a été changée. Et il le dit. / Ouvrez Réglages, touchez Général, puis Informations. / Si une pièce a été remplacée, vous verrez : Historique des pièces et des réparations. / Pièce d’origine : c’est une pièce Apple. / Pièce inconnue : l’iPhone ne peut pas la vérifier. / Attention : sans cette rubrique, rien ne prouve que tout est d’origine. Et ça marche à partir de l’iPhone 11. / Chez ORA, on vous le dit avant : pièce d’origine ou compatible. / Enregistrez cette vidéo, et envoyez-la à quelqu’un qui cherche un iPhone.

Historique : Épisode 3 — pièces d'origine : plus d'accès à la cliente (iPhone 13 Pro). Écrans reconstruits d'après la page Apple 102658 (« Historique des pièces et des réparations » : « Pièce d'origine Apple », « Pièce inconnue », « Finaliser la réparation » ; la rubrique n'apparaît qu'après un remplacement) ; vérification sur le prochain iPhone réparé à la boutique (capture, avec accord).

## Vidéo express — GPT-6.3 Astra gratuit sur Arena (2026-12-18)

Voix : La dernière intelligence artificielle d’OpenAI, GPT-6.3 Astra, est gratuite jusqu’à lundi. / Allez sur arena.ai. / En bas, choisissez gpt-6.3-astra-medium. / Posez votre question : un message pour vos clients, une lettre, un devoir. / C’est gratuit jusqu’au lundi 21 décembre à 13 h. N’y mettez rien de personnel. / Enregistrez cette vidéo, et envoyez-la à quelqu’un qui utilise l’IA.
TikTok (v02) : GPT-6.3 Astra d’OpenAI, gratuit jusqu’à lundi 21 déc., 13 h, sur arena.ai. Ce n’est pas l’application ChatGPT : rien de personnel dedans. #chatgpt #ia #iagratuite #haiti
Commentaire épinglé : Le chemin : arena.ai › en bas, « Model » › gpt-6.3-astra-medium. Après lundi 13 h, le mode « Battle » reste gratuit.
v03 : accroche « GPT-6.3 Astra gratuit. » ; la voix dit « ChatGPT 6.3 Astra » (approximation courante, pas refaite) : sous-titres fidèles à la voix, noms exacts dans les titres, avertissement « Ce n’est pas le site d’OpenAI ». v02 (Remotion, ora/remotion/src/ArenaGPT63.tsx) : accroche écran (pas « ChatGPT 6.3 » : ce nom n’existe pas et la vidéo dit plus loin que ce n’est pas l’application ChatGPT ; le mot « ChatGPT » reste dans la légende pour la recherche). Voix coupée avant « GPT-6.3 » (on gagne 2,9 s), sous-titres mot à mot, zooms, zones sûres TikTok, fin 24,4 s. Couverture : première image.

## Tuto « Batterie : 4 idées reçues, vrai ou faux » (idée du propriétaire, 2026-12-27)

Sources vérifiées : Apple (support 105105 « Charger et entretenir la batterie », 108055 « Limite de recharge et recharge optimisée », page « Maximiser l’autonomie et la durée de vie ») ; Samsung (« Protection de la batterie », 80 à 95 %). Faits : pas d’effet mémoire sur le lithium-ion (c’était le nickel) ; décharge complète nocive ; arrêt de charge à 100 % ; 100 % prolongé et chaleur usent ; > 35 °C ambiants = dégâts définitifs (Apple) ; retirer la coque si chauffe en charge ; chargeurs tiers OK s’ils respectent les normes ; 80 % après 500 cycles (iPhone ≤ 14), 1 000 cycles (iPhone ≥ 15). Nuance non utilisée : la limite à 80 % apporte peu dans les tests réels publiés (MacRumors, 2024–2026).
Voix (≈ 40 s) : Vider la batterie à zéro avant de recharger : faux. Ça, c’était pour les vieilles batteries. Aujourd’hui, le zéro l’abîme. Rechargez quand vous voulez. / Charger toute la nuit : pas grave. Le téléphone s’arrête tout seul à cent pour cent. Laissez juste la recharge optimisée activée. / La chaleur : vrai, c’est le vrai danger. Au-dessus de trente-cinq degrés, les dégâts sont définitifs. Pas de charge au soleil, ni sous l’oreiller, ni en jouant. / Un chargeur qui n’est pas d’origine abîme la batterie : faux, s’il respecte les normes. Un chargeur sans marque à petit prix, là, c’est risqué. / Enregistrez cette vidéo, et envoyez-la à quelqu’un qui charge son téléphone en jouant.
Écran : 1/4 Vider à 0 % → FAUX · 2/4 Charger toute la nuit → PAS GRAVE · 3/4 La chaleur → VRAI · 4/4 Chargeur pas d’origine → FAUX, s’il respecte les normes.
Plans à filmer (mains seules) : téléphone presque vide qu’on branche ; charge de nuit près d’un oreiller ; écran Réglages › Batterie › Recharge optimisée (iPhone) / Protection de la batterie (Samsung) ; charge au soleil quelques secondes, jeu pendant la charge ; coque retirée ; inscriptions de sécurité d’un chargeur.
En attente : marquages de sécurité des chargeurs ORA (sinon retirer le n° 4) ; langue (français ou créole écrit par le propriétaire) ; voix et plans.
TikTok : Batterie : vider à 0 %, charger la nuit, la chaleur, les chargeurs. Ce qui est vrai, ce qui est faux. #batterie #iphone #samsung #haiti
Commentaire : iPhone : Réglages › Batterie › Recharge optimisée. / Samsung : Paramètres › Batterie › Protection de la batterie. / Sources : Apple et Samsung.
