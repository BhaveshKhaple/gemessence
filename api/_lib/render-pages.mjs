/**
 * Generate static bracelet, city, guide, FAQ, quiz and privacy pages,
 * plus sitemap.xml, llms.txt and llms-full.txt.
 * Run: node scripts/build-pages.mjs
 * HTML is committed so Vercel does not need a build step.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { COUPLES as SEED_COUPLES, siteFaq } from '../../sanity-studio/lib/seed-content.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const today = new Date().toISOString().slice(0, 10);

const sandbox = { window: {} };
vm.runInNewContext(readFileSync(path.join(root, 'js/site-config.js'), 'utf8'), sandbox);
const BASE_CONFIG = sandbox.window.GE_CONFIG;
let CFG = BASE_CONFIG;

let products = JSON.parse(readFileSync(path.join(root, 'src/data/products.json'), 'utf8'));
const reviews = JSON.parse(readFileSync(path.join(root, 'src/data/reviews.json'), 'utf8'));
let byId = Object.fromEntries(products.map(p => [p.id, p]));
let COUPLES = SEED_COUPLES;
let catalogUrl = '/downloads/Bracelet_Catalogue_GEB.pdf';

const H1 = {
  'tigers-eye': "Tiger's Eye Bracelet",
  pyrite: 'Pyrite Bracelet',
  selenite: 'Selenite Bracelet',
  howlite: 'Howlite Bracelet',
  'lapis-lazuli': 'Lapis Lazuli Bracelet',
  'black-agate': 'Black Agate (Hakik Sulemani) Bracelet',
  sodalite: 'Sodalite Bracelet',
  amethyst: 'Amethyst Bracelet',
  amazonite: 'Amazonite Bracelet',
  'seven-chakra': '7 Chakra Bracelet',
  'yellow-calcite': 'Yellow Calcite Bracelet',
  carnelian: 'Carnelian Bracelet',
  'rose-quartz': 'Rose Quartz Bracelet',
  'clear-quartz': 'Clear Quartz Bracelet',
  rhodonite: 'Rhodonite Bracelet',
  turquoise: 'Turquoise Bracelet',
  'green-aventurine': 'Green Aventurine Bracelet',
  moonstone: 'Moonstone Bracelet',
  'rainbow-moonstone': 'Rainbow Moonstone Bracelet',
  chrysocolla: 'Chrysocolla Bracelet'
};

const TITLES = {
  'tigers-eye': "Tiger's Eye Bracelet – Natural Stone · Gem Essence",
  pyrite: "Pyrite Bracelet (Fool's Gold) · Gem Essence",
  selenite: 'Selenite Bracelet – Natural Crystal · Gem Essence',
  howlite: 'Howlite Bracelet – Natural Stone · Gem Essence',
  'lapis-lazuli': 'Lapis Lazuli Bracelet – Natural · Gem Essence',
  'black-agate': 'Hakik Sulemani / Black Agate Bracelet · Gem Essence',
  sodalite: 'Sodalite Bracelet – Natural Stone · Gem Essence',
  amethyst: 'Amethyst Bracelet – Natural Crystal · Gem Essence',
  amazonite: 'Amazonite Bracelet – Natural Stone · Gem Essence',
  'seven-chakra': '7 Chakra Bracelet – Natural Stones · Gem Essence',
  'yellow-calcite': 'Yellow Calcite Bracelet – Natural · Gem Essence',
  carnelian: 'Carnelian Bracelet – Natural Stone · Gem Essence',
  'rose-quartz': 'Rose Quartz Bracelet · Gem Essence',
  'clear-quartz': 'Clear Quartz Bracelet · Gem Essence',
  rhodonite: 'Rhodonite Bracelet · Gem Essence',
  turquoise: 'Turquoise Bracelet · Gem Essence',
  'green-aventurine': 'Green Aventurine Bracelet · Gem Essence',
  moonstone: 'Moonstone Bracelet · Gem Essence',
  'rainbow-moonstone': 'Rainbow Moonstone Bracelet · Gem Essence',
  chrysocolla: 'Chrysocolla Bracelet · Gem Essence'
};

const PAIRS = {
  'tigers-eye': ['rose-quartz', 'carnelian'],
  pyrite: ['amazonite', 'green-aventurine'],
  selenite: ['clear-quartz', 'howlite'],
  howlite: ['amethyst', 'moonstone'],
  'lapis-lazuli': ['sodalite', 'amethyst'],
  'black-agate': ['clear-quartz', 'tigers-eye'],
  sodalite: ['turquoise', 'lapis-lazuli'],
  amethyst: ['howlite', 'clear-quartz'],
  amazonite: ['pyrite', 'lapis-lazuli'],
  'seven-chakra': ['amethyst', 'carnelian'],
  'yellow-calcite': ['carnelian', 'pyrite'],
  carnelian: ['rhodonite', 'tigers-eye'],
  'rose-quartz': ['tigers-eye', 'howlite'],
  'clear-quartz': ['black-agate', 'amethyst'],
  rhodonite: ['carnelian', 'rose-quartz'],
  turquoise: ['sodalite', 'amazonite'],
  'green-aventurine': ['moonstone', 'pyrite'],
  moonstone: ['green-aventurine', 'selenite'],
  'rainbow-moonstone': ['chrysocolla', 'moonstone'],
  chrysocolla: ['rainbow-moonstone', 'amazonite']
};
const BASE_PAIRS = structuredClone(PAIRS);

const LLMS = {
  'tigers-eye': 'courage and confidence',
  pyrite: 'wealth and abundance; nylon cord',
  selenite: 'spiritual cleansing and clarity',
  howlite: 'patience and peace',
  'lapis-lazuli': 'truth and self-expression',
  'black-agate': 'grounding and strength',
  sodalite: 'honest communication',
  amethyst: 'calm and intuition',
  amazonite: 'luck, abundance and calm',
  'seven-chakra': 'balance and alignment',
  'yellow-calcite': 'a symbol of positivity',
  carnelian: 'creativity and drive',
  'rose-quartz': 'love and affection',
  'clear-quartz': 'clarity and positivity',
  rhodonite: 'compassion and care',
  turquoise: 'trust and harmony',
  'green-aventurine': 'growth and opportunity',
  moonstone: 'new beginnings',
  'rainbow-moonstone': 'connection and balance',
  chrysocolla: 'calm communication'
};

const FILTERS = [
  ['all', 'All'],
  ['protection', 'Protection'],
  ['wealth', 'Wealth'],
  ['calm', 'Calm'],
  ['energy', 'Energy'],
  ['healing', 'Healing'],
  ['spiritual', 'Spiritual'],
  ['chakra', 'Chakra']
];

const REGIONS = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'];

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function absUrl(p) {
  return CFG.siteUrl.replace(/\/$/, '') + p;
}

function facts(p) {
  const nylon = /nylon/i.test(p.details);
  const bead = (p.details.match(/\d+\s*mm/i) || [''])[0].replace(/\s+/, ' ');
  const span = (p.details.match(/[\d.]+\s*-inch[^·]*/i) || [''])[0].trim();
  const elastic = /elastic/i.test(p.details);
  return { bead, span, cord: nylon ? 'Nylon' : elastic ? 'Elastic' : '', nylon, elastic };
}

function uniqueNames(list, primary) {
  const seen = new Set();
  const skip = new Set([String(primary || '').trim().toLowerCase()]);
  const out = [];
  for (const raw of list) {
    const text = String(raw || '').trim();
    if (!text) continue;
    const key = text.toLowerCase();
    if (skip.has(key) || seen.has(key)) continue;
    seen.add(key);
    out.push(text);
  }
  return out;
}

function catalogLink(source) {
  return `<a class="nav-catalog" href="${esc(catalogUrl)}" download="Bracelet_Catalogue_GEB.pdf" target="_blank" rel="noopener" data-catalog-download data-source="${source}">Download Catalog (PDF)</a>`;
}

function coupleCards() {
  return COUPLES.map(([a, b, line]) => {
    const waText = `Hello Gem Essence!\n\nI have an enquiry about the couple set: ${H1[a]} and ${H1[b]}.\n\n${CFG.braceletSize}. Please share availability and details.\n\nThank you!`;
    return `<article class="couple-card">
      <p class="eyebrow">Couple set</p>
      <h3><a href="/bracelets/${a}">${esc(H1[a].replace(' Bracelet', ''))}</a> + <a href="/bracelets/${b}">${esc(H1[b].replace(' Bracelet', ''))}</a></h3>
      <p>${esc(line)}</p>
      <a class="btn-wa-order" data-source="couple" data-items="${a},${b}" href="${wa(waText)}" target="_blank" rel="noopener">Enquiry on WhatsApp</a>
    </article>`;
  }).join('');
}

function customBraceletCards(designs) {
  if (!designs.length) return '';
  const cards = designs.map(({title, stones, beadPattern, designNotes, symbolism, image}) => {
    let photo = image.url;
    if (photo.startsWith('https://')) {
      const cdnUrl = new URL(photo);
      cdnUrl.searchParams.set('w', '720');
      cdnUrl.searchParams.set('auto', 'format');
      photo = cdnUrl.href;
    }
    const enquiry = wa(`Hello Gem Essence!\n\nI would like a quote for the ${title} custom bracelet.\nStones: ${stones}\nWrist size:\n\nThank you!`);
    return `<article class="custom-design">
      <img src="${esc(photo)}" alt="${esc(image.alt)}" width="${image.dimensions.width}" height="${image.dimensions.height}" loading="lazy" decoding="async">
      <div class="custom-design-content">
        <h3>${esc(title)}</h3>
        <p>${esc(stones)}</p>
        <details>
          <summary>Bead pattern and design notes</summary>
          <dl>
            <dt>Suggested 24-bead pattern</dt><dd>${esc(beadPattern)}</dd>
            <dt>Why these beads</dt><dd>${esc(designNotes)}</dd>
            <dt>Traditional symbolism</dt><dd>${esc(symbolism)}</dd>
          </dl>
        </details>
        <a class="btn-wa-order" href="${enquiry}" data-source="custom" target="_blank" rel="noopener" aria-label="Ask about ${esc(title)} on WhatsApp">Ask on WhatsApp</a>
      </div>
    </article>`;
  }).join('');
  return `<p class="custom-design-intro">Explore mixed-stone designs by Kush Naik for Gem Essence. The images illustrate each concept. Bead counts and natural stone patterns may vary when your bracelet is made. Stone meanings come from symbolic traditions.</p>
    <div class="custom-design-grid">${cards}</div>`;
}

function setsSection(customBracelets) {
  const custom = wa(`Hello Gem Essence!\n\nI would like a custom bracelet.\n\nPreferred stone:\nWrist size:\nDesign idea:\n\nThank you!`);
  return `<section id="couple-sets">
    <h2>Couple sets</h2>
    <p class="lede">Pairings from the Gem Essence Bracelet Benefits Guide. Ask about either stone on WhatsApp.</p>
    <div class="couple-grid">${coupleCards()}</div>
  </section>
  <section id="custom-bracelets">
    <h2>Custom bracelets</h2>
    ${customBraceletCards(customBracelets)}
    <div class="couple-grid">
      <article class="couple-card">
        <h3>Message bracelets</h3>
        <p>Ask about a word or message you would like to wear or gift.</p>
      </article>
      <article class="couple-card">
        <h3>Rashi bracelets</h3>
        <p>Ask about a design inspired by your rashi.</p>
      </article>
    </div>
    <p>For a quote, share your preferred stone, wrist size and design idea.</p>
    <p><a class="btn-wa-order" data-source="custom" href="${custom}" target="_blank" rel="noopener">Message us on WhatsApp</a></p>
  </section>`;
}

function capsule(p) {
  const f = facts(p);
  const aka = p.aka ? `, also called ${p.aka},` : '';
  const made = f.bead
    ? `with ${f.bead} beads on a ${f.nylon ? 'nylon' : 'stretch'} cord, `
    : f.span ? `with a ${f.span}, ` : '';
  let text = `A natural ${p.stone.toLowerCase()} bracelet${aka} ${made}hand-strung in ${CFG.city} (${CFG.cityAlt}). It is a ${CFG.braceletSize.toLowerCase()}. Order on WhatsApp at ${CFG.phoneDisplay}. UPI is accepted. We deliver across India.`;
  if (text.trim().split(/\s+/).length < 40) text += ' Message us on WhatsApp and we will share availability and the details.';
  return text;
}

function metaFor(p) {
  const s = `${p.stone} bracelet in ${CFG.city}. ${CFG.braceletSize}. Traditionally associated with ${p.association}.`;
  if (s.length > 155) throw new Error(`meta ${p.id} is ${s.length}: ${s}`);
  return s;
}

function words(s) {
  return s.trim().split(/\s+/).length;
}

function wa(text) {
  return `https://wa.me/${CFG.phoneWa}?text=${encodeURIComponent(text)}`;
}

function productMessage(p) {
  const aka = p.aka ? ` (${p.aka})` : '';
  return `Hello Gem Essence!\n\nI have an enquiry about the ${p.name}${aka}.\n\n${CFG.braceletSize}. Please share availability and details.\n\nThank you!`;
}

function jsonScript(obj) {
  const json = JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">\n${json}\n</script>`;
}

function srcset(rel, widths, full) {
  if (/^https:\/\//.test(rel)) return `${rel} ${full}w`;
  const clean = String(rel).replace(/^\//, '');
  const dot = clean.lastIndexOf('.');
  const stem = clean.slice(0, dot);
  const ext = clean.slice(dot + 1);
  const parts = (widths || []).map(w => `/${stem}-${w}.${ext} ${w}w`);
  parts.push(`/${clean} ${full}w`);
  return parts.join(', ');
}

function picture(img, alt, widths, w, h, eager) {
  const webp = img.image || img;
  const jpg = img.imageJpg || img;
  const src = /^https:\/\//.test(jpg) ? jpg : `/${jpg}`;
  if (/^https:\/\//.test(webp)) return `<img src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  return `<picture>
  <source srcset="${esc(srcset(webp, widths, w))}" sizes="(max-width: 800px) 92vw, 520px" type="image/webp">
  <img src="${esc(src)}" srcset="${esc(srcset(jpg, widths, w))}" sizes="(max-width: 800px) 92vw, 520px" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
</picture>`;
}

function consentSnip() {
  return `<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent','default',{
    ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied',
    analytics_storage:'denied',
    region:${JSON.stringify(REGIONS)}
  });
  gtag('consent','default',{
    ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied',
    analytics_storage:'granted'
  });
  try {
    var c = localStorage.getItem('ge_consent_analytics');
    if (c === 'granted' || c === 'denied') gtag('consent','update',{analytics_storage:c});
  } catch (e) {}
  gtag('js', new Date());
  gtag('config','G-6YD5GB0RQM');
</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-6YD5GB0RQM"></script>`;
}

function orgNode() {
  return {
    '@type': 'Organization',
    '@id': absUrl('/#org'),
    name: 'Gem Essence',
    alternateName: ['Gemessence', 'Gem Essence Bracelet'],
    url: absUrl('/'),
    logo: absUrl('/images/apple-touch-icon.png'),
    email: CFG.email,
    telephone: CFG.phoneDisplay,
    sameAs: [CFG.instagram],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: CFG.phoneDisplay,
      email: CFG.email,
      areaServed: 'IN',
      availableLanguage: ['en', 'hi', 'mr']
    }
  };
}

function storeNode() {
  return {
    '@type': ['LocalBusiness', 'Store', 'JewelryStore'],
    '@id': absUrl('/#store'),
    name: 'Gem Essence — Natural Crystal Bracelets',
    url: absUrl('/'),
    image: absUrl('/images/og.jpg'),
    parentOrganization: { '@id': absUrl('/#org') },
    telephone: CFG.phoneDisplay,
    email: CFG.email,
    description: `Hand-strung natural crystal bracelets from ${CFG.city} (${CFG.cityAlt}). Order by WhatsApp or Instagram. UPI accepted. ${CFG.codCopy}.`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: CFG.city,
      addressRegion: CFG.region,
      postalCode: CFG.postalCode,
      addressCountry: CFG.country
    },
    areaServed: [
      { '@type': 'City', name: CFG.city, alternateName: CFG.cityAlt },
      { '@type': 'Country', name: 'India' }
    ],
    paymentAccepted: CFG.paymentAccepted,
    knowsLanguage: ['en', 'hi', 'mr'],
    sameAs: [CFG.instagram]
  };
}

function crumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => {
      const node = { '@type': 'ListItem', position: i + 1, name: it.name };
      if (it.url) node.item = it.url;
      return node;
    })
  };
}

function faqNode(pairs) {
  return {
    '@type': 'FAQPage',
    mainEntity: pairs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  };
}

function head(opts) {
  const url = absUrl(opts.path);
  const image = opts.image || absUrl('/images/og.jpg');
  const ogType = opts.ogType || 'website';
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(opts.title)}</title>
  <meta name="description" content="${esc(opts.description)}">
  <link rel="canonical" href="${url}">
  <link rel="describedby" href="/llms.txt">
  <meta property="og:title" content="${esc(opts.title)}">
  <meta property="og:description" content="${esc(opts.description)}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="en_IN">
  <meta property="og:site_name" content="Gem Essence">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(opts.title)}">
  <meta name="twitter:description" content="${esc(opts.description)}">
  <meta name="twitter:image" content="${image}">
  <meta name="theme-color" content="#080a12">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/images/apple-touch-icon.png">
  <link rel="preload" href="/fonts/cormorant-garamond.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/jost.woff2" as="font" type="font/woff2" crossorigin>
  ${consentSnip()}
  <link rel="stylesheet" href="/fonts/fonts.css">
  <link rel="stylesheet" href="/css/pages.css">
  <link rel="stylesheet" href="/css/growth.css">
  ${opts.jsonld || ''}
</head>`;
}

function shellOpen(opts) {
  const attrs = [`data-page-type="${opts.pageType}"`];
  if (opts.product) {
    attrs.push(`data-product-id="${esc(opts.product.id)}"`);
    attrs.push(`data-product-name="${esc(H1[opts.product.id])}"`);
    attrs.push(`data-product-category="${esc(opts.product.intention)}"`);
  }
  return `${head(opts)}
<body ${attrs.join(' ')}>
<a class="skip-link" href="#main">Skip to main content</a>
${opts.offer === false ? '' : offerStrip()}
<header class="site-header">
  <a class="logo" href="/">Gemessence</a>
  <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="siteNav">Menu</button>
  <nav id="siteNav" class="site-nav" aria-label="Primary">
    <a href="/bracelets">Bracelets</a>
    <a href="/find-your-crystal">Quiz</a>
    <a href="/crystal-care-guide">Care</a>
    <a href="/crystal-bracelets-chhatrapati-sambhajinagar">Sambhajinagar</a>
    <a href="/faq">FAQ</a>
    ${catalogLink('nav')}
    <a href="${wa('Hello Gem Essence!\n\nI have an enquiry about a bracelet.\n\nPlease share availability and details.\n\nThank you!')}" data-source="nav" target="_blank" rel="noopener">WhatsApp</a>
  </nav>
</header>
<main id="main" class="wrap">`;
}

function offerStrip() {
  const href = wa(`Hello Gem Essence!\n\nI would like to order my first bracelet.\n${CFG.firstOrderCode}\n${CFG.firstOrderPerk}.\n\nThank you!`);
  return `<div class="offer-strip" id="offer-strip">
  <p><strong>First bracelet from us?</strong> Mention <strong>${esc(CFG.firstOrderCode)}</strong> when you message us on WhatsApp. ${esc(CFG.firstOrderPerk)}.</p>
  <a data-source="offer" href="${href}" target="_blank" rel="noopener">Claim on WhatsApp</a>
  <button type="button" data-dismiss-offer aria-label="Dismiss offer">✕</button>
</div>`;
}

function reviewAnchor() {
  const url = CFG.googleReviewUrl || '';
  if (!/^https:\/\//.test(url)) return '';
  return `<a href="${esc(url)}" data-review-link target="_blank" rel="noopener">Leave a Google review</a>`;
}

function footer() {
  const review = reviewAnchor();
  return `</main>
<footer class="site-footer">
  <div class="footer-grid">
    <div>
      <a class="logo" href="/">Gemessence</a>
      <p>Natural crystal bracelets from ${esc(CFG.city)} (${esc(CFG.cityAlt)}). UPI accepted. Delivery across India.</p>
    </div>
    <div>
      <h2>Explore</h2>
      <ul>
        <li><a href="/bracelets">All bracelets</a></li>
        <li><a href="/find-your-crystal">Find your crystal</a></li>
        <li><a href="/crystal-care-guide">Crystal care guide</a></li>
        <li><a href="/crystal-bracelets-chhatrapati-sambhajinagar">Crystal bracelets in ${esc(CFG.city)}</a></li>
        <li><a href="/faq">FAQ</a></li>
      </ul>
    </div>
    <div>
      <h2>Contact</h2>
      <ul>
        <li><a data-source="nav" href="${wa('Hello Gem Essence!\n\nI have an enquiry about a bracelet.\n\nPlease share availability and details.\n\nThank you!')}" target="_blank" rel="noopener">${esc(CFG.phoneDisplay)}</a></li>
        <li><a data-source="nav" href="${CFG.instagram}" target="_blank" rel="noopener">Instagram ${esc(CFG.instagramHandle)}</a></li>
        <li><a href="mailto:${CFG.email}">${esc(CFG.email)}</a></li>
        <li>${esc(CFG.city)} (${esc(CFG.cityAlt)}), ${esc(CFG.region)} ${esc(CFG.postalCode)}, India</li>
        <li>UPI accepted · Delivery across India</li>
        <li><a href="/privacy">Privacy notice</a></li>
        <li><button type="button" data-privacy-choices>Privacy choices</button></li>
        ${review ? `<li>${review}</li>` : ''}
      </ul>
    </div>
  </div>
  <p class="legal">© 2026 Gem Essence · Since 2024 · ${esc(CFG.city)}</p>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="/js/site-config.js" defer></script>
<script src="/js/analytics.js" defer></script>
<script src="/js/enquiry-store.js" defer></script>
<script src="/js/retention.js" defer></script>
<script src="/js/page.js" defer></script>
`;
}

function scriptsClose(extra) {
  return `${extra || ''}</body>\n</html>\n`;
}

function crumbHtml(items) {
  return `<nav class="crumb" aria-label="Breadcrumb"><ol>
    ${items.map((it, i) => it.url && i < items.length - 1
      ? `<li><a href="${it.url}">${esc(it.name)}</a></li>`
      : `<li aria-current="page">${esc(it.name)}</li>`).join('<li aria-hidden="true">›</li>')}
  </ol></nav>`;
}

function floatWa(source, items, text) {
  return `<a class="float-wa" data-source="${source}" ${items ? `data-items="${esc(items)}"` : ''} href="${wa(text)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">WA</a>`;
}

function alsoKnown(p) {
  const bits = [];
  if (p.aka) bits.push(p.aka);
  if (p.aka_hi) bits.push(p.aka_hi);
  if (p.aka_mr && p.aka_mr !== p.aka_hi) bits.push(p.aka_mr);
  return bits;
}

function productFaqs(p) {
  const f = facts(p);
  const size = f.span
    ? `It is a ${CFG.braceletSize.toLowerCase()}. This 7 Chakra bracelet also has a ${f.span}. Message us on WhatsApp if you want help with the fit.`
    : `It is a ${CFG.braceletSize.toLowerCase()}, so there is no size to pick. ${f.bead ? `The beads are ${f.bead}. ` : ''}Message us on WhatsApp if you want help with the fit.`;
  const water = /never put/i.test(p.care)
    ? p.care
    : `${p.care} See the Crystal Care Guide for moonlight, incense, sound and a selenite plate.`;
  return [
    [`Is this ${p.stone} bracelet made of natural stone?`, `Yes. This bracelet uses natural stone beads, hand-strung in ${CFG.city}.`],
    [`How do I order the ${p.stone} bracelet?`, `Tap Order on WhatsApp on this page, or DM ${CFG.instagramHandle} on Instagram. We confirm availability and delivery in the chat. UPI is accepted. We deliver across India.`],
    ['What size will fit me?', size],
    [`How do I cleanse this ${p.stone} bracelet?`, water]
  ];
}

function card(p) {
  return `<a class="stone-card" href="/bracelets/${p.id}" data-tags="${esc(p.tags.join(','))}">
    ${picture(p, p.alt, p.srcWidths, p.imageWidth, p.imageHeight, false)}
    <strong>${esc(H1[p.id])}</strong>
    <em>${esc(p.intention)}</em>
    <span>${esc(p.association)}</span>
  </a>`;
}

function visibleReviews(p) {
  return (Array.isArray(reviews) ? reviews : []).filter(r => r && r.permission === true && r.stone === p.id && r.name && r.text);
}

function productPage(p) {
  const f = facts(p);
  const cap = capsule(p);
  const n = words(cap);
  if (n < 40 || n > 60) console.warn(`capsule ${p.id}: ${n} words`);
  const faqs = productFaqs(p);
  const aka = alsoKnown(p);
  const pairs = (PAIRS[p.id] || []).map(id => byId[id]).filter(Boolean).slice(0, 2);
  const mine = visibleReviews(p);
  const altNames = uniqueNames([p.aka, p.aka_hi, p.aka_mr], H1[p.id]);
  const props = [
    f.bead ? { '@type': 'PropertyValue', name: 'Bead size', value: f.bead.replace('mm', ' mm').replace(/\s+/g, ' ') } : null,
    f.cord ? { '@type': 'PropertyValue', name: 'Cord', value: f.cord } : null,
    { '@type': 'PropertyValue', name: 'Size', value: CFG.braceletSize },
    f.span ? { '@type': 'PropertyValue', name: 'Inner span', value: f.span } : null,
    { '@type': 'PropertyValue', name: 'Intention', value: p.intention }
  ].filter(Boolean);
  const productNode = {
    '@type': 'Product',
    '@id': absUrl(`/bracelets/${p.id}#product`),
    name: H1[p.id],
    alternateName: altNames,
    description: `Natural ${p.stone.toLowerCase()} bead bracelet, hand-strung in ${CFG.city}. Traditionally associated with ${p.association}.`,
    image: [/^https:\/\//.test(p.imageJpg) ? p.imageJpg : absUrl('/' + p.imageJpg)],
    url: absUrl(`/bracelets/${p.id}`),
    sku: 'GE-' + p.id.toUpperCase(),
    brand: { '@type': 'Brand', name: 'Gem Essence' },
    manufacturer: { '@id': absUrl('/#org') },
    category: 'Jewelry > Bracelets > Crystal Bracelets',
    material: p.stone,
    additionalProperty: props,
    isRelatedTo: pairs.map(rel => ({ '@type': 'Product', name: H1[rel.id], url: absUrl('/bracelets/' + rel.id) }))
  };
  if (mine.length) {
    productNode.review = mine.map(r => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.name },
      datePublished: r.date || today,
      reviewBody: r.text,
      name: `${H1[p.id]} review`
    }));
  }
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(),
      productNode,
      crumbs([
        { name: 'Home', url: absUrl('/') },
        { name: 'Bracelets', url: absUrl('/bracelets') },
        { name: H1[p.id] }
      ]),
      faqNode(faqs)
    ]
  };
  const rows = [
    ['Stone', p.stone],
    aka.length ? ['Also known as', aka.join(' · ')] : null,
    f.bead ? ['Bead size', f.bead] : null,
    f.cord ? ['Cord', f.cord === 'Nylon' ? 'Nylon' : 'Stretchable elastic'] : null,
    ['Size', CFG.braceletSize],
    f.span ? ['Inner span', f.span] : null,
    ['Made', `Hand-strung in ${CFG.city}`],
    ['Payment', CFG.paymentAccepted]
  ].filter(Boolean);
  const extraShots = (p.gallery || []).filter(g => g.imageJpg !== p.imageJpg);
  const warn = /never put/i.test(p.care);
  const html = `${shellOpen({
    title: TITLES[p.id],
    description: metaFor(p),
    path: `/bracelets/${p.id}`,
    image: /^https:\/\//.test(p.imageJpg) ? p.imageJpg : absUrl(`/images/og/${p.id}.jpg`),
    ogType: 'product',
    pageType: 'product',
    product: p,
    jsonld: jsonScript(graph)
  })}
  ${crumbHtml([{ name: 'Home', url: '/' }, { name: 'Bracelets', url: '/bracelets' }, { name: H1[p.id] }])}
  <article class="product">
    <div>
      <div class="product-photo">${picture(p, p.alt, p.srcWidths, p.imageWidth, p.imageHeight, true)}</div>
      ${extraShots.length ? `<div class="thumbs">${extraShots.map(g => `<img src="${esc(/^https:\/\//.test(g.imageJpg) ? g.imageJpg : '/' + g.imageJpg)}" alt="${esc(g.alt)}" width="${g.imageWidth}" height="${g.imageHeight}" loading="lazy" decoding="async">`).join('')}</div>` : ''}
    </div>
    <div>
      <p class="eyebrow">${esc(p.intention)}</p>
      <h1>${esc(H1[p.id])}</h1>
      <p class="capsule">${esc(cap)}</p>
      <div class="actions">
        <a class="btn-wa-order" data-source="product_page" data-items="${p.id}" href="${wa(productMessage(p))}" target="_blank" rel="noopener">Order on WhatsApp</a>
        <a class="btn-outline" data-source="product_page" data-items="${p.id}" href="${CFG.instagram}" target="_blank" rel="noopener">DM on Instagram</a>
        ${catalogLink('product_page')}
        <button class="card-cta" type="button" data-add-enquiry="${p.id}" data-item-name="${esc(H1[p.id])}" data-item-category="${esc(p.intention)}">Add to enquiry list</button>
      </div>
      <p id="list-note" class="note"></p>
      <h2>Traditional meaning</h2>
      <p>${esc(p.meaning || p.description)}</p>
      <h2>How to wear it</h2>
      <p>${esc(p.wear || p.details)}</p>
      ${p.pairsWith ? `<h2>Pairs with</h2><p>${p.pairsHref ? `<a href="${esc(p.pairsHref)}">${esc(p.pairsWith)}</a>` : esc(p.pairsWith)}</p>` : ''}
      ${p.gift ? `<h2>Gift idea</h2><p>${esc(p.gift)}</p>` : ''}
      <p class="note">Crystal meanings reflect traditional symbolism and personal intentions.</p>
      <h2>What are the ${esc(p.stone)} bracelet details?</h2>
      <table class="details">
        ${rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${k === 'Made' ? `<a href="/crystal-bracelets-chhatrapati-sambhajinagar">${esc(v)}</a>` : esc(v)}</td></tr>`).join('')}
      </table>
      ${aka.length ? `<h2>What else is ${esc(p.stone)} called?</h2><p>Also known as ${aka.map(esc).join(' · ')}.</p>` : ''}
      <div class="care-box${warn ? ' warn' : ''}">
        <h2>How should I care for this bracelet?</h2>
        <p>${esc(p.care)}</p>
        <p><a href="/crystal-care-guide">Read the Crystal Care Guide</a></p>
      </div>
      <h2>Questions about this bracelet</h2>
      <div class="faq">
        ${faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
      </div>
      <h2>Which bracelets pair well with ${esc(p.stone)}?</h2>
      <div class="grid-cards">${pairs.map(card).join('')}</div>
      ${mine.length ? `<h2>Reviews</h2><div class="faq">${mine.map(r => `<h3>${esc(r.name)}${r.city ? ' · ' + esc(r.city) : ''}</h3><p>${esc(r.text)}</p>`).join('')}</div>` : ''}
    </div>
  </article>
  ${footer()}
  ${floatWa('float', p.id, `Hello Gem Essence! I would like to ask about the ${p.name}.`)}
  ${scriptsClose('')}
`;
  if (TITLES[p.id].length > 60) console.warn('long title ' + p.id);
  return html;
}

function collectionPage(customBracelets = []) {
  const items = products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: H1[p.id],
    url: absUrl('/bracelets/' + p.id)
  }));
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(),
      {
        '@type': 'CollectionPage',
        '@id': absUrl('/bracelets#page'),
        name: 'Natural crystal bracelets',
        url: absUrl('/bracelets'),
        isPartOf: { '@id': absUrl('/#website') },
        about: { '@id': absUrl('/#store') },
        mainEntity: { '@type': 'ItemList', numberOfItems: products.length, itemListElement: items }
      },
      crumbs([
        { name: 'Home', url: absUrl('/') },
        { name: 'Bracelets' }
      ]),
      {
        '@type': 'ItemList',
        name: 'Couple sets',
        itemListElement: COUPLES.map(([a, b], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${H1[a].replace(' Bracelet', '')} and ${H1[b].replace(' Bracelet', '')}`,
          url: absUrl('/bracelets#' + a)
        }))
      }
    ]
  };
  const desc = `${products.length} natural crystal bracelets hand-strung in ${CFG.city}. ${CFG.braceletSize}. Order on WhatsApp. UPI accepted. Delivery across India.`;
  return `${shellOpen({
    title: 'Natural Crystal Bracelets · Gem Essence',
    description: desc,
    path: '/bracelets',
    pageType: 'collection',
    jsonld: jsonScript(graph)
  })}
  ${crumbHtml([{ name: 'Home', url: '/' }, { name: 'Bracelets' }])}
  <p class="eyebrow">The collection</p>
  <h1>Natural crystal bracelets</h1>
  <p class="capsule">Gem Essence hand-strings ${products.length} natural crystal bracelets in ${esc(CFG.city)} (${esc(CFG.cityAlt)}). Each one is a ${esc(CFG.braceletSize.toLowerCase())}. Order on WhatsApp at ${esc(CFG.phoneDisplay)}. UPI is accepted. We deliver across India.</p>
  <p>${catalogLink('collection')}</p>
  <p><a href="#custom-bracelets">Explore custom bracelets</a></p>
  <div class="chips" role="group" aria-label="Filter by intention">
    ${FILTERS.map(([id, label], i) => `<button type="button" data-chip="${id}" aria-pressed="${i === 0 ? 'true' : 'false'}" class="${i === 0 ? 'active' : ''}">${label}</button>`).join('')}
  </div>
  <div class="grid-cards">${products.map(card).join('')}</div>
  ${setsSection(customBracelets)}
  ${footer()}${scriptsClose('')}`;
}

let FAQ = siteFaq(CFG);

function faqPage() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(),
      { '@type': 'WebPage', '@id': absUrl('/faq#page'), name: 'Gem Essence FAQ', url: absUrl('/faq'), about: { '@id': absUrl('/#store') } },
      crumbs([{ name: 'Home', url: absUrl('/') }, { name: 'FAQ' }]),
      faqNode(FAQ)
    ]
  };
  return `${shellOpen({
    title: 'FAQ · Gem Essence Bracelets',
    description: `Ordering, UPI, delivery across India, bracelet size and crystal care. Gem Essence, hand-strung natural stone bracelets.`,
    path: '/faq',
    pageType: 'faq',
    jsonld: jsonScript(graph)
  })}
  ${crumbHtml([{ name: 'Home', url: '/' }, { name: 'FAQ' }])}
  <h1>Questions about Gem Essence bracelets</h1>
  <p class="capsule">Gem Essence hand-strings natural crystal bracelets in ${esc(CFG.city)} (${esc(CFG.cityAlt)}). Order on WhatsApp at ${esc(CFG.phoneDisplay)}. UPI is accepted. We deliver across India. These answers are the same ones we share in chat.</p>
  <div class="faq">${FAQ.map(([q, a]) => `<h2>${esc(q)}</h2><p>${esc(a)}</p>`).join('')}</div>
  <p class="updated">Last updated 29 November 2026.</p>
  ${footer()}${scriptsClose('')}`;
}

function cityFaqs() {
  return [
    [`Where can I buy a pyrite bracelet in ${CFG.cityAlt}?`, `Gem Essence hand-strings pyrite bracelets in ${CFG.city} (${CFG.cityAlt}). Order on WhatsApp at ${CFG.phoneDisplay}. UPI is accepted. We deliver across India. See the pyrite bracelet page for the stone and the cord.`],
    ['Do you deliver outside the city?', 'Yes. We deliver across India. UPI is accepted. Message us on WhatsApp for availability and delivery details.'],
    ['Can I see the bracelet before it is sent?', 'Message us on WhatsApp if you want photos of the bracelet before we send it. We deliver across India.'],
    ['Do you accept UPI?', 'Yes. UPI is accepted. We deliver across India and confirm the details in the WhatsApp chat.'],
    ['Which crystal bracelet should I choose?', 'Take the 60-second Find Your Crystal quiz, or tell us the intention on WhatsApp. Meanings are traditional beliefs, not medical advice.']
  ];
}

function cityPage() {
  const faqs = cityFaqs();
  const areas = Array.isArray(CFG.codAreas) ? CFG.codAreas.filter(Boolean) : [];
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(),
      storeNode(),
      {
        '@type': 'WebPage',
        '@id': absUrl('/crystal-bracelets-chhatrapati-sambhajinagar#page'),
        name: `Natural Crystal Bracelets in ${CFG.city} (${CFG.cityAlt})`,
        url: absUrl('/crystal-bracelets-chhatrapati-sambhajinagar'),
        about: { '@id': absUrl('/#store') },
        inLanguage: 'en-IN',
        isPartOf: { '@id': absUrl('/#website') }
      },
      crumbs([
        { name: 'Home', url: absUrl('/') },
        { name: `Crystal bracelets in ${CFG.city}` }
      ]),
      faqNode(faqs)
    ]
  };
  const areaBlock = areas.length
    ? `<ul>${areas.map(a => `<li>${esc(a)}</li>`).join('')}</ul>`
    : `<p>We deliver across India. Message us on WhatsApp and we will share availability and delivery details.</p>`;
  return `${shellOpen({
    title: `Crystal Bracelets in ${CFG.city} (${CFG.cityAlt}) · Gem Essence`,
    description: `Natural crystal bracelets hand-strung in ${CFG.city} (${CFG.cityAlt}). WhatsApp ${CFG.phoneDisplay}. UPI accepted. Delivery across India.`,
    path: '/crystal-bracelets-chhatrapati-sambhajinagar',
    pageType: 'city',
    jsonld: jsonScript(graph)
  })}
  ${crumbHtml([{ name: 'Home', url: '/' }, { name: `Crystal bracelets in ${CFG.city}` }])}
  <p class="eyebrow">${esc(CFG.city)} · ${esc(CFG.cityAlt)}</p>
  <h1>Natural Crystal Bracelets in ${esc(CFG.city)} (${esc(CFG.cityAlt)})</h1>
  <p class="capsule">Gem Essence hand-strings natural crystal bracelets in ${esc(CFG.city)} (${esc(CFG.cityAlt)}), ${esc(CFG.region)}. Choose from ${products.length} stones, including Pyrite, Tiger's Eye, Amethyst, Rose Quartz, Moonstone, 7 Chakra and Black Agate (Hakik Sulemani). Order on WhatsApp at ${esc(CFG.phoneDisplay)}. UPI is accepted. We deliver across India.</p>
  <h2>Delivery</h2>
  ${areaBlock}
  <h2>How an order works</h2>
  <ol class="steps">
    <li>Message us on WhatsApp with the bracelet name.</li>
    <li>We confirm the stone, the ${esc(CFG.braceletSize.toLowerCase())}, and delivery across India.</li>
    <li>Pay by UPI. ${esc(CFG.firstOrderPerk)} — mention ${esc(CFG.firstOrderCode)} on a first bracelet.</li>
  </ol>
  <h2>Which bracelets can I order?</h2>
  <div class="grid-cards">${products.map(card).join('')}</div>
  <h2>Local questions</h2>
  <div class="faq">${faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</div>
  <!-- Hindi and Marathi paragraphs are the draft from the growth spec. The owner should proofread both. -->
  <section class="lang-block" lang="mr">
    <h2>मराठी</h2>
    <p>जेम एसेन्स — छत्रपती संभाजीनगर येथे हाताने बनवलेले नैसर्गिक क्रिस्टल ब्रेसलेट. पायराइट, टायगर आय, अमेथिस्ट, ७ चक्र, सुलेमानी हकीक यांसह २० प्रकार. व्हॉट्सॲपवर ऑर्डर करा (+91 7249625559); संपूर्ण भारतात डिलिव्हरी.</p>
  </section>
  <section class="lang-block" lang="hi">
    <h2>हिन्दी</h2>
    <p>जेम एसेंस — छत्रपति संभाजीनगर (औरंगाबाद) में हाथ से बने नेचुरल क्रिस्टल ब्रेसलेट। पायराइट, टाइगर आई, अमेथिस्ट, 7 चक्र, सुलेमानी हकीक समेत 20 ब्रेसलेट। व्हाट्सऐप पर ऑर्डर करें (+91 7249625559); पूरे भारत में डिलीवरी।</p>
  </section>
  <h2>Gem Essence</h2>
  <div class="nap">
    <address>
      <strong>Gem Essence</strong><br>
      ${esc(CFG.city)} (${esc(CFG.cityAlt)}), ${esc(CFG.region)} ${esc(CFG.postalCode)}, India<br>
      <a href="tel:${CFG.phoneTel}">${esc(CFG.phoneDisplay)}</a><br>
      <a href="mailto:${CFG.email}">${esc(CFG.email)}</a><br>
      <a href="${CFG.siteUrl}/">${esc(CFG.siteUrl)}</a>
    </address>
    <p>Gem Essence is based in ${esc(CFG.city)} (${esc(CFG.cityAlt)}), ${esc(CFG.region)} ${esc(CFG.postalCode)}, India, and delivers across India.</p>
    <iframe class="map-frame" title="Map of ${esc(CFG.city)}, where Gem Essence is based" width="600" height="360" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.openstreetmap.org/export/embed.html?bbox=75.22%2C19.78%2C75.48%2C19.98&amp;layer=mapnik"></iframe>
  </div>
  <p class="updated">Last updated 29 November 2026.</p>
  ${footer()}
  ${floatWa('float', '', 'Hello Gem Essence!\n\nI have an enquiry about a bracelet.\n\nPlease share availability and details.\n\nThank you!')}
  ${scriptsClose('')}`;
}

function carePage() {
  const base = `Hi Gem Essence! Please send me the pocket crystal care note. ${CFG.firstOrderPerk}. ${CFG.firstOrderCode}.`;
  const opt = "I'm happy to receive occasional Gem Essence updates here, including full-moon recharge reminders. I can reply STOP anytime.";
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(),
      {
        '@type': 'Article',
        '@id': absUrl('/crystal-care-guide#article'),
        headline: 'How to Care for Your Crystal Bracelet',
        dateModified: '2026-11-29',
        author: { '@id': absUrl('/#org') },
        publisher: { '@id': absUrl('/#org') },
        image: absUrl('/images/og.jpg'),
        mainEntityOfPage: absUrl('/crystal-care-guide')
      },
      crumbs([{ name: 'Home', url: absUrl('/') }, { name: 'Crystal care guide' }])
    ]
  };
  return `${shellOpen({
    title: 'Crystal Care Guide · Gem Essence',
    description: `How to cleanse a crystal bracelet with moonlight, incense, sound or selenite. Keep selenite and pyrite out of water. A free guide from Gem Essence, ${CFG.city}.`,
    path: '/crystal-care-guide',
    pageType: 'guide',
    jsonld: jsonScript(graph)
  })}
  ${crumbHtml([{ name: 'Home', url: '/' }, { name: 'Crystal care guide' }])}
  <article class="guide">
    <p class="eyebrow">A 2-minute guide</p>
    <h1>How to Care for Your Crystal Bracelet</h1>
    <p class="lede">A 2-minute guide from Gem Essence, ${esc(CFG.city)}. This page is free to read. No sign-up is required.</p>
    <h2>1. Wear it with intention</h2>
    <p>When you first put it on, hold it for a moment and think of what you want it to remind you of.</p>
    <h2>2. Cleanse it regularly</h2>
    <p>Crystals are traditionally cleansed to reset them, about once a month or after a heavy week. Gentle methods that suit every stone:</p>
    <ul>
      <li><strong>Moonlight:</strong> leave it on a windowsill overnight, especially on Purnima (full moon).</li>
      <li><strong>Incense or dhoop smoke:</strong> pass it through the smoke a few times.</li>
      <li><strong>Selenite plate:</strong> rest it on selenite overnight.</li>
      <li><strong>Sound:</strong> a bell or singing bowl near the bracelet.</li>
    </ul>
    <h2>3. Keep these away from water</h2>
    <p><strong>Selenite</strong> can dissolve, and <strong>pyrite</strong> can rust. For the rest, a wipe with a soft dry cloth is enough.</p>
    <h2>4. Go easy on strong sun</h2>
    <p>Amethyst and other coloured stones can fade in long, direct sunlight.</p>
    <h2>5. Protect the cord</h2>
    <p>Roll it on and off. Do not stretch it hard. Take it off before bathing, swimming, the gym or sleeping. Every Gem Essence bracelet is a ${esc(CFG.braceletSize.toLowerCase())}.</p>
    <h2>6. Store it softly</h2>
    <p>Keep it in its pouch, away from hard jewellery that can scratch it.</p>
    <p><strong>Need a restring or a new stone?</strong> Message us on WhatsApp: ${esc(CFG.phoneDisplay)}.</p>
    <p class="note">Crystal meanings are traditional and spiritual beliefs, not medical advice.</p>
    <p class="updated">Last updated 29 November 2026.</p>
    <div class="actions no-print">
      <button type="button" class="btn-outline" data-print data-guide="care">Print / save as PDF</button>
      <a class="btn-outline" data-guide="care_pdf" href="/downloads/gem-essence-crystal-care-guide.pdf">Download the pocket PDF</a>
    </div>
    <div class="care-box no-print">
      <h2>Get a pocket version and full-moon reminders on WhatsApp</h2>
      <p>${esc(CFG.firstOrderPerk)}. Mention ${esc(CFG.firstOrderCode)} with your first bracelet.</p>
      <label class="check"><input type="checkbox" data-wa-optin="#care-wa"> Yes, I'd like occasional updates from Gem Essence on WhatsApp, including full-moon recharge reminders. I can reply STOP anytime.</label>
      <a id="care-wa" class="btn-wa-order" data-source="care_guide" data-text="${esc(base)}" data-text-opt="${esc(opt)}" href="${wa(base)}" target="_blank" rel="noopener">Send this on WhatsApp</a>
    </div>
  </article>
  ${footer()}${scriptsClose('')}`;
}

function quizPage() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(),
      {
        '@type': 'WebPage',
        '@id': absUrl('/find-your-crystal#page'),
        name: 'Find Your Crystal',
        url: absUrl('/find-your-crystal'),
        description: `A 5-question intention quiz that matches one of ${products.length} natural stone bracelets. The result is shown before any contact ask.`,
        about: { '@id': absUrl('/#store') }
      },
      crumbs([{ name: 'Home', url: absUrl('/') }, { name: 'Find your crystal' }])
    ]
  };
  return `${shellOpen({
    title: 'Find Your Crystal Quiz · Gem Essence',
    description: `Answer 5 questions and see which natural stone bracelet fits. No sign-up to see the result. Gem Essence, ${CFG.city}.`,
    path: '/find-your-crystal',
    pageType: 'quiz',
    jsonld: jsonScript(graph)
  })}
  ${crumbHtml([{ name: 'Home', url: '/' }, { name: 'Find your crystal' }])}
  <p class="eyebrow">60-second quiz</p>
  <h1>Which crystal is calling you?</h1>
  <p class="capsule">Answer 5 quick questions and we'll match you with the stone most aligned with what you want right now. No sign-up needed to see your result. The match uses traditional associations, not medical advice. Order the bracelet on WhatsApp at ${esc(CFG.phoneDisplay)}.</p>
  <div id="quiz-mount" data-quiz data-quiz-entry="page"></div>
  <noscript><p><a href="/bracelets">Browse all ${products.length} bracelets</a> or <a href="${wa('Hello Gem Essence!\n\nI have an enquiry about a bracelet.\n\nPlease share availability and details.\n\nThank you!')}">ask on WhatsApp</a>.</p></noscript>
  ${footer()}
  ${scriptsClose('<script src="/js/quiz.js" defer></script>\n<script src="/js/lead.js" defer></script>\n')}`;
}

function privacyPage() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(),
      {
        '@type': 'WebPage',
        name: 'Privacy notice',
        url: absUrl('/privacy'),
        dateModified: '2026-11-29',
        about: { '@id': absUrl('/#org') }
      },
      crumbs([{ name: 'Home', url: absUrl('/') }, { name: 'Privacy notice' }])
    ]
  };
  return `${shellOpen({
    title: 'Privacy Notice · Gem Essence',
    description: `How Gem Essence in ${CFG.city} handles WhatsApp enquiries, optional quiz details and Google Analytics, and how to reach the grievance contact.`,
    path: '/privacy',
    pageType: 'privacy',
    offer: false,
    jsonld: jsonScript(graph)
  })}
  ${crumbHtml([{ name: 'Home', url: '/' }, { name: 'Privacy notice' }])}
  <h1>Privacy notice</h1>
  <p class="updated">Last updated 29 November 2026. Notice version ${esc(CFG.noticeVersion)}. This page is written in plain language. It is not a substitute for legal advice.</p>
  <h2>Who we are</h2>
  <p>Gem Essence is a natural-crystal bracelet studio in ${esc(CFG.city)} (${esc(CFG.cityAlt)}), ${esc(CFG.region)} ${esc(CFG.postalCode)}, India. Email <a href="mailto:${CFG.email}">${esc(CFG.email)}</a>. Phone <a href="tel:${CFG.phoneTel}">${esc(CFG.phoneDisplay)}</a>. Website ${esc(CFG.siteUrl)}.</p>
  <h2>What we handle</h2>
  <ul>
    <li>WhatsApp and Instagram enquiry chats, including the bracelet names you send.</li>
    <li>Optional lead fields if you ask us to email a quiz result: your name, email, and the answers you submit.</li>
    <li>A referral name, if a friend includes one in a link.</li>
    <li>Google Analytics events about pages and buttons. We do not send a price, because this website does not list one.</li>
  </ul>
  <h2>Why</h2>
  <p>To reply to your enquiry, send a result or care note you asked for, and understand which pages are useful. Occasional updates (new stones, full-moon recharge reminders, gift wrapping on a first order) are sent only if you tick that separate box or include the opt-in line in your WhatsApp message.</p>
  <h2>Where it is kept</h2>
  <p>WhatsApp Business app on our phone, a Google Sheet if you use the email form, and Google Analytics. The enquiry list in your browser stays on your device (local storage) until you clear it.</p>
  <h2>How long</h2>
  <p>Lead data is deleted 12 months after the last contact, or sooner if you ask.</p>
  <h2>Your rights</h2>
  <p>You can ask to see, correct or delete your data, and you can nominate someone to exercise those rights. Email ${esc(CFG.email)}. Reply STOP on WhatsApp, or use the unsubscribe link in any email, to stop updates. Withdrawing consent is as easy as giving it.</p>
  <h2>Grievance contact</h2>
  <p>Write to ${esc(CFG.email)} with the subject “Grievance”. We will acknowledge it within 7 days and aim to resolve it within 30 days. You can also complain to the Data Protection Board of India.</p>
  <h2>Analytics</h2>
  <p>Advertising storage stays off. Analytics is on outside the EEA, UK and Switzerland unless you say no. <button type="button" data-privacy-choices>Privacy choices</button></p>
  ${footer()}${scriptsClose('')}`;
}

function homeGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(),
      storeNode(),
      {
        '@type': 'WebSite',
        '@id': absUrl('/#website'),
        url: absUrl('/'),
        name: 'Gem Essence',
        publisher: { '@id': absUrl('/#org') },
        inLanguage: 'en-IN'
      }
    ]
  };
}

function llms() {
  const lines = products.map(p => `- [${H1[p.id]}](${absUrl('/bracelets/' + p.id)}): ${LLMS[p.id]}`);
  return `# Gem Essence

> Gem Essence (${CFG.siteUrl.replace('https://', '')}) sells ${products.length} hand-strung natural crystal bracelets from ${CFG.city} (${CFG.cityAlt}), ${CFG.region}, India. Orders are taken by enquiry on WhatsApp (${CFG.phoneDisplay}) or Instagram DM (${CFG.instagramHandle}). UPI accepted. Delivery across India. ${CFG.braceletSize}. ${CFG.firstOrderPerk} on a first bracelet when you mention ${CFG.firstOrderCode}. Availability and details are shared in the WhatsApp chat.

- Email: ${CFG.email}
- Service area: delivery across India. The studio is in ${CFG.city}.
- PIN code: ${CFG.postalCode}
- Crystal meanings reflect traditional symbolism and personal intentions.

## Bracelets
${lines.join('\n')}

## Guides
- [Find Your Crystal quiz](${absUrl('/find-your-crystal')}): 5-question intention quiz
- [Crystal Care Guide](${absUrl('/crystal-care-guide')}): cleansing, charging, what to keep away from water
- [Crystal bracelets in ${CFG.city}](${absUrl('/crystal-bracelets-chhatrapati-sambhajinagar')}): the studio's home city, with delivery across India
- [FAQ](${absUrl('/faq')})
- [Benefits guide PDF](${absUrl('/downloads/gem-essence-bracelet-benefits-guide.pdf')}): catalog and traditional meanings

## Couple sets
${COUPLES.map(([a, b]) => `- [${H1[a].replace(' Bracelet', '')} + ${H1[b].replace(' Bracelet', '')}](${absUrl('/bracelets/' + a)}): also see [${H1[b]}](${absUrl('/bracelets/' + b)})`).join('\n')}

## Custom
- Message bracelets: a word or message to wear or gift. Share the stone, wrist size and design idea on WhatsApp.
- Rashi bracelets: a design inspired by your rashi. Share the stone, wrist size and design idea on WhatsApp.

## Optional
- [Full text for LLMs](${absUrl('/llms-full.txt')})
- [Instagram](${CFG.instagram})
- [Privacy notice](${absUrl('/privacy')})
`;
}

function llmsFull() {
  const blocks = products.map(p => {
    const f = facts(p);
    return `## ${H1[p.id]}
URL: ${absUrl('/bracelets/' + p.id)}
${p.meaning || p.description}
How to wear it: ${p.wear || ''}
Gift idea: ${p.gift || ''}
Traditionally associated with ${p.association}.
Also known as: ${alsoKnown(p).join(' · ') || p.stone}
Details: ${p.details}
Size: ${CFG.braceletSize}
Bead size: ${f.bead || 'see details'}
Cord: ${f.cord}
Care: ${p.care}
${(p.benefits || []).map(b => `- ${b}`).join('\n')}
`;
  });
  const faq = FAQ.map(([q, a]) => `### ${q}\n${a}`).join('\n\n');
  return `# Gem Essence — full text for language models

${llms()}

# Product detail

${blocks.join('\n')}

# FAQ

${faq}

# City

Gem Essence hand-strings natural crystal bracelets in ${CFG.city} (${CFG.cityAlt}), ${CFG.region} ${CFG.postalCode}. UPI accepted. Delivery across India. ${CFG.braceletSize}. ${CFG.firstOrderPerk}.

Marathi: जेम एसेन्स — छत्रपती संभाजीनगर येथे हाताने बनवलेले नैसर्गिक क्रिस्टल ब्रेसलेट. पायराइट, टायगर आय, अमेथिस्ट, ७ चक्र, सुलेमानी हकीक यांसह १२ प्रकार. व्हॉट्सॲपवर ऑर्डर करा (+91 7249625559); शहरात कॅश ऑन डिलिव्हरी, संपूर्ण भारतात डिलिव्हरी.

Hindi: जेम एसेंस — छत्रपति संभाजीनगर (औरंगाबाद) में हाथ से बने नेचुरल क्रिस्टल ब्रेसलेट। पायराइट, टाइगर आई, अमेथिस्ट, 7 चक्र, सुलेमानी हकीक समेत 12 ब्रेसलेट। व्हाट्सऐप पर ऑर्डर करें (+91 7249625559); शहर में कैश ऑन डिलीवरी, पूरे भारत में डिलीवरी।

Crystal meanings are traditional beliefs, not medical claims. This file has no prices.
`;
}

function lastmod(rel) {
  try {
    const dirty = execSync(`git status --porcelain -- ${rel}`, { cwd: root, encoding: 'utf8' }).trim();
    const committed = execSync(`git log -1 --format=%cs -- ${rel}`, { cwd: root, encoding: 'utf8' }).trim();
    if (dirty || !committed) return today;
    return committed;
  } catch {
    return today;
  }
}

function sitemap(entries) {
  const body = entries.map(e => {
    const img = e.image
      ? `\n    <image:image><image:loc>${e.image}</image:loc></image:image>`
      : '';
    return `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>${img}\n  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`;
}

function write(rel, contents) {
  const file = path.join(root, rel);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, contents);
  console.log('wrote', rel);
}

export function renderPublishedPage(route, content, slug) {
  if (!content?.settings || !Array.isArray(content.products)) throw new Error('Published content is required');
  CFG = {...BASE_CONFIG, ...content.settings};
  catalogUrl = '/downloads/Bracelet_Catalogue_GEB.pdf';
  products = content.products.map(p => ({
    ...p, stone: p.stone || p.name.replace(/ Bracelet$/i, ''), details: p.details || '',
    care: p.care || '', association: p.association || p.intention || '',
    intention: p.intention || '', tags: p.tags || [], imageJpg: p.imageJpg || p.image,
  }));
  byId = Object.fromEntries(products.map(p => [p.id, p]));
  for (const p of products) {
    H1[p.id] = p.name;
    TITLES[p.id] = `${p.name} · Gem Essence`;
    PAIRS[p.id] = (BASE_PAIRS[p.id] || []).filter(id => byId[id]);
    if (!PAIRS[p.id].length) PAIRS[p.id] = products.filter(other => other.id !== p.id).slice(0, 2).map(other => other.id);
  }
  COUPLES = content.coupleSets.map(set => [...set.productIds, set.description || '']);
  FAQ = content.faqs.map(f => [f.question, f.answer]);
  switch (route) {
    case 'product': return byId[slug] ? productPage(byId[slug]) : null;
    case 'collection': return collectionPage(content.customBracelets ?? []);
    case 'faq': return faqPage();
    case 'quiz': return quizPage();
    case 'home': return homePage(content.settings, content.customBracelets ?? []);
    case 'sitemap': return sitemap([
      {loc: absUrl('/'), lastmod: today},
      {loc: absUrl('/bracelets'), lastmod: today},
      ...products.map(p => ({loc: absUrl(`/bracelets/${p.id}`), lastmod: today, image: p.image})),
      {loc: absUrl('/faq'), lastmod: today},
      {loc: absUrl('/find-your-crystal'), lastmod: today},
      {loc: absUrl('/crystal-care-guide'), lastmod: today},
      {loc: absUrl('/crystal-bracelets-chhatrapati-sambhajinagar'), lastmod: today},
      {loc: absUrl('/privacy'), lastmod: today},
    ]);
    default: throw new Error(`Unknown page: ${route}`);
  }
}

function homePage(settings, customBracelets) {
  let html = readFileSync(path.join(root, 'templates/home.html'), 'utf8');
  const replace = (pattern, markup) => { html = html.replace(pattern, () => markup); };
  replace(/<h1 class="hero-title">[\s\S]*?<\/h1>/, `<h1 class="hero-title">${esc(settings.heroTitle || 'Gem Essence')}</h1>`);
  replace(/<p class="hero-sub">[\s\S]*?<\/p>/, `<p class="hero-sub">${esc(settings.heroText || '')}</p>`);
  replace(/<h2 class="about-title">[\s\S]*?<\/h2>/, `<h2 class="about-title">${esc(settings.aboutTitle || '')}</h2>`);
  replace(/<div class="about-body">[\s\S]*?<\/div>/, `<div class="about-body"><p>${esc(settings.aboutText || '')}</p></div>`);
  html = html.replace(/(<section class="section" id="couple-sets"[\s\S]*?<div class="couple-grid">)[\s\S]*?(<\/div>\s*<\/section>)/, (_, open, close) => `${open}${coupleCards()}${close}`);
  html = html.replaceAll('/downloads/Bracelet_Catalogue_GEB.pdf', esc(catalogUrl));
  html = html.replaceAll(BASE_CONFIG.phoneWa, esc(CFG.phoneWa || BASE_CONFIG.phoneWa));
  html = html.replaceAll(BASE_CONFIG.phoneDisplay, esc(CFG.phoneDisplay || BASE_CONFIG.phoneDisplay));
  html = html.replaceAll(BASE_CONFIG.email, esc(CFG.email || BASE_CONFIG.email));
  html = html.replaceAll(BASE_CONFIG.instagram, esc(CFG.instagram || BASE_CONFIG.instagram));
  html = html.replace(/\bTwenty\b/g, String(products.length)).replace(/\btwenty\b/g, String(products.length));
  replace('<!-- Custom bracelet designs -->', customBraceletCards(customBracelets));
  return html;
}

function escapeXml(s) {
  return s.replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
}

async function ogImages() {
  let sharp;
  try {
    const { createRequire } = await import('node:module');
    sharp = createRequire(import.meta.url)('sharp');
  } catch (err) {
    console.warn('sharp not installed; keeping existing OG images');
    return;
  }
  mkdirSync(path.join(root, 'images/og'), { recursive: true });
  for (const p of products) {
    const title = H1[p.id].replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const lines = wrap(H1[p.id], 20);
    const text = lines.map((line, i) =>
      `<text x="670" y="${250 + i * 64}" fill="#f0ead8" font-family="Noto Serif" font-size="46">${escapeXml(line)}</text>`
    ).join('');
    const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <text x="670" y="180" fill="#c9a84c" font-family="Noto Sans" font-size="22" letter-spacing="3">GEM ESSENCE</text>
      ${text}
      <text x="670" y="${270 + lines.length * 64}" fill="#c8c4b8" font-family="Noto Sans" font-size="24">${escapeXml(CFG.city)}</text>
      <text x="670" y="${310 + lines.length * 64}" fill="#e8c97e" font-family="Noto Sans" font-size="22">${escapeXml(CFG.braceletSize)}</text>
    </svg>`;
    const photo = await sharp(path.join(root, p.imageJpg)).resize(620, 630, { fit: 'cover', position: 'centre' }).jpeg().toBuffer();
    await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#080a12' } })
      .composite([
        { input: photo, left: 0, top: 0 },
        { input: Buffer.from(svg), left: 0, top: 0 }
      ])
      .jpeg({ quality: 82 })
      .toFile(path.join(root, 'images/og', p.id + '.jpg'));
    console.log('og', p.id, 'title-chars', title.length);
  }
}

function wrap(title, max) {
  const words = title.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? cur + ' ' + w : w;
    if (next.length > max && cur) { lines.push(cur); cur = w; }
    else cur = next;
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

function patchHome() {
  const file = path.join(root, 'index.html');
  let html = readFileSync(file, 'utf8');
  const block = jsonScript(homeGraph());
  if (!html.includes('application/ld+json')) throw new Error('home json-ld missing');
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, block);
  writeFileSync(file, html);
  console.log('updated home json-ld');
}

export async function buildPages() {
  for (const id of Object.keys(H1)) {
    if (!byId[id]) throw new Error('catalog missing ' + id);
    if (!TITLES[id] || !PAIRS[id] || !LLMS[id]) throw new Error('maps missing ' + id);
  }
  mkdirSync(path.join(root, 'bracelets'), { recursive: true });
  for (const p of products) write(`bracelets/${p.id}.html`, productPage(p));
  write('bracelets/index.html', collectionPage());
  write('crystal-bracelets-chhatrapati-sambhajinagar.html', cityPage());
  write('find-your-crystal.html', quizPage());
  write('crystal-care-guide.html', carePage());
  write('faq.html', faqPage());
  write('privacy.html', privacyPage());
  write('llms.txt', llms());
  write('llms-full.txt', llmsFull());

  const pages = [
    ['/', 'index.html', null],
    ['/bracelets', 'bracelets/index.html', null],
    ...products.map(p => [`/bracelets/${p.id}`, `bracelets/${p.id}.html`, absUrl('/images/products/' + path.basename(p.imageJpg))]),
    ['/crystal-bracelets-chhatrapati-sambhajinagar', 'crystal-bracelets-chhatrapati-sambhajinagar.html', null],
    ['/find-your-crystal', 'find-your-crystal.html', null],
    ['/crystal-care-guide', 'crystal-care-guide.html', null],
    ['/faq', 'faq.html', null],
    ['/privacy', 'privacy.html', null]
  ];
  write('sitemap.xml', sitemap(pages.map(([loc, file, image]) => ({
    loc: absUrl(loc),
    lastmod: lastmod(file),
    image
  }))));
  patchHome();
  await ogImages();
  console.log('done', today);
}

