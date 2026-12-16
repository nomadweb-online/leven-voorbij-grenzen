/**
 * ============================================================
 *  CENTRALE INSTELLINGEN VAN DE WEBSITE
 * ============================================================
 *  Hier pas je de boekgegevens, contactgegevens, de koppeling
 *  voor boekupdates en de vindbaarheid aan. Laat een veld leeg
 *  ('' of null) zolang iets nog niet bekend is: de website laat
 *  het dan vanzelf weg.
 * ============================================================
 */

/**
 * De boekgegevens per taaleditie. Elke editie heeft een eigen pagina:
 *  nl = Nederlandse site (/), en = Engelse site (/en/).
 * Lege velden ('') laat de website vanzelf weg.
 */
export const edities = {
  nl: {
    titel: 'Leven voorbij grenzen!',
    /** Ondertitel zoals op de cover. */
    ondertitel: 'Hoe je loskomt van vaste patronen en je eigen weg kiest',
    /** Zichtbare status op de website. */
    status: 'Een boek in wording',
    /** Introductietekst voor de website (geen ondertitel op de cover). */
    introductie:
      'Een persoonlijk verhaal over opnieuw kiezen, langzamer leven en ontdekken waar je je thuis voelt.',
    /** Het eerdere boek waarop dit boek voortbouwt. */
    eerderBoek: 'Nooit meer winter!',

    // ---- Publicatiegegevens: nog niet vastgesteld ----
    /** Verschijningsdatum in de vorm '2027-05-01'. */
    verschijningsdatum: '',
    uitgever: '',
    isbn: '',
    /** Prijs als tekst, bijvoorbeeld '€ 22,50'. */
    prijs: '',
    /**
     * Verkooplinks. Zodra hier een link staat, verschijnt automatisch
     * een bestelknop. Voorbeeld: { naam: 'Bestel het boek', url: 'https://...' }
     */
    verkooplinks: [] as { naam: string; url: string }[],

    /** Onderwerp en tekst van het bericht achter de mailknop voor boekupdates. */
    mailOnderwerp: 'Graag een bericht bij verschijnen van Leven voorbij grenzen!',
    mailTekst:
      'Hallo Jan,\n\nIk wil graag een bericht ontvangen wanneer er nieuws is over Leven voorbij grenzen!\n\nMijn naam:\n',
  },
  en: {
    titel: 'Living Beyond Borders!',
    ondertitel: 'How to Break Free from Fixed Patterns and Choose Your Own Path',
    status: 'A book in progress',
    introductie:
      'A personal story about choosing again, living more slowly and discovering where you feel at home.',
    eerderBoek: 'Chasing the Sun!',

    verschijningsdatum: '',
    uitgever: '',
    isbn: '',
    prijs: '',
    verkooplinks: [] as { naam: string; url: string }[],

    mailOnderwerp: 'Please let me know when Living Beyond Borders! is published',
    mailTekst:
      'Hello Jan,\n\nI would like to receive a message when there is news about Living Beyond Borders!\n\nMy name:\n',
  },
};

/** De auteur, voor beide edities. */
export const auteur = 'Jan van Kuijk';

/** Jaar waarin het eerdere boek (Nooit meer winter!) in het Nederlands verscheen. */
export const eerderBoekJaar = 2021;

export const site = {
  /**
   * Eén domein per taal. De Nederlandse site staat op het eerste domein,
   * de Engelse op het tweede (zonder /en/ in het adres).
   */
  domeinen: {
    nl: 'https://leven-voorbij-grenzen.nl',
    en: 'https://living-beyond-borders.com',
  },

  /**
   * Zet dit op true zodra beide domeinen in Vercel op 'Valid Configuration'
   * staan (DNS is ingesteld). Dan:
   *  - gaat de taalwissel naar het andere domein;
   *  - krijgt elke pagina een canonical verwijzing en hreflang naar het juiste domein;
   *  - wordt een sitemap gemaakt.
   * Zolang het false is, werkt alles zoals nu via /en/.
   */
  domeinenActief: false,

  /**
   * Mogen zoekmachines de website opnemen?
   *  false = proefversie: niet indexeren (aanbevolen tot de lancering)
   *  true  = gepubliceerde versie: wel indexeren
   * Op Vercel worden voorbeeldversies (previews) altijd afgeschermd.
   */
  indexeerbaar: false,

  /** Gepubliceerd contactadres (staat op travel-food-creativeliving.com). */
  contactEmail: 'info@travel-food-creativeliving.com',

  websites: [
    { naam: 'My Own Way 2 Go', url: 'https://myownway2go.nl/' },
    { naam: 'Travel, Food & Creative Living', url: 'https://travel-food-creativeliving.com/' },
  ],

  /** Sociale links zoals gelinkt vanaf myownway2go.nl. Leeg laten om te verbergen. */
  sociaal: [
    { naam: 'Instagram', url: 'https://www.instagram.com/jan_vankuijk/' },
    { naam: 'Facebook', url: 'https://www.facebook.com/jan.vankuijk.9' },
  ],
};

/**
 * ============================================================
 *  BOEKUPDATES: HET INSTELPUNT VOOR DE INSCHRIJFDIENST
 * ============================================================
 *  Nu staat hier geen dienst gekoppeld. De website toont dan een
 *  knop die het mailprogramma van de bezoeker opent.
 *
 *  Koppel je later een dienst (bijvoorbeeld MailerLite, Brevo of
 *  Mailchimp), vul dan 'formulierActie' in met het openbare adres
 *  van het inschrijfformulier dat die dienst je geeft. Het formulier
 *  vraagt om naam en mailadres en stuurt die rechtstreeks naar de
 *  dienst; de bevestiging toont de dienst zelf, pas nadat de
 *  inschrijving is verwerkt. Zet nooit API sleutels in dit bestand.
 */
export const boekupdates = {
  /** Naam van de dienst, alleen ter herinnering. */
  dienst: '',
  /** Openbaar formulieradres van de dienst. Leeg = mailknop. */
  formulierActie: '',
  /** Veldnamen zoals de dienst ze verwacht. */
  veldNaam: 'name',
  veldEmail: 'email',
  /** Extra verborgen velden die de dienst eventueel vraagt. */
  verborgenVelden: {} as Record<string, string>,
  // Onderwerp en tekst van het mailbericht staan per taal bij 'edities'.
};
