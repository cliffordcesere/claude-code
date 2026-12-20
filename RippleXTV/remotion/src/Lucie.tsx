import {Img, interpolate, staticFile} from 'remotion';
import poses2 from './donnees/poses2.json';

// Lucie, la mascotte RippleXTV (chat noir en hoodie, « elle »). Deux rendus qui se relaient :
// - la marionnette (calques corps / tête / queue du dessin debout) ;
// - les 5 poses, elles aussi découpées en calques (work/avatar/calques-poses.py).
// Dans les deux : la tête tourne autour du cou, la queue autour de sa base, les paupières clignent, la bouche suit la voix.
// La tête reste au même endroit d'un rendu à l'autre : le changement de pose se fait « sur place ».

export const ECHELLE = 0.42;     // marionnette : ≈ 636 px de haut à l'écran
export const PIEDS = 1515;       // bas des baskets dans le cadre d'origine (1024 × 1536)
const TETE_X = 543;              // milieu des yeux dans le cadre d'origine
const HAUTEUR = 636;             // hauteur de Lucie à l'écran, poses comprises

type Forme = {w: number; h: number};
export type Cle = {t: number; f: string};
// Poses : les 5 premières (planche du 19.12) et celles de la planche 2 (20.12, work/avatar/poses2.py) ; les intermédiaires
// (mi-haussement, bras-se-croisent, montre-mi) ne servent qu'au passage d'une pose à l'autre.
export type NomPose = string;

const FORMES: Record<string, Forme> = {
  R: {w: 30, h: 0}, A: {w: 40, h: 24}, O: {w: 26, h: 20}, E: {w: 44, h: 12}, M: {w: 32, h: 0}, F: {w: 36, h: 6}, C: {w: 34, h: 10},
};

// Poses : taille de l'image, bas des pieds, haut de la tête, milieu des yeux (x), cou (pivot de la tête), base de la queue,
// yeux (centres), bouche (centre, échelle par rapport à la marionnette d'après l'écart des yeux, inclinaison de la tête).
type DonneesPose = {
  w: number; h: number; pieds: number; haut: number; yeux: number; cou: [number, number]; queue?: [number, number] | null;
  oeils: [number, number][]; bouche: {x: number; y: number; k: number; rot: number} | null; calques: boolean;   // bouche null : pose de réaction, pas de bouche animée
};
const POSES: Record<string, DonneesPose> = {
  'bras-croises': {w: 360, h: 622, pieds: 619, haut: 2, yeux: 184, cou: [184, 108], queue: [108, 395], oeils: [[164, 73.5], [204, 73.5]], bouche: {x: 185, y: 98, k: 0.4, rot: 0}, calques: true},
  'doigt-leve': {w: 320, h: 622, pieds: 616, haut: 3, yeux: 148, cou: [148, 110], queue: [244, 425], oeils: [[127.5, 76.5], [168.5, 74.5]], bouche: {x: 148.5, y: 102, k: 0.41, rot: -2}, calques: true},
  'mains-poches': {w: 320, h: 622, pieds: 621, haut: 2, yeux: 132, cou: [132, 110], queue: [232, 412], oeils: [[112, 75.5], [152, 73.5]], bouche: {x: 132, y: 101, k: 0.4, rot: -2}, calques: true},
  'main-menton': {w: 330, h: 632, pieds: 623, haut: 0, yeux: 131, cou: [131, 102], queue: [226, 402], oeils: [[109.5, 75.5], [152, 72.5]], bouche: {x: 132, y: 101.5, k: 0.42, rot: -4}, calques: true},
  'haussement': {w: 450, h: 632, pieds: 625, haut: 0, yeux: 211, cou: [211, 108], queue: [292, 405], oeils: [[190.5, 73], [232, 68.5]], bouche: {x: 214, y: 98, k: 0.42, rot: -6}, calques: true},
  ...(poses2 as unknown as Record<string, DonneesPose>),
};

// Forme de la bouche à l'instant t (visèmes), ouverte selon le volume réel de la voix (0 à 1).
export const bouche = (cles: Cle[], t: number, niveau: number): Forme => {
  let i = cles.findIndex((c) => c.t > t) - 1;
  if (i < -1) i = cles.length - 1;
  let f = FORMES.R;
  if (i >= 0) {
    const a = FORMES[cles[i].f];
    const n = cles[i + 1];
    if (!n) f = a;
    else {
      const k = interpolate(t, [n.t - 0.05, n.t], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const b = FORMES[n.f];
      f = {w: a.w + (b.w - a.w) * k, h: a.h + (b.h - a.h) * k};
    }
  }
  const ouvre = niveau < 0.06 ? 0 : Math.min(1, niveau * 1.5);
  return {w: f.w, h: Math.max(f.h, niveau > 0.3 ? 8 : 0) * ouvre};
};

const Bouche: React.FC<{b: Forme}> = ({b}) =>
  b.h > 2 ? (
    <>
      <path d={`M ${-b.w / 2} 0 Q 0 -4 ${b.w / 2} 0 Q ${b.w / 2 - 2} ${b.h} 0 ${b.h + 3} Q ${-b.w / 2 + 2} ${b.h} ${-b.w / 2} 0 Z`} fill="#2b0a0e" stroke="#000" strokeWidth={3} strokeLinejoin="round" />
      {b.h > 10 ? <ellipse cx={0} cy={b.h - 2} rx={b.w / 3.6} ry={b.h / 5} fill="#b9566a" /> : null}
      {b.h > 6 ? (
        <>
          <path d={`M ${-b.w / 2 + 4} 1 l 4 9 l 4 -8 Z`} fill="#F0F2F5" />
          <path d={`M ${b.w / 2 - 4} 1 l -4 9 l -4 -8 Z`} fill="#F0F2F5" />
        </>
      ) : null}
    </>
  ) : null;

const Paupiere: React.FC<{cx: number; cy: number; rx: number; ry: number; rot: number; ferme: number; id: string; trait?: number}> = ({cx, cy, rx, ry, rot, ferme, id, trait = 3}) =>
  ferme <= 0.01 ? null : (
    <g transform={`rotate(${rot} ${cx} ${cy})`}>
      <clipPath id={id}>
        <ellipse cx={cx} cy={cy} rx={rx + trait} ry={ry + trait} />
      </clipPath>
      <rect x={cx - rx - 4} y={cy - ry - 4} width={2 * rx + 8} height={(2 * ry + 8) * ferme} fill="#0d0d0f" clipPath={`url(#${id})`} />
      <path d={`M ${cx - rx} ${cy - ry + 2 * ry * ferme} Q ${cx} ${cy - ry + 2 * ry * ferme + trait * 1.6} ${cx + rx} ${cy - ry + 2 * ry * ferme}`} stroke="#000" strokeWidth={trait} fill="none" opacity={ferme < 0.98 ? 1 : 0} />
    </g>
  );

export type EtatLucie = {
  x: number;          // abscisse de la tête à l'écran
  sol: number;        // ordonnée des pieds à l'écran
  ecrase: number;     // écrasement vertical (1 = normal ; respiration et réceptions)
  etire: number;      // étirement horizontal (1 = normal)
  corps: number;      // inclinaison du corps autour des pieds (degrés)
  tete: number;       // inclinaison de la tête autour du cou (degrés)
  hoche: number;      // hochement : la tête descend de tant de pixels à l'écran
  queue: number;      // balancement de la queue (degrés)
  ferme: number;      // paupières (0 ouvert, 1 fermé)
  b: Forme;           // bouche
  pose: NomPose | null;
};

export const Lucie: React.FC<{e: EtatLucie; id: string}> = ({e, id}) => {
  if (e.pose) {
    const p = POSES[e.pose];
    const s = HAUTEUR / (p.pieds - p.haut);
    const calque = (part: string) => staticFile(`assets/avatar/chat_pose_${e.pose}_${part}_v01.png`);
    if (!p.calques)   // intermédiaire : une seule image, vue quelques images à peine
      return (
        <div style={{position: 'absolute', left: e.x - p.yeux, top: e.sol - p.pieds, width: p.w, height: p.h,
          transform: `rotate(${e.corps}deg) scale(${s * e.etire}, ${s * e.ecrase})`, transformOrigin: `${p.yeux}px ${p.pieds}px`}}>
          <Img src={staticFile(`assets/avatar/chat_pose_${e.pose}_v01.png`)} style={{position: 'absolute', inset: 0}} />
        </div>
      );
    return (
      <div style={{position: 'absolute', left: e.x - p.yeux, top: e.sol - p.pieds, width: p.w, height: p.h,
        transform: `rotate(${e.corps}deg) scale(${s * e.etire}, ${s * e.ecrase})`, transformOrigin: `${p.yeux}px ${p.pieds}px`}}>
        {p.queue ? <Img src={calque('queue')} style={{position: 'absolute', inset: 0, transform: `rotate(${e.queue}deg)`, transformOrigin: `${p.queue[0]}px ${p.queue[1]}px`}} /> : null}
        <Img src={calque('corps')} style={{position: 'absolute', inset: 0}} />
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${e.hoche / s}px) rotate(${e.tete}deg)`, transformOrigin: `${p.cou[0]}px ${p.cou[1]}px`}}>
          <Img src={calque('tete')} style={{position: 'absolute', inset: 0}} />
          <svg width={p.w} height={p.h} style={{position: 'absolute', inset: 0}}>
            {p.oeils.map(([cx, cy], i) => (
              <Paupiere key={i} id={`${id}-o${i}`} cx={cx} cy={cy} rx={11} ry={8} rot={0} ferme={e.ferme} trait={1.5} />
            ))}
            {p.bouche ? (
              <g transform={`translate(${p.bouche.x} ${p.bouche.y}) rotate(${p.bouche.rot}) scale(${p.bouche.k})`}>
                <Bouche b={e.b} />
              </g>
            ) : null}
          </svg>
        </div>
      </div>
    );
  }
  const gauche = e.x - (TETE_X - 512) * ECHELLE - 512;
  return (
    <div style={{position: 'absolute', left: gauche, top: e.sol - PIEDS, width: 1024, height: 1536,
      transform: `rotate(${e.corps}deg) scale(${ECHELLE * e.etire}, ${ECHELLE * e.ecrase})`, transformOrigin: `512px ${PIEDS}px`}}>
      <Img src={staticFile('assets/avatar/chat_queue_v01.png')} style={{position: 'absolute', inset: 0, transform: `rotate(${e.queue}deg)`, transformOrigin: '372px 870px'}} />
      <Img src={staticFile('assets/avatar/chat_corps_v01.png')} style={{position: 'absolute', inset: 0}} />
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${e.hoche / ECHELLE}px) rotate(${e.tete}deg)`, transformOrigin: '540px 262px'}}>
        <Img src={staticFile('assets/avatar/chat_tete_v01.png')} style={{position: 'absolute', inset: 0}} />
        <svg width={1024} height={1536} style={{position: 'absolute', inset: 0}}>
          <Paupiere id={`${id}-pg`} cx={495} cy={167} rx={27} ry={19} rot={8} ferme={e.ferme} />
          <Paupiere id={`${id}-pd`} cx={591} cy={195} rx={23} ry={14} rot={-6} ferme={e.ferme} />
          <g transform="translate(545 245)">
            <Bouche b={e.b} />
          </g>
        </svg>
      </div>
    </div>
  );
};

// Centre de la tête à l'écran (pour placer les effets manga).
export const centreTete = (e: EtatLucie) => ({x: e.x, y: e.sol - (HAUTEUR - 90) * e.ecrase});
