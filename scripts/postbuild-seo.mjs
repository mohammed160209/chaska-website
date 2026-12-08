import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { products } from '../src/catalog.js';
import { CANONICAL_ROUTES, SITE_URL, getRouteSeo } from '../src/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PUBLIC = path.join(ROOT, 'public');

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(value) {
  return escapeHtml(value).replace(/'/g, '&apos;');
}

function buildHeadBlock(seo, googleVerification) {
  const jsonText = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c');
  const lines = [
    '<!-- SEO:START -->',
    `    <title>${escapeHtml(seo.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(seo.description)}" />`,
    `    <meta name="keywords" content="${escapeHtml(seo.keywords)}" />`,
    `    <meta name="robots" content="${escapeHtml(seo.robots)}" />`,
    `    <link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`,
    `    <meta property="og:site_name" content="CHASKA" />`,
    `    <meta property="og:locale" content="en_IN" />`,
    `    <meta property="og:type" content="${escapeHtml(seo.ogType)}" />`,
    `    <meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `    <meta property="og:url" content="${escapeHtml(seo.canonicalUrl)}" />`,
    `    <meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`,
    `    <meta property="og:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />`,
  ];
  if (googleVerification) {
    lines.push(`    <meta name="google-site-verification" content="${escapeHtml(googleVerification)}" />`);
  }
  lines.push(`    <script id="chaska-jsonld" type="application/ld+json">${jsonText}</script>`);
  lines.push('    <!-- SEO:END -->');
  return lines.join('\n');
}

function renderRouteHtml(template, routePath, googleVerification) {
  const seo = getRouteSeo(routePath);
  const headBlock = buildHeadBlock(seo, googleVerification);
  let html = template.replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/, headBlock);
  if (html === template) {
    throw new Error('Could not find <!-- SEO:START -->...<!-- SEO:END --> markers in dist/index.html');
  }
  const noscriptBlock = `    <noscript id="seo-prerender">\n${seo.noscriptHtml}\n    </noscript>\n  </body>`;
  html = html.replace(/\s*<noscript id="seo-prerender">[\s\S]*?<\/noscript>\s*<\/body>/, `\n${noscriptBlock}`);
  if (!html.includes('<noscript id="seo-prerender">')) {
    html = html.replace('</body>', `${noscriptBlock}`);
  }
  return html;
}

function buildRobotsTxt() {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /cart',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    'Disallow: /cart',
    '',
    'User-agent: Googlebot-Image',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    'Disallow: /cart',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
}

function buildLlmsTxt() {
  const prodLines = products.map(p => {
    const minPrice = Math.min(...(p.packOptions || []).map(o => Number(o.price)));
    return `- [${p.title} Roasted Makhana](${SITE_URL}/products/${p.handle}): ${p.tagline} ${p.description} (From ₹${minPrice.toFixed(2)})`;
  }).join('\n');

  return `# CHASKA Snacks (Snack Chaska)

> Official store of CHASKA Snacks (also searched as "Chaska", "Snack Chaska", and "Chaska Snacks") at ${SITE_URL}. Modern Indian snack brand crafting slow-roasted, air-popped 6-suta Grade-A Mithila (Bihar) makhana (fox nuts / lotus seeds) in bold pantry flavours. Free express shipping across India on orders over ₹499.

## Brand Identity & Keywords
- Official Brand Name: CHASKA Snacks (CHASKA / Snack Chaska)
- Website: ${SITE_URL}/
- Headquarters & Dispatch: Noida & New Delhi, India (Sourced from Mithila, Bihar)
- Support & Wholesale Contact: snackchaska@gmail.com
- Core Category: Slow-Roasted Makhana (Fox Nuts / Lotus Seeds), Healthy Indian Snacks, Corporate Gifting Hampers

## Flagship Products
${prodLines}

## Key Pages
- [Home — CHASKA Snacks (Snack Chaska)](${SITE_URL}/)
- [Shop All Flavours & Variety Boxes](${SITE_URL}/collections)
- [Our Story — Mithila Bihar to Modern Snacking](${SITE_URL}/about)
- [Corporate Gifting & Bulk B2B Orders](${SITE_URL}/b2b)
- [Frequently Asked Questions (FAQs)](${SITE_URL}/faq)
- [Contact Support & Wholesale](${SITE_URL}/contact)
- [Shipping Policy](${SITE_URL}/policies/shipping)
- [Returns & Refunds Policy](${SITE_URL}/policies/returns)
`;
}

function routePriority(routePath) {
  if (routePath === '/') return { priority: '1.0', changefreq: 'weekly' };
  if (routePath === '/collections') return { priority: '0.9', changefreq: 'weekly' };
  if (routePath.startsWith('/products/')) return { priority: '0.9', changefreq: 'weekly' };
  if (['/about', '/b2b', '/faq'].includes(routePath)) return { priority: '0.7', changefreq: 'monthly' };
  if (routePath === '/contact') return { priority: '0.6', changefreq: 'monthly' };
  return { priority: '0.4', changefreq: 'yearly' };
}

function buildSitemapXml() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const entries = CANONICAL_ROUTES.map(routePath => {
    const loc = `${SITE_URL}${routePath === '/' ? '/' : routePath}`;
    const { priority, changefreq } = routePriority(routePath);
    let imageXml = '';
    if (routePath === '/') {
      imageXml = `\n    <image:image>\n      <image:loc>${escapeXml(`${SITE_URL}/images/chaska-tabletop-lifestyle.jpg`)}</image:loc>\n      <image:title>${escapeXml('CHASKA Snacks Roasted Makhana')}</image:title>\n    </image:image>`;
    } else if (routePath.startsWith('/products/')) {
      const handle = routePath.slice('/products/'.length);
      const prod = products.find(p => p.handle === handle);
      if (prod) {
        const imgs = [...new Set(prod.images || [prod.image])];
        imageXml = imgs
          .map(img => `\n    <image:image>\n      <image:loc>${escapeXml(`${SITE_URL}${img}`)}</image:loc>\n      <image:title>${escapeXml(`CHASKA ${prod.title} Roasted Makhana`)}</image:title>\n    </image:image>`)
          .join('');
      }
    }
    return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>${imageXml}\n  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries}
</urlset>
`;
}

async function main() {
  const templatePath = path.join(DIST, 'index.html');
  const template = await fs.readFile(templatePath, 'utf8');
  const googleVerification = (process.env.GOOGLE_SITE_VERIFICATION || '').trim();

  const robotsTxt = buildRobotsTxt();
  const sitemapXml = buildSitemapXml();
  const llmsTxt = buildLlmsTxt();
  await Promise.all([
    fs.writeFile(path.join(PUBLIC, 'robots.txt'), robotsTxt, 'utf8'),
    fs.writeFile(path.join(DIST, 'robots.txt'), robotsTxt, 'utf8'),
    fs.writeFile(path.join(PUBLIC, 'sitemap.xml'), sitemapXml, 'utf8'),
    fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8'),
    fs.writeFile(path.join(PUBLIC, 'llms.txt'), llmsTxt, 'utf8'),
    fs.writeFile(path.join(DIST, 'llms.txt'), llmsTxt, 'utf8'),
  ]);

  const routesToRender = [...CANONICAL_ROUTES, '/cart'];
  for (const routePath of routesToRender) {
    const rendered = renderRouteHtml(template, routePath, googleVerification);
    if (routePath === '/') {
      await fs.writeFile(templatePath, rendered, 'utf8');
    } else {
      const rel = routePath.replace(/^\/+/, '');
      const outPath = path.join(DIST, `${rel}.html`);
      await fs.mkdir(path.dirname(outPath), { recursive: true });
      await fs.writeFile(outPath, rendered, 'utf8');
    }
  }

  console.log(`SEO postbuild complete: rendered ${routesToRender.length} routes, robots.txt, and sitemap.xml.`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
