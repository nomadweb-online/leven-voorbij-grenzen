import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { magIndexeren } from '../lib/indexeren';

export const GET: APIRoute = () => {
  const regels = magIndexeren
    ? ['User-agent: *', 'Allow: /']
    : ['User-agent: *', 'Disallow: /'];
  if (magIndexeren && site.domein) {
    regels.push('', `Sitemap: ${new URL('/sitemap-index.xml', site.domein).href}`);
  }
  return new Response(regels.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
