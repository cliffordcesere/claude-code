import {AbsoluteFill, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// Essai d'installation (18.12.2026) : un extrait vidéo + un titre animé aux couleurs de la charte.
const polices = `
@font-face { font-family: "Syne"; font-weight: 700; src: url(${staticFile('assets/fonts/syne-latin-700-normal.woff')}) format("woff"); }
@font-face { font-family: "Space Mono"; src: url(${staticFile('assets/fonts/space-mono-latin-400-normal.woff')}) format("woff"); }`;

export const Essai: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const entree = spring({frame: f - 10, fps, config: {damping: 200}});
  return (
    <AbsoluteFill style={{backgroundColor: '#08090C'}}>
      <style>{polices}</style>
      <AbsoluteFill style={{top: 240, height: 960}}>
        <OffthreadVideo src={staticFile('videos/2026-12-15_black-doves/ba-s1-hd.mp4')} startFrom={37 * 24} muted
          style={{width: 1080, height: 960, objectFit: 'cover'}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 64, top: 1240, width: 836, font: '700 84px/1.04 Syne', color: '#F0F2F5',
        textTransform: 'uppercase', opacity: entree, transform: `translateY(${interpolate(entree, [0, 1], [40, 0])}px)`}}>
        Remotion <span style={{color: '#00D2FF'}}>fonctionne</span>
      </div>
      <div style={{position: 'absolute', left: 64, top: 172, font: '400 24px/1 "Space Mono"', letterSpacing: '.08em', color: '#F0F2F5'}}>
        RIPPLEXTV · ESSAI
      </div>
    </AbsoluteFill>
  );
};
