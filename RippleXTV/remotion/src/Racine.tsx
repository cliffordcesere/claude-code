import {Composition} from 'remotion';
import {Essai} from './Essai';
import {AvatarEssai} from './Avatar';
import {ChatEssai} from './Chat';
import {ChatMascotte} from './ChatMascotte';
import {LaScene, calculerDuree} from './LaScene';
import type {ScèneProps} from './LaScene';

// Modèles vidéo RippleXTV (1080 × 1920, 30 i/s). Les props réelles arrivent par --props=<plan>/props.json.
const exemple: ScèneProps = {video: '', titre: 'Titre', rubrique: 'La scène', plans: [], sousTitres: [], question: 'Question ?', dureeVideo: 1, dureeCarte: 3};

export const Racine: React.FC = () => (
  <>
    <Composition id="ChatMascotte" component={ChatMascotte} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="ChatEssai" component={ChatEssai} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="AvatarEssai" component={AvatarEssai} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="Essai" component={Essai} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="LaScene" component={LaScene} calculateMetadata={calculerDuree} defaultProps={exemple}
      durationInFrames={30} fps={30} width={1080} height={1920} />
  </>
);
