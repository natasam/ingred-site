import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const origin = 'https://ingred-app.com';
const libraryPath = '/e-numbers/';
const foodStandards = 'https://www.food.gov.uk/business-guidance/approved-additives-and-e-numbers';

const additives = [
  {
    code: 'E322',
    name: 'Lecithins',
    purpose: 'Emulsifier',
    description: 'E322 means lecithins. They help ingredients such as oil and water stay mixed.',
    use: 'Lecithins help keep the texture of foods consistent. You might see them in chocolate, margarine, or baked goods.',
    label: 'Look for “lecithin,” “lecithins,” or a source such as “soy lecithin.” The E-number alone does not tell you the source. If allergens matter to you, read the full ingredient list and allergen statement.',
    source: 'https://data.food.gov.uk/regulated-products/food_authorisations/e-322',
    sourceName: 'Food Standards Agency on lecithins',
  },
  {
    code: 'E330',
    name: 'Citric acid',
    purpose: 'Acidity regulator',
    description: 'E330 means citric acid. It helps control the acidity of food and can give it a tart taste.',
    use: 'Citric acid occurs naturally in citrus fruit and is also added to foods. You might see it in soft drinks, fruit preserves, or sour sweets.',
    label: 'Look for “citric acid” or “E330.” The code identifies the additive. To see the other ingredients in the product, check the rest of the label.',
    source: 'https://data.food.gov.uk/regulated-products/food_authorisations/e-330',
    sourceName: 'Food Standards Agency on citric acid',
  },
  {
    code: 'E621',
    name: 'Monosodium glutamate (MSG)',
    purpose: 'Flavor enhancer',
    description: 'E621 means monosodium glutamate, also called MSG. It brings out savory, umami flavors.',
    use: 'You might see added MSG in savory seasonings, instant noodle packets, or snack foods. It is the sodium salt of glutamic acid. Foods such as tomatoes and cheese naturally contain glutamate.',
    label: 'Look for “E621,” “monosodium glutamate,” or “MSG.” In the United States, added MSG is listed by its full name. If you’re comparing sodium, use the nutrition panel to compare the amount per serving.',
    source: 'https://www.fda.gov/food/food-additives-petitions/questions-and-answers-monosodium-glutamate-msg',
    sourceName: 'FDA questions and answers on MSG',
  },
];

const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const detailPath = ({ code }) => `${libraryPath}${code.toLowerCase()}/`;
const guideLink = (additive) => `<a href="${detailPath(additive)}"><strong>${additive.code}</strong> ${escape(additive.name)}</a>`;

function document({ path, title, description, body }) {
  const url = `${origin}${path}`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)} | Ingred</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Ingred">
  <meta property="og:title" content="${escape(title)} | Ingred">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${origin}/assets/ingred-share.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/assets/ingred-icon.png" type="image/png">
  <link rel="stylesheet" href="/assets/site.css">
</head>
<body class="ingred">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="top wrap">
    <a class="brand" href="/" aria-label="Ingred home">
      <img src="/assets/ingred-icon.png" width="64" height="64" alt="">
      <span><strong>Ingred</strong><small>Food Additive Scanner</small></span>
    </a>
    <nav aria-label="Main"><a href="${libraryPath}">Additive Library</a><a href="/#download">Get Ingred</a>
      <details class="apps-menu">
        <summary>Explore more apps</summary>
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
      <h2 id="scan-label">Find out what’s on your food label</h2>
      <p>Scan a barcode to see the additives in a product, or look up any E-number in the app’s additive library.</p>
      <div class="stores" aria-label="Download Ingred">
        <a class="store" href="https://apps.apple.com/app/apple-store/id6843603847?pt=126501565&amp;ct=ingred-enumbers-website&amp;mt=8"><small>Download on the</small>App Store</a>
        <a class="store" href="https://play.google.com/store/apps/details?id=com.natasam.ingred"><small>Get it on</small>Google Play</a>
      </div>
    </section>
  </main>
  <footer class="footer wrap">
    <span>Ingred</span>
    <nav aria-label="Footer"><a href="${libraryPath}">E-number guides</a><a href="/#privacy">Privacy</a></nav>
  </footer>
</body>
</html>
`;
}

async function writePage(path, html) {
  const directory = join(dist, path);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), html);
}

for (const additive of additives) {
  const { code, name, purpose, description, use, label, source, sourceName } = additive;
  const path = detailPath(additive);
  const title = `What is ${code}? ${name} on food labels`;
  const others = additives.filter((entry) => entry.code !== code);
  await writePage(path, document({
    path, title, description,
    body: `<nav class="guide-crumb" aria-label="Breadcrumb"><a href="${libraryPath}">E-number lookup</a><span aria-hidden="true"> / </span><span aria-current="page">${code}</span></nav>
    <article>
      <p class="guide-purpose">${purpose}</p>
      <h1>What is ${code}?<span>${escape(name)}</span></h1>
      <p class="guide-intro">${escape(description)}</p>
      <h2>Why it’s added to food</h2>
      <p>${escape(use)}</p>
      <h2>How to spot it on a label</h2>
      <p>${escape(label)}</p>
      <p class="guide-source"><a href="${escape(source)}">${escape(sourceName)}</a></p>
    </article>
    <nav class="guide-related" aria-label="More E-numbers">
      <h2>More E-numbers</h2>
      <ul class="guide-list">${others.map((entry) => `<li>${guideLink(entry)}</li>`).join('')}</ul>
    </nav>`,
  }));
}

// The E-number library hubs (/e-numbers/, /de/e-nummern/, ...), every other additive page, the theme pages and
// sitemap.xml are written by scripts/website/build_ingred_app.py in the Ingred app repo, from the app's own data.
