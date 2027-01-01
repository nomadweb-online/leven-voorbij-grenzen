import { site } from '../config/site';
import { isVoorbeeldversie } from './omgeving';

/**
 * Mag deze bouwversie door zoekmachines worden opgenomen?
 * Alleen als 'indexeerbaar' in src/config/site.ts op true staat
 * én het geen voorbeeldversie (preview) op Vercel is.
 */

export const magIndexeren = site.indexeerbaar && !isVoorbeeldversie;
