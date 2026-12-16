import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site';

// Het definitieve domein uit src/config/site.ts. Zolang dat leeg is,
// gebruiken we op Vercel het automatische projectadres voor deelvoorbeelden.
const vercelAdres = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export default defineConfig({
  site: site.domein || vercelAdres,
  trailingSlash: 'always',
  // Een sitemap maken we pas wanneer het definitieve domein bekend is.
  integrations: site.domein ? [sitemap()] : [],
});
