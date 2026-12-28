import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {CalculateMetadataFunction} from 'remotion';
import {C, Carte, fr, ombre, polices} from './LaScene';
import type {Plan, SousTitre} from './LaScene';
import {Lucie, bouche, centreTete} from './Lucie';
import type {Cle, EtatLucie, NomPose} from './Lucie';

// Modèle « Lucie » : Lucie commente un film en voix off devant une bande de la bande-annonce.
// Mise en page (zone sûre TikTok) : en-tête 172 px, bande vidéo 250–970 px, sous-titres à 862 px (une ligne, centrés),
// Lucie en bas à gauche (tête vers 1 080 px, contour clair pour la détacher du fond), fiches à droite (bord droit ≤ 900 px), carton final.
export type LucieProps = {
  video: string; voix: string;
  fond?: {debut: number; volume: number};          // son de la bande-annonce sous la voix (à partir de « debut » s)
  plans: PlanPlus[]; sousTitres: SousTitre[]; visemes: Cle[]; niveaux: number[]; passages: [number, number][]; accents: number[];
  poses: {debut: number; fin: number; pose: NomPose}[];
  fiches: {debut: number; fin: number; etiquette: string; lignes: string[]; grand?: boolean}[];
  effets: {t: number; type: 'exclamation' | 'impact' | 'eclat' | 'goutte'}[];
  plisse: [number, number][]; clins: number[]; inclinaisons: {debut: number; fin: number; angle: number}[];
  question: string; rubrique: string; dureeVideo: number; dureeCarte: number; luminosite?: number;
  credit?: string;                                  // mention sur le carton final (ex. « Voix : elevenlabs.io »)
  // Format « Devine le titre » (27.12) : vidéo plein écran, en-tête réduit au X, étiquettes au centre, pas de carton (dureeCarte 0).
  plein?: boolean;
  entete?: 'complet' | 'logo';
  positions?: {sousTitres?: number; sol?: number; x?: number};
  etiquettes?: {debut: number; fin: number; texte: string; style: 'indice' | 'compte' | 'titre' | 'info' | 'accroche'; sur?: string}[];
  fondu?: number;          // fondu enchaîné entre deux plans, en images (0 = coupe franche)
  sourdine?: number;       // facteur appliqué au son des plans pendant que Lucie parle (1 = aucun)
};
// Un plan peut être flouté (px), recadré (cadre : position horizontale de l'image, en %), et garder son propre son (volume).
type PlanPlus = Plan & {flou?: number; cadre?: number; volume?: number};

const BANDE = {haut: 250, h: 720};
const SOUS_TITRES_DEFAUT = 862;   // sur le bas de la bande (dégradé)
const SOL_DEFAUT = 1660;          // pieds de Lucie ; tête et bouche restent au-dessus de 1 440 px
const XBASE_DEFAUT = 290;
const AVANT = 0.06;        // durée d'une transition de pose avant / après la bascule (s)
const APRES = 0.12;
// Pose intermédiaire par laquelle passe le geste pour atteindre (ou quitter) chaque pose.
const INTER: Record<string, NomPose> = {haussement: 'mi-haussement', 'bras-croises': 'bras-se-croisent', montre: 'montre-mi', 'doigt-leve': 'montre-mi'};
// Nombre pseudo-aléatoire stable entre 0 et 1 (le même à chaque rendu).
const hasard = (i: number) => {
  const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};

export const calculerDureeLucie: CalculateMetadataFunction<LucieProps> = ({props}) => ({
  durationInFrames: Math.round((props.dureeVideo + props.dureeCarte) * 30),
});

const doux = (x: number) => x * x * (3 - 2 * x);
const entre = (t: number, a: number, b: number, fondu = 0.1) =>
  interpolate(t, [a, a + fondu, b - fondu, b], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const bond = (t: number, a: number, d: number, h: number) => (t > a && t < a + d ? -Math.sin(((t - a) / d) * Math.PI) * h : 0);
const bosse = (t: number, a: number, d: number) => (t > a && t < a + d ? Math.sin(((t - a) / d) * Math.PI) : 0);
const atterrit = (t: number, a: number) => Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - a) / 0.2)) * Math.PI));

export const LucieCritique: React.FC<LucieProps> = (p) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const debutCarte = Math.round(p.dureeVideo * fps);
  const SOUS_TITRES = p.positions?.sousTitres ?? SOUS_TITRES_DEFAUT;
  const SOL = p.positions?.sol ?? SOL_DEFAUT;
  const XBASE = p.positions?.x ?? XBASE_DEFAUT;

  // --- État de Lucie ---
  const arrivee = spring({frame: f - 2, fps, config: {damping: 13, mass: 0.55}});
  const derive = Math.sin((t / 5.2) * Math.PI * 2);              // report du poids d'un pied sur l'autre
  const x = interpolate(arrivee, [0, 1], [1300, XBASE]) + derive * 4;
  // Suite des poses sur toute la vidéo (marionnette = null dans les trous), avec une pose intermédiaire insérée au passage
  // quand il en existe une (ex. mi-haussement avant le haussement) : le geste passe par une position du milieu.
  const segs: {debut: number; fin: number; pose: NomPose | null; via: boolean}[] = [];
  let cur = 0;
  for (const q of [...p.poses].sort((a, b) => a.debut - b.debut)) {
    if (q.debut > cur + 0.01) segs.push({debut: cur, fin: q.debut, pose: null, via: false});
    segs.push({debut: q.debut, fin: q.fin, pose: q.pose, via: false});
    cur = q.fin;
  }
  if (cur < p.dureeVideo) segs.push({debut: cur, fin: p.dureeVideo + 10, pose: null, via: false});
  for (let k = segs.length - 1; k > 0; k--) {
    const A = segs[k - 1], B = segs[k];
    const via = (B.pose && INTER[B.pose]) || (A.pose && INTER[A.pose]) || null;
    if (!via || via === A.pose || via === B.pose || B.debut < 0.5) continue;
    const b = B.debut;
    A.fin = b - 0.05; B.debut = b + 0.09;
    segs.splice(k, 0, {debut: b - 0.05, fin: b + 0.09, pose: via, via: true});
  }
  const iSeg = Math.max(0, segs.findIndex((q) => t >= q.debut && t < q.fin));
  // Fenêtre de fondu autour de chaque bascule : courte quand elle touche une pose intermédiaire.
  const fenetre = (k: number) => (segs[k - 1].via || segs[k].via ? [0.03, 0.04] : [AVANT, APRES]);
  let bascule = -1;
  for (const k of [iSeg, iSeg + 1]) {
    if (k <= 0 || k >= segs.length) continue;
    const [av, ap] = fenetre(k);
    if (t >= segs[k].debut - av && t < segs[k].debut + ap) bascule = k;
  }
  const grandes = segs.filter((q, k) => k > 0 && !q.via && !segs[k - 1].via).map((q) => q.debut)
    .concat(segs.filter((q) => q.via).map((q) => q.debut));
  const dernier = Math.max(-10, ...grandes.filter((b) => b <= t));
  // Tête : un mouvement lent et irrégulier (trois oscillations de périodes sans rapport entre elles) plus de vrais hochements
  // sur les syllabes appuyées : la tête descend vite et remonte lentement, d'une amplitude qui varie, sans alterner mécaniquement.
  const lent = 1.1 * Math.sin(t * 1.37 + 0.4) + 0.7 * Math.sin(t * 2.29 + 1.9) + 0.45 * Math.sin(t * 3.71 + 4.2);
  const hoche = p.accents.reduce((s, a, i) => {
    const u = t - a + 0.05;
    if (u < 0 || u > 0.55) return s;
    const forme = u < 0.09 ? u / 0.09 : Math.exp(-(u - 0.09) / 0.14);
    return s + (2.2 + 1.6 * hasard(i)) * forme;
  }, 0);
  const penche = p.accents.reduce((s, a, i) => {
    const u = t - a + 0.05;
    if (u < 0 || u > 0.8 || hasard(i + 7) < 0.6) return s;     // de temps en temps seulement, la tête penche aussi
    return s + (hasard(i + 3) < 0.5 ? -1 : 1) * 1.8 * Math.sin(Math.min(1, u / 0.8) * Math.PI);
  }, 0);
  const saut = bond(t, 0, 0.45, 120) + bond(t, dernier + 0.04, 0.24, 10);
  const respire = 1 + 0.009 * Math.sin((t / 3.6) * Math.PI * 2);
  const ecrase = respire - 0.06 * atterrit(t, 0.45) - 0.03 * atterrit(t, dernier + 0.28);
  const incl = p.inclinaisons.reduce((s, q) => s + q.angle * doux(entre(t, q.debut, q.fin, 0.2)), 0);
  const plisse = p.plisse.reduce((s, [a, b]) => Math.max(s, 0.42 * entre(t, a, b, 0.15)), 0);
  const cligne = [...p.clins, ...grandes.map((b) => b + 0.02)].some((c) => t > c && t < c + 0.12);
  const niveau = p.niveaux[f] ?? 0;
  const etat = (pose: NomPose | null): EtatLucie => ({
    x, sol: SOL + saut, ecrase, etire: 1,
    corps: derive * 0.8 + incl * 0.3,
    tete: incl + lent + penche,
    hoche,
    queue: Math.sin(t * Math.PI * 2 * 0.6) * 7 + Math.sin(t * Math.PI * 2 * 1.3 + 1) * 3,
    ferme: cligne ? 1 : plisse,
    b: bouche(p.visemes, t, niveau),
    pose,
  });
  type Couche = {e: EtatLucie; opacite: number; flou: number; id: string};
  let couches: Couche[] = [{e: etat(segs[iSeg].pose), opacite: 1, flou: 0, id: 'a'}];
  let pic = 0;
  if (bascule > 0) {
    const [av, ap] = fenetre(bascule);
    const b = segs[bascule].debut;
    const w = doux(Math.min(1, Math.max(0, (t - (b - av)) / (av + ap))));
    pic = Math.sin(Math.PI * w) * (segs[bascule].via || segs[bascule - 1].via ? 0.7 : 1);
    const avant = etat(segs[bascule - 1].pose);
    const apres = etat(segs[bascule].pose);
    couches = [
      {e: {...avant, ecrase: avant.ecrase * (1 - 0.04 * pic), etire: 1 + 0.025 * pic}, opacite: w < 0.6 ? 1 : 0, flou: 2.5 * pic, id: 'a'},   // l'ancienne reste opaque dessous…
      {e: {...apres, ecrase: apres.ecrase * (1 + 0.04 * (1 - w)), etire: 1 - 0.02 * (1 - w)}, opacite: Math.min(1, Math.max(0, (w - 0.15) / 0.45)), flou: 2.5 * pic, id: 'b'},   // …la nouvelle apparaît par-dessus
    ];
  }
  const e = couches[couches.length - 1].e;
  const tete = centreTete(e);
  const st = p.sousTitres.find((s) => t >= s.debut && t < s.fin);

  return (
    <AbsoluteFill style={{backgroundColor: C.abyss, color: C.blanc}}>
      <style>{polices}</style>
      <Audio src={staticFile(p.voix)} />
      {p.fond ? (
        <Audio src={staticFile(p.video)} startFrom={Math.round(p.fond.debut * fps)}
          volume={(i) => {
            const s = i / fps;
            const fin = p.dureeVideo + p.dureeCarte;
            return interpolate(s, [0, 0.3, p.dureeVideo - 0.2, p.dureeVideo + 0.3, fin - 0.8, fin], [0, p.fond!.volume, p.fond!.volume, 0.35, 0.35, 0],
              {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          }} />
      ) : null}

      {/* Vidéo : bande (format Lucie) ou plein écran (format « Devine le titre ») */}
      <div style={{position: 'absolute', left: 0, top: p.plein ? 0 : BANDE.haut, width: 1080, height: p.plein ? 1920 : BANDE.h, overflow: 'hidden'}}>
        {p.plans.map((pl, i) => {
          // Fondu enchaîné : chaque plan (sauf le premier) commence F images plus tôt, en montant par-dessus le précédent ;
          // son contenu est décalé d'autant pour rester calé. Le son se croise de la même façon, et baisse quand Lucie parle.
          const F = i > 0 ? (p.fondu ?? 0) : 0;
          const n = Math.round((pl.fin - pl.debut) * fps);
          const d0 = Math.round(pl.a * fps) - F;
          const sortieF = i < p.plans.length - 1 ? (p.fondu ?? 0) : 0;
          return (
            <Sequence key={i} from={d0} durationInFrames={n + F + sortieF}>
              <AbsoluteFill style={{opacity: F ? interpolate(f - d0, [0, F], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1}}>
                <OffthreadVideo src={staticFile(p.video)} startFrom={Math.max(0, Math.round(pl.image * fps) - F)} muted={pl.volume === undefined}
                  volume={(j) => {
                    const g = (d0 + j) / fps;
                    const enVoix = p.passages.some(([a, b]) => g >= a - 0.15 && g <= b + 0.15);
                    const bords = interpolate(j, [0, Math.max(4, F), n + F + sortieF - Math.max(4, sortieF), n + F + sortieF], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
                    return (pl.volume ?? 0) * bords * (enVoix ? p.sourdine ?? 1 : 1);
                  }}
                  style={{width: 1080, height: p.plein ? 1920 : BANDE.h, objectFit: 'cover', objectPosition: `${pl.cadre ?? 50}% 50%`,
                    filter: `brightness(${p.luminosite ?? 1.2}) contrast(1.05) saturate(1.05)${pl.flou ? ` blur(${pl.flou}px)` : ''}`}} />
              </AbsoluteFill>
            </Sequence>
          );
        })}
      </div>
      {p.plein ? (
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,9,12,.6) 0, rgba(8,9,12,0) 300px, rgba(8,9,12,0) 860px, rgba(8,9,12,.55) 1080px, rgba(8,9,12,.85) 1700px)'}} />
      ) : (
        <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.abyss} 0, ${C.abyss} ${BANDE.haut - 10}px, rgba(8,9,12,0) ${BANDE.haut + 70}px, rgba(8,9,12,0) ${BANDE.haut + BANDE.h - 160}px, ${C.abyss} ${BANDE.haut + BANDE.h}px)`}} />
      )}

      {/* En-tête (ou seulement le X, en petit, dans le format « Devine le titre ») */}
      {p.entete === 'logo' ? (
        <Img src={staticFile('assets/logos/RXTV_monogramme_blanc_v01.svg')} style={{position: 'absolute', left: 64, top: 172, height: 34, opacity: 0.9}} />
      ) : (
      <div style={{position: 'absolute', left: 64, right: 64, top: 172, display: 'flex', justifyContent: 'space-between',
        font: '500 30px/1 Inter', letterSpacing: '.01em', textShadow: ombre}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <Img src={staticFile('assets/logos/RXTV_monogramme_blanc_v01.svg')} style={{height: 34}} />RippleXTV
        </div>
        <div style={{color: C.cyan, fontWeight: 600}}>{p.rubrique}</div>
      </div>
      )}

      {/* Étiquettes au centre : indice, compte à rebours, titre révélé, information */}
      {(p.etiquettes ?? []).map((et, i) => {
        if (t < et.debut || t >= et.fin) return null;
        const d0 = Math.round(et.debut * fps);
        const pop = spring({frame: f - d0, fps, config: {damping: 11, mass: 0.45}});
        const sortie = interpolate(t, [et.fin - 0.15, et.fin], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const base: React.CSSProperties = {position: 'absolute', left: 90, right: 90, display: 'flex', flexDirection: 'column', alignItems: 'center',
          opacity: Math.min(1, pop * 1.5) * sortie, transform: `scale(${0.85 + 0.15 * pop})`, textShadow: ombre};
        if (et.style === 'indice')
          return (
            <div key={i} style={{...base, top: 330}}>
              <div style={{font: '600 44px/1 Inter', padding: '16px 34px', borderRadius: 999, border: `2px solid ${C.cyan}`, background: 'rgba(8,9,12,.55)', textShadow: 'none'}}>{et.texte}</div>
            </div>
          );
        if (et.style === 'accroche')   // même accroche que les autres vidéos : Inter, deux lignes, la dernière en cyan (« \n » sépare les lignes)
          return (
            <div key={i} style={{position: 'absolute', left: 64, width: 900, top: 300, font: '600 54px/1.12 Inter', letterSpacing: '-.02em',
              textShadow: ombre, opacity: interpolate(t, [et.fin - 0.3, et.fin], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
              {et.texte.split('\n').map((l, j, tout) => (
                <div key={j} style={{color: j === tout.length - 1 ? C.cyan : C.blanc}}>{fr(l)}</div>
              ))}
            </div>
          );
        if (et.style === 'compte')
          return (
            <div key={i} style={{...base, top: 560, font: '600 280px/1 Inter', color: C.cyan, letterSpacing: '-.04em'}}>{et.texte}</div>
          );
        if (et.style === 'titre')
          return (
            <div key={i} style={{...base, top: 520, textAlign: 'center'}}>
              {et.sur ? <div style={{font: '500 40px/1.2 Inter', color: C.blanc, marginBottom: 10}}>{et.sur}</div> : null}
              <div style={{font: '600 104px/1.0 Inter', letterSpacing: '-.03em', color: C.blanc}}>{fr(et.texte)}</div>
            </div>
          );
        return (
          <div key={i} style={{...base, top: 790}}>
            <div style={{font: '600 40px/1 Inter', padding: '14px 30px', borderRadius: 999, background: C.cyan, color: C.abyss, textShadow: 'none'}}>{fr(et.texte)}</div>
          </div>
        );
      })}

      {/* Fiches à droite de Lucie */}
      {p.fiches.map((fi, i) => {
        if (t < fi.debut || t >= fi.fin || f >= debutCarte) return null;
        const pop = spring({frame: f - Math.round(fi.debut * fps), fps, config: {damping: 12, mass: 0.5}});
        const sortie = interpolate(t, [fi.fin - 0.2, fi.fin], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div key={i} style={{position: 'absolute', left: 500, width: 400, top: 1110, opacity: Math.min(pop, sortie),
            transform: `translateY(${(1 - pop) * 30}px) scale(${0.9 + 0.1 * pop})`, transformOrigin: 'left top'}}>
            <div style={{font: '600 26px/1 Inter', letterSpacing: '.01em', color: C.cyan, marginBottom: 14}}>{fi.etiquette}</div>
            {fi.lignes.map((l, j) => (
              <div key={j} style={{font: `600 ${fi.grand ? 68 : 40}px/1.1 Inter`, letterSpacing: '-.02em',
                color: fi.grand && j === fi.lignes.length - 1 ? C.cyan : C.blanc}}>{fr(l)}</div>
            ))}
          </div>
        );
      })}

      {/* Lucie et ses effets manga */}
      {f < debutCarte ? (
        <>
          <svg width={1080} height={1920} style={{position: 'absolute'}}>
            {t < 0.6
              ? Array.from({length: 18}, (_, i) => {
                  const y = 1100 + ((i * 131) % 520);
                  const l = 140 + ((i * 89) % 260);
                  const x0 = x + 140 + ((i * 53) % 160);
                  return <line key={i} x1={x0} y1={y} x2={x0 + l} y2={y} stroke={C.blanc} strokeWidth={i % 3 === 0 ? 4 : 2} opacity={interpolate(t, [0, 0.4, 0.6], [0.6, 0.6, 0])} />;
                })
              : null}
            {t > 0.42 && t < 0.82 ? (
              <ellipse cx={x - 20} cy={SOL + 2} rx={interpolate(t, [0.42, 0.82], [50, 200])} ry={interpolate(t, [0.42, 0.82], [7, 22])} fill="none" stroke={C.blanc} strokeWidth={3} opacity={interpolate(t, [0.42, 0.82], [0.7, 0])} />
            ) : null}
          </svg>
          {/* Halo derrière Lucie : un chat noir sur fond noir disparaîtrait */}
          <div style={{position: 'absolute', left: x - 330, top: SOL - 720, width: 660, height: 800,
            background: 'radial-gradient(ellipse at 50% 55%, rgba(0,210,255,.13) 0, rgba(0,210,255,.05) 45%, rgba(0,210,255,0) 70%)'}} />
          <div style={{position: 'absolute', inset: 0, filter: 'drop-shadow(0 0 2px rgba(240,242,245,.7)) drop-shadow(0 0 16px rgba(0,210,255,.35))'}}>
            {couches.map((c) => (
              <div key={c.id} style={{position: 'absolute', inset: 0, opacity: c.opacite, filter: c.flou > 0.05 ? `blur(${c.flou.toFixed(2)}px)` : undefined}}>
                <Lucie e={c.e} id={c.id} />
              </div>
            ))}
          </div>
          {/* Traits de mouvement pendant un changement de pose */}
          {pic > 0.05 ? (
            <svg width={1080} height={1920} style={{position: 'absolute'}}>
              {[-1, 1].flatMap((cote) =>
                [0, 1, 2].map((j) => {
                  const y = SOL - 470 + j * 70;
                  const x0 = x + cote * (170 + j * 18);
                  return <line key={`${cote}${j}`} x1={x0} y1={y} x2={x0 + cote * (50 + 30 * pic)} y2={y - 26} stroke={C.blanc} strokeWidth={3} strokeLinecap="round" opacity={0.55 * pic} />;
                }),
              )}
            </svg>
          ) : null}
          <svg width={1080} height={1920} style={{position: 'absolute'}}>
            <g transform={`translate(${tete.x} ${tete.y})`}>
              {p.effets.map((ef, i) => {
                if (ef.type === 'exclamation')
                  return (
                    <g key={i} opacity={entre(t, ef.t, ef.t + 0.6, 0.08)} transform="translate(-8 -120)">
                      <path d="M 0 -30 L 0 10" stroke={C.blanc} strokeWidth={10} strokeLinecap="round" />
                      <circle cx={0} cy={30} r={6} fill={C.blanc} />
                    </g>
                  );
                if (ef.type === 'impact') {
                  const k = interpolate(t, [ef.t, ef.t + 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
                  return t < ef.t || t > ef.t + 0.5 ? null : (
                    <g key={i} opacity={1 - k}>
                      {Array.from({length: 12}, (_, j) => {
                        const a = (j / 12) * Math.PI * 2;
                        const r0 = 110 + 40 * k;
                        const r1 = r0 + 50 + (j % 2) * 30;
                        return <line key={j} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1} stroke={C.cyan} strokeWidth={5} strokeLinecap="round" />;
                      })}
                    </g>
                  );
                }
                if (ef.type === 'eclat')
                  return (
                    <g key={i} opacity={entre(t, ef.t, ef.t + 0.55, 0.1)} transform={`translate(120 -60) scale(${interpolate(t, [ef.t, ef.t + 0.27, ef.t + 0.55], [0.3, 1.1, 0.3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`}>
                      <path d="M 0 -22 L 5 -5 L 22 0 L 5 5 L 0 22 L -5 5 L -22 0 L -5 -5 Z" fill={C.blanc} />
                    </g>
                  );
                return (
                  <g key={i} opacity={entre(t, ef.t, ef.t + 0.8)} transform={`translate(105 ${-70 + (t - ef.t) * 40})`}>
                    <path d="M 0 -24 Q 16 0 12 12 Q 0 24 -12 12 Q -16 0 0 -24 Z" fill="#cfeef8" stroke="#000" strokeWidth={4} />
                  </g>
                );
              })}
            </g>
          </svg>
        </>
      ) : null}

      {/* Sous-titres : une ligne, centrés, sous la bande */}
      {st && f < debutCarte ? (
        <div style={{position: 'absolute', left: 64, width: 952, top: SOUS_TITRES, textAlign: 'center', font: '600 54px/1.24 Inter', textShadow: ombre}}>
          {fr(st.texte)}
        </div>
      ) : null}

      {p.dureeCarte > 0 ? (
        <Sequence from={debutCarte}>
          <Carte titre="" afficherTitre={false} question={p.question} credit={p.credit} />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};
