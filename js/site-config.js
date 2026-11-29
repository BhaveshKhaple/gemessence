/* Gem Essence — public site settings.
   The build script (scripts/build-pages.mjs) reads this file.
   Change a value here, then run: node scripts/build-pages.mjs
*/
window.GE_CONFIG = {
  siteUrl: 'https://gemessence.online',
  brand: 'Gem Essence',
  phoneDisplay: '+91 7249625559',
  phoneTel: '+917249625559',
  phoneWa: '917249625559',
  email: 'gemessencebracelet@gmail.com',
  instagram: 'https://www.instagram.com/gemessencebracelet19/',
  instagramHandle: '@gemessencebracelet19',
  city: 'Chhatrapati Sambhajinagar',
  cityAlt: 'Aurangabad',
  region: 'Maharashtra',
  country: 'IN',
  postalCode: '431001',
  /* OWNER: add area names here when you want them listed.
     While this array is empty the site says cash on delivery is available
     in Chhatrapati Sambhajinagar and does not name areas. */
  codAreas: [],
  codCopy: 'Cash on delivery available in Chhatrapati Sambhajinagar',
  braceletSize: 'Free size (stretchable)',
  upiAccepted: true,
  paymentAccepted: 'UPI, Cash on delivery (Chhatrapati Sambhajinagar)',
  firstOrderPerk: 'Gift wrapping available',
  firstOrderCode: 'FIRST CRYSTAL',
  noticeVersion: '2026-11-v1',
  /* AI training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot,
     Applebot-Extended) are allowed. robots.txt is the source of that rule. */
  allowAiTrainingBots: true,
  /* PLACEHOLDER: paste the Google Apps Script Web App URL.
     Deploy from the owner's Google account as Execute as me / Anyone. */
  leadEndpoint: 'PASTE_APPS_SCRIPT_URL_HERE',
  /* PLACEHOLDER: paste the Google Business Profile "Ask for reviews" short link. */
  googleReviewUrl: 'PASTE_GOOGLE_REVIEW_LINK_HERE'
};
