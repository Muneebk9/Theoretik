export function GET({ site }) {
  return new Response(`User-agent: *\nAllow: /\nDisallow: /account/\nDisallow: /search-index.json\n\nSitemap: ${new URL('/sitemap-index.xml', site)}\n`, { headers: { 'Content-Type': 'text/plain' } });
}
