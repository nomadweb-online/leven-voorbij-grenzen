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

export const boek = {
  titel: 'Leven voorbij grenzen!',
  auteur: 'Jan van Kuijk',
  taal: 'nl',
  /** Zichtbare status op de website. */
  status: 'Een boek in wording',
  /** Introductietekst voor de website (geen ondertitel op de cover). */
  introductie:
    'Een persoonlijk verhaal over opnieuw kiezen, langzamer leven en ontdekken waar je je thuis voelt.',

  // ---- Publicatiegegevens: nog niet vastgesteld ----
  /** Ondertitel zoals op de cover. */
  ondertitel: 'Hoe je loskomt van vaste patronen en je eigen weg kiest',
  /** Verschijningsdatum in de vorm '2027-05-01'. */
  verschijningsdatum: '',
  uitgever: '',
  isbn: '',
  /** Prijs als tekst, bijvoorbeeld '€ 22,50'. */
  prijs: '',
  /**
   * Verkooplinks. Zodra hier een link staat, verschijnt automatisch
   * een bestelknop. Voorbeeld:
   * { naam: 'Bestel bij de uitgever', url: 'https://...' }
   */
  verkooplinks: [] as { naam: string; url: string }[],
};

export const eerderBoek = {
  titel: 'Nooit meer winter!',
  jaar: 2021,
};

export const site = {
  /**
   * Het definitieve domein, bijvoorbeeld 'https://levenvoorbijgrenzen.nl'.
   * Zodra dit is ingevuld, krijgt elke pagina een canonical verwijzing
   * en wordt een sitemap gemaakt.
   */
  domein: '',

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

  /** Onderwerp en tekst van het bericht bij de mailknop. */
  mailOnderwerp: 'Graag een bericht bij verschijnen van Leven voorbij grenzen!',
  mailTekst:
    'Hallo Jan,\n\nIk wil graag een bericht ontvangen wanneer er nieuws is over Leven voorbij grenzen!\n\nMijn naam:\n',
};
