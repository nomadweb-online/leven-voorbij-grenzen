/**
 * ============================================================
 *  TALEN: adressen en vaste teksten per taal
 * ============================================================
 *  nl = Nederlands (hoofdtaal, op /)
 *  en = Engels (op /en/)
 *  Hier staan knoppen, menu-items en korte koppen. De langere
 *  teksten staan in src/content/nl/ en src/content/en/.
 */

export type Taal = 'nl' | 'en';
export const talen: Taal[] = ['nl', 'en'];

/** De pagina's van de site, met hun adres per taal. */
import { site } from '../config/site';
import { domeinenGebruiken } from '../lib/domeinen';

export const paden = {
  home: { nl: '/', en: '/en/' },
  fragment: { nl: '/leesfragment/', en: '/en/excerpt/' },
  privacy: { nl: '/privacy/', en: '/en/privacy/' },
} as const;
export type Pagina = keyof typeof paden;

/** Taalcodes voor HTML en deelvoorbeelden. */
export const taalcode = { nl: 'nl', en: 'en' } as const;
export const ogLocale = { nl: 'nl_NL', en: 'en_GB' } as const;
export const datumLocale = { nl: 'nl-NL', en: 'en-GB' } as const;

export const ui = {
  nl: {
    taalNaam: 'Nederlands',
    andereTaal: { label: 'English', titel: 'English version' },
    overslaan: 'Direct naar de inhoud',
    naarHome: ', naar de homepage',
    menu: 'Menu',
    hoofdmenu: 'Hoofdmenu',
    nav: {
      boek: 'Het boek',
      inhoud: 'De inhoud',
      auteur: 'Over de auteur',
      fragment: 'Leesfragment',
      updates: 'Boekupdates',
    },
    anker: { boek: 'het-boek', inhoud: 'de-inhoud', auteur: 'over-de-auteur', updates: 'boekupdates' },

    home: {
      paginaBeschrijving: (titel: string, auteur: string, intro: string) =>
        `Het nieuwe boek van ${auteur}: ${titel} ${intro} Lees een fragment uit het manuscript in wording.`,
      ontdek: 'Ontdek het boek',
      leesFragment: 'Lees een fragment',
      herkenningKop: 'Wanneer een vertrouwd leven nieuwe vragen oproept',
      boekLabel: 'Het boek',
      boekKop: 'Kunnen vertrekken is iets anders dan weten hoe je wilt leven',
      wortels: (titel: string, eerder: string, jaar: number) =>
        `<em>${titel}</em> heeft zijn wortels in <em>${eerder}</em> uit ${jaar}. De proloog kijkt terug op die weg, de vijf delen gaan verder.`,
      gegevens: { ondertitel: 'Ondertitel', datum: 'Verschijnt', uitgever: 'Uitgever', isbn: 'ISBN', prijs: 'Prijs' },
      auteurLabel: 'Over de auteur',
      fragmentLabel: 'Leesfragment',
      fragmentKop: 'Een fragment uit het boek',
      fragmentKnop: 'Lees het hele fragment',
      slotKop: 'Lees mee terwijl het boek ontstaat',
      slotTekst:
        'Misschien vind je in mijn verhaal iets van je eigen vragen terug. Begin met het fragment, of laat weten dat je wilt horen wanneer het boek klaar is.',
      blijfOpDeHoogte: 'Blijf op de hoogte',
    },

    delen: {
      label: 'De inhoud',
      kop: 'Een proloog, vijf delen en een epiloog',
      intro: 'Een inkijk in het boek zoals het nu wordt geschreven. De indeling kan tijdens het schrijven nog veranderen.',
      proloog: 'Proloog',
      epiloog: 'Epiloog',
      deel: 'Deel',
      prolooghoofdstukken: (n: number) => `De ${n} korte hoofdstukken van de proloog`,
      hoofdstukken: (van: number, tot: number) => `Hoofdstukken ${van} tot en met ${tot}`,
    },

    beelden: {
      label: 'Een leven in beelden',
      kop: 'Langer blijven, gewoon leven',
      intro:
        'Onderweg zijn, samen zijn, boodschappen doen en tijd nemen voor een kop koffie. Een paar momenten uit het leven waarover dit boek gaat.',
    },

    updates: {
      label: 'Boekupdates',
      kop: 'Blijf op de hoogte van het boek',
      tekst:
        'Het boek is nog in wording. Wil je weten wanneer het verschijnt, of als er nieuws is over het schrijven? Dan laat ik het je graag weten. Je ontvangt alleen berichten over dit boek.',
      knop: 'Vraag een bericht bij verschijnen',
      uitlegMail:
        'Deze knop opent je eigen mailprogramma met een kort bericht aan Jan. Na het versturen krijg je een bericht wanneer er nieuws over het boek is. Werkt de knop niet, mail dan naar',
      naam: 'Je naam',
      email: 'Je mailadres',
      aanmelden: 'Ontvang boekupdates',
      uitlegFormulier: 'Je ontvangt alleen berichten over dit boek en kunt je altijd afmelden. Lees meer in de',
      privacyLink: 'privacyinformatie',
    },

    fragment: {
      paginaTitel: 'Leesfragment',
      paginaBeschrijving: (titel: string, auteur: string) =>
        `Het nieuwe boek van ${auteur}: ${titel} Lees een kort fragment uit het manuscript in wording.`,
      label: 'Leesfragment',
      kop: 'Er bleek een heel leven omheen te passen',
      bron: (titel: string) => `Uit het manuscript in wording van ${titel}`,
      noot: 'Dit fragment komt uit een manuscript in wording. De definitieve tekst kan nog veranderen.',
      verderKop: 'Benieuwd naar de rest?',
      verderTekst: 'Bekijk hoe het boek is opgebouwd, of laat weten dat je een bericht wilt wanneer het verschijnt.',
      bekijkInhoud: 'Bekijk de inhoud',
    },

    terug: 'Terug naar de homepage',
    cover: (titel: string, auteur: string, ondertitel: string) =>
      `Omslag van ${titel} door ${auteur}${ondertitel ? `: ${ondertitel}` : ''}`,

    voet: {
      tekst: (status: string, auteur: string) => `${status} van ${auteur}`,
      meer: 'Meer lezen',
      meerLabel: 'Meer van Jan',
      info: 'Informatie',
      fragment: 'Leesfragment',
      privacy: 'Privacy',
      fotos: "Foto’s uit het eigen archief van Szilvia en Jan.",
    },
  },

  en: {
    taalNaam: 'English',
    andereTaal: { label: 'Nederlands', titel: 'Nederlandse versie' },
    overslaan: 'Skip to content',
    naarHome: ', to the home page',
    menu: 'Menu',
    hoofdmenu: 'Main menu',
    nav: {
      boek: 'The book',
      inhoud: 'Contents',
      auteur: 'About the author',
      fragment: 'Excerpt',
      updates: 'Book updates',
    },
    anker: { boek: 'the-book', inhoud: 'contents', auteur: 'about-the-author', updates: 'book-updates' },

    home: {
      paginaBeschrijving: (titel: string, auteur: string, intro: string) =>
        `The new book by ${auteur}: ${titel} ${intro} Read an excerpt from the manuscript in progress.`,
      ontdek: 'Discover the book',
      leesFragment: 'Read an excerpt',
      herkenningKop: 'When a familiar life raises new questions',
      boekLabel: 'The book',
      boekKop: 'Being able to leave is not the same as knowing how you want to live',
      wortels: (titel: string, eerder: string, _jaar: number) =>
        `<em>${titel}</em> has its roots in my earlier book <em>${eerder}</em>. The prologue looks back on that road, and the five parts go further.`,
      gegevens: { ondertitel: 'Subtitle', datum: 'Publication date', uitgever: 'Publisher', isbn: 'ISBN', prijs: 'Price' },
      auteurLabel: 'About the author',
      fragmentLabel: 'Excerpt',
      fragmentKop: 'An excerpt from the book',
      fragmentKnop: 'Read the full excerpt',
      slotKop: 'Read along while the book takes shape',
      slotTekst:
        'Perhaps you will recognise some of your own questions in my story. Start with the excerpt, or let me know that you would like to hear when the book is ready.',
      blijfOpDeHoogte: 'Stay up to date',
    },

    delen: {
      label: 'Contents',
      kop: 'A prologue, five parts and an epilogue',
      intro:
        'A look inside the book as it is being written. The structure may still change, and the English chapter titles are working translations.',
      proloog: 'Prologue',
      epiloog: 'Epilogue',
      deel: 'Part',
      prolooghoofdstukken: (n: number) => `The ${n} short chapters of the prologue`,
      hoofdstukken: (van: number, tot: number) => `Chapters ${van} to ${tot}`,
    },

    beelden: {
      label: 'A life in pictures',
      kop: 'Staying longer, simply living',
      intro:
        'Being on the road, being together, doing the shopping and taking time for a coffee. A few moments from the life this book is about.',
    },

    updates: {
      label: 'Book updates',
      kop: 'Stay up to date with the book',
      tekst:
        'The book is still in progress. Would you like to know when it comes out, or when there is news about the writing? I will gladly let you know. You will only receive messages about this book.',
      knop: 'Ask to be told when it is published',
      uitlegMail:
        'This button opens your own email program with a short message to Jan. Once you have sent it, you will receive a message when there is news about the book. If the button does not work, please email',
      naam: 'Your name',
      email: 'Your email address',
      aanmelden: 'Receive book updates',
      uitlegFormulier: 'You will only receive messages about this book and can unsubscribe at any time. Read more in the',
      privacyLink: 'privacy information',
    },

    fragment: {
      paginaTitel: 'Excerpt',
      paginaBeschrijving: (titel: string, auteur: string) =>
        `The new book by ${auteur}: ${titel} Read a short excerpt from the manuscript in progress.`,
      label: 'Excerpt',
      kop: 'A whole life turned out to fit around it',
      bron: (titel: string) => `From the manuscript in progress of ${titel}`,
      noot: 'This excerpt is translated from the Dutch manuscript in progress. The wording of the English edition may still change.',
      verderKop: 'Curious about the rest?',
      verderTekst: 'See how the book is structured, or let me know that you would like a message when it is published.',
      bekijkInhoud: 'See the contents',
    },

    terug: 'Back to the home page',
    cover: (titel: string, auteur: string, ondertitel: string) =>
      `Cover of ${titel} by ${auteur}${ondertitel ? `: ${ondertitel}` : ''}`,

    voet: {
      tekst: (status: string, auteur: string) => `${status} by ${auteur}`,
      meer: 'Read more',
      meerLabel: 'More from Jan',
      info: 'Information',
      fragment: 'Excerpt',
      privacy: 'Privacy',
      fotos: "Photos from Szilvia and Jan's own archive.",
    },
  },
};

/**
 * Het pad van een pagina op het eigen domein van die taal.
 * Met eigen domeinen valt /en/ weg: /en/excerpt/ wordt /excerpt/.
 */
export function eigenPad(pad: string, taal: Taal) {
  if (!domeinenGebruiken || taal !== 'en') return pad;
  return pad.replace(/^\/en(?=\/|$)/, '') || '/';
}

/** Volledig adres van een pad in een taal, of het relatieve pad zonder eigen domeinen. */
export function volledigAdres(pad: string, taal: Taal) {
  const eigen = eigenPad(pad, taal);
  return domeinenGebruiken ? new URL(eigen, site.domeinen[taal]).href : eigen;
}

/**
 * De link naar een pagina in 'doelTaal', vanaf een pagina in 'vanTaal'.
 * Binnen dezelfde taal een relatief pad, naar de andere taal het volledige
 * adres op het andere domein (alleen met eigen domeinen).
 */
export function link(pagina: Pagina, doelTaal: Taal, vanTaal: Taal = doelTaal) {
  const pad = paden[pagina][doelTaal];
  return doelTaal === vanTaal ? eigenPad(pad, doelTaal) : volledigAdres(pad, doelTaal);
}

/** De menu-items voor een taal. */
export function navigatie(taal: Taal) {
  const t = ui[taal];
  const home = link('home', taal);
  return [
    { label: t.nav.boek, href: `${home}#${t.anker.boek}` },
    { label: t.nav.inhoud, href: `${home}#${t.anker.inhoud}` },
    { label: t.nav.auteur, href: `${home}#${t.anker.auteur}` },
    { label: t.nav.fragment, href: link('fragment', taal) },
    { label: t.nav.updates, href: `${home}#${t.anker.updates}` },
  ];
}
