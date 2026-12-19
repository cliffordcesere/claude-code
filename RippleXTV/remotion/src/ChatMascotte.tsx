import {AbsoluteFill, Audio, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import visemes from './donnees/visemes-black-doves.json';

// Mascotte RippleXTV — chat noir en hoodie (illustration générée par le propriétaire, 19.12.2026), animée en « marionnette ».
// Calques (work/avatar/calques.py) : corps, tête (pivot 540,262), queue (pivot 372,870), dans un cadre de 1024 × 1536.
// Par-dessus : paupières (clignement, regard plissé) et bouche qui s'ouvre sur la voix (visèmes ElevenLabs), effets manga.

const C = {abyss: '#08090C', blanc: '#F0F2F5', cyan: '#00D2FF', poil: '#0d0d0f', trait: '#000000'};
const ECHELLE = 0.4;     // ≈ 600 px de haut à l'écran
const PIEDS = 1515;      // bas des baskets dans le cadre d'origine

type Cle = {t: number; f: string};
const FORMES: Record<string, {w: number; h: number}> = {
  R: {w: 30, h: 0}, A: {w: 40, h: 24}, O: {w: 26, h: 20}, E: {w: 44, h: 12}, M: {w: 32, h: 0}, F: {w: 36, h: 6}, C: {w: 34, h: 10},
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

// Paupière de poil noir qui descend sur un œil (clignement, regard plissé).
const Paupiere: React.FC<{cx: number; cy: number; rx: number; ry: number; rot: number; ferme: number; id: string}> = ({cx, cy, rx, ry, rot, ferme, id}) =>
  ferme <= 0.01 ? null : (
    <g transform={`rotate(${rot} ${cx} ${cy})`}>
      <clipPath id={id}>
        <ellipse cx={cx} cy={cy} rx={rx + 3} ry={ry + 3} />
      </clipPath>
      <rect x={cx - rx - 4} y={cy - ry - 4} width={2 * rx + 8} height={(2 * ry + 8) * ferme} fill={C.poil} clipPath={`url(#${id})`} />
      <path d={`M ${cx - rx} ${cy - ry + (2 * ry) * ferme} Q ${cx} ${cy - ry + (2 * ry) * ferme + 5} ${cx + rx} ${cy - ry + (2 * ry) * ferme}`} stroke="#000" strokeWidth={3} fill="none" opacity={ferme < 0.98 ? 1 : 0} />
    </g>
  );

export const ChatMascotte: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;

  const arrivee = spring({frame: f - 2, fps, config: {damping: 13, mass: 0.55}});
  const x = interpolate(arrivee, [0, 1], [1350, 730]) + lisse(t, [[4.25, 0], [4.85, -380], [8.75, -380], [9.4, -150]]);
  const bond = (a: number, d: number, h: number) => (t > a && t < a + d ? -Math.sin(((t - a) / d) * Math.PI) * h : 0);
  const saut = bond(0, 0.45, 140) + bond(4.25, 0.6, 70);
  const atterrit = (a: number) => Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - a) / 0.22)) * Math.PI));
  const ecrase = 1 - 0.06 * atterrit(0.45) - 0.05 * atterrit(4.85);
  const parle = t > 0.1 && t < 9.3;
  const balance = parle ? Math.sin(t * Math.PI * 2 * 1.4) * 4 : Math.sin(t * Math.PI * 2 * 0.5) * 3;
  const corpsRot = lisse(t, [[2.0, 0], [2.3, 2.5], [3.3, 2.5], [3.6, 0], [7.1, 0], [7.4, -2], [8.5, -2], [8.8, 0]]);
  const tete = lisse(t, [[2.0, 0], [2.3, 6], [3.3, 6], [3.6, 0], [3.65, 0], [3.8, -5], [4.2, 0], [7.1, 0], [7.4, -7], [8.5, -7], [8.8, 0], [9.0, 0], [9.2, 5], [9.5, 0]])
    + Math.sin((t - 0.12) * Math.PI * 2 * 1.4) * (parle ? 1.5 : 0);
  const queue = Math.sin(t * Math.PI * 2 * 0.75) * 9 + lisse(t, [[3.6, 0], [3.8, 10], [4.2, 0]]);
  const cligne = [1.3, 5.2, 6.6, 9.6].some((c) => t > c && t < c + 0.12);
  const plisse = lisse(t, [[7.15, 0], [7.35, 0.42], [8.5, 0.42], [8.7, 0]]);
  const fier = lisse(t, [[2.15, 0], [2.3, 0.25], [3.3, 0.25], [3.5, 0]]);    // regard satisfait, légèrement plissé
  const ferme = cligne ? 1 : Math.max(plisse, fier);
  const b = bouche(t);

  // Le cadre d'origine est posé pieds sur la ligne y = 1470, et mis à l'échelle autour des pieds.
  const sol = 1470 + balance + saut;
  const teteEcran = {x: x + (540 - 512) * ECHELLE, y: sol - (PIEDS - 120) * ECHELLE * ecrase};

  return (
    <AbsoluteFill style={{backgroundColor: C.abyss}}>
      <Audio src={staticFile('videos/2026-12-15_black-doves/voix-v1.mp3')} endAt={Math.round(9.6 * fps)} />
      <AbsoluteFill style={{top: 240, height: 860, overflow: 'hidden'}}>
        <OffthreadVideo src={staticFile('videos/2026-12-19_avatar/bande-black-doves.mp4')} muted style={{width: 1080, height: 860}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #08090C 0, #08090C 240px, rgba(8,9,12,0) 290px, rgba(8,9,12,0) 900px, rgba(8,9,12,.9) 1060px, #08090C 1100px)'}} />
      {/* Lignes de vitesse à l'entrée */}
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {t < 0.6
          ? Array.from({length: 20}, (_, i) => {
              const y = 960 + ((i * 131) % 480);
              const l = 140 + ((i * 89) % 260);
              const x0 = x + 140 + ((i * 53) % 160);
              return <line key={i} x1={x0} y1={y} x2={x0 + l} y2={y} stroke={C.blanc} strokeWidth={i % 3 === 0 ? 4 : 2} opacity={interpolate(t, [0, 0.4, 0.6], [0.6, 0.6, 0])} />;
            })
          : null}
        {t > 0.42 && t < 0.82 ? (
          <ellipse cx={x} cy={1472} rx={interpolate(t, [0.42, 0.82], [60, 240])} ry={interpolate(t, [0.42, 0.82], [8, 26])} fill="none" stroke={C.blanc} strokeWidth={3} opacity={interpolate(t, [0.42, 0.82], [0.7, 0])} />
        ) : null}
      </svg>
      {/* La marionnette */}
      <div style={{position: 'absolute', left: x - 512, top: sol - PIEDS, width: 1024, height: 1536, transform: `scale(${ECHELLE}, ${ECHELLE * ecrase}) rotate(${corpsRot}deg)`, transformOrigin: `512px ${PIEDS}px`}}>
        <Img src={staticFile('assets/avatar/chat_queue_v01.png')} style={{position: 'absolute', inset: 0, transform: `rotate(${queue}deg)`, transformOrigin: '372px 870px'}} />
        <Img src={staticFile('assets/avatar/chat_corps_v01.png')} style={{position: 'absolute', inset: 0}} />
        <div style={{position: 'absolute', inset: 0, transform: `rotate(${tete}deg)`, transformOrigin: '540px 262px'}}>
          <Img src={staticFile('assets/avatar/chat_tete_v01.png')} style={{position: 'absolute', inset: 0}} />
          <svg width={1024} height={1536} style={{position: 'absolute', inset: 0}}>
            <Paupiere id="pg" cx={495} cy={167} rx={27} ry={19} rot={8} ferme={ferme} />
            <Paupiere id="pd" cx={591} cy={195} rx={23} ry={14} rot={-6} ferme={ferme} />
            {b.h > 2 ? (
              <g transform="translate(545 245)">
                <path d={`M ${-b.w / 2} 0 Q 0 -4 ${b.w / 2} 0 Q ${b.w / 2 - 2} ${b.h} 0 ${b.h + 3} Q ${-b.w / 2 + 2} ${b.h} ${-b.w / 2} 0 Z`} fill="#2b0a0e" stroke="#000" strokeWidth={3} strokeLinejoin="round" />
                {b.h > 10 ? <ellipse cx={0} cy={b.h - 2} rx={b.w / 3.6} ry={b.h / 5} fill="#b9566a" /> : null}
                {b.h > 6 ? (
                  <>
                    <path d={`M ${-b.w / 2 + 4} 1 l 4 9 l 4 -8 Z`} fill={C.blanc} />
                    <path d={`M ${b.w / 2 - 4} 1 l -4 9 l -4 -8 Z`} fill={C.blanc} />
                  </>
                ) : null}
              </g>
            ) : null}
          </svg>
        </div>
      </div>
      {/* Effets manga autour de la tête */}
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(${teteEcran.x} ${teteEcran.y})`}>
          <g opacity={entre(t, 2.2, 2.9)} transform="translate(70 -70)">
            <path d="M 0 0 L 22 -40 M 34 8 L 70 -20 M 46 40 L 88 28" stroke={C.blanc} strokeWidth={7} strokeLinecap="round" />
          </g>
          <g opacity={entre(t, 3.6, 4.3)} transform={`translate(-90 ${-30 + (t - 3.6) * 30})`}>
            <path d="M 0 -24 Q 16 0 12 12 Q 0 24 -12 12 Q -16 0 0 -24 Z" fill="#cfeef8" stroke={C.trait} strokeWidth={4} />
          </g>
          <g opacity={entre(t, 7.25, 7.75, 0.1)} transform={`translate(26 26) scale(${interpolate(t, [7.25, 7.5, 7.75], [0.3, 1.1, 0.3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`}>
            <path d="M 0 -22 L 5 -5 L 22 0 L 5 5 L 0 22 L -5 5 L -22 0 L -5 -5 Z" fill={C.blanc} />
          </g>
          <g opacity={entre(t, 0.05, 0.6, 0.08)} transform="translate(-10 -110)">
            <path d="M 0 -30 L 0 10" stroke={C.blanc} strokeWidth={10} strokeLinecap="round" />
            <circle cx={0} cy={30} r={6} fill={C.blanc} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
