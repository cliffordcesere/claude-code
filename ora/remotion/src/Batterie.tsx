// ORA — « Batterie : 4 idées reçues, vrai ou faux » (2026-12-27). Motion design pur, sans images filmées.
// 1080×1920, 30 i/s. Zones sûres TikTok : rien d'important au-dessus de y=210, sous y=1480,
// ni à droite de x=940 entre y=700 et 1700.
// Minutage provisoire (sans voix) : à recaler sur la voix du propriétaire (durées des scènes,
// « temps » des phrases et des temps forts). Personnalité : sobre, corporate ; un seul moment
// énergique par scène, le verdict.
import { loadFont } from '@remotion/fonts';
import React from 'react';
import { AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

loadFont({ family: 'Jost', url: staticFile('Jost-Variable.ttf'), weight: '100 900' });

const NOIR = '#0B0B0B';
const BLANC = '#FAFAFA';
const GRIS = '#9A9A9A';
const GRIS_FONCE = '#2A2A2A';
const CUIVRE = '#B87333';

const entree = Easing.bezier(0.05, 0.7, 0.1, 1);
const doux = Easing.bezier(0.2, 0, 0, 1);
const pop = Easing.bezier(0.175, 0.885, 0.32, 1.275);
const B = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const de = (t: number, a: number, d = 0.35, e = entree) => interpolate(t, [a, a + d], [0, 1], { ...B, easing: e });

type Phrase = { de: number; a: number; texte: string }; // « *mot » = mot en cuivre
type Scene = {
  nom: string;
  duree: number;
  compteur?: string;
  idee?: string[]; // lignes de l'idée reçue
  verdict?: { mot: string; t: number; barre: boolean; cuivre?: boolean; sous?: string };
  phrases: Phrase[];
  Visuel: React.FC<{ t: number }>;
};

// ---------- Illustrations ----------

const Batterie: React.FC<{ niveau: number; charge?: number; alerte?: number; x?: number; y?: number; w?: number }> = ({
  niveau, charge = 0, alerte = 0, x = 540, y = 1000, w = 560,
}) => {
  const h = w * 0.46;
  const n = Math.max(0, Math.min(100, niveau));
  const tremble = alerte > 0 ? Math.sin(alerte * 40) * 6 * (1 - Math.min(1, alerte / 0.5)) : 0;
  return (
    <div style={{ position: 'absolute', left: x - w / 2 + tremble, top: y - h / 2, width: w + 34, height: h }}>
      <div style={{ position: 'absolute', inset: 0, right: 34, border: `10px solid ${BLANC}`, borderRadius: 44 }} />
      <div style={{ position: 'absolute', right: 0, top: h * 0.3, width: 26, height: h * 0.4, background: BLANC, borderRadius: '0 14px 14px 0' }} />
      <div
        style={{
          position: 'absolute', left: 22, top: 22, bottom: 22, width: `calc((100% - 34px - 44px) * ${n / 100})`,
          background: n <= 15 ? '#5A5A5A' : BLANC, borderRadius: 22,
        }}
      />
      <div
        style={{
          position: 'absolute', inset: 0, right: 34, display: 'flex', alignItems: 'center', justifyContent: 'center',
          font: `700 ${w * 0.2}px Jost`, color: BLANC, mixBlendMode: 'difference',
        }}
      >
        {Math.round(n)} %
      </div>
      {charge > 0 ? (
        <svg width={w * 0.22} height={w * 0.22} viewBox="0 0 24 24" style={{ position: 'absolute', left: w / 2 - w * 0.11 - 17, top: -w * 0.27, opacity: charge, scale: String(0.6 + 0.4 * charge) }}>
          <path d="M13 2 4 14h7l-1 8 9-12h-7z" fill={CUIVRE} />
        </svg>
      ) : null}
    </div>
  );
};

const Triangle: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{ position: 'absolute', left: x - s / 2, top: y - s / 2, opacity: o, scale: String(0.7 + 0.3 * o) }}>
    <path d="M12 3 2 21h20z" fill="none" stroke={CUIVRE} strokeWidth={1.8} strokeLinejoin="round" />
    <path d="M12 9.5v5.5M12 17.6v.4" stroke={CUIVRE} strokeWidth={2} strokeLinecap="round" />
  </svg>
);

const Etiquette: React.FC<{ x: number; y: number; o: number; children: React.ReactNode; couleur?: string }> = ({ x, y, o, children, couleur = GRIS }) => (
  <div style={{ position: 'absolute', left: x - 300, width: 600, top: y, textAlign: 'center', font: '500 40px Jost', color: couleur, opacity: o, translate: `0px ${(1 - o) * 16}px` }}>
    {children}
  </div>
);

const VisuelZero: React.FC<{ t: number }> = ({ t }) => {
  // 0 → 1,6 s : la batterie se vide ; 2,9 s : avant / aujourd'hui ; 5,3 s : le zéro l'abîme ; 7,2 s : recharge.
  const vidange = interpolate(t, [0, 1.6], [100, 0], { ...B, easing: Easing.bezier(0.4, 0, 0.6, 1) });
  const comparer = de(t, 2.9) * (1 - de(t, 5.1, 0.25, doux));
  const recharge = interpolate(t, [7.2, 8.6], [0, 62], { ...B, easing: doux });
  const niveau = t < 7.2 ? vidange : recharge;
  const principal = 1 - comparer;
  return (
    <>
      <div style={{ opacity: principal, scale: String(0.9 + 0.1 * principal) }}>
        <Batterie niveau={niveau} charge={de(t, 7.2, 0.3)} alerte={t > 5.3 && t < 7.2 ? t - 5.3 : 0} y={1010} />
        <Triangle x={540} y={1250} s={110} o={de(t, 5.3, 0.3, pop) * (1 - de(t, 7.1, 0.2, doux))} />
      </div>
      <div style={{ opacity: comparer }}>
        {/* Avant : pile au nickel ; aujourd'hui : batterie de téléphone */}
        <div style={{ position: 'absolute', left: 150, top: 820, width: 150, height: 330, border: `9px solid ${GRIS}`, borderRadius: 26, translate: `${(1 - comparer) * -30}px 0px` }}>
          <div style={{ position: 'absolute', left: 40, top: -34, width: 52, height: 24, background: GRIS, borderRadius: '8px 8px 0 0' }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 120, height: 18, background: GRIS }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 160, height: 18, background: GRIS }} />
        </div>
        <svg width={170} height={170} viewBox="0 0 24 24" style={{ position: 'absolute', left: 140, top: 900, opacity: de(t, 3.6, 0.3) }}>
          <path d="M5 5l14 14M19 5 5 19" stroke={CUIVRE} strokeWidth={1.6} strokeLinecap="round" />
        </svg>
        <Etiquette x={225} y={1190} o={comparer}>Avant</Etiquette>
        <div style={{ position: 'absolute', left: 470, top: 790, width: 230, height: 420, border: `10px solid ${BLANC}`, borderRadius: 44, translate: `${(1 - comparer) * 30}px 0px` }}>
          <div style={{ position: 'absolute', left: 18, right: 18, bottom: 18, height: '55%', background: BLANC, borderRadius: 22 }} />
        </div>
        <Etiquette x={585} y={1240} o={comparer} couleur={BLANC}>Aujourd’hui</Etiquette>
      </div>
    </>
  );
};

const VisuelNuit: React.FC<{ t: number }> = ({ t }) => {
  const niveau = interpolate(t, [0.2, 4.2], [64, 100], { ...B, easing: doux });
  const pleine = de(t, 4.2, 0.3);
  const carte = de(t, 4.9, 0.45);
  const bascule = de(t, 6.4, 0.18, doux);
  const etoiles = [[210, 760], [330, 690], [800, 720], [870, 840], [160, 900]];
  return (
    <>
      <svg width={150} height={150} viewBox="0 0 24 24" style={{ position: 'absolute', left: 690, top: 640, rotate: `${Math.sin(t * 0.8) * 3}deg` }}>
        <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" fill={GRIS} />
      </svg>
      {etoiles.map(([x, y], i) => (
        <div key={i} style={{ position: 'absolute', left: x, top: y, width: 10, height: 10, borderRadius: 5, background: GRIS, opacity: 0.35 + 0.35 * Math.sin(t * 2 + i * 1.7) }} />
      ))}
      <div style={{ opacity: 1 - carte, scale: String(1 - 0.1 * carte) }}>
        <Batterie niveau={niveau} charge={1 - pleine} y={1010} />
        <Etiquette x={540} y={1170} o={pleine * (1 - carte)} couleur={BLANC}>Charge arrêtée à 100 %</Etiquette>
      </div>
      <div
        style={{
          position: 'absolute', left: 90, width: 820, top: 920, height: 180, borderRadius: 40, background: '#161616', border: `2px solid ${GRIS_FONCE}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 44px', opacity: carte, translate: `0px ${(1 - carte) * 60}px`,
          font: '500 52px Jost', color: BLANC,
        }}
      >
        Recharge optimisée
        <div style={{ position: 'relative', width: 130, height: 74, borderRadius: 37, background: bascule > 0.5 ? CUIVRE : '#3A3A3A' }}>
          <div style={{ position: 'absolute', top: 7, left: 7 + 56 * bascule, width: 60, height: 60, borderRadius: 30, background: BLANC }} />
        </div>
      </div>
    </>
  );
};

const Icone: React.FC<{ type: 'soleil' | 'oreiller' | 'manette' }> = ({ type }) => (
  <svg width={150} height={150} viewBox="0 0 24 24" fill="none" stroke={BLANC} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    {type === 'soleil' ? (
      <>
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
      </>
    ) : type === 'oreiller' ? (
      <path d="M4 8c0-1.5 1-2.5 2.5-2.5 2 .6 9 .6 11 0C19 5.5 20 6.5 20 8c-.6 2.6-.6 5.4 0 8 0 1.5-1 2.5-2.5 2.5-2-.6-9-.6-11 0C5 18.5 4 17.5 4 16c.6-2.6.6-5.4 0-8z" />
    ) : (
      <>
        <path d="M7 8h10a4 4 0 0 1 3.9 3.1l.9 4.1a2.6 2.6 0 0 1-4.5 2.2L15.6 16H8.4l-1.7 1.4a2.6 2.6 0 0 1-4.5-2.2l.9-4.1A4 4 0 0 1 7 8z" />
        <path d="M8 10.5v3M6.5 12h3M15.5 11.2h.01M17.5 12.8h.01" />
      </>
    )}
  </svg>
);

const VisuelChaleur: React.FC<{ t: number }> = ({ t }) => {
  const montee = interpolate(t, [0.3, 4.0], [0, 1], { ...B, easing: doux });
  const temp = Math.round(24 + 11 * montee);
  const tuiles = [['soleil', 6.9], ['oreiller', 8.0], ['manette', 9.0]] as const;
  const descend = de(t, 5.9, 0.45, doux);
  return (
    <>
      <div style={{ scale: String(1 - 0.4 * descend), transformOrigin: '540px 700px' }}>
        {/* Thermomètre */}
        <div style={{ position: 'absolute', left: 250, top: 700, width: 90, height: 420, borderRadius: 45, border: `9px solid ${BLANC}` }}>
          <div style={{ position: 'absolute', left: 18, right: 18, bottom: 18, height: `${20 + 70 * montee}%`, borderRadius: 30, background: montee > 0.95 ? CUIVRE : BLANC }} />
        </div>
        <div style={{ position: 'absolute', left: 225, top: 1080, width: 140, height: 140, borderRadius: 70, background: montee > 0.95 ? CUIVRE : BLANC }} />
        <div style={{ position: 'absolute', left: 420, top: 800, font: '800 190px/1 Jost', color: BLANC }}>
          {temp} °C
        </div>
        <div style={{ position: 'absolute', left: 430, top: 1010, font: '500 44px Jost', color: GRIS, opacity: de(t, 4.2, 0.3) }}>
          Dégâts définitifs
        </div>
      </div>
      {tuiles.map(([type, t0], i) => {
        const o = de(t, t0, 0.35, pop);
        const barre = de(t, t0 + 0.25, 0.25, doux);
        return (
          <div key={type} style={{ position: 'absolute', left: 140 + i * 280, top: 1060, width: 200, height: 200, borderRadius: 40, background: '#161616', border: `2px solid ${GRIS_FONCE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, scale: String(0.85 + 0.15 * o), overflow: 'hidden' }}>
            <Icone type={type} />
            <div style={{ position: 'absolute', left: '50%', top: '50%', width: 300 * barre, height: 10, marginLeft: -150, marginTop: -5, background: CUIVRE, rotate: '-45deg', transformOrigin: 'center', borderRadius: 5 }} />
          </div>
        );
      })}
    </>
  );
};

const Chargeur: React.FC<{ x: number; o: number; ok: boolean; texte: string; t: number }> = ({ x, o, ok, texte, t }) => (
  <div style={{ position: 'absolute', left: x - 160, top: 760, width: 320, opacity: o, translate: `0px ${(1 - o) * 50}px` }}>
    <div style={{ position: 'absolute', left: 105, top: 0, width: 22, height: 70, background: ok ? BLANC : GRIS, borderRadius: 6 }} />
    <div style={{ position: 'absolute', left: 193, top: 0, width: 22, height: 70, background: ok ? BLANC : GRIS, borderRadius: 6 }} />
    <div style={{ position: 'absolute', left: 40, top: 60, width: 240, height: 240, borderRadius: 40, border: `10px solid ${ok ? BLANC : GRIS}` }} />
    <div style={{ position: 'absolute', left: 205, top: 230, width: 110, height: 110, borderRadius: 55, background: NOIR, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(0.8 + 0.2 * Math.min(1, o + Math.sin(t * 3) * 0.05)) }}>
      <svg width={96} height={96} viewBox="0 0 24 24">
        {ok ? (
          <>
            <circle cx="12" cy="12" r="10" fill={BLANC} />
            <path d="m7.5 12.3 3 3 6-6.3" stroke={NOIR} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : (
          <>
            <path d="M12 3 2 21h20z" fill={CUIVRE} />
            <path d="M12 9.5v5.5M12 17.6v.4" stroke={NOIR} strokeWidth={2.2} strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
    <div style={{ position: 'absolute', left: -40, right: -40, top: 380, textAlign: 'center', font: '500 40px/1.25 Jost', color: ok ? BLANC : GRIS }}>{texte}</div>
  </div>
);

const VisuelChargeur: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Chargeur x={290} o={de(t, 0.4, 0.4)} ok texte="Aux normes de sécurité" t={t} />
    <Chargeur x={760} o={de(t, 5.6, 0.4, pop)} ok={false} texte="Sans marque, petit prix" t={t} />
  </>
);

// ---------- Scènes (minutage provisoire, secondes depuis le début de chaque scène) ----------

const SCENES: Scene[] = [
  {
    nom: '1 · Vider à 0 %', duree: 9.4, compteur: '1/4',
    idee: ['Vider la batterie à 0 %', 'avant de recharger'],
    verdict: { mot: 'FAUX', t: 2.2, barre: true },
    phrases: [
      { de: 0.15, a: 2.6, texte: 'Vider la batterie à zéro avant de recharger : *faux.' },
      { de: 2.9, a: 5.0, texte: 'Ça, c’était pour les vieilles batteries.' },
      { de: 5.3, a: 6.9, texte: 'Aujourd’hui, le zéro l’abîme.' },
      { de: 7.2, a: 8.9, texte: 'Rechargez quand vous voulez.' },
    ],
    Visuel: VisuelZero,
  },
  {
    nom: '2 · Charger la nuit', duree: 7.6, compteur: '2/4',
    idee: ['Charger toute la nuit', 'abîme la batterie'],
    verdict: { mot: 'PAS GRAVE', t: 1.4, barre: true },
    phrases: [
      { de: 0.1, a: 2.0, texte: 'Charger toute la nuit : *pas *grave.' },
      { de: 2.3, a: 4.6, texte: 'Le téléphone s’arrête tout seul à 100 %.' },
      { de: 4.9, a: 7.2, texte: 'Laissez juste la *recharge *optimisée activée.' },
    ],
    Visuel: VisuelNuit,
  },
  {
    nom: '3 · La chaleur', duree: 10.0, compteur: '3/4',
    idee: ['La chaleur', 'use la batterie'],
    verdict: { mot: 'VRAI', t: 1.0, barre: false, cuivre: true },
    phrases: [
      { de: 0.1, a: 2.4, texte: 'La chaleur : *vrai, c’est le vrai danger.' },
      { de: 2.7, a: 5.6, texte: 'Au-dessus de *35 *degrés, les dégâts sont définitifs.' },
      { de: 5.9, a: 9.4, texte: 'Pas de charge au soleil, ni sous l’oreiller, ni en jouant.' },
    ],
    Visuel: VisuelChaleur,
  },
  {
    nom: '4 · Chargeur', duree: 8.8, compteur: '4/4',
    idee: ['Un chargeur', 'pas d’origine abîme', 'la batterie'],
    verdict: { mot: 'FAUX', t: 3.3, barre: true, sous: 's’il respecte les normes' },
    phrases: [
      { de: 0.1, a: 4.6, texte: 'Un chargeur qui n’est pas d’origine abîme la batterie : *faux, s’il respecte les normes.' },
      { de: 4.9, a: 8.3, texte: 'Un chargeur sans marque à petit prix, là, c’est *risqué.' },
    ],
    Visuel: VisuelChargeur,
  },
];
const FIN = { duree: 5.6, phrases: [{ de: 0.2, a: 5.2, texte: 'Enregistrez cette vidéo, et envoyez-la à quelqu’un qui charge son téléphone en jouant.' }] };

const DEBUTS = SCENES.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + SCENES[i - 1].duree], []);
const DEBUT_FIN = DEBUTS[DEBUTS.length - 1] + SCENES[SCENES.length - 1].duree;
export const DUREE_BATTERIE = DEBUT_FIN + FIN.duree;

// Sous-titres provisoires : chaque mot reçoit une part de sa phrase proportionnelle à sa longueur.
type Mot = { mot: string; t0: number; t1: number; acc: boolean };
const motsDe = (phrases: Phrase[], decale: number): Mot[] =>
  phrases.flatMap((p) => {
    const ms = p.texte.split(' ').filter((m) => m !== ':');
    const poids = ms.map((m) => m.replace('*', '').length + 2);
    const total = poids.reduce((a, b) => a + b, 0);
    let t = p.de;
    return ms.map((m, i) => {
      const d = ((p.a - p.de) * poids[i]) / total;
      const r = { mot: m.replace('*', ''), t0: decale + t, t1: decale + t + d, acc: m.startsWith('*') };
      t += d;
      return r;
    });
  });
const MOTS: Mot[] = [...SCENES.flatMap((s, i) => motsDe(s.phrases, DEBUTS[i])), ...motsDe(FIN.phrases, DEBUT_FIN)];

// ---------- Mise en page commune ----------

const Titre: React.FC<{ s: Scene; t: number; premiere: boolean }> = ({ s, t, premiere }) => {
  const e = premiere ? 1 : de(t, 0, 0.4);
  const v = s.verdict!;
  const barre = v.barre ? interpolate(t, [v.t + 0.05, v.t + 0.4], [0, 1], { ...B, easing: doux }) : 0;
  return (
    <div style={{ position: 'absolute', left: 70, right: 70, top: 210, color: BLANC, opacity: e, translate: `0px ${(1 - e) * 40}px` }}>
      <div style={{ display: 'flex', gap: 18, alignItems: 'baseline', font: '500 30px Jost', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B9B9B9', marginBottom: 14 }}>
        <span style={{ color: CUIVRE }}>{s.compteur}</span> Batterie · vrai ou faux
      </div>
      {s.idee!.map((l, i, all) => (
        <div key={l} style={{ position: 'relative', display: 'table', whiteSpace: 'nowrap', font: '700 72px/1.08 Jost', color: barre > 0.5 ? '#8A8A8A' : BLANC }}>
          {i === 0 ? '« ' : ''}{l}{i === all.length - 1 ? ' »' : ''}
          <div style={{ position: 'absolute', left: -6, top: '54%', height: 9, width: `calc((100% + 12px) * ${barre})`, background: CUIVRE, borderRadius: 5 }} />
        </div>
      ))}
    </div>
  );
};

const Verdict: React.FC<{ s: Scene; t: number }> = ({ s, t }) => {
  const v = s.verdict!;
  const o = de(t, v.t, 0.3, pop);
  const ombre = de(t, v.t + 0.05, 0.35);
  return (
    <>
    <div style={{ position: 'absolute', left: 70, top: 560, opacity: Math.min(1, o * 3), scale: String(1.35 - 0.35 * o), rotate: `${-5 * o}deg`, transformOrigin: 'left center' }}>
      <span
        style={{
          display: 'inline-block', padding: '6px 34px 12px', borderRadius: 22, border: `6px solid ${v.cuivre ? CUIVRE : BLANC}`,
          font: '800 96px/1.05 Jost', color: v.cuivre ? CUIVRE : BLANC, boxShadow: `0 ${18 * ombre}px ${40 * ombre}px rgba(0,0,0,0.6)`,
        }}
      >
        {v.mot}
      </span>
    </div>
    {v.sous ? <div style={{ position: 'absolute', left: 430, top: 600, font: '500 46px/1.15 Jost', color: BLANC, opacity: de(t, v.t + 0.3, 0.3), translate: `${(1 - de(t, v.t + 0.3, 0.3)) * 20}px 0px` }}>{v.sous}</div> : null}
    </>
  );
};

const SceneVue: React.FC<{ s: Scene; premiere: boolean }> = ({ s, premiere }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sortie = interpolate(t, [s.duree - 0.25, s.duree], [0, 1], { ...B, easing: Easing.bezier(0.3, 0, 1, 1) });
  const entreeV = premiere ? 1 : de(t, 0.05, 0.45);
  const V = s.Visuel;
  return (
    <AbsoluteFill style={{ opacity: 1 - sortie, translate: `0px ${-sortie * 50}px` }}>
      <Titre s={s} t={t} premiere={premiere} />
      <Verdict s={s} t={t} />
      <AbsoluteFill style={{ opacity: entreeV, translate: `0px ${(1 - entreeV) * 70}px` }}>
        <V t={t} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Fond: React.FC = () => {
  // Couche d'ambiance : une lumière grise très douce qui dérive lentement.
  const frame = useCurrentFrame();
  const x = 50 + 12 * Math.sin(frame / 120);
  const y = 48 + 6 * Math.cos(frame / 150);
  return <AbsoluteFill style={{ background: `radial-gradient(circle at ${x}% ${y}%, #1A1A1A 0%, ${NOIR} 55%)` }} />;
};

const SousTitres: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const m = MOTS.find((w) => t >= w.t0 && t < w.t1);
  if (!m) return null;
  const taille = Math.min(96, 800 / (m.mot.length * 0.56));
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 1325, textAlign: 'center' }}>
      <span
        style={{
          display: 'inline-block', padding: '2px 28px 12px', borderRadius: 24, background: 'rgba(8,8,8,0.82)',
          font: `800 ${taille}px/1.1 Jost`, color: m.acc ? CUIVRE : BLANC,
          scale: String(interpolate(t - m.t0, [0, 0.12], [1.18, 1], { ...B, easing: entree })),
        }}
      >
        {m.mot}
      </span>
    </div>
  );
};

const Pictogramme: React.FC<{ type: 'favori' | 'partage' }> = ({ type }) => (
  <svg width={70} height={70} viewBox="0 0 24 24" fill="none" stroke={BLANC} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round">
    {type === 'favori' ? <path d="M6 3h12v18l-6-4.5L6 21z" /> : <path d="M13 4l8 7-8 7v-4C8 14 5 16 3 20c0-6 3-11 10-12z" />}
  </svg>
);

const Fin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ligne = (t0: number) => ({ opacity: de(t, t0, 0.25), translate: `${(1 - de(t, t0, 0.3)) * -40}px 0px` });
  const fleche = (t0: number) => ({ opacity: de(t, t0 + 0.2, 0.2), translate: `${12 * Math.sin((t - t0) * Math.PI * 2.2)}px 0px` });
  return (
    <AbsoluteFill style={{ background: NOIR, color: BLANC, fontFamily: 'Jost', opacity: de(t, 0, 0.2, doux) }}>
      <Img src={staticFile('logo.png')} style={{ position: 'absolute', left: 540 - 130, top: 250, width: 260 }} />
      {([['favori', 'Enregistrez', 0.1], ['partage', 'Envoyez-la', 1.6]] as const).map(([ic, txt, t0], k) => (
        <div key={txt} style={{ position: 'absolute', left: 120, top: 740 + k * 150, display: 'flex', alignItems: 'center', gap: 30, fontSize: 64, fontWeight: 600, ...ligne(t0) }}>
          <Pictogramme type={ic} />
          {txt}
          <span style={{ color: CUIVRE, fontSize: 64, ...fleche(t0) }}>→</span>
        </div>
      ))}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1090, textAlign: 'center', fontSize: 44, fontWeight: 500 }}>WhatsApp +509 4630 2424</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1160, textAlign: 'center', fontSize: 32, fontWeight: 300, color: GRIS }}>Gérald Bataille</div>
    </AbsoluteFill>
  );
};

export const BatterieMythes: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: NOIR, fontFamily: 'Jost' }}>
      <Fond />
      {SCENES.map((s, i) => (
        <Sequence key={s.nom} name={s.nom} from={Math.round(DEBUTS[i] * fps)} durationInFrames={Math.round(s.duree * fps)}>
          <SceneVue s={s} premiere={i === 0} />
        </Sequence>
      ))}
      <Sequence name="Fin" from={Math.round(DEBUT_FIN * fps)}>
        <Fin />
      </Sequence>
      <SousTitres />
    </AbsoluteFill>
  );
};
