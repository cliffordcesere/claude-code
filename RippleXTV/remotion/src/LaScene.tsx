import {AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {CalculateMetadataFunction} from 'remotion';
import {Lucie} from './Lucie';
import type {EtatLucie, NomPose} from './Lucie';

// Modèle « La scène » (Vibrer) : un extrait, sous-titres courts, en-tête, puis carton final (question + X + signature).
// Règles : charte RippleXTV (décisions du 17 et du 18.12.2026). Les props viennent du plan.py de chaque vidéo.
export type Plan = {debut: number; fin: number; image: number; a: number};
export type SousTitre = {debut: number; fin: number; texte: string};
export type ScèneProps = {
  video: string; titre: string; rubrique: string; plans: Plan[]; sousTitres: SousTitre[];
  question: string; dureeVideo: number; dureeCarte: number; luminosite?: number;
  // Accroche écrite des premières secondes (la dernière ligne en cyan) ; titre caché = les gens le demandent en commentaire.
  accroche?: {lignes: string[]; duree: number}; afficherTitre?: boolean;
  // Lucie, muette (décision du 20.12 : elle est dans toutes les publications) : apparitions en temps absolus, carton compris.
  lucie?: {pose: NomPose; debut: number; fin: number; x: number; sol: number; hauteur: number}[];
};

export const SIGNATURE = "Il y a ce qu'on regarde. Et ce qui reste.";
export const C = {abyss: '#08090C', blanc: '#F0F2F5', cyan: '#00D2FF', gris: '#8B949E', corps: '#D5D9DF'};
export const polices = `
@font-face { font-family: "Syne"; font-weight: 700; src: url(${staticFile('assets/fonts/syne-latin-700-normal.woff')}) format("woff"); }
@font-face { font-family: "Syne"; font-weight: 700; src: url(${staticFile('assets/fonts/syne-latin-ext-700-normal.woff')}) format("woff"); unicode-range: U+0100-024F, U+0152-0153; }
@font-face { font-family: "Inter"; font-weight: 600; src: url(${staticFile('assets/fonts/inter-latin-600-normal.woff')}) format("woff"); }
@font-face { font-family: "Inter"; font-weight: 600; src: url(${staticFile('assets/fonts/inter-latin-ext-600-normal.woff')}) format("woff"); unicode-range: U+0100-024F, U+0152-0153; }
@font-face { font-family: "Space Mono"; src: url(${staticFile('assets/fonts/space-mono-latin-400-normal.woff')}) format("woff"); }`;
// Typographie française : espace insécable avant ? ! : ; (évite un « ? » seul en fin de ligne).
export const fr = (x: string) => x.replace(/ ([?!:;])/g, '\u00a0$1');
export const ombre = '0 3px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)';

export const calculerDuree: CalculateMetadataFunction<ScèneProps> = ({props}) => ({
  durationInFrames: Math.round((props.dureeVideo + props.dureeCarte) * 30),
});

export const LaScene: React.FC<ScèneProps> = (p) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const debutCarte = Math.round(p.dureeVideo * fps);
  const st = p.sousTitres.find((s) => t >= s.debut && t < s.fin);
  return (
    <AbsoluteFill style={{backgroundColor: C.abyss, color: C.blanc}}>
      <style>{polices}</style>
      {p.plans.map((pl, i) => (
        <Sequence key={i} from={Math.round(pl.a * fps)} durationInFrames={Math.round((pl.fin - pl.debut) * fps)}>
          <OffthreadVideo src={staticFile(p.video)} startFrom={Math.round(pl.image * fps)}
            // Fondu sonore de 4 images à chaque coupe, pour que la musique ne claque pas d'un plan à l'autre.
            volume={(i) => (p.plans.length > 1 ? interpolate(i, [0, 4, (pl.fin - pl.debut) * fps - 4, (pl.fin - pl.debut) * fps], [pl.a === 0 ? 1 : 0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1)}
            style={{width: 1080, height: 1920, objectFit: 'cover', filter: `brightness(${p.luminosite ?? 1.08}) contrast(1.05) saturate(1.05)`}} />
        </Sequence>
      ))}
      {/* Voile : lisibilité de l'en-tête et des sous-titres */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,9,12,.75) 0, rgba(8,9,12,0) 320px, rgba(8,9,12,0) 1000px, rgba(8,9,12,.55) 1220px, rgba(8,9,12,.55) 1480px, rgba(8,9,12,0) 1640px)'}} />
      <div style={{position: 'absolute', left: 64, right: 64, top: 172, display: 'flex', justifyContent: 'space-between',
        font: '400 30px/1 "Space Mono"', letterSpacing: '.08em', textTransform: 'uppercase', textShadow: ombre}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <Img src={staticFile('assets/logos/RXTV_monogramme_blanc_v01.svg')} style={{height: 38}} />RippleXTV
        </div>
        <div style={{color: C.cyan}}>{p.rubrique}</div>
      </div>
      {p.afficherTitre !== false ? (
        <div style={{position: 'absolute', left: 64, top: 222, font: '700 44px/1 Syne', textTransform: 'uppercase', textShadow: ombre}}>{p.titre}</div>
      ) : null}
      {p.accroche && t < p.accroche.duree ? (
        <div style={{position: 'absolute', left: 64, width: 952, top: 300, font: '700 66px/1.08 Syne', textTransform: 'uppercase', textShadow: ombre,
          opacity: interpolate(t, [p.accroche.duree - 0.3, p.accroche.duree], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          {p.accroche.lignes.map((l, i) => (
            <div key={i} style={{color: i === p.accroche!.lignes.length - 1 ? C.cyan : C.blanc}}>{fr(l)}</div>
          ))}
        </div>
      ) : null}
      {st && f < debutCarte ? (
        <div style={{position: 'absolute', left: 64, width: 952, top: 1250, textAlign: 'center', font: '600 54px/1.24 Inter', textShadow: ombre}}>
          {fr(st.texte)}
        </div>
      ) : null}
      <Sequence from={debutCarte}>
        <Carte {...p} />
      </Sequence>
      {(p.lucie ?? []).map((l, i) => (t >= l.debut && t < l.fin ? <LucieMuette key={i} l={l} t={t} id={`l${i}`} /> : null))}
    </AbsoluteFill>
  );
};

// Lucie qui passe sans parler : entrée en bondissant depuis la droite, respiration, clignements, sortie en glissant.
const LucieMuette: React.FC<{l: NonNullable<ScèneProps['lucie']>[number]; t: number; id: string}> = ({l, t, id}) => {
  const {fps} = useVideoConfig();
  const u = t - l.debut;
  const reste = l.fin - t;
  const entree = spring({frame: Math.round(u * fps), fps, config: {damping: 13, mass: 0.5}});
  const sortie = interpolate(reste, [0, 0.3], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const x = l.x + (1 - entree) * 420 + sortie * 520;
  const saut = u < 0.4 ? -Math.sin((u / 0.4) * Math.PI) * 60 : 0;
  const pose = Math.max(0, Math.sin(Math.min(1, Math.max(0, (u - 0.4) / 0.2)) * Math.PI));
  const e: EtatLucie = {
    x, sol: l.sol + saut, ecrase: 1 + 0.009 * Math.sin((u / 3.6) * Math.PI * 2) - 0.05 * pose, etire: 1,
    corps: Math.sin(u * 1.2) * 0.6, tete: 1.2 * Math.sin(u * 1.37 + 0.4) + 0.7 * Math.sin(u * 2.29 + 1.9), hoche: 0,
    queue: Math.sin(u * Math.PI * 2 * 0.6) * 7, ferme: [1.3, 2.9, 4.6].some((c) => u > c && u < c + 0.12) ? 1 : 0,
    b: {w: 30, h: 0}, pose: l.pose,
  };
  const k = l.hauteur / 636;
  return (
    <AbsoluteFill style={{opacity: 1 - sortie}}>
      <div style={{position: 'absolute', left: l.x - 260, top: l.sol - l.hauteur - 60, width: 520, height: l.hauteur + 100,
        background: 'radial-gradient(ellipse at 50% 55%, rgba(0,210,255,.16) 0, rgba(0,210,255,.05) 45%, rgba(0,210,255,0) 70%)'}} />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${k})`, transformOrigin: `${x}px ${l.sol}px`,
        filter: 'drop-shadow(0 0 2px rgba(240,242,245,.75)) drop-shadow(0 0 14px rgba(0,210,255,.4))'}}>
        <Lucie e={e} id={id} />
      </div>
    </AbsoluteFill>
  );
};

export const Carte: React.FC<Pick<ScèneProps, 'titre' | 'question' | 'afficherTitre'> & {credit?: string}> = (p) => {
  const f = useCurrentFrame();
  const fondu = interpolate(f, [0, 6], [0, 1], {extrapolateRight: 'clamp'});
  const sig = interpolate(f, [30, 42], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: C.abyss, opacity: fondu}}>
      {p.afficherTitre !== false ? (
        <div style={{position: 'absolute', left: 64, top: 640, font: '400 28px/1 "Space Mono"', letterSpacing: '.12em', textTransform: 'uppercase', color: C.corps}}>{p.titre}</div>
      ) : null}
      <div style={{position: 'absolute', left: 64, width: 836, top: 700, font: '700 92px/1.04 Syne', textTransform: 'uppercase', color: C.cyan}}>{fr(p.question)}</div>
      <div style={{position: 'absolute', left: 64, width: 836, top: 1180, opacity: sig, display: 'flex', alignItems: 'center', gap: 28}}>
        <Img src={staticFile('assets/logos/RXTV_monogramme_blanc_v01.svg')} style={{height: 84}} />
        <div style={{font: '700 40px/1.15 Syne', textTransform: 'uppercase'}}>
          {/* La signature en deux temps, la seconde moitié en cyan (comme l'image de lancement du canal). */}
          <div>{SIGNATURE.split('. ')[0]}.</div>
          <div style={{color: C.cyan}}>{SIGNATURE.split('. ')[1]}</div>
        </div>
      </div>
      {p.credit ? (
        <div style={{position: 'absolute', left: 64, top: 1340, opacity: sig, font: '400 24px/1 "Space Mono"', letterSpacing: '.06em', color: C.gris}}>{p.credit}</div>
      ) : null}
    </AbsoluteFill>
  );
};
