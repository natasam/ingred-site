// Builds the long-form guides (English /guides/..., German /de/ratgeber/...) and their two hub pages from
// guides-content.mjs, adds them to dist/sitemap.xml and links the "E-numbers to avoid" list page to its guide.
// Run after the Ingred app repo's scripts/website/build_ingred_app.py, which rewrites sitemap.xml and the theme pages:
//   node source/build-guides.mjs
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { guides, reviewed } from './guides-content.mjs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const origin = 'https://ingred-app.com';
const appStore = 'https://apps.apple.com/app/apple-store/id6843603847?pt=126501565&amp;ct=ingred-guides-website&amp;mt=8';
const play = 'https://play.google.com/store/apps/details?id=com.natasam.ingred';

const ui = {
  en: {
    hub: '/guides/', hubName: 'Guides', hubTitle: 'Guides to food additives and E-numbers',
    hubDescription: 'Plain-language guides to food additives: what E-numbers are, which ones are worth avoiding and what nitrite does in cured meat. With sources.',
    hubIntro: 'Plain-language guides to the additives on food labels, with links to the sources behind every point.',
    library: '/e-numbers/', libraryName: 'Additive Library', get: 'Get Ingred', more: 'Explore more apps', skip: 'Skip to content',
    home: 'Ingred home', main: 'Main', footer: 'Footer', privacy: 'Privacy', enumbers: 'E-numbers',
    faq: 'Questions people ask', sources: 'Sources', reviewed: 'Last reviewed', readGuide: 'Read the guide',
    ctaH: 'Find out what’s on your food label',
    ctaP: 'Scan a barcode with Ingred and every additive is explained in plain words, with its rating. No account, no ads.',
    storesLabel: 'Download Ingred', asSmall: 'Download on the', gpSmall: 'Get it on',
    disclaimer: 'This page is general information, not medical advice. Rules differ by country. If you have a medical condition or allergy, ask your doctor or pharmacist.',
    other: 'Deutsch', otherLang: 'de', date: (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    avoidLink: 'Read the guide: ten additives people often ask about, and what the evidence says',
  },
  de: {
    hub: '/de/ratgeber/', hubName: 'Ratgeber', hubTitle: 'Ratgeber zu Zusatzstoffen und E-Nummern',
    hubDescription: 'Verständliche Ratgeber zu Lebensmittelzusatzstoffen: was E-Nummern sind, welche man besser meidet und was Nitritpökelsalz in Wurst macht. Mit Quellen.',
    hubIntro: 'Verständliche Ratgeber zu den Zusatzstoffen auf dem Etikett, mit Links zu den Quellen hinter jeder Aussage.',
    library: '/de/e-nummern/', libraryName: 'Zusatzstoffbibliothek', get: 'Ingred herunterladen', more: 'Weitere Apps', skip: 'Zum Inhalt',
    home: 'Ingred Startseite', main: 'Hauptnavigation', footer: 'Fußnavigation', privacy: 'Datenschutz', enumbers: 'E-Nummern',
    faq: 'Häufige Fragen', sources: 'Quellen', reviewed: 'Zuletzt geprüft', readGuide: 'Zum Ratgeber',
    ctaH: 'Verstehe die Zutaten auf deinem Etikett',
    ctaP: 'Scanne einen Barcode mit Ingred und jeder Zusatzstoff wird in einfachen Worten erklärt, mit Bewertung. Ohne Konto, ohne Werbung.',
    storesLabel: 'Ingred herunterladen', asSmall: 'Laden im', gpSmall: 'Jetzt bei',
    disclaimer: 'Diese Seite ist eine allgemeine Information, keine medizinische Beratung. Die Regeln unterscheiden sich je nach Land. Bei Erkrankungen oder Allergien frage deine Ärztin, deinen Arzt oder deine Apotheke.',
    other: 'English', otherLang: 'en', date: (d) => new Date(d).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }),
  },
};

const escape = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const json = (data) => JSON.stringify(data).replaceAll('<', '\\u003c');
const guidePath = (lang, slug) => `${ui[lang].hub}${slug}/`;

function page({ lang, path, title, description, alternates, data, body }) {
  const t = ui[lang];
  const url = `${origin}${path}`;
  const links = alternates.map(([hreflang, href]) => `  <link rel="alternate" hreflang="${hreflang}" href="${origin}${href}">`).join('\n');
  const other = alternates.find(([hreflang]) => hreflang === t.otherLang);
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)} | Ingred</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${url}">
${links}
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Ingred">
  <meta property="og:title" content="${escape(title)} | Ingred">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${origin}/assets/ingred-share.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${json(data)}</script>
  <link rel="icon" href="/assets/ingred-icon.png" type="image/png">
  <link rel="stylesheet" href="/assets/site.css">
</head>
<body class="ingred">
  <a class="skip-link" href="#main">${t.skip}</a>
  <header class="top wrap">
    <a class="brand" href="/" aria-label="${t.home}">
      <img src="/assets/ingred-icon.png" width="64" height="64" alt="">
      <span><strong>Ingred</strong><small>Food Additive Scanner</small></span>
    </a>
    <nav aria-label="${t.main}"><a href="${t.library}">${t.libraryName}</a><a href="${t.hub}">${t.hubName}</a><a href="/#download">${t.get}</a>
      <details class="apps-menu">
        <summary>${t.more}</summary>
        <ul class="app-options" role="list">
          <li><a href="https://talas-balkanmusic.eu/">Talas Balkan Radio</a></li>
          <li><a href="https://driveser.eu/">Driveser</a></li>
          <li><a href="https://whispa-app.com/">Whispa</a></li>
        </ul>
      </details>
    </nav>
  </header>
  <main class="guide wrap" id="main">
${body}
    <section class="guide-download" aria-labelledby="scan-label">
      <h2 id="scan-label">${t.ctaH}</h2>
      <p>${t.ctaP}</p>
      <div class="stores" aria-label="${t.storesLabel}">
        <a class="store" href="${appStore}"><small>${t.asSmall}</small>App Store</a>
        <a class="store" href="${play}"><small>${t.gpSmall}</small>Google Play</a>
      </div>
    </section>
    <p class="guide-source">${t.disclaimer}</p>
    ${other ? `<p class="guide-source"><a href="${other[1]}" hreflang="${other[0]}" lang="${other[0]}">${t.other}</a></p>` : ''}
  </main>
  <footer class="footer wrap">
    <span>Ingred</span>
    <nav aria-label="${t.footer}"><a href="${t.hub}">${t.hubName}</a><a href="${t.library}">${t.enumbers}</a><a href="/privacy/">${t.privacy}</a></nav>
  </footer>
</body>
</html>
`;
}

const crumbs = (lang, items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Ingred', '/'], ...items].map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: `${origin}${path}` })),
});

async function write(path, html) {
  const directory = join(dist, path);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), html);
}

const written = [];
for (const guide of guides) {
  const alternates = [['en', guidePath('en', guide.en.slug)], ['de', guidePath('de', guide.de.slug)], ['x-default', guidePath('en', guide.en.slug)]];
  for (const lang of ['en', 'de']) {
    const g = guide[lang];
    const t = ui[lang];
    const path = guidePath(lang, g.slug);
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article', headline: g.title, description: g.description, inLanguage: lang, url: `${origin}${path}`,
          dateModified: reviewed, author: { '@type': 'Organization', name: 'Ingred', url: `${origin}/` },
          publisher: { '@type': 'Organization', name: 'Ingred', logo: { '@type': 'ImageObject', url: `${origin}/assets/ingred-icon.png` } },
          image: `${origin}/assets/ingred-share.jpg`, citation: g.sources.map(([, url]) => url),
        },
        { '@type': 'FAQPage', mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
        crumbs(lang, [[t.hubName, t.hub], [g.h1, path]]),
      ],
    };
    const body = `    <nav class="guide-crumb" aria-label="Breadcrumb"><a href="${t.hub}">${t.hubName}</a><span aria-hidden="true"> / </span><span aria-current="page">${escape(g.h1)}</span></nav>
    <article>
      <p class="guide-purpose">${g.kicker} · ${t.reviewed} <time datetime="${reviewed}">${t.date(reviewed)}</time></p>
      <h1>${escape(g.h1)}<span>${escape(g.sub)}</span></h1>
      <p class="guide-intro">${escape(g.intro)}</p>
${g.body(lang)}
      <section class="guide-faq" aria-labelledby="faq-label">
        <h2 id="faq-label">${t.faq}</h2>
${g.faq.map(([q, a]) => `        <h3>${escape(q)}</h3>\n        <p>${escape(a)}</p>`).join('\n')}
      </section>
      <section class="guide-sources" aria-labelledby="sources-label">
        <h2 id="sources-label">${t.sources}</h2>
        <ul class="guide-list">${g.sources.map(([name, url]) => `<li><a href="${escape(url)}" rel="noopener">${escape(name)}</a></li>`).join('')}</ul>
      </section>
    </article>`;
    await write(path, page({ lang, path, title: g.title, description: g.description, alternates, data, body }));
    written.push([path, alternates]);
  }
}

// Hub pages.
const hubAlternates = [['en', ui.en.hub], ['de', ui.de.hub], ['x-default', ui.en.hub]];
for (const lang of ['en', 'de']) {
  const t = ui[lang];
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', name: t.hubTitle, description: t.hubDescription, inLanguage: lang, url: `${origin}${t.hub}`,
        hasPart: guides.map((guide) => ({ '@type': 'Article', headline: guide[lang].title, url: `${origin}${guidePath(lang, guide[lang].slug)}` })) },
      crumbs(lang, [[t.hubName, t.hub]]),
    ],
  };
  const body = `    <article>
      <h1>${escape(t.hubTitle)}</h1>
      <p class="guide-intro">${escape(t.hubIntro)}</p>
      <ul class="guide-list">${guides.map((guide) => {
        const g = guide[lang];
        return `<li><a href="${guidePath(lang, g.slug)}"><strong>${escape(g.h1)}</strong></a><small>${escape(g.description)}</small></li>`;
      }).join('')}</ul>
    </article>`;
  await write(t.hub, page({ lang, path: t.hub, title: t.hubTitle, description: t.hubDescription, alternates: hubAlternates, data, body }));
  written.push([t.hub, hubAlternates]);
}

// Sitemap: drop earlier guide entries, then add the current ones before </urlset>.
const sitemapFile = join(dist, 'sitemap.xml');
let sitemap = await readFile(sitemapFile, 'utf8');
sitemap = sitemap.split('\n').filter((line) => !/<loc>https:\/\/ingred-app\.com\/(guides|de\/ratgeber)\//.test(line)).join('\n');
const entries = written.map(([path, alternates]) => `  <url><loc>${origin}${path}</loc><lastmod>${reviewed}</lastmod>${alternates.map(([hreflang, href]) => `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${origin}${href}"/>`).join('')}</url>`);
sitemap = sitemap.replace('</urlset>', `${entries.join('\n')}\n</urlset>`);
await writeFile(sitemapFile, sitemap);

// The "E-numbers to avoid" list page (written by the app repo's builder) links to its long-form guide.
const avoidFile = join(dist, 'e-numbers-to-avoid', 'index.html');
const avoid = await readFile(avoidFile, 'utf8');
const marker = 'data-guide-link';
if (!avoid.includes(marker)) {
  const link = `<p class="guide-source" ${marker}><a href="/guides/e-numbers-to-avoid/">${ui.en.avoidLink}</a></p>`;
  const updated = avoid.replace(/(<p class="guide-intro">[\s\S]*?<\/p>)/, `$1\n      ${link}`);
  if (updated === avoid) throw new Error('Could not place the guide link on /e-numbers-to-avoid/');
  await writeFile(avoidFile, updated);
}

console.log(`Built ${written.length} guide pages`);
