import {AbsoluteFill, Audio, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import visemes from './donnees/visemes-black-doves.json';

// Avatar RippleXTV — prototype v02 (19.12.2026), retour du propriétaire : « plus anime, plus expressif, moins grand ».
// Silhouette encapuchonnée style anime : cape effilée aux bords déchirés qui flottent, écharpe cyan, capuche pointue rabattue,
// visage dans l'ombre (anonymat) : yeux cyan qui changent d'expression, bas du visage éclairé qui parle (visèmes ElevenLabs).
// Taille : environ 500 px de haut, entre la bande vidéo et la zone basse de TikTok (pieds à y = 1440).

const C = {abyss: '#08090C', blanc: '#F0F2F5', cyan: '#00D2FF', cape: '#1A1D25', capeOmbre: '#0F1116', capeLumiere: '#2A2F3B', trait: '#000000', peau: '#8f5b41', peauOmbre: '#4a2e20'};

type Cle = {t: number; f: string};
const FORMES: Record<string, {w: number; h: number}> = {
  R: {w: 20, h: 0}, A: {w: 30, h: 22}, O: {w: 16, h: 18}, E: {w: 32, h: 10}, M: {w: 22, h: 0}, F: {w: 26, h: 5}, C: {w: 24, h: 8},
};
const bouche = (t: number) => {
  const cles = visemes as Cle[];
  let i = cles.findIndex((c) => c.t > t) - 1;
  if (i < -1) i = cles.length - 1;
  if (i < 0) return FORMES.R;
  const a = FORMES[cles[i].f];
  const n = cles[i + 1];
  if (!n) return a;
  const k = interpolate(t, [n.t - 0.05, n.t], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const b = FORMES[n.f];
  return {w: a.w + (b.w - a.w) * k, h: a.h + (b.h - a.h) * k};
};
const doux = (x: number) => x * x * (3 - 2 * x);
const lisse = (t: number, pts: [number, number][]) =>
  interpolate(t, pts.map((p) => p[0]), pts.map((p) => p[1]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: doux});
const entre = (t: number, a: number, b: number, fondu = 0.12) =>
  interpolate(t, [a, a + fondu, b - fondu, b], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// Expressions : neutre, fier (sourire en coin, yeux en arc), gêné (goutte de sueur), malicieux (paupières mi-closes, éclat).
type Expr = 'neutre' | 'fier' | 'gene' | 'malin' | 'surpris';
const expression = (t: number): Expr => {
  if (t < 0.5) return 'surpris';
  if (t >= 2.2 && t < 3.5) return 'fier';
  if (t >= 3.55 && t < 4.3) return 'gene';
  if (t >= 7.15 && t < 8.7) return 'malin';
  if (t >= 8.9) return 'fier';
  return 'neutre';
};

const Yeux: React.FC<{e: Expr; cligne: boolean}> = ({e, cligne}) => {
  if (cligne) return <path d="M -50 0 L -20 0 M 20 0 L 50 0" stroke={C.cyan} strokeWidth={5} strokeLinecap="round" />;
  if (e === 'fier' || e === 'gene')   // yeux en arc, « ^ ^ »
    return <path d="M -52 4 Q -36 -14 -20 4 M 20 4 Q 36 -14 52 4" stroke={C.cyan} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (e === 'malin')   // paupières mi-closes, regard en biais
    return (
      <g>
        <path d="M -54 -2 L -18 -6 L -20 5 Q -38 8 -54 -2 Z" fill={C.cyan} />
        <path d="M 54 -8 L 18 -4 L 20 6 Q 38 8 54 -8 Z" fill={C.cyan} />
      </g>
    );
  if (e === 'surpris')
    return (
      <g>
        <ellipse cx={-36} cy={-2} rx={15} ry={17} fill={C.cyan} />
        <ellipse cx={36} cy={-2} rx={15} ry={17} fill={C.cyan} />
        <circle cx={-31} cy={-7} r={5} fill={C.blanc} />
        <circle cx={41} cy={-7} r={5} fill={C.blanc} />
      </g>
    );
  return (   // neutre : amandes effilées
    <g>
      <path d="M -56 2 L -18 -12 L -16 4 Q -36 12 -56 2 Z" fill={C.cyan} />
      <path d="M 56 2 L 18 -12 L 16 4 Q 36 12 56 2 Z" fill={C.cyan} />
      <circle cx={-27} cy={-4} r={3} fill={C.blanc} />
      <circle cx={27} cy={-4} r={3} fill={C.blanc} />
    </g>
  );
};

const Bouche: React.FC<{w: number; h: number; e: Expr}> = ({w, h, e}) => {
  const coin = e === 'fier' || e === 'malin' ? 7 : e === 'gene' ? -3 : 0;   // coin droit relevé : sourire en coin
  const large = w + (e === 'fier' ? 8 : 0);
  if (h < 2)
    return (
      <g>
        <path d={`M ${-large / 2} 0 Q 0 ${coin > 0 ? 4 : 2} ${large / 2} ${-coin}`} stroke="#1a0b08" strokeWidth={4} fill="none" strokeLinecap="round" />
        {e === 'fier' ? <path d={`M ${large / 2 - 9} ${-coin + 2} l 3 7 l 3 -6 Z`} fill={C.blanc} /> : null}
      </g>
    );
  // Bouche ouverte d'anime : trapèze arrondi sombre, langue, dents du haut.
  return (
    <g>
      <path d={`M ${-large / 2} 0 L ${large / 2} ${-coin * 0.6} Q ${large / 2 - 3} ${h} 0 ${h + 2} Q ${-large / 2 + 3} ${h} ${-large / 2} 0 Z`} fill="#2a0c0a" stroke="#1a0b08" strokeWidth={3} strokeLinejoin="round" />
      {h > 9 ? <ellipse cx={2} cy={h - 2} rx={large / 4} ry={h / 5} fill="#a3433d" /> : null}
      {h > 6 ? <path d={`M ${-large / 2 + 5} 1 L ${large / 2 - 5} ${1 - coin * 0.6}`} stroke="#ece6df" strokeWidth={4} strokeLinecap="round" /> : null}
    </g>
  );
};

export const AvatarEssai: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;

  const arrivee = spring({frame: f - 2, fps, config: {damping: 13, mass: 0.55}});
  const x = interpolate(arrivee, [0, 1], [1300, 740]) + lisse(t, [[4.25, 0], [4.85, -390], [8.75, -390], [9.4, -160]]);
  const pas = t > 4.25 && t < 4.85;   // petit saut pendant le déplacement
  const saut = pas ? -Math.sin(((t - 4.25) / 0.6) * Math.PI) * 40 : 0;
  const atterrit = (a: number) => Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - a) / 0.22)) * Math.PI));
  const ecrase = 1 - 0.1 * atterrit(0.42) - 0.07 * atterrit(4.85);
  const parle = t > 0.1 && t < 9.3;
  const balance = parle ? Math.sin(t * Math.PI * 2 * 1.5) * 4 : Math.sin(t * Math.PI * 2 * 0.5) * 3;
  const penche = lisse(t, [[2.0, 0], [2.3, 8], [3.3, 8], [3.6, 0], [7.1, 0], [7.4, -10], [8.5, -10], [8.8, 0], [9.0, 0], [9.2, 6], [9.5, 0]]);
  const tete = penche * 1.3 + Math.sin((t - 0.12) * Math.PI * 2 * 1.5) * (parle ? 2 : 0);   // la tête suit avec un léger retard
  const brasDroit = lisse(t, [[1.9, 0], [2.25, 1], [3.35, 1], [3.7, 0]]);
  const brasGauche = lisse(t, [[4.6, 0], [4.95, 1], [5.95, 1], [6.3, 0]]);
  const epaules = lisse(t, [[3.6, 0], [3.78, 1], [4.15, 0]]) * 16;
  const e = expression(t);
  const cligne = [1.3, 5.2, 6.6].some((c) => t > c && t < c + 0.1);
  const b = bouche(t);
  const vent = (k: number) => Math.sin(t * Math.PI * 2 * 1.1 + k) * 9;   // les bords de la cape flottent

  // Bas de cape déchiré, qui ondule.
  const bas = [-190, -140, -95, -45, 0, 45, 95, 140, 190]
    .map((px, i) => `L ${px + vent(i) * 0.6} ${i % 2 ? -26 + vent(i + 2) : 4 + vent(i) * 0.4}`)
    .join(' ');

  return (
    <AbsoluteFill style={{backgroundColor: C.abyss}}>
      <Audio src={staticFile('videos/2026-12-15_black-doves/voix-v1.mp3')} endAt={Math.round(9.6 * fps)} />
      <AbsoluteFill style={{top: 240, height: 860, overflow: 'hidden'}}>
        {/* Bande vidéo du montage Black Doves v05 (même voix) : on voit l'avatar dans son vrai contexte */}
        <OffthreadVideo src={staticFile('videos/2026-12-19_avatar/bande-black-doves.mp4')} muted style={{width: 1080, height: 860}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #08090C 0, #08090C 240px, rgba(8,9,12,0) 290px, rgba(8,9,12,0) 900px, rgba(8,9,12,.9) 1060px, #08090C 1100px)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="peau" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.peauOmbre} />
            <stop offset="0.5" stopColor={C.peau} />
            <stop offset="1" stopColor="#a8694b" />
          </linearGradient>
          <radialGradient id="sol" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#000" stopOpacity="0.75" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Lignes de vitesse à l'entrée */}
        {t < 0.7
          ? Array.from({length: 22}, (_, i) => {
              const y = 1010 + ((i * 131) % 420);
              const l = 140 + ((i * 89) % 260);
              const x0 = x + 120 + ((i * 53) % 160);
              return <line key={i} x1={x0} y1={y} x2={x0 + l} y2={y} stroke={C.blanc} strokeWidth={i % 3 === 0 ? 4 : 2} opacity={interpolate(t, [0, 0.4, 0.7], [0.6, 0.6, 0])} />;
            })
          : null}
        {/* Onde d'impact à l'atterrissage */}
        {t > 0.4 && t < 0.8 ? (
          <ellipse cx={x} cy={1442} rx={interpolate(t, [0.4, 0.8], [60, 240])} ry={interpolate(t, [0.4, 0.8], [8, 26])} fill="none" stroke={C.blanc} strokeWidth={3} opacity={interpolate(t, [0.4, 0.8], [0.7, 0])} />
        ) : null}
        <ellipse cx={x} cy={1446} rx={170} ry={22} fill="url(#sol)" />
        <g transform={`translate(${x} ${1440 + balance + saut}) scale(${0.72 / Math.sqrt(ecrase)} ${0.72 * ecrase}) rotate(${penche * 0.35})`}>
          {/* Cape : silhouette effilée, ombre portée à droite, liseré cyan à gauche (lumière de l'écran) */}
          <path d={`M -95 -430 Q -150 -250 -190 0 ${bas} Q 150 -250 95 -430 Q 0 -462 -95 -430 Z`} fill={C.cape} stroke={C.trait} strokeWidth={9} strokeLinejoin="round" />
          <path d={`M 20 -440 Q 120 -250 170 -10 L 120 -20 Q 70 -240 0 -430 Z`} fill={C.capeOmbre} />
          <path d="M -98 -420 Q -150 -245 -186 -10" stroke={C.cyan} strokeWidth={4} fill="none" opacity={0.65} />
          <path d="M -40 -400 Q -70 -200 -95 -30 M 45 -400 Q 75 -210 100 -30" stroke={C.capeLumiere} strokeWidth={5} fill="none" />
          <image href={staticFile('assets/logos/RXTV_monogramme_blanc_v01.svg')} x={-26} y={-300} width={52} height={52} />
          {/* Bras gauche : désigne l'écran sur « Londres » */}
          <g transform={`translate(-95 ${-420 + epaules * 0.3}) rotate(${brasGauche * 128})`}>
            <path d="M 0 0 Q -55 110 -42 250 L 2 250 Q 0 120 34 12 Z" fill={C.capeLumiere} stroke={C.trait} strokeWidth={8} strokeLinejoin="round" />
            <g transform="translate(-20 262)">
              <path d="M -16 -8 Q -20 14 -4 18 Q 14 18 16 0 L 10 -10 Z" fill={C.peau} stroke={C.trait} strokeWidth={5} strokeLinejoin="round" />
              <path d="M -8 14 L -14 56" stroke={C.trait} strokeWidth={13} strokeLinecap="round" opacity={brasGauche > 0.5 ? 1 : 0} />
              <path d="M -8 14 L -14 56" stroke={C.peau} strokeWidth={7} strokeLinecap="round" opacity={brasGauche > 0.5 ? 1 : 0} />
            </g>
          </g>
          {/* Bras droit : pointe du doigt sur « détestent » */}
          <g transform={`translate(95 ${-420 + epaules * 0.3}) rotate(${-brasDroit * 120})`}>
            <path d="M 0 0 Q 55 110 42 250 L -2 250 Q 0 120 -34 12 Z" fill={C.capeLumiere} stroke={C.trait} strokeWidth={8} strokeLinejoin="round" />
            <g transform="translate(20 262)">
              <path d="M 16 -8 Q 20 14 4 18 Q -14 18 -16 0 L -10 -10 Z" fill={C.peau} stroke={C.trait} strokeWidth={5} strokeLinejoin="round" />
              <path d="M 8 14 L 14 56" stroke={C.trait} strokeWidth={13} strokeLinecap="round" opacity={brasDroit > 0.5 ? 1 : 0} />
              <path d="M 8 14 L 14 56" stroke={C.peau} strokeWidth={7} strokeLinecap="round" opacity={brasDroit > 0.5 ? 1 : 0} />
            </g>
          </g>
          {/* Écharpe cyan dont le pan flotte au vent */}
          <path d={`M -80 -440 Q 0 -410 80 -440 L 86 -412 Q 0 -384 -86 -412 Z`} fill={C.cyan} stroke={C.trait} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M 60 -420 Q ${120 + vent(1)} ${-400 + vent(3)} ${175 + vent(2) * 2} ${-380 + vent(4) * 1.5} L ${168 + vent(2) * 2} ${-358 + vent(4) * 1.5} Q ${110 + vent(1)} ${-378 + vent(3)} 52 -398 Z`} fill={C.cyan} stroke={C.trait} strokeWidth={5} strokeLinejoin="round" />
          {/* Tête */}
          <g transform={`translate(0 ${-462 - epaules}) rotate(${tete})`}>
            {/* Capuche pointue, pointe rabattue en arrière */}
            <path d="M -122 40 Q -140 -110 -30 -190 Q 60 -250 150 -262 Q 100 -215 118 -150 Q 140 -60 122 40 Q 95 128 0 140 Q -95 128 -122 40 Z" fill={C.cape} stroke={C.trait} strokeWidth={9} strokeLinejoin="round" />
            <path d="M 20 -195 Q 95 -225 150 -262 Q 110 -205 116 -150 Q 70 -175 20 -195 Z" fill={C.capeOmbre} />
            <path d="M -116 20 Q -128 -90 -40 -170" stroke={C.cyan} strokeWidth={4} fill="none" opacity={0.7} />
            {/* Ouverture : le visage dans l'ombre */}
            <path d="M -86 18 Q -84 -100 0 -118 Q 84 -100 88 18 Q 74 104 0 120 Q -74 104 -86 18 Z" fill="#040506" />
            {/* Bas du visage éclairé, menton pointu */}
            <path d="M -60 38 Q 0 24 60 38 Q 46 98 0 118 Q -46 98 -60 38 Z" fill="url(#peau)" />
            <g transform="translate(0 -20)">
              <Yeux e={e} cligne={cligne} />
            </g>
            <g transform="translate(0 80)">
              <Bouche w={b.w} h={b.h} e={e} />
            </g>
          </g>
        </g>
        {/* Effets manga autour de la tête (suivent le personnage) */}
        <g transform={`translate(${x} ${1440 + saut - 0.72 * 560})`}>
          {/* Traits d'exclamation : il pointe */}
          <g opacity={entre(t, 2.2, 2.9)} transform="translate(70 -110)">
            <path d="M 0 0 L 22 -40 M 34 8 L 70 -20 M 46 40 L 88 28" stroke={C.blanc} strokeWidth={7} strokeLinecap="round" />
          </g>
          {/* Goutte de sueur : haussement d'épaules gêné */}
          <g opacity={entre(t, 3.6, 4.3)} transform={`translate(-95 ${-60 + (t - 3.6) * 30})`}>
            <path d="M 0 -24 Q 16 0 12 12 Q 0 24 -12 12 Q -16 0 0 -24 Z" fill="#cfeef8" stroke={C.trait} strokeWidth={4} />
          </g>
          {/* Éclat : regard malicieux sur « parfaite » */}
          <g opacity={entre(t, 7.25, 7.75, 0.1)} transform={`translate(42 -32) scale(${interpolate(t, [7.25, 7.5, 7.75], [0.3, 1.2, 0.3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`}>
            <path d="M 0 -22 L 5 -5 L 22 0 L 5 5 L 0 22 L -5 5 L -22 0 L -5 -5 Z" fill={C.blanc} />
          </g>
          {/* Arrivée : petit « ! » de surprise */}
          <g opacity={entre(t, 0.05, 0.6, 0.08)} transform="translate(-20 -150)">
            <path d="M 0 -30 L 0 10" stroke={C.blanc} strokeWidth={10} strokeLinecap="round" />
            <circle cx={0} cy={30} r={6} fill={C.blanc} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
