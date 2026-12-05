// After `vite build`: writes a ready-made HTML page for every address on the
// site, in both English and Chinese, each with its own title, description,
// canonical, hreflang pair and schema.org markup. Then sitemap.xml and
// robots.txt.
//
// Netlify serves a file that exists before the catch-all redirect, so these
// load as real pages; the app then takes over in the browser as usual.
//
// Why pages and not one app that swaps language in memory: Google indexes
// addresses. A Chinese version that lives only in React state has no address
// of its own, so it can never appear in a Chinese search, be linked to, or be
// shared. /zh/painters/chatswood can do all three.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
// Netlify sets URL to the site's main address during a build.
const site = (process.env.SITE_URL || process.env.URL || 'https://polarispainting.com.au').replace(/\/+$/, '');

const { render, prerenderPages, buildMeta } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const { copyFor, HTML_LANG, HREFLANG, OG_LOCALE, LANGS, localise, BUSINESS, SUBURBS, suburbIn } = buildMeta;

const shell = readFileSync(join(dist, 'index.html'), 'utf8');

// The picture that shows when a page is shared — in a text message, on
// Facebook, pasted into WeChat. Without it a share is a bare grey link.
// Vite puts a hash in the file name, so it is looked up rather than hardcoded.
const ogFile = readdirSync(join(dist, 'assets')).find((f) => /^Frontpage-.*\.(png|jpe?g)$/i.test(f));
const ogImage = ogFile ? `${site}/assets/${ogFile}` : null;
if (!ogImage) console.warn('prerender: no share image found in dist/assets — og:image left off');

/** For attribute values and text inside tags. */
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** JSON inside a <script> block: only "<" needs neutralising, so a value can
 *  never close the tag early. */
const jsonLd = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');

const url = (path) => `${site}${path === '/' ? '/' : path}`;

/** Where a page's HTML file goes: / -> index.html, /zh -> zh.html,
 *  /zh/painters/chatswood -> zh/painters/chatswood.html */
const fileFor = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`);

// ---------------------------------------------------------------- schema.org

/** The business itself. Repeated on every page, which is what Google expects
 *  for a local business, and kept identical apart from its language. */
function businessSchema(lang, pageUrl) {
  const c = copyFor(lang);
  return {
    '@context': 'https://schema.org',
    '@type': ['HousePainter', 'LocalBusiness'],
    '@id': `${site}/#business`,
    name: BUSINESS.name,
    description: c.meta.businessDescription,
    url: pageUrl,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    foundingDate: BUSINESS.founded,
    priceRange: BUSINESS.priceRange,
    inLanguage: HREFLANG[lang],
    knowsLanguage: BUSINESS.languages,
    address: {
      '@type': 'PostalAddress',
      addressLocality: BUSINESS.locality,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.latitude, longitude: BUSINESS.longitude },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: BUSINESS.openingHours.days,
        opens: BUSINESS.openingHours.opens,
        closes: BUSINESS.openingHours.closes,
      },
    ],
    // Every suburb with a page, so the service area is explicit rather than
    // something Google has to infer from the copy.
    areaServed: SUBURBS.map((s) => ({
      '@type': 'City',
      name: suburbIn(s, lang).name,
      address: { '@type': 'PostalAddress', addressRegion: BUSINESS.region, addressCountry: BUSINESS.country },
    })),
    ...(BUSINESS.sameAs.length ? { sameAs: [...BUSINESS.sameAs] } : {}),
  };
}

/** The home page's FAQ, marked up so the questions can show in results. The
 *  answers are the same words the page shows; Google drops markup that says
 *  anything the visitor cannot see. */
function faqSchema(lang) {
  const c = copyFor(lang);
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: HREFLANG[lang],
    mainEntity: c.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

function breadcrumbSchema(lang, basePath, name) {
  if (basePath === '/') return null;
  const home = url(localise('/', lang));
  const items = [{ '@type': 'ListItem', position: 1, name: BUSINESS.name, item: home }];
  if (basePath.startsWith('/painters/')) {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: copyFor(lang).area.listTitle,
      item: url(localise('/painters', lang)),
    });
  }
  items.push({ '@type': 'ListItem', position: items.length + 1, name });
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
}

// -------------------------------------------------------------------- pages

const pages = prerenderPages();

// Pair the two languages by the address they share, so each page can point at
// the other with hreflang. x-default goes to English.
const byBase = new Map();
for (const p of pages) {
  const pair = byBase.get(p.basePath) ?? {};
  pair[p.lang] = p.path;
  byBase.set(p.basePath, pair);
}

function headFor(p) {
  const pageUrl = url(p.path);
  const pair = byBase.get(p.basePath) ?? {};
  const alternates = LANGS.filter((l) => pair[l]).map(
    (l) => `  <link rel="alternate" hreflang="${HREFLANG[l]}" href="${esc(url(pair[l]))}" />`,
  );
  if (pair.en) alternates.push(`  <link rel="alternate" hreflang="x-default" href="${esc(url(pair.en))}" />`);

  const schemas = [businessSchema(p.lang, pageUrl)];
  if (p.basePath === '/') schemas.push(faqSchema(p.lang));
  const crumbs = breadcrumbSchema(p.lang, p.basePath, p.name);
  if (crumbs) schemas.push(crumbs);

  return [
    `  <link rel="canonical" href="${esc(pageUrl)}" />`,
    ...alternates,
    `  <meta property="og:type" content="website" />`,
    `  <meta property="og:site_name" content="${esc(BUSINESS.name)}" />`,
    `  <meta property="og:title" content="${esc(p.title)}" />`,
    `  <meta property="og:description" content="${esc(p.description)}" />`,
    `  <meta property="og:url" content="${esc(pageUrl)}" />`,
    `  <meta property="og:locale" content="${OG_LOCALE[p.lang]}" />`,
    ...LANGS.filter((l) => l !== p.lang && pair[l]).map(
      (l) => `  <meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`,
    ),
    ...(ogImage
      ? [
          `  <meta property="og:image" content="${esc(ogImage)}" />`,
          `  <meta property="og:image:alt" content="${esc(copyFor(p.lang).hero.imageAlt)}" />`,
          `  <meta name="twitter:image" content="${esc(ogImage)}" />`,
        ]
      : []),
    `  <meta name="twitter:card" content="${ogImage ? 'summary_large_image' : 'summary'}" />`,
    ...schemas.map((s) => `  <script type="application/ld+json">${jsonLd(s)}</script>`),
  ].join('\n');
}

function page(p) {
  // Every replacement is a function, never a string. In String.replace a "$"
  // in a replacement string is an escape character, so "$$" would silently
  // become "$" — which is exactly what happened to priceRange. A function
  // replacement is inserted verbatim, whatever it contains.
  const html = shell
    .replace(/<html lang="[^"]*"/, () => `<html lang="${HTML_LANG[p.lang]}"`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(p.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(p.description)}" />`)
    .replace('</head>', () => `${headFor(p)}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${render(p.path)}</div>`);

  // A silent failure here would publish pages with the wrong tags, so the
  // build stops instead.
  if (!html.includes(`rel="canonical" href="${esc(url(p.path))}"`)) {
    throw new Error(`prerender: ${p.path} did not get its canonical tag`);
  }
  if (!html.includes(`<html lang="${HTML_LANG[p.lang]}"`)) {
    throw new Error(`prerender: ${p.path} did not get lang="${HTML_LANG[p.lang]}"`);
  }
  return html;
}

for (const p of pages) {
  const file = join(dist, fileFor(p.path));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(p));
}

// ------------------------------------------------------------ sitemap, robots

const today = new Date().toISOString().slice(0, 10);
const entries = pages
  .map((p) => {
    const pair = byBase.get(p.basePath) ?? {};
    const links = LANGS.filter((l) => pair[l])
      .map((l) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${esc(url(pair[l]))}"/>`)
      .join('\n');
    const xDefault = pair.en
      ? `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(url(pair.en))}"/>`
      : '';
    return `  <url>\n    <loc>${esc(url(p.path))}</loc>\n    <lastmod>${today}</lastmod>\n${links}${xDefault}\n  </url>`;
  })
  .join('\n');

writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`,
);

writeFileSync(
  join(dist, 'robots.txt'),
  `User-agent: *\nDisallow: /thank-you\nDisallow: /zh/thank-you\n\nSitemap: ${site}/sitemap.xml\n`,
);

rmSync(ssrDir, { recursive: true, force: true });

const counts = LANGS.map((l) => `${l}: ${pages.filter((p) => p.lang === l).length}`).join(', ');
console.log(`prerendered ${pages.length} pages (${counts}) for ${site}`);
