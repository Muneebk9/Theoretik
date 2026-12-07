export function GET({ site }) {
  return new Response(`User-agent: *\nAllow: /\nDisallow: /account/\n\nSitemap: ${new URL('/sitemap-index.xml', site)}\n`, { headers: { 'Content-Type': 'text/plain' } });
}
