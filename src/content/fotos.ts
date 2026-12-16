/**
 * Alle foto's van de website op één plek.
 * - bestand: staat in src/assets/fotos/
 * - alt: beschrijving voor schermlezers en zoekmachines
 * - bijschrift: zichtbaar onder de foto (mag leeg)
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
  alt: 'Jan zit met zijn laptop op een grasveld met palmbomen, met de zee op de achtergrond.',
  positie: '70% 40%',
};

/** Foto bij ‘Over de auteur’. */
export const auteursfoto = {
  bron: janBureau,
  alt: 'Jan van Kuijk aan zijn bureau, achter een computer in een kamer met een houten plafond.',
  positie: '75% 60%',
};

/** ‘Een leven in beelden’: houd dit bij vier tot zes foto's. */
export const beelden = [
  {
    bron: auto,
    alt: 'Szilvia en Jan lachend in een volgepakte auto, klaar om te vertrekken.',
    bijschrift: 'Op weg voor een langer verblijf. De laptops gaan mee.',
    positie: '50% 35%',
  },
  {
    bron: uitkijkpunt,
    alt: 'Szilvia en Jan maken samen een selfie op een uitkijkpunt, met een oude toren en bergen achter zich.',
    bijschrift: 'Samen onderweg, Szilvia en ik.',
    positie: '60% 45%',
  },
  {
    bron: citroenen,
    alt: 'Kratten met grote citroenen en sinaasappels op een marktkraam.',
    bijschrift: 'Boodschappen doen op de markt in Palermo.',
    positie: '50% 60%',
  },
  {
    bron: tiramisu,
    alt: 'Twee kopjes koffie en twee porties tiramisu op een rood tafeltje aan de boulevard, met de zee op de achtergrond.',
    bijschrift: 'Een gewone middag in Palermo. Koffie, tiramisu en geen haast.',
    positie: '50% 65%',
  },
];
