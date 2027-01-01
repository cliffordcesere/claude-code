// ORA — vœux 2027, version animée pour minuit (statut WhatsApp, story, TikTok). 1080×1920, 30 i/s, 9 s.
// Même idée que le flyer : un compteur. 2026 s'affiche, le 6 hésite, roule vers le haut et s'efface ;
// le 7 arrive par en dessous, en cuivre. Puis le texte, puis les contacts et le logo.
// Pilier MARQUE : tout centré. Tout reste au-dessus de y=1480 (interface TikTok) et sous y=250.
import { loadFont } from '@remotion/fonts';
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

loadFont({ family: 'Jost', url: staticFile('Jost-Variable.ttf'), weight: '100 900' });

const NOIR = '#0A0A0A';
const BLANC = '#FAFAFA';
const GRIS = '#8A8A8A';
const CUIVRE = '#B87333';
const B = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const sortie = Easing.bezier(0.2, 0, 0, 1);
const roule = Easing.bezier(0.65, 0, 0.35, 1);
export const DUREE_VOEUX = 9;

// Temps forts (secondes)
const T = { hesite: 1.35, roule: 1.8, pose: 2.55, titre: 2.9, merci: 3.5, contacts: 4.3, logo: 4.8 };

const apparait = (t: number, t0: number, d = 0.55) => interpolate(t, [t0, t0 + d], [0, 1], { ...B, easing: sortie });

export const Voeux2027: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Entrée de l'année : fondu + léger recul (ambiance « lumière qui s'allume »).
  const intro = apparait(t, 0, 0.9);
  // Le 6 : petite hésitation vers le bas, puis il roule vers le haut et devient un fantôme gris.
  const hesite = interpolate(t, [T.hesite, T.hesite + 0.2, T.roule], [0, 0.035, 0.035], { ...B, easing: sortie });
  const r = interpolate(t, [T.roule, T.pose], [0, 1], { ...B, easing: roule });
  const posY6 = 0.62 + hesite - r * (0.82 + hesite); // en em, dans la case du compteur
  const gris6 = r;
  // Le 7 : monte depuis le bas de la case, se pose.
  const posY7 = interpolate(t, [T.roule + 0.08, T.pose + 0.15], [1.62, 0.62], { ...B, easing: sortie });
  // La lumière s'intensifie un instant quand le 7 se pose.
  const eclat = interpolate(t, [T.pose - 0.1, T.pose + 0.25, T.pose + 1.6], [0, 1, 0.35], B);
  const lum = 0.05 + 0.045 * eclat + 0.015 * Math.sin(t * 1.1);

  const titre = apparait(t, T.titre);
  const merci = apparait(t, T.merci);
  const contacts = apparait(t, T.contacts, 0.6);
  const logo = apparait(t, T.logo, 0.6);
  const monte = (o: number, d = 24) => ({ opacity: o, translate: `0px ${(1 - o) * d}px` });

  return (
    <AbsoluteFill style={{ background: NOIR, fontFamily: 'Jost', color: BLANC }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 30% at 50% 47%, rgba(250,250,250,${lum}) 0%, rgba(250,250,250,${lum * 0.3}) 48%, transparent 74%)` }} />

      <div style={{ position: 'absolute', left: 65, right: 65, top: 300, textAlign: 'center', ...monte(titre) }}>
        <div style={{ font: '500 26px Jost', letterSpacing: '0.22em', textTransform: 'uppercase', color: GRIS, marginBottom: 26 }}>1er janvier</div>
        <div style={{ font: '700 108px/1.05 Jost', letterSpacing: '-0.02em' }}>Bonne année.</div>
      </div>

      <div
        style={{
          position: 'absolute', left: 0, right: 0, top: 700, display: 'flex', justifyContent: 'center',
          font: '200 350px/1 Jost', letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums',
          opacity: intro, scale: String(1.04 - 0.04 * intro),
        }}
      >
        202
        <span
          style={{
            position: 'relative', display: 'inline-block', width: '0.56em', height: '1.62em', marginTop: '-0.62em', overflow: 'hidden',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 4%, rgba(0,0,0,.5) 30%, #000 44%, #000 100%)',
            maskImage: 'linear-gradient(to bottom, transparent 4%, rgba(0,0,0,.5) 30%, #000 44%, #000 100%)',
          }}
        >
          <span style={{ position: 'absolute', left: 0, top: `${posY6}em`, lineHeight: 1, color: gris6 > 0.5 ? GRIS : BLANC, opacity: 1 - 0.4 * gris6 }}>6</span>
          <span style={{ position: 'absolute', left: 0, top: `${posY7}em`, lineHeight: 1, color: CUIVRE }}>7</span>
        </span>
      </div>

      <div style={{ position: 'absolute', left: 65, right: 65, top: 1130, textAlign: 'center', font: '300 40px Jost', ...monte(merci) }}>
        Merci pour votre confiance.
      </div>

      <div style={{ position: 'absolute', left: 65, right: 65, top: 1262, textAlign: 'center', ...monte(contacts, 18) }}>
        <div style={{ font: '500 25px Jost', letterSpacing: '0.16em', color: GRIS }}>SMARTPHONES · DÉCODAGE · RÉPARATION</div>
        <div style={{ font: '500 32px Jost', letterSpacing: '0.04em', marginTop: 20 }}>
          +509 4630 2424<span style={{ color: GRIS, margin: '0 18px' }}>·</span>+509 4343 5476
        </div>
        <div style={{ font: '300 27px Jost', color: GRIS, marginTop: 8 }}>Maïs Gâté 18 #38 · Gérald Bataille</div>
      </div>

      <Img src={staticFile('logo-horizontal-cuivre.svg')} style={{ position: 'absolute', left: 540 - 52, top: 1440, width: 104, ...monte(logo, 12) }} />
    </AbsoluteFill>
  );
};
