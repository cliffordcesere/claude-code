import { Composition } from 'remotion';
import { ArenaGPT63, DUREE } from './ArenaGPT63';
import { BatterieMythes, DUREE_BATTERIE } from './Batterie';
import { DUREE_VOEUX, Voeux2027 } from './Voeux2027';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Voeux2027" component={Voeux2027} durationInFrames={Math.round(DUREE_VOEUX * 30)} fps={30} width={1080} height={1920} />
      <Composition
        id="BatterieMythes"
        component={BatterieMythes}
        durationInFrames={Math.round(DUREE_BATTERIE * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArenaGPT63"
        component={ArenaGPT63}
        durationInFrames={Math.round(DUREE * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
