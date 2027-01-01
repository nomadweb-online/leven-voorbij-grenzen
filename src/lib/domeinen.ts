import { site } from '../config/site';
import { isVoorbeeldversie } from './omgeving';

/**
 * Gebruikt deze bouwversie de twee eigen domeinen?
 * Alleen als 'domeinenActief' in src/config/site.ts op true staat
 * én het geen voorbeeldversie (preview) of lokale ontwikkelversie is.
 * Anders blijven alle links relatief (/en/...), zodat de site ook op
 * het vercel.app-adres en op je eigen computer gewoon werkt.
 */
const isOntwikkelversie = process.env.NODE_ENV === 'development';

export const domeinenGebruiken = site.domeinenActief && !isVoorbeeldversie && !isOntwikkelversie;
