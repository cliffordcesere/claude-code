import {Composition} from 'remotion';
import {Essai} from './Essai';

// Liste des modèles vidéo RippleXTV (1080 × 1920, 30 i/s).
export const Racine: React.FC = () => (
  <Composition id="Essai" component={Essai} durationInFrames={90} fps={30} width={1080} height={1920} />
);
