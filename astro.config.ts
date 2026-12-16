import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site';
import { domeinenGebruiken } from './src/lib/domeinen';

// Met eigen domeinen (src/config/site.ts) is het Nederlandse domein de basis.
// Anders gebruiken we op Vercel het automatische projectadres voor deelvoorbeelden.
// Zolang de eigen domeinen niet actief zijn, geeft Vercel er soms toch één
// als productieadres door; dan houden we het vaste vercel.app-adres aan.
const eigenHosts = Object.values(site.domeinen).map((d) => new URL(d).host);
const productieHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const vercelAdres = productieHost
  ? eigenHosts.includes(productieHost.replace(/^www\./, ''))
    ? 'https://leven-voorbij-grenzen.vercel.app'
    : `https://${productieHost}`
  : undefined;

export default defineConfig({
  site: domeinenGebruiken ? site.domeinen.nl : vercelAdres,
  trailingSlash: 'always',
  // Een sitemap maken we pas wanneer de eigen domeinen actief zijn.
  // Engelse pagina's (/en/...) krijgen daarin het adres op het Engelse domein.
  integrations: domeinenGebruiken
    ? [
        sitemap({
          serialize(item) {
            const pad = new URL(item.url).pathname;
            if (/^\/en(\/|$)/.test(pad)) {
              item.url = new URL(pad.replace(/^\/en/, '') || '/', site.domeinen.en).href;
            }
            return item;
          },
        }),
      ]
    : [],
});
