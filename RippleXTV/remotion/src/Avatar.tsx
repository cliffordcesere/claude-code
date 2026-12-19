import {AbsoluteFill, Audio, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import visemes from './donnees/visemes-black-doves.json';

// Prototype (19.12.2026) : l'avatar RippleXTV, une silhouette encapuchonnée de style manga qui parle avec la voix off.
// Le visage reste dans l'ombre de la capuche (anonymat) : on ne voit que deux reflets cyan et le bas du visage, qui parle.
// La bouche suit les caractères alignés par ElevenLabs (scripts/visemes.py) ; corps, bras et tête suivent un petit scénario.

const C = {abyss: '#08090C', blanc: '#F0F2F5', cyan: '#00D2FF', cape: '#171A21', capeClair: '#232733', trait: '#000000'};

type Cle = {t: number; f: string};
// Largeur et ouverture de la bouche pour chaque forme (en unités du dessin).
const FORMES: Record<string, {w: number; h: number}> = {
  R: {w: 22, h: 1}, A: {w: 30, h: 24}, O: {w: 17, h: 19}, E: {w: 34, h: 11}, M: {w: 24, h: 0}, F: {w: 27, h: 5}, C: {w: 26, h: 9},
};

const bouche = (t: number) => {
  const cles = visemes as Cle[];
  let i = cles.findIndex((c) => c.t > t) - 1;
  if (i < -1) i = cles.length - 1;
  if (i < 0) return FORMES.R;
  const a = FORMES[cles[i].f];
  const suivante = cles[i + 1];
  if (!suivante) return a;
  // Transition douce de 50 ms vers la forme suivante.
  const k = interpolate(t, [suivante.t - 0.05, suivante.t], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const b = FORMES[suivante.f];
  return {w: a.w + (b.w - a.w) * k, h: a.h + (b.h - a.h) * k};
};

// Scénario : (temps en secondes) → position, gestes, réactions.
const lisse = (t: number, pts: [number, number][]) =>
  interpolate(t, pts.map((p) => p[0]), pts.map((p) => p[1]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => x * x * (3 - 2 * x)});

export const AvatarEssai: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;

  // Entrée en trombe depuis la droite (lignes de vitesse), arrêt au centre, puis déplacement vers la gauche sur « Londres ».
  const arrivee = spring({frame: f - 2, fps, config: {damping: 14, mass: 0.6}});
  const x = interpolate(arrivee, [0, 1], [1400, 560]) + lisse(t, [[4.2, 0], [4.9, -190], [8.6, -190], [9.3, -90]]);
  const ecrase = 1 - 0.08 * Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - 0.45) / 0.25)) * Math.PI));
  const parle = t > 0.1 && t < 9.2;
  const balance = parle ? Math.sin(t * Math.PI * 2 * 1.4) * 5 : Math.sin(t * Math.PI * 2 * 0.5) * 3;
  // Réaction sur « détestent » (2,2 s) : il se penche, pointe du doigt, traits d'exclamation.
  const penche = lisse(t, [[2.0, 0], [2.3, 7], [3.2, 7], [3.6, 0], [7.1, 0], [7.4, -9], [8.4, -9], [8.8, 0]]);
  const brasLeve = lisse(t, [[1.9, 0], [2.25, 1], [3.3, 1], [3.7, 0], [4.4, 0], [4.8, 0.7], [5.9, 0.7], [6.3, 0]]);
  const epaules = lisse(t, [[3.6, 0], [3.8, 1], [4.1, 0]]) * 14;   // haussement d'épaules dans le silence
  const exclam = t > 2.2 && t < 2.9 ? interpolate(t, [2.2, 2.35, 2.75, 2.9], [0, 1, 1, 0]) : 0;
  // Clignement : les reflets des yeux se ferment brièvement.
  const cligne = [1.2, 3.9, 6.0, 8.9].some((b) => t > b && t < b + 0.12) ? 0.1 : 1;
  const plisse = lisse(t, [[7.2, 1], [7.4, 0.55], [8.5, 0.55], [8.7, 1]]);   // regard ironique sur « parfaite »
  const b = bouche(t);

  return (
    <AbsoluteFill style={{backgroundColor: C.abyss}}>
      <Audio src={staticFile('videos/2026-12-15_black-doves/voix-v1.mp3')} endAt={Math.round(9.6 * fps)} />
      {/* L'extrait, en bande, comme dans les vidéos Black Doves */}
      <AbsoluteFill style={{top: 240, height: 860, overflow: 'hidden'}}>
        {/* Bande vidéo du montage Black Doves v05 (même voix), découpée par ffmpeg : on voit l'avatar dans son vrai contexte */}
        <OffthreadVideo src={staticFile('videos/2026-12-19_avatar/bande-black-doves.mp4')} muted style={{width: 1080, height: 860}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #08090C 0, #08090C 240px, rgba(8,9,12,0) 290px, rgba(8,9,12,0) 860px, rgba(8,9,12,.9) 1060px, #08090C 1100px)'}} />
      {/* Lignes de vitesse (manga) pendant l'entrée */}
      {t < 0.7 ? (
        <svg width={1080} height={1920} style={{position: 'absolute', opacity: interpolate(t, [0, 0.4, 0.7], [1, 1, 0])}}>
          {Array.from({length: 26}, (_, i) => {
            const y = 900 + ((i * 137) % 700);
            const l = 180 + ((i * 89) % 320);
            const x0 = x + 160 + ((i * 53) % 200);
            return <line key={i} x1={x0} y1={y} x2={x0 + l} y2={y} stroke={C.blanc} strokeWidth={i % 3 === 0 ? 5 : 2} opacity={0.55} />;
          })}
        </svg>
      ) : null}
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="peau" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a2418" />
            <stop offset="0.45" stopColor="#7a4a33" />
            <stop offset="1" stopColor="#9c6448" />
          </linearGradient>
          <radialGradient id="ombreSol" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#000" stopOpacity="0.7" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx={x} cy={1592} rx={300} ry={38} fill="url(#ombreSol)" />
        <g transform={`translate(${x} ${1580 + balance}) scale(${1.18 / Math.sqrt(ecrase)} ${1.18 * ecrase}) rotate(${penche * 0.4})`}>
          {/* Cape */}
          <path d="M -150 -470 Q -200 -260 -250 0 L 250 0 Q 200 -260 150 -470 Q 0 -520 -150 -470 Z" fill={C.cape} stroke={C.trait} strokeWidth={9} strokeLinejoin="round" />
          <path d="M -60 -440 Q -90 -220 -120 -10 M 60 -440 Q 95 -220 130 -10 M 0 -450 L 0 -20" stroke={C.capeClair} strokeWidth={6} fill="none" />
          {/* Le X de la marque, depuis le fichier officiel */}
          <image href={staticFile('assets/logos/RXTV_monogramme_blanc_v01.svg')} x={-30} y={-250} width={60} height={60} />
          {/* Bras gauche (le long du corps) */}
          <path d="M -150 -440 Q -215 -300 -200 -150 L -150 -150 Q -150 -300 -110 -430 Z" fill={C.capeClair} stroke={C.trait} strokeWidth={8} strokeLinejoin="round" />
          <ellipse cx={-176} cy={-140} rx={24} ry={20} fill="#9c6448" stroke={C.trait} strokeWidth={6} />
          {/* Bras droit : se lève pour pointer */}
          <g transform={`translate(${150} ${-440 + epaules * 0.3}) rotate(${-brasLeve * 115})`}>
            <path d="M 0 0 Q 60 120 45 290 L -5 290 Q 0 140 -40 10 Z" fill={C.capeClair} stroke={C.trait} strokeWidth={8} strokeLinejoin="round" />
            <g transform="translate(20 305)">
              <ellipse cx={0} cy={0} rx={24} ry={21} fill="#9c6448" stroke={C.trait} strokeWidth={6} />
              <path d="M -4 12 L -6 52" stroke={C.trait} strokeWidth={14} strokeLinecap="round" opacity={brasLeve > 0.5 ? 1 : 0} />
              <path d="M -4 12 L -6 52" stroke="#9c6448" strokeWidth={8} strokeLinecap="round" opacity={brasLeve > 0.5 ? 1 : 0} />
            </g>
          </g>
          {/* Tête : capuche pointue, visage dans l'ombre */}
          <g transform={`translate(0 ${-500 - epaules}) rotate(${penche})`}>
            <path d="M -165 40 Q -185 -160 10 -265 Q 175 -170 160 40 Q 125 135 0 150 Q -125 135 -165 40 Z" fill={C.capeClair} stroke={C.trait} strokeWidth={9} strokeLinejoin="round" />
            {/* Reflet cyan sur le bord de la capuche (lumière de l'écran) */}
            <path d="M 150 -40 Q 160 30 130 90" stroke={C.cyan} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
            <path d="M -110 15 Q -105 -125 2 -150 Q 108 -125 112 15 Q 95 118 0 132 Q -95 118 -110 15 Z" fill="#050608" />
            {/* Bas du visage, éclairé */}
            <path d="M -72 42 Q 0 28 72 42 Q 62 112 0 126 Q -62 112 -72 42 Z" fill="url(#peau)" />
            {/* Yeux : deux reflets cyan dans l'ombre (clignent, se plissent) */}
            <g transform={`translate(0 -18) scale(1 ${cligne * plisse})`}>
              <path d="M -62 0 L -22 -9 L -18 4 Q -40 9 -62 0 Z" fill={C.cyan} />
              <path d="M 62 0 L 22 -9 L 18 4 Q 40 9 62 0 Z" fill={C.cyan} />
            </g>
            {/* Bouche, synchronisée sur la voix */}
            <g transform="translate(0 86)">
              {b.h < 2 ? (
                <path d={`M ${-b.w / 2} 0 Q 0 ${b.w > 23 ? 2 : 3} ${b.w / 2} 0`} stroke="#1a0b08" strokeWidth={4} fill="none" strokeLinecap="round" />
              ) : (
                <>
                  <ellipse cx={0} cy={b.h / 2 - 2} rx={b.w / 2} ry={b.h / 2} fill="#2a0c0a" stroke="#1a0b08" strokeWidth={3} />
                  {b.h > 7 ? <rect x={-b.w / 2 + 5} y={-1} width={b.w - 10} height={4} rx={2} fill="#e9e4de" /> : null}
                </>
              )}
            </g>
          </g>
        </g>
        {/* Traits d'exclamation (manga) au-dessus de la tête */}
        <g opacity={exclam} transform={`translate(${x + 140} ${820})`}>
          <path d="M 0 0 L 30 -50 M 40 10 L 85 -25 M 55 45 L 105 30" stroke={C.blanc} strokeWidth={8} strokeLinecap="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
