/**
 * Het leesfragment. De tekst zelf staat in teksten/leesfragment.md:
 * pas die aan of vervang hem door een nieuw fragment uit het manuscript.
 * Witregels scheiden de alinea's.
 */
import tekst from './teksten/leesfragment.md?raw';
import { boek } from '../config/site';

export const fragmentAlineas = tekst
  .split(/\n\s*\n/)
  .map((a) => a.replace(/\s+/g, ' ').trim())
  .filter(Boolean);

/** Onderschrift bij het fragment. */
export const fragmentBron = `Uit het manuscript in wording van ${boek.titel}`;

/** Welke alinea's de homepage als voorproefje toont (tellen vanaf 0). */
export const voorproefje = [1, 3].map((i) => fragmentAlineas[i]).filter(Boolean);
