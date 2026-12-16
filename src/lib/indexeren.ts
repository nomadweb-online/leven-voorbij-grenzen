import { site } from '../config/site';

/**
 * Mag deze bouwversie door zoekmachines worden opgenomen?
 * Alleen als 'indexeerbaar' in src/config/site.ts op true staat
 * én het geen voorbeeldversie (preview) op Vercel is.
 */
const vercelOmgeving = process.env.VERCEL_ENV;
const isVoorbeeldversie = Boolean(vercelOmgeving) && vercelOmgeving !== 'production';

export const magIndexeren = site.indexeerbaar && !isVoorbeeldversie;
