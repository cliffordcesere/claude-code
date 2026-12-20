# Planche 3 de Lucie : expressions (consigne pour l'IA d'image, 20.12.2026)

À envoyer avec les dernières planches en référence.

```
Using the attached reference images, draw the EXACT same character on a new character sheet: Lucie, a female anthropomorphic black cat with bright cyan eyes, wearing a plain black hoodie (no print, no logo, no text), a silver chain necklace, a plain black wristwatch, black cargo pants with side pockets and straps, and black high-top sneakers with a white sole and NO logo at all (no swoosh, no brand mark anywhere). Same face, same proportions, same outfit, same anime illustration style, same clean line art and flat shading as the references.

Layout: one square image, pure white background, 5 full-body poses, 3 on the top row and 2 on the bottom row. Every character is the same height, seen from the front, standing, entire body visible from the ear tips to the soles of the sneakers, feet on the ground with only a soft light-grey shadow under the sneakers. Leave wide empty white space between the characters: no body part, tail, shadow or prop may touch or overlap another character. No numbers, no text, no labels, no frame, no watermark.

In every pose: both cyan eyes clearly visible and open, mouth closed (except pose 2), tail visible.

1. Surprised: both paws pressed on her cheeks, ears straight up, eyes wide open, small closed mouth.
2. Laughing hard: leaning slightly forward, one paw on her belly, the other paw raised, eyes squinting with laughter but cyan still visible, mouth open.
3. Exasperated: one paw on her forehead ABOVE the eyes (eyes not covered), head tilted slightly down, eyes half-closed, unimpressed.
4. Eating popcorn: holding a plain striped popcorn bucket (red and white stripes, no text, no logo) against her chest with one arm, the other paw bringing popcorn to her mouth, eyes fixed forward as if watching a film.
5. Applauding: paws clapping together in front of her chest, satisfied smile with closed mouth, eyes half-closed with pleasure.
```

Si l'outil a un champ « à éviter » (negative prompt) :

```
logo, swoosh, brand, text, letters, numbers, watermark, frame, cropped feet, cropped ears, overlapping characters, different character, different outfit, closed eyes, covered eyes, colored background, gradient background
```

Pourquoi ces contraintes (traitement automatique par `work/avatar/poses2.py`) :
- fond blanc uni et personnages qui ne se touchent pas : le script sépare chaque pose tout seul ;
- yeux cyan visibles : ils servent de repère pour placer la bouche animée, le cou et la tête ;
- bouche fermée : la bouche est animée par-dessus (sauf le fou rire, qu'on ne fera pas parler) ;
- même taille, debout, en pied, de face : les changements de pose se font sur place, la tête au même endroit ;
- aucun logo : la charte l'interdit (les baskets seraient sinon repeintes en noir).
