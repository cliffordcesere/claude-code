import {Config} from '@remotion/cli/config';
// Chrome sans interface déjà installé dans le conteneur (évite le téléchargement de Remotion, que le réseau peut bloquer).
Config.setBrowserExecutable('/opt/pw-browsers/chromium_headless_shell');
Config.setVideoImageFormat('jpeg');
