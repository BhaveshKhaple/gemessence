// run-seo.js — Automated SEO Tag Injection (Phase 5 + 13)
// Injects dynamic meta title, description, and canonical URL into index.html

const fs = require('fs');
const htmlPath = './index.html';

try {
  let html = fs.readFileSync(htmlPath, 'utf8');
  const products = JSON.parse(fs.readFileSync('./src/data/products.json', 'utf8'));

  // Generate dynamic keywords based on products
  const allTags = [...new Set(products.map(p => p.tags).flat())];
  const topKeywords = allTags.slice(0, 15).join(', ');
  
  // Title matches the live home page. Description uses the catalog count
  // and does not describe delivery as city-only.
  const newTitle = `<title>Gem Essence | Natural Crystal Bracelets — Chhatrapati Sambhajinagar</title>`;
  const newDesc = `<meta name="description" content="${products.length} natural crystal bracelets from Chhatrapati Sambhajinagar. Free size. WhatsApp orders. UPI accepted. Delivery across India. ${topKeywords}.">`;
  
  html = html.replace(/<title>.*<\/title>/, newTitle);
  if (html.includes('<meta name="description"')) {
    html = html.replace(/<meta name="description".*?>/, newDesc);
  } else {
    html = html.replace('</title>', '</title>\n  ' + newDesc);
  }

  // Phase 13: Canonical URL Injection
  const canonicalTag = `<link rel="canonical" href="https://gemessence.online/">`;
  if (html.includes('rel="canonical"')) {
    html = html.replace(/<link rel="canonical".*?>/, canonicalTag);
  } else {
    html = html.replace('</title>', `</title>\n  ${canonicalTag}`);
  }
  
  fs.writeFileSync(htmlPath, html);
  console.log('✅ SEO tags + canonical URL successfully injected into index.html');
} catch (e) {
  console.error('❌ SEO Generation Failed:', e);
}
