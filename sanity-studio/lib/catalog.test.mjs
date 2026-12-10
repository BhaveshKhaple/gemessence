import {test} from 'node:test'
import assert from 'node:assert/strict'
import {fetchCatalog, normalizeProduct} from './catalog.mjs'

test('maps published content into storefront product shape', () => {
  const p = normalizeProduct({id: 'sample', name: 'Sample', main: {url: 'https://cdn.sanity.io/image.webp', alt: 'Bracelet', dimensions: {width: 640, height: 480}}, photos: []})
  assert.equal(p.imageWidth, 640)
  assert.equal(p.gallery[0].alt, 'Bracelet')
  assert.deepEqual(p.tags, [])
  assert.equal(normalizeProduct({id: 'missing', name: 'No image'}), null)
})

test('fetches published preview content and rejects bad responses', async () => {
  const products = await fetchCatalog({fetcher: async url => {
    assert.equal(url.searchParams.get('perspective'), 'published')
    assert.match(url.pathname, /\/preview$/)
    return {ok: true, json: async () => ({result: []})}
  }})
  assert.deepEqual(products, [])
  await assert.rejects(fetchCatalog({dataset: '../production'}), /Invalid/)
  await assert.rejects(fetchCatalog({fetcher: async () => ({ok: false, status: 503})}), /503/)
})
