import {AbsoluteFill, Audio, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import visemes from './donnees/visemes-black-doves.json';

// Avatar RippleXTV — prototype v03 (19.12.2026) : un chat noir aux yeux cyan, en vectoriel plus détaillé (idée du propriétaire).
// Noir, cyan et blanc : la palette de la marque. Écharpe cyan, médaille au X officiel. Il parle (visèmes ElevenLabs),
// change d'expression, cligne, bouge les oreilles, la queue et les moustaches, saute d'une place à l'autre.

const C = {abyss: '#08090C', blanc: '#F0F2F5', cyan: '#00D2FF', poil: '#16181E', poilOmbre: '#0B0C10', poilClair: '#2B2F39', museau: '#23262E', rose: '#6b3a48', trait: '#000000'};

type Cle = {t: number; f: string};
const FORMES: Record<string, {w: number; h: number}> = {
  R: {w: 20, h: 0}, A: {w: 30, h: 22}, O: {w: 18, h: 18}, E: {w: 32, h: 10}, M: {w: 22, h: 0}, F: {w: 26, h: 5}, C: {w: 24, h: 8},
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

type Expr = 'neutre' | 'fier' | 'gene' | 'malin' | 'surpris';
const expression = (t: number): Expr => {
  if (t < 0.6) return 'surpris';
  if (t >= 2.2 && t < 3.5) return 'fier';
  if (t >= 3.55 && t < 4.3) return 'gene';
  if (t >= 7.15 && t < 8.7) return 'malin';
  if (t >= 8.9) return 'fier';
  return 'neutre';
};

// Un œil de chat : iris cyan, pupille fendue (ronde quand il est surpris), reflets, paupière qui descend.
const Oeil: React.FC<{cote: 1 | -1; e: Expr; ferme: number}> = ({cote, e, ferme}) => {
  const pupille = e === 'surpris' ? 15 : e === 'malin' ? 4 : 7;
  const arc = e === 'fier' || e === 'gene';
  if (arc || ferme > 0.9)
    return <path d={`M ${-30 * cote} 4 Q 0 ${arc ? -16 : 2} ${30 * cote} 4`} stroke={C.cyan} strokeWidth={6} fill="none" strokeLinecap="round" />;
  const paupiere = Math.max(ferme, e === 'malin' ? 0.5 : 0);
  return (
    <g>
      <path d={`M ${-32 * cote} 6 Q ${-4 * cote} -30 ${32 * cote} -8 Q ${18 * cote} 26 ${-32 * cote} 6 Z`} fill="#0a2a33" stroke={C.trait} strokeWidth={4} />
      <ellipse cx={0} cy={0} rx={24} ry={22} fill={C.cyan} />
      <ellipse cx={0} cy={4} rx={20} ry={16} fill="#5fe3ff" opacity={0.5} />
      <ellipse cx={0} cy={0} rx={pupille} ry={20} fill="#020304" />
      <circle cx={-8 * cote} cy={-9} r={6} fill={C.blanc} />
      <circle cx={9 * cote} cy={8} r={2.5} fill={C.blanc} opacity={0.8} />
      {/* Paupière (couleur du poil) qui descend pour cligner ou plisser */}
      <path d={`M ${-36 * cote} -30 L ${36 * cote} -30 L ${36 * cote} ${-30 + 44 * paupiere} Q 0 ${-24 + 52 * paupiere} ${-36 * cote} ${-30 + 40 * paupiere} Z`} fill={C.poil} />
      <path d={`M ${-32 * cote} ${-24 + 40 * paupiere} Q 0 ${-28 + 52 * paupiere} ${32 * cote} ${-24 + 40 * paupiere}`} stroke={C.trait} strokeWidth={4} fill="none" opacity={paupiere > 0.05 ? 1 : 0} />
    </g>
  );
};

export const ChatEssai: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;

  const arrivee = spring({frame: f - 2, fps, config: {damping: 13, mass: 0.55}});
  const x = interpolate(arrivee, [0, 1], [1300, 740]) + lisse(t, [[4.25, 0], [4.85, -390], [8.75, -390], [9.4, -160]]);
  const bond = (a: number, d: number, h: number) => (t > a && t < a + d ? -Math.sin(((t - a) / d) * Math.PI) * h : 0);
  const saut = bond(0, 0.45, 160) + bond(4.25, 0.6, 70);
  const atterrit = (a: number) => Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - a) / 0.22)) * Math.PI));
  const ecrase = 1 - 0.1 * atterrit(0.45) - 0.08 * atterrit(4.85);
  const parle = t > 0.1 && t < 9.3;
  const respire = Math.sin(t * Math.PI * 2 * 0.6) * 0.012;
  const penche = lisse(t, [[2.0, 0], [2.3, 9], [3.3, 9], [3.6, 0], [7.1, 0], [7.4, -12], [8.5, -12], [8.8, 0], [9.0, 0], [9.2, 7], [9.5, 0]]);
  const tete = penche + Math.sin((t - 0.12) * Math.PI * 2 * 1.5) * (parle ? 2.5 : 0);
  const patte = lisse(t, [[1.9, 0], [2.25, 1], [3.35, 1], [3.7, 0], [4.6, 0], [4.95, 0.8], [5.95, 0.8], [6.3, 0]]);
  const oreilles = (t > 2.2 && t < 2.35) || (t > 6.9 && t < 7.05) ? -14 : e2(t);
  const e = expression(t);
  const ferme = [1.3, 5.2, 6.6].some((c) => t > c && t < c + 0.11) ? 1 : 0;
  const b = bouche(t);
  const queue = Math.sin(t * Math.PI * 2 * 0.7) * 14 + (e === 'gene' ? -10 : 0);
  const moust = Math.sin(t * Math.PI * 2 * 1.5) * 2;

  return (
    <AbsoluteFill style={{backgroundColor: C.abyss}}>
      <Audio src={staticFile('videos/2026-12-15_black-doves/voix-v1.mp3')} endAt={Math.round(9.6 * fps)} />
      <AbsoluteFill style={{top: 240, height: 860, overflow: 'hidden'}}>
        <OffthreadVideo src={staticFile('videos/2026-12-19_avatar/bande-black-doves.mp4')} muted style={{width: 1080, height: 860}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #08090C 0, #08090C 240px, rgba(8,9,12,0) 290px, rgba(8,9,12,0) 900px, rgba(8,9,12,.9) 1060px, #08090C 1100px)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="sol" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#000" stopOpacity="0.75" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="corps" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={C.poilClair} />
            <stop offset="0.45" stopColor={C.poil} />
            <stop offset="1" stopColor={C.poilOmbre} />
          </linearGradient>
        </defs>
        {t < 0.6
          ? Array.from({length: 20}, (_, i) => {
              const y = 1060 + ((i * 131) % 380);
              const l = 140 + ((i * 89) % 260);
              const x0 = x + 120 + ((i * 53) % 160);
              return <line key={i} x1={x0} y1={y} x2={x0 + l} y2={y} stroke={C.blanc} strokeWidth={i % 3 === 0 ? 4 : 2} opacity={interpolate(t, [0, 0.4, 0.6], [0.6, 0.6, 0])} />;
            })
          : null}
        {t > 0.42 && t < 0.82 ? (
          <ellipse cx={x} cy={1442} rx={interpolate(t, [0.42, 0.82], [60, 240])} ry={interpolate(t, [0.42, 0.82], [8, 26])} fill="none" stroke={C.blanc} strokeWidth={3} opacity={interpolate(t, [0.42, 0.82], [0.7, 0])} />
        ) : null}
        <ellipse cx={x} cy={1446} rx={160 + saut * 0.3} ry={20} fill="url(#sol)" />
        <g transform={`translate(${x} ${1440 + saut}) scale(${0.68 / Math.sqrt(ecrase)} ${0.68 * ecrase * (1 + respire)})`}>
          {/* Queue, derrière le corps : elle balaie */}
          <g transform={`translate(120 -40) rotate(${queue})`}>
            <path d="M 0 0 Q 150 10 170 -120 Q 185 -230 120 -290" stroke={C.trait} strokeWidth={46} fill="none" strokeLinecap="round" />
            <path d="M 0 0 Q 150 10 170 -120 Q 185 -230 120 -290" stroke={C.poil} strokeWidth={34} fill="none" strokeLinecap="round" />
          </g>
          {/* Corps assis */}
          <path d="M -150 0 Q -200 -150 -120 -300 Q -70 -370 0 -372 Q 70 -370 120 -300 Q 200 -150 150 0 Z" fill="url(#corps)" stroke={C.trait} strokeWidth={8} strokeLinejoin="round" />
          {/* Plastron un peu plus clair, en touffes */}
          <path d="M -60 -320 L -40 -290 L -55 -255 L -30 -230 L -42 -190 L 0 -160 L 42 -190 L 30 -230 L 55 -255 L 40 -290 L 60 -320 Q 0 -340 -60 -320 Z" fill={C.poilClair} opacity={0.7} />
          <path d="M -186 -150 Q -170 -230 -128 -292" stroke={C.cyan} strokeWidth={4} fill="none" opacity={0.6} />
          {/* Cuisses */}
          <ellipse cx={-105} cy={-55} rx={62} ry={58} fill={C.poil} stroke={C.trait} strokeWidth={6} />
          <ellipse cx={105} cy={-55} rx={62} ry={58} fill={C.poilOmbre} stroke={C.trait} strokeWidth={6} />
          {/* Patte avant gauche (au sol) */}
          <path d="M -70 -250 Q -82 -120 -70 -8 L -22 -8 Q -26 -130 -20 -250 Z" fill={C.poil} stroke={C.trait} strokeWidth={6} strokeLinejoin="round" />
          <ellipse cx={-46} cy={-6} rx={34} ry={16} fill={C.poil} stroke={C.trait} strokeWidth={6} />
          {/* Patte avant droite : se lève pour montrer */}
          <g transform={`translate(45 -250) rotate(${-patte * 125})`}>
            <path d="M -25 0 Q -26 120 -24 242 L 24 242 Q 30 120 25 0 Z" fill={C.poil} stroke={C.trait} strokeWidth={6} strokeLinejoin="round" />
            <ellipse cx={0} cy={244} rx={34} ry={17} fill={C.poil} stroke={C.trait} strokeWidth={6} />
            {patte > 0.5 ? <g transform="translate(0 252)">{[-16, 0, 16].map((p) => <ellipse key={p} cx={p} cy={2} rx={7} ry={5} fill={C.rose} />)}</g> : null}
          </g>
          {/* Écharpe cyan et médaille au X officiel */}
          <path d="M -112 -300 Q 0 -262 112 -300 L 118 -266 Q 0 -224 -118 -266 Z" fill={C.cyan} stroke={C.trait} strokeWidth={6} strokeLinejoin="round" />
          <circle cx={0} cy={-212} r={27} fill={C.poilOmbre} stroke={C.trait} strokeWidth={5} />
          <image href={staticFile('assets/logos/RXTV_monogramme_blanc_v01.svg')} x={-17} y={-229} width={34} height={34} />
          {/* Tête */}
          <g transform={`translate(0 -400) rotate(${tete})`}>
            {/* Oreilles */}
            <g transform={`translate(-108 -110) rotate(${-oreilles})`}>
              <path d="M -40 40 L -18 -78 L 62 20 Z" fill={C.poil} stroke={C.trait} strokeWidth={7} strokeLinejoin="round" />
              <path d="M -24 26 L -14 -44 L 34 14 Z" fill={C.rose} opacity={0.75} />
            </g>
            <g transform={`translate(108 -110) rotate(${oreilles})`}>
              <path d="M 40 40 L 18 -78 L -62 20 Z" fill={C.poilOmbre} stroke={C.trait} strokeWidth={7} strokeLinejoin="round" />
              <path d="M 24 26 L 14 -44 L -34 14 Z" fill={C.rose} opacity={0.6} />
            </g>
            {/* Crâne avec joues en touffes */}
            <path d="M -150 -10 Q -160 -120 -60 -148 Q 0 -160 60 -148 Q 160 -120 150 -10 L 172 22 L 140 34 L 160 62 L 118 66 Q 70 108 0 112 Q -70 108 -118 66 L -160 62 L -140 34 L -172 22 Z" fill={C.poil} stroke={C.trait} strokeWidth={8} strokeLinejoin="round" />
            <path d="M 40 -150 Q 150 -120 150 -10 L 172 22 L 140 34 L 160 62 L 118 66 Q 80 96 40 104 Z" fill={C.poilOmbre} opacity={0.6} />
            <path d="M -150 -14 Q -155 -110 -70 -142" stroke={C.cyan} strokeWidth={4} fill="none" opacity={0.6} />
            {/* Mèches sur le front */}
            <path d="M -30 -150 L -18 -118 L -6 -152 L 8 -120 L 22 -150" stroke={C.poilClair} strokeWidth={5} fill="none" strokeLinejoin="round" />
            {/* Museau plus clair */}
            <path d="M -62 40 Q -60 0 0 -4 Q 60 0 62 40 Q 50 92 0 98 Q -50 92 -62 40 Z" fill={C.museau} />
            {/* Yeux */}
            <g transform="translate(-62 -40)">
              <Oeil cote={1} e={e} ferme={ferme} />
            </g>
            <g transform="translate(62 -40) scale(-1 1)">
              <Oeil cote={1} e={e} ferme={ferme} />
            </g>
            {/* Nez */}
            <path d="M -13 14 L 13 14 L 0 28 Z" fill={C.rose} stroke={C.trait} strokeWidth={4} strokeLinejoin="round" />
            {/* Bouche : « ω » au repos, s'ouvre en parlant, crocs */}
            <g transform="translate(0 30)">
              <path d="M 0 0 L 0 10" stroke={C.trait} strokeWidth={4} strokeLinecap="round" />
              {b.h < 2 ? (
                <path d={`M ${-b.w / 2 - 4} 8 Q ${-b.w / 4} ${e === 'fier' || e === 'malin' ? 20 : 16} 0 10 Q ${b.w / 4} ${e === 'fier' || e === 'malin' ? 20 : 16} ${b.w / 2 + 4} ${e === 'fier' || e === 'malin' ? 4 : 8}`} stroke={C.trait} strokeWidth={4} fill="none" strokeLinecap="round" />
              ) : (
                <g>
                  <path d={`M ${-b.w / 2 - 2} 8 Q 0 4 ${b.w / 2 + 2} 8 Q ${b.w / 2} ${12 + b.h} 0 ${14 + b.h} Q ${-b.w / 2} ${12 + b.h} ${-b.w / 2 - 2} 8 Z`} fill="#2a0c12" stroke={C.trait} strokeWidth={4} strokeLinejoin="round" />
                  {b.h > 9 ? <ellipse cx={0} cy={10 + b.h} rx={b.w / 3.5} ry={b.h / 5} fill="#c4566a" /> : null}
                  {b.h > 5 ? (
                    <>
                      <path d={`M ${-b.w / 2 + 3} 9 l 4 9 l 4 -8 Z`} fill={C.blanc} />
                      <path d={`M ${b.w / 2 - 3} 9 l -4 9 l -4 -8 Z`} fill={C.blanc} />
                    </>
                  ) : null}
                </g>
              )}
            </g>
            {/* Moustaches */}
            <g stroke={C.blanc} strokeWidth={2.5} opacity={0.75} strokeLinecap="round">
              <path d={`M -64 34 Q -130 ${24 + moust} -190 ${14 + moust}`} fill="none" />
              <path d={`M -64 46 Q -130 ${48 + moust} -186 ${54 + moust}`} fill="none" />
              <path d={`M 64 34 Q 130 ${24 - moust} 190 ${14 - moust}`} fill="none" />
              <path d={`M 64 46 Q 130 ${48 - moust} 186 ${54 - moust}`} fill="none" />
            </g>
          </g>
        </g>
        {/* Effets manga autour de la tête */}
        <g transform={`translate(${x} ${1440 + saut - 0.68 * 560})`}>
          <g opacity={entre(t, 2.2, 2.9)} transform="translate(80 -120)">
            <path d="M 0 0 L 22 -40 M 34 8 L 70 -20 M 46 40 L 88 28" stroke={C.blanc} strokeWidth={7} strokeLinecap="round" />
          </g>
          <g opacity={entre(t, 3.6, 4.3)} transform={`translate(-110 ${-80 + (t - 3.6) * 30})`}>
            <path d="M 0 -24 Q 16 0 12 12 Q 0 24 -12 12 Q -16 0 0 -24 Z" fill="#cfeef8" stroke={C.trait} strokeWidth={4} />
          </g>
          <g opacity={entre(t, 7.25, 7.75, 0.1)} transform={`translate(-52 -70) scale(${interpolate(t, [7.25, 7.5, 7.75], [0.3, 1.2, 0.3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`}>
            <path d="M 0 -22 L 5 -5 L 22 0 L 5 5 L 0 22 L -5 5 L -22 0 L -5 -5 Z" fill={C.blanc} />
          </g>
          <g opacity={entre(t, 0.05, 0.6, 0.08)} transform="translate(-20 -170)">
            <path d="M 0 -30 L 0 10" stroke={C.blanc} strokeWidth={10} strokeLinecap="round" />
            <circle cx={0} cy={30} r={6} fill={C.blanc} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// Oreilles au repos : petit frémissement de temps en temps.
function e2(t: number) {
  return [1.0, 5.6, 8.1].some((c) => t > c && t < c + 0.15) ? 8 : 0;
}
