const {test} = require('node:test')
const assert = require('node:assert/strict')
const handler = require('./storefront.js')

function response() {
  return {
    headers: {}, statusCode: 200, body: '',
    setHeader(name, value) {this.headers[name] = value},
    status(code) {this.statusCode = code; return this},
    send(body) {this.body = body; return this},
    end() {return this},
  }
}

test('published pages render, missing products redirect, and outages return retryable errors', async () => {
  const originalFetch = global.fetch
  const originalError = console.error
  const result = {
    products: [{id: 'sample', name: 'Sample Bracelet', stone: 'Sample', intention: 'Calm', details: '8mm beads', care: 'Wipe dry.', main: {url: 'https://cdn.sanity.io/images/ni1oz9ks/preview/sample.jpg', alt: 'Sample on white', dimensions: {width: 600, height: 600}}, photos: []}],
    coupleSets: [], faqs: [{question: 'How?', answer: 'On WhatsApp.'}],
    settings: {heroTitle: 'A new headline', heroText: 'Intro', aboutTitle: 'Our story', aboutText: 'Story', phoneWa: '917249625559', phoneDisplay: '+91 7249625559', email: 'gemessencebracelet@gmail.com', instagram: 'https://www.instagram.com/gemessencebracelet19/', catalogUrl: 'https://cdn.sanity.io/files/ni1oz9ks/preview/abcdef0123456789.pdf'},
  }
  const designs = require('../sanity-studio/lib/custom-bracelet-seed.json')
  result.customBracelets = designs.map(design => ({...design, image: {
    url: `https://cdn.sanity.io/images/ni1oz9ks/preview/${design.imageFilename}`,
    alt: design.imageAlt,
    dimensions: {width: 1000, height: 1000},
  }}))
  result.customBracelets.push({...result.customBracelets[0], title: 'Incomplete design', image: null})
  try {
    global.fetch = async () => ({ok: true, json: async () => ({result})})
    const home = response()
    await handler({method: 'GET', query: {page: 'home'}}, home)
    assert.equal(home.statusCode, 200)
    assert.match(home.body, /A new headline/)
    for (const page of ['home', 'collection']) {
      const rendered = response()
      await handler({method: 'GET', query: {page}}, rendered)
      assert.equal(rendered.statusCode, 200)
      assert.equal(rendered.body.match(/class="custom-design"/g)?.length, 12)
      assert.match(rendered.body, /Earth &amp; Evergreen/)
      assert.match(rendered.body, /8 Carnelian • 8 Sunstone • 8 Tiger’s Eye/)
      assert.match(rendered.body, /\/warm-momentum.webp\?w=720&amp;auto=format/)
      assert.match(rendered.body, /Full-Spectrum%20Moonlight%20custom%20bracelet/)
      assert.doesNotMatch(rendered.body, /Incomplete design/)
    }
    result.settings.heroTitle = 'Fresh Sanity copy $&'
    result.customBracelets[0].title = 'Updated bracelet $&'
    const editedHome = response()
    await handler({method: 'GET', query: {page: 'home'}}, editedHome)
    assert.match(editedHome.body, /Fresh Sanity copy \$&amp;/)
    assert.match(editedHome.body, /Updated bracelet \$&amp;/)
    result.customBracelets = [{_id: designs[0]._id, archived: true}]
    const archivedDesign = response()
    await handler({method: 'GET', query: {page: 'collection'}}, archivedDesign)
    assert.doesNotMatch(archivedDesign.body, /Warm Momentum/)
    assert.match(archivedDesign.body, /src="\/images\/custom-bracelets\/grounded-confidence\.webp"/)
    const product = response()
    await handler({method: 'GET', query: {page: 'product', slug: 'sample'}}, product)
    assert.equal(product.statusCode, 200)
    assert.match(product.body, /https:\/\/cdn\.sanity\.io\/images/)
    result.products[0].name = 'Renamed Bracelet'
    const renamed = response()
    await handler({method: 'GET', query: {page: 'product', slug: 'sample'}}, renamed)
    assert.match(renamed.body, /Renamed Bracelet/)
    assert.match(renamed.body, /canonical" href="https:\/\/gemessence\.online\/bracelets\/sample"/)
    const listing = response()
    await handler({method: 'GET', query: {page: 'products'}}, listing)
    assert.match(listing.body, /Renamed Bracelet/)
    const catalog = response()
    await handler({method: 'GET', query: {page: 'catalog'}}, catalog)
    assert.equal(catalog.statusCode, 307)
    assert.equal(catalog.headers.Location, 'https://cdn.sanity.io/files/ni1oz9ks/preview/abcdef0123456789.pdf?dl=Bracelet_Catalogue_GEB.pdf')
    assert.equal(catalog.body, '')
    result.products[0].archived = true
    const archived = response()
    await handler({method: 'GET', query: {page: 'product', slug: 'sample'}}, archived)
    assert.equal(archived.statusCode, 307)
    result.products[0].archived = false
    const restored = response()
    await handler({method: 'GET', query: {page: 'product', slug: 'sample'}}, restored)
    assert.equal(restored.statusCode, 200)
    const missing = response()
    await handler({method: 'GET', query: {page: 'product', slug: 'archived'}}, missing)
    assert.equal(missing.statusCode, 307)
    assert.equal(missing.headers.Location, '/bracelets')
    console.error = () => {}
    global.fetch = async () => {throw new Error('offline')}
    const unavailable = response()
    await handler({method: 'GET', query: {page: 'product', slug: 'sample'}}, unavailable)
    assert.equal(unavailable.statusCode, 503)
    assert.equal(unavailable.headers['Retry-After'], '30')
  } finally {
    global.fetch = originalFetch
    console.error = originalError
  }
})

// The seed catalog stands in for what Sanity returns, so every live page is covered.
function publishedSeed() {
  const seed = require('../src/data/products.json')
  return {
    products: seed.map(p => ({...p, _updatedAt: '2026-12-10T10:00:00Z', main: {url: `https://cdn.sanity.io/images/ni1oz9ks/production/${p.id}.jpg`, alt: p.alt, dimensions: {width: 900, height: 900}}, photos: []})),
    coupleSets: [], faqs: [{question: 'How do I order?', answer: 'On WhatsApp.'}],
    settings: {heroTitle: 'Gem Essence', heroText: '', aboutTitle: '', aboutText: '', phoneWa: '917249625559', phoneDisplay: '+91 7249625559', email: 'gemessencebracelet@gmail.com', instagram: 'https://www.instagram.com/gemessencebracelet19/'},
  }
}

function structuredData(html) {
  return JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph']
}

async function get(result, query) {
  const originalFetch = global.fetch
  try {
    global.fetch = async () => ({ok: true, json: async () => ({result})})
    const rendered = response()
    await handler({method: 'GET', query}, rendered)
    return rendered
  } finally {
    global.fetch = originalFetch
  }
}

test('home page lists every bracelet without JavaScript', async () => {
  const result = publishedSeed()
  const {body} = await get(result, {page: 'home'})
  for (const p of result.products) assert.match(body, new RegExp(`<h3 class="card-name"><a href="/bracelets/${p.id}">`))
  assert.equal(structuredData(body).find(n => n['@type'] === 'ItemList').numberOfItems, result.products.length)
})

test('bracelet pages keep their search titles, explain pricing and survive long copy', async () => {
  const result = publishedSeed()
  for (const p of result.products) {
    const page = await get(result, {page: 'product', slug: p.id})
    assert.equal(page.statusCode, 200)
    const title = page.body.match(/<title>(.*?)<\/title>/)[1]
    assert.match(title, / – .* · Gem Essence$|Hakik Sulemani \/ Black Agate/)
    assert.ok(page.body.match(/<meta name="description" content="(.*?)">/)[1].length <= 175)
    assert.match(page.body, /Prices are not listed on this website/)
    const product = structuredData(page.body).find(n => n['@type'] === 'Product')
    assert.equal(product.offers, undefined)
    assert.equal(product.aggregateRating, undefined)
  }
  result.products[0].association = 'a very long traditional meaning '.repeat(12)
  assert.equal((await get(result, {page: 'product', slug: result.products[0].id})).statusCode, 200)
})

test('FAQ adds pricing and shop answers once, and the owner can replace them', async () => {
  const result = publishedSeed()
  const first = await get(result, {page: 'faq'})
  assert.equal(first.body.match(/<h2>How much do Gem Essence bracelets cost\?<\/h2>/g).length, 1)
  assert.match(first.body, /there is no shop to visit/)
  result.faqs.push({question: 'What is the price?', answer: 'Owner wording.'})
  const second = await get(result, {page: 'faq'})
  assert.match(second.body, /Owner wording/)
  assert.doesNotMatch(second.body, /How much do Gem Essence bracelets cost/)
})

test('sitemap uses real edit dates and lists the new pages', async () => {
  const {body} = await get(publishedSeed(), {page: 'sitemap'})
  assert.match(body, /bracelets\/pyrite<\/loc>\s*<lastmod>2026-12-10<\/lastmod>/)
  for (const path of ['crystal-bracelet-meanings', 'mr/crystal-bracelets-chhatrapati-sambhajinagar', 'hi/crystal-bracelets-chhatrapati-sambhajinagar']) assert.match(body, new RegExp(`${path}</loc>`))
})
