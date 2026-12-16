/**
 * Alle foto's van de website op één plek.
 * - bestand: staat in src/assets/fotos/
 * - alt: beschrijving voor schermlezers en zoekmachines (nl en en)
 * - bijschrift: zichtbaar onder de foto, per taal (mag leeg)
 * - positie: welk deel van de foto zichtbaar blijft bij bijsnijden
 * Bronnen staan ook in FOTOS.md in de hoofdmap van het project.
 */
import janLaptopWater from '../assets/fotos/jan-werkt-met-laptop-aan-het-water.jpg';
import janBureau from '../assets/fotos/jan-aan-zijn-bureau.jpg';
import auto from '../assets/fotos/szilvia-en-jan-in-de-volgepakte-auto.jpg';
import uitkijkpunt from '../assets/fotos/szilvia-en-jan-op-een-uitkijkpunt.jpg';
import citroenen from '../assets/fotos/citroenen-op-de-markt-in-palermo.jpg';
import tiramisu from '../assets/fotos/koffie-en-tiramisu-aan-zee-in-palermo.jpg';

/** Grote foto in de opening van de homepage. */
export const openingsfoto = {
  bron: janLaptopWater,
  alt: {
    nl: 'Jan zit met zijn laptop op een grasveld met palmbomen, met de zee op de achtergrond.',
    en: 'Jan sits with his laptop on a lawn with palm trees, with the sea in the background.',
  },
  positie: '70% 40%',
};

/** Foto bij ‘Over de auteur’. */
export const auteursfoto = {
  bron: janBureau,
  alt: {
    nl: 'Jan van Kuijk aan zijn bureau, achter een computer in een kamer met een houten plafond.',
    en: 'Jan van Kuijk at his desk, behind a computer in a room with a wooden ceiling.',
  },
  positie: '75% 60%',
};

/** ‘Een leven in beelden’: houd dit bij vier tot zes foto's. */
export const beelden = [
  {
    bron: auto,
    alt: {
      nl: 'Szilvia en Jan lachend in een volgepakte auto, klaar om te vertrekken.',
      en: 'Szilvia and Jan smiling in a fully packed car, ready to leave.',
    },
    bijschrift: {
      nl: 'Op weg voor een langer verblijf. De laptops gaan mee.',
      en: 'Setting off for a longer stay. The laptops come along.',
    },
    positie: '50% 35%',
  },
  {
    bron: uitkijkpunt,
    alt: {
      nl: 'Szilvia en Jan maken samen een selfie op een uitkijkpunt, met een oude toren en bergen achter zich.',
      en: 'Szilvia and Jan take a selfie together at a viewpoint, with an old tower and mountains behind them.',
    },
    bijschrift: {
      nl: 'Samen onderweg, Szilvia en ik.',
      en: 'On the road together, Szilvia and me.',
    },
    positie: '60% 45%',
  },
  {
    bron: citroenen,
    alt: {
      nl: 'Kratten met grote citroenen en sinaasappels op een marktkraam.',
      en: 'Crates of large lemons and oranges on a market stall.',
    },
    bijschrift: {
      nl: 'Boodschappen doen op de markt in Palermo.',
      en: 'Doing the shopping at the market in Palermo.',
    },
    positie: '50% 60%',
  },
  {
    bron: tiramisu,
    alt: {
      nl: 'Twee kopjes koffie en twee porties tiramisu op een rood tafeltje aan de boulevard, met de zee op de achtergrond.',
      en: 'Two cups of coffee and two portions of tiramisu on a red table on the seafront, with the sea in the background.',
    },
    bijschrift: {
      nl: 'Een gewone middag in Palermo. Koffie, tiramisu en geen haast.',
      en: 'An ordinary afternoon in Palermo. Coffee, tiramisu and no hurry.',
    },
    positie: '50% 65%',
  },
];
