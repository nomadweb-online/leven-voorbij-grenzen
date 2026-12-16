/**
 * De inhoudsopgave zoals die nu in het manuscript staat.
 * Titels en nummering komen uit de schrijfstructuur van het boek.
 * 'toelichting' is een korte samenvatting voor de website.
 * De Engelse titels zijn werkvertalingen van de Nederlandse.
 */
import type { Taal } from '../i18n/talen';

const proloogNl = {
  titel: 'Proloog: op zoek naar de zon',
  toelichting:
    'De proloog kijkt terug op de weg die begon met een idee in 2005 en eindigde in een leven waarin het werk mee kon naar andere landen. Het verhaal van ‘Nooit meer winter!’, kort en opnieuw verteld.',
  hoofdstukken: [
    'Met de paplepel? Nee!',
    'De eerste dag van de rest van mijn leven',
    'De brochure die alles veranderde',
    'Op de fiets naar een nieuw leven',
    'Twee plekken die ik thuis noemde',
    'De wereld als mijn kantoor',
    'Het moment van besef',
    'De ultieme test',
    'Het laatste duwtje',
    'De reiziger zonder haast is geboren',
    'Een wereld die plotseling stilstond',
    'Nooit meer winter!',
    'Er bleek meer te zijn dan de zon',
  ],
};

const delenNl = [
  {
    titel: 'Het vertrouwde ter discussie stellen',
    toelichting:
      'Over het leven dat we geacht worden te leiden, en over het moment waarop dat niet meer vanzelf goed voelt. Wat betekent zekerheid eigenlijk, en wat blijft er over als je eerlijk de vraag stelt of dit alles is?',
    hoofdstukken: [
      { nr: 1, titel: 'Het leven dat we geacht worden te leiden' },
      { nr: 2, titel: 'Als het vertrouwde niet langer goed voelt' },
      { nr: 3, titel: 'De illusie van zekerheid' },
      { nr: 4, titel: 'Is dit nu alles?' },
    ],
  },
  {
    titel: 'De eerste grens oversteken',
    toelichting:
      'Een besluit nemen is één ding, er ook naar handelen een ander. Dit deel gaat over loslaten, over de angst dat alles misgaat en over opnieuw beginnen in Spanje.',
    hoofdstukken: [
      { nr: 5, titel: 'De beslissing om te vertrekken' },
      { nr: 6, titel: 'Leren loslaten' },
      { nr: 7, titel: 'Wat als alles misgaat?' },
      { nr: 8, titel: 'Opnieuw beginnen in Spanje' },
    ],
  },
  {
    titel: 'Een andere manier van leven ontdekken',
    toelichting:
      'Hongarije werd meer dan een reisbestemming. Hier groeide een thuis, hier begon de liefde met Szilvia. Over culturele verschillen die verrijken en over werk dat niet aan één plek gebonden is.',
    hoofdstukken: [
      { nr: 9, titel: 'Hoe Hongarije mijn leven veranderde' },
      { nr: 10, titel: 'Liefde over grenzen heen' },
      { nr: 11, titel: 'Een plek om thuis te noemen' },
      { nr: 12, titel: 'De rijkdom van culturele verschillen' },
      { nr: 13, titel: 'Werken zonder grenzen' },
    ],
  },
  {
    titel: 'De kunst van het langzamer leven',
    toelichting:
      'Langer blijven, ergens echt wonen in plaats van op bezoek zijn. Samen aan tafel, de boodschappen, de was. Over de rust die ontstaat wanneer je ontdekt dat genoeg ook werkelijk genoeg kan zijn.',
    hoofdstukken: [
      { nr: 14, titel: 'Waarom we niet langer snel willen reizen' },
      { nr: 15, titel: 'Ergens wonen in plaats van er op bezoek zijn' },
      { nr: 16, titel: 'Samen rond de tafel' },
      { nr: 17, titel: 'Genieten van het alledaagse' },
      { nr: 18, titel: 'De vrijheid van genoeg hebben' },
    ],
  },
  {
    titel: 'Je leven opnieuw vormgeven na je vijftigste',
    toelichting:
      'Leeftijd als begin in plaats van als einddatum. Over pensioen, over de moed om anderen soms teleur te stellen en over het inzicht dat je niet hoeft te vertrekken om te veranderen.',
    hoofdstukken: [
      { nr: 19, titel: 'Leeftijd is geen einddatum' },
      { nr: 20, titel: 'Een andere kijk op pensioen' },
      { nr: 21, titel: 'De moed om anderen teleur te stellen' },
      { nr: 22, titel: 'Een leven vormgeven dat bij je past' },
      { nr: 23, titel: 'Je hoeft niet te vertrekken om te veranderen' },
      { nr: 24, titel: 'Jouw leven, jouw keuzes' },
    ],
  },
];

const epiloogNl = {
  titel: 'Epiloog: voorbij de zon',
  toelichting:
    'Een terugblik en een vooruitblik. Wat blijft er over wanneer de zon niet langer het doel is?',
};

// ---------------------------------------------------------------
//  Engels (werkvertaling)
// ---------------------------------------------------------------

const proloogEn = {
  titel: 'Prologue: in search of the sun',
  toelichting:
    'The prologue looks back on the road that began with an idea in 2005 and ended in a life where work could come along to other countries. The story of ‘Chasing the Sun!’, retold briefly.',
  hoofdstukken: [
    'Raised on it? No!',
    'The first day of the rest of my life',
    'The brochure that changed everything',
    'Cycling into a new life',
    'Two places I called home',
    'The world as my office',
    'The moment of realisation',
    'The ultimate test',
    'The final push',
    'A traveller in no hurry is born',
    'A world that suddenly stood still',
    'Chasing the Sun!',
    'There turned out to be more than the sun',
  ],
};

const delenEn = [
  {
    titel: 'Questioning the familiar',
    toelichting:
      'About the life we are supposed to lead, and about the moment it no longer feels right by itself. What does certainty really mean, and what remains when you honestly ask whether this is all there is?',
    hoofdstukken: [
      { nr: 1, titel: 'The life we are supposed to lead' },
      { nr: 2, titel: 'When the familiar no longer feels right' },
      { nr: 3, titel: 'The illusion of certainty' },
      { nr: 4, titel: 'Is this all there is?' },
    ],
  },
  {
    titel: 'Crossing the first border',
    toelichting:
      'Making a decision is one thing, acting on it is another. This part is about letting go, about the fear that everything will go wrong and about starting again in Spain.',
    hoofdstukken: [
      { nr: 5, titel: 'The decision to leave' },
      { nr: 6, titel: 'Learning to let go' },
      { nr: 7, titel: 'What if everything goes wrong?' },
      { nr: 8, titel: 'Starting again in Spain' },
    ],
  },
  {
    titel: 'Discovering another way of living',
    toelichting:
      'Hungary became more than a travel destination. A home grew here, and here love with Szilvia began. About cultural differences that enrich and about work that is not tied to one place.',
    hoofdstukken: [
      { nr: 9, titel: 'How Hungary changed my life' },
      { nr: 10, titel: 'Love across borders' },
      { nr: 11, titel: 'A place to call home' },
      { nr: 12, titel: 'The richness of cultural differences' },
      { nr: 13, titel: 'Working without borders' },
    ],
  },
  {
    titel: 'The art of slower living',
    toelichting:
      'Staying longer, really living somewhere instead of visiting. Together at the table, the shopping, the laundry. About the calm that comes when you discover that enough can truly be enough.',
    hoofdstukken: [
      { nr: 14, titel: 'Why we no longer want to travel fast' },
      { nr: 15, titel: 'Living somewhere instead of visiting' },
      { nr: 16, titel: 'Together around the table' },
      { nr: 17, titel: 'Enjoying everyday life' },
      { nr: 18, titel: 'The freedom of having enough' },
    ],
  },
  {
    titel: 'Reshaping your life after fifty',
    toelichting:
      'Age as a beginning rather than an end date. About retirement, about the courage to sometimes disappoint others and about the insight that you do not have to leave in order to change.',
    hoofdstukken: [
      { nr: 19, titel: 'Age is not an end date' },
      { nr: 20, titel: 'A different view of retirement' },
      { nr: 21, titel: 'The courage to disappoint others' },
      { nr: 22, titel: 'Shaping a life that suits you' },
      { nr: 23, titel: 'You do not have to leave to change' },
      { nr: 24, titel: 'Your life, your choices' },
    ],
  },
];

const epiloogEn = {
  titel: 'Epilogue: beyond the sun',
  toelichting: 'A look back and a look ahead. What remains when the sun is no longer the goal?',
};

export const inhoud = {
  nl: { proloog: proloogNl, delen: delenNl, epiloog: epiloogNl },
  en: { proloog: proloogEn, delen: delenEn, epiloog: epiloogEn },
} satisfies Record<Taal, unknown>;
