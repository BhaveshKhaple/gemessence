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
