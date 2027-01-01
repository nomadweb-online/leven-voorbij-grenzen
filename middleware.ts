/**
 * Wachtwoord op de klantpreview (Vercel Routing Middleware).
 *
 * - Op de live adressen hieronder doet dit bestand niets.
 * - Op elk ander adres is een gebruikersnaam en wachtwoord nodig en krijgt
 *   elk antwoord een noindex-kop.
 * - Het wachtwoord staat in de omgevingsvariabele PREVIEW_PASSWORD van het
 *   Vercel-project van de preview, nooit in deze (openbare) repository.
 *   Ontbreekt de variabele, dan blijft de preview dicht.
 */
import { next } from '@vercel/functions';

const liveAdressen = new Set([
  'leven-voorbij-grenzen.nl',
  'www.leven-voorbij-grenzen.nl',
  'living-beyond-borders.com',
  'www.living-beyond-borders.com',
  'leven-voorbij-grenzen.vercel.app',
]);

const afgeschermd = {
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Cache-Control': 'private, no-store',
};

async function hash(tekst: string) {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(tekst)));
}

/** Vergelijkt in vaste tijd, zodat de duur niets over het wachtwoord verraadt. */
async function gelijk(a: string, b: string) {
  const [x, y] = await Promise.all([hash(a), hash(b)]);
  return x.reduce((verschil, byte, i) => verschil | (byte ^ y[i]!), 0) === 0;
}

function leesInlog(kop: string | null) {
  if (!kop?.startsWith('Basic ')) return undefined;
  try {
    const bytes = Uint8Array.from(atob(kop.slice(6)), (teken) => teken.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return undefined;
  }
}

export default async function middleware(request: Request) {
  const host = (request.headers.get('host') ?? '').toLowerCase().replace(/:\d+$/, '');
  if (liveAdressen.has(host)) return next();

  const wachtwoord = process.env.PREVIEW_PASSWORD;
  if (!wachtwoord) {
    return new Response('De preview is nog niet ingesteld.', {
      status: 503,
      headers: { ...afgeschermd, 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const gebruiker = process.env.PREVIEW_USER || 'preview';
  const inlog = leesInlog(request.headers.get('authorization'));
  if (inlog !== undefined && (await gelijk(inlog, `${gebruiker}:${wachtwoord}`))) {
    return next({ headers: afgeschermd });
  }

  return new Response('Voor deze preview is een wachtwoord nodig.', {
    status: 401,
    headers: {
      ...afgeschermd,
      'Content-Type': 'text/plain; charset=utf-8',
      'WWW-Authenticate': 'Basic realm="Preview", charset="UTF-8"',
    },
  });
}
