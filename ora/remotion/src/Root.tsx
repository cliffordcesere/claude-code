import { Composition } from 'remotion';
import { ArenaGPT63, DUREE } from './ArenaGPT63';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ArenaGPT63"
      component={ArenaGPT63}
      durationInFrames={Math.round(DUREE * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
