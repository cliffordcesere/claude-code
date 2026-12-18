// ORA — « GPT-6.3 gratuit sur Arena » (2026-12-18). Format TikTok 1080×1920, 30 i/s.
// Zones sûres TikTok : rien d'important au-dessus de y=210 (onglets), sous y=1480 (pseudo, légende,
// musique), ni à droite de x=940 entre y=700 et 1700 (colonne j'aime / commentaires / favoris / partage).
// Temps en secondes, temps vidéo. La voix (déjà coupée) commence à 0,1 s.
import { loadFont } from '@remotion/fonts';
import { Video } from '@remotion/media';
import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

loadFont({ family: 'Jost', url: staticFile('Jost-Variable.ttf'), weight: '100 900' });

const NOIR = '#0B0B0B';
const BLANC = '#FAFAFA';
const GRIS = '#9A9A9A';
const CUIVRE = '#B87333';
const FOND_ARENA = '#252522';
const SRC_W = 1080;
const SRC_H = 2376;
const CARTE = { x: 70, y: 540, w: 840, h: 750 };
export const DUREE = 24.4;

type Cam = { t: number; cx: number; cy: number; s: number };
type Anneau = { cx: number; cy: number; w: number; h: number; t0: number; t1: number };
type Plan = {
  nom: string;
  de: number;
  a: number;
  src: number; // début dans l'enregistrement d'écran
  vitesse: number;
  cam: Cam[];
  anneaux?: Anneau[];
  voile?: boolean;
  etiquette: string;
  titre: string[];
  taille?: number;
  pastille?: string;
  sous?: string;
};

const PLANS: Plan[] = [
  {
    nom: 'Accroche', de: 0, a: 3.7, src: 42.5, vitesse: 1.7,
    cam: [{ t: 0, cx: 540, cy: 880, s: 0.8 }, { t: 3.7, cx: 540, cy: 1060, s: 0.66 }],
    etiquette: 'La dernière IA d’OpenAI', titre: ['GPT-6.3 Astra', 'gratuit.'], taille: 108,
  },
  {
    nom: 'arena.ai', de: 3.7, a: 5.7, src: 2.0, vitesse: 1,
    cam: [{ t: 0, cx: 575, cy: 300, s: 1.45 }, { t: 2, cx: 560, cy: 560, s: 0.95 }],
    anneaux: [{ cx: 575, cy: 190, w: 470, h: 96, t0: 0.15, t1: 2 }],
    etiquette: 'Étape 1 sur 3', titre: ['Allez sur', 'arena.ai'],
  },
  {
    nom: 'Bouton Model', de: 5.7, a: 7.4, src: 4.0, vitesse: 1,
    cam: [{ t: 0, cx: 640, cy: 1930, s: 0.9 }, { t: 1.7, cx: 600, cy: 1760, s: 0.8 }],
    anneaux: [{ cx: 921, cy: 2072, w: 210, h: 96, t0: 0.1, t1: 0.75 }],
    etiquette: 'Étape 2 sur 3', titre: ['En bas, choisissez :'], pastille: 'gpt-6.3-astra-medium',
  },
  {
    nom: 'Liste des modèles', de: 7.4, a: 10.07, src: 10.9, vitesse: 0.75,
    cam: [{ t: 0, cx: 540, cy: 1650, s: 0.85 }, { t: 2.67, cx: 600, cy: 1850, s: 0.95 }],
    anneaux: [
      { cx: 362, cy: 1548, w: 600, h: 104, t0: 0.05, t1: 0.9 },
      { cx: 770, cy: 2072, w: 480, h: 96, t0: 1.5, t1: 2.67 },
    ],
    etiquette: 'Étape 2 sur 3', titre: ['En bas, choisissez :'], pastille: 'gpt-6.3-astra-medium',
  },
  {
    nom: 'Question', de: 10.07, a: 14.3, src: 14.0, vitesse: 5.79,
    cam: [{ t: 0, cx: 540, cy: 1090, s: 0.86 }, { t: 4.23, cx: 540, cy: 1090, s: 0.9 }],
    etiquette: 'Étape 3 sur 3', titre: ['Posez votre', 'question.'], sous: 'Même en créole.',
  },
  {
    nom: 'Réponse', de: 14.3, a: 17.9, src: 45.5, vitesse: 0.917,
    cam: [{ t: 0, cx: 540, cy: 1040, s: 0.64 }, { t: 3.6, cx: 540, cy: 980, s: 0.74 }],
    etiquette: 'Gratuit', titre: ['Jusqu’à lundi', '21 déc., 13 h.'],
  },
  {
    nom: 'Attention', de: 17.9, a: 19.4, src: 48.6, vitesse: 0.1,
    cam: [{ t: 0, cx: 540, cy: 980, s: 0.74 }, { t: 1.5, cx: 540, cy: 960, s: 0.78 }],
    voile: true,
    etiquette: 'Attention', titre: ['Rien de', 'personnel.'], sous: 'Ce n’est pas le site d’OpenAI.',
  },
];

// Voix : [mot, début, fin?, accent?] en temps vidéo (temps de la voix − 2,9 s).
const D = 2.9;
const MOTS: [string, number, number?, boolean?][] = (
  [
    ['ChatGPT', 3.06, 3.55], ['6.3', 3.55, 4.27], ['Astra,', 4.33], ['est', 4.74], ['gratuite', 4.9, 5.26, true], ['jusqu’à', 5.44], ['lundi.', 5.75, 6.13],
    ['Allez', 6.69], ['sur', 6.95], ['arena.ai.', 7.21, 8.15, true],
    ['En', 8.72], ['bas,', 8.9], ['choisissez', 9.2, 9.85], ['ChatGPT', 10.01, 10.6], ['6.3', 10.6, 11.41], ['Astra', 11.6, 11.95, true], ['Medium.', 11.95, 12.39, true],
    ['Posez', 13.06], ['votre', 13.4], ['question :', 13.66, 14.13], ['un', 14.28], ['message', 14.4], ['pour', 14.8], ['vos', 15.0],
    ['clients,', 15.2, 15.8], ['une', 15.86], ['lettre,', 16.1, 16.4], ['un', 16.46], ['devoir.', 16.65, 17.09],
    ['C’est', 17.27], ['gratuit', 17.45, undefined, true], ['jusqu’au', 17.9], ['lundi', 18.26], ['21', 18.58], ['décembre', 18.85, 19.3],
    ['à', 19.61], ['13 h.', 19.75, 20.1],
    ['N’y', 20.86], ['mettez', 21.0], ['rien', 21.26], ['de', 21.5], ['personnel.', 21.74, 22.1, true],
    ['Enregistrez', 22.38, 23.3], ['cette', 23.38], ['vidéo,', 23.62, 24.07], ['et', 24.16], ['envoyez-la', 24.35, 25.3],
    ['à', 25.45], ['quelqu’un', 25.56], ['qui', 25.8], ['utilise', 25.9], ['l’IA.', 26.1, 26.6],
  ] as [string, number, number?, boolean?][]
).map(([m, t0, t1, acc]) => [m, t0 - D, t1 === undefined ? undefined : t1 - D, acc]);

const doux = Easing.bezier(0.45, 0, 0.2, 1);
const sortie = Easing.bezier(0.16, 1, 0.3, 1);
const borne = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const camera = (cam: Cam[], t: number) => {
  const ts = cam.map((c) => c.t);
  const k = (key: 'cx' | 'cy' | 's') => interpolate(t, ts, cam.map((c) => c[key]), { ...borne, easing: doux });
  return { cx: k('cx'), cy: k('cy'), s: k('s') };
};

const Ecran: React.FC<{ plan: Plan }> = ({ plan }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { cx, cy, s } = camera(plan.cam, t);
  const gauche = CARTE.w / 2 - cx * s;
  const haut = CARTE.h / 2 - cy * s;
  return (
    <div
      style={{
        position: 'absolute', left: CARTE.x, top: CARTE.y, width: CARTE.w, height: CARTE.h,
        borderRadius: 44, overflow: 'hidden', background: FOND_ARENA, border: '2px solid #2E2E2B',
        // Petit « coup de zoom » à chaque coupe : relance l'œil.
        scale: plan.de === 0 ? 1 : interpolate(frame, [0, 7], [1.045, 1], { ...borne, easing: sortie }),
      }}
    >
      <Video
        src={staticFile('ecran.mp4')}
        trimBefore={Math.round(plan.src * fps)}
        playbackRate={plan.vitesse}
        muted
        style={{ position: 'absolute', left: gauche, top: haut, width: SRC_W * s, height: SRC_H * s }}
      />
      {(plan.anneaux ?? []).map((a, i) => {
        const vis = interpolate(t, [a.t0, a.t0 + 0.15, a.t1 - 0.1, a.t1], [0, 1, 1, 0], borne);
        const pouls = 1 + 0.04 * Math.sin(((t - a.t0) / 0.6) * Math.PI * 2);
        return (
          <div
            key={i}
            style={{
              position: 'absolute', left: gauche + (a.cx - a.w / 2) * s, top: haut + (a.cy - a.h / 2) * s,
              width: a.w * s, height: a.h * s, border: `6px solid ${CUIVRE}`, borderRadius: 26,
              opacity: vis, scale: pouls, boxShadow: '0 0 0 9999px rgba(0,0,0,0.28)',
            }}
          />
        );
      })}
      {plan.voile ? (
        <AbsoluteFill style={{ background: NOIR, opacity: interpolate(t, [0, 0.25], [0, 0.6], borne) }} />
      ) : null}
    </div>
  );
};

const Titre: React.FC<{ plan: Plan }> = ({ plan }) => {
  const frame = useCurrentFrame();
  const entree = plan.de === 0 ? 1 : interpolate(frame, [0, 8], [0, 1], { ...borne, easing: sortie });
  const taille = plan.taille ?? 84;
  return (
    <div style={{ position: 'absolute', left: 70, right: 70, top: 210, color: BLANC }}>
      <div style={{ fontSize: 30, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B9B9B9', marginBottom: 14, opacity: entree }}>
        {plan.etiquette}
      </div>
      <div
        style={{
          fontSize: taille, fontWeight: 700, lineHeight: 1.02, opacity: entree,
          translate: `0px ${interpolate(entree, [0, 1], [26, 0])}px`,
          scale: plan.de === 0 ? interpolate(frame, [0, 10], [1.06, 1], { ...borne, easing: sortie }) : 1,
          transformOrigin: 'left top',
        }}
      >
        {plan.titre.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
      {plan.pastille ? (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, marginTop: 18, padding: '10px 26px', borderRadius: 40, border: '2px solid #3A3A3A', background: '#181818', fontSize: 44, fontWeight: 500, opacity: entree }}>
          <span style={{ width: 14, height: 14, borderRadius: 7, background: CUIVRE }} />
          {plan.pastille}
        </div>
      ) : null}
      {plan.sous ? (
        <div style={{ fontSize: 44, fontWeight: 300, color: GRIS, marginTop: 14, opacity: entree }}>{plan.sous}</div>
      ) : null}
    </div>
  );
};

const SousTitres: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const i = MOTS.findIndex(([, t0], k) => {
    const suiv = MOTS[k + 1]?.[1] ?? DUREE;
    const t1 = MOTS[k][2] ?? Math.min(suiv, t0 + 0.9);
    return t >= t0 && t < t1;
  });
  if (i < 0) return null;
  const [mot, t0, , acc] = MOTS[i];
  const taille = Math.min(96, 800 / (mot.length * 0.56));
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 1325, textAlign: 'center' }}>
      <span
        style={{
          display: 'inline-block', padding: '2px 28px 12px', borderRadius: 24, background: 'rgba(8,8,8,0.82)',
          font: `800 ${taille}px/1.1 Jost`, color: acc ? CUIVRE : BLANC,
          scale: interpolate(t - t0, [0, 0.12], [1.18, 1], { ...borne, easing: sortie }),
        }}
      >
        {mot}
      </span>
    </div>
  );
};

const Icone: React.FC<{ type: 'favori' | 'partage' }> = ({ type }) => (
  <svg width={70} height={70} viewBox="0 0 24 24" fill="none" stroke={BLANC} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round">
    {type === 'favori' ? <path d="M6 3h12v18l-6-4.5L6 21z" /> : <path d="M13 4l8 7-8 7v-4C8 14 5 16 3 20c0-6 3-11 10-12z" />}
  </svg>
);

const Fin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ligne = (t0: number) => ({
    opacity: interpolate(t, [t0, t0 + 0.25], [0, 1], borne),
    translate: `${interpolate(t, [t0, t0 + 0.3], [-40, 0], { ...borne, easing: sortie })}px 0px`,
  });
  // Flèche qui pousse vers la colonne de boutons TikTok (à droite).
  const fleche = (t0: number) => ({
    opacity: interpolate(t, [t0 + 0.2, t0 + 0.4], [0, 1], borne),
    translate: `${12 * Math.sin((t - t0) * Math.PI * 2.2)}px 0px`,
  });
  return (
    <AbsoluteFill style={{ background: NOIR, color: BLANC, fontFamily: 'Jost', opacity: interpolate(frame, [0, 6], [0, 1], borne) }}>
      <Img src={staticFile('logo.png')} style={{ position: 'absolute', left: 540 - 130, top: 250, width: 260 }} />
      {([['favori', 'Enregistrez', 0.1], ['partage', 'Envoyez-la', 2.05]] as const).map(([ic, txt, t0], k) => (
        <div key={txt} style={{ position: 'absolute', left: 120, top: 740 + k * 150, display: 'flex', alignItems: 'center', gap: 30, fontSize: 64, fontWeight: 600, ...ligne(t0) }}>
          <Icone type={ic} />
          {txt}
          <span style={{ color: CUIVRE, fontSize: 64, ...fleche(t0) }}>→</span>
        </div>
      ))}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1090, textAlign: 'center', fontSize: 44, fontWeight: 500 }}>WhatsApp +509 4630 2424</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1160, textAlign: 'center', fontSize: 32, fontWeight: 300, color: GRIS }}>Gérald Bataille</div>
    </AbsoluteFill>
  );
};

export const ArenaGPT63: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: NOIR, fontFamily: 'Jost' }}>
      {PLANS.map((p) => (
        <Sequence key={p.nom} name={p.nom} from={Math.round(p.de * fps)} durationInFrames={Math.round((p.a - p.de) * fps)}>
          <Ecran plan={p} />
          <Titre plan={p} />
        </Sequence>
      ))}
      <Sequence name="Fin" from={Math.round(19.4 * fps)}>
        <Fin />
      </Sequence>
      <SousTitres />
    </AbsoluteFill>
  );
};
