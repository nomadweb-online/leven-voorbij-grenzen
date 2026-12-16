/**
 * Het leesfragment per taal. De teksten staan in
 *   src/content/nl/leesfragment.md (uit het manuscript)
 *   src/content/en/leesfragment.md (vertaling van het Nederlandse fragment)
 * Witregels scheiden de alinea's.
 */
import type { Taal } from '../i18n/talen';
import nl from './nl/leesfragment.md?raw';
import en from './en/leesfragment.md?raw';

const naarAlineas = (tekst: string) =>
  tekst
    .split(/\n\s*\n/)
    .map((a) => a.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

export const fragmentAlineas: Record<Taal, string[]> = { nl: naarAlineas(nl), en: naarAlineas(en) };

/** Welke alinea's de homepage als voorproefje toont (tellen vanaf 0). */
const voorproefjeAlineas = [1, 3];
export const voorproefje = (taal: Taal) =>
  voorproefjeAlineas.map((i) => fragmentAlineas[taal][i]).filter(Boolean);
