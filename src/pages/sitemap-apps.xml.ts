import type { APIRoute } from 'astro';
import { FALLBACK_BASE_URL } from '../lib/sitemap';
import { apps, isGoogleIndexable, NOINDEX_RECRAWL_LASTMOD } from '../lib/apps';

// Pages hidden from Google stay listed, with a newer lastmod, so Google revisits
// them and sees the tag. Other search engines still index them.
const lastmodFor = (app: (typeof apps)[number]) =>
  !isGoogleIndexable(app.slug) && app.updated < NOINDEX_RECRAWL_LASTMOD ? NOINDEX_RECRAWL_LASTMOD : app.updated;

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() ?? FALLBACK_BASE_URL).replace(/\/$/, '');

  const urls = apps
    .map((app) => `  <url>\n    <loc>${baseUrl}${app.url}</loc>\n    <lastmod>${lastmodFor(app)}</lastmod>\n  </url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
