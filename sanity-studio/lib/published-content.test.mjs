import {test} from 'node:test'
import assert from 'node:assert/strict'
import {fetchPublishedContent, normalizeContent} from './published-content.mjs'

const image = {url: 'https://cdn.sanity.io/images/ni1oz9ks/preview/photo.jpg', alt: 'Sample bracelet', dimensions: {width: 600, height: 600}}
const sample = {products: [
  {id: 'live', name: 'Live', main: image, tags: []},
  {id: 'hidden', name: 'Hidden', main: image, archived: true},
], coupleSets: [
  {productIds: ['live', 'hidden']},
  {productIds: ['live', 'live']},
], faqs: [{question: 'Question?', answer: 'Answer.'}], settings: {phoneWa: '917249625559'}}

test('published content hides archived bracelets and their sets', () => {
  const content = normalizeContent(sample)
  assert.deepEqual(content.products.map(p => p.id), ['live'])
  assert.equal(content.coupleSets.length, 0)
})

test('reader requests published content fresh and rejects missing data', async () => {
  const content = await fetchPublishedContent({dataset: 'preview', fetcher: async (url, options) => {
    assert.equal(url.searchParams.get('perspective'), 'published')
    assert.equal(options.cache, 'no-store')
    return {ok: true, json: async () => ({result: sample})}
  }})
  assert.equal(content.products.length, 1)
  assert.throws(() => normalizeContent({products: []}), /Incomplete/)
  await assert.rejects(fetchPublishedContent({fetcher: async () => ({ok: false, status: 503})}), /503/)
})
