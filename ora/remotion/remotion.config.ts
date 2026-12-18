/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
// Conteneur cloud : remotion.media est bloqué, on réutilise le navigateur déjà installé (ORA_CHROME=chemin).
if (process.env.ORA_CHROME) {
  Config.setBrowserExecutable(process.env.ORA_CHROME);
}
