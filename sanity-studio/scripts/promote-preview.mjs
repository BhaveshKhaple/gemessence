import assert from 'node:assert/strict'
import {readFile, stat} from 'node:fs/promises'
import {Readable} from 'node:stream'
import {fileURLToPath} from 'node:url'
import path from 'node:path'
import {createClient} from '@sanity/client'
import {COUPLES} from '../lib/seed-content.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const apply = process.argv.includes('--apply')
const cli = process.argv.includes('--cli')
if (apply && !cli && !process.env.SANITY_API_TOKEN) throw new Error('Use sanity exec --with-user-token -- --apply --cli or set SANITY_API_TOKEN.')

function clientFor(dataset) {
  if (cli) return cliClient.withConfig({projectId: 'ni1oz9ks', dataset, useCdn: false, perspective: 'raw', timeout: 60000, maxRetries: 3})
  return createClient({projectId: 'ni1oz9ks', dataset, apiVersion: '2025-02-19', token: process.env.SANITY_API_TOKEN, useCdn: false, perspective: 'raw', timeout: 60000, maxRetries: 3})
}
const cliClient = cli ? (await import('sanity/cli')).getCliClient({apiVersion: '2025-02-19'}) : null
const preview = clientFor('preview')
const production = clientFor('production')
const products = JSON.parse(await readFile(path.join(root, 'src/data/products.json'), 'utf8'))
const ids = [
  ...products.map(product => `product-${product.id}`),
  ...COUPLES.map(([a, b]) => `couple-set-${a}-${b}`),
  ...Array.from({length: 12}, (_, index) => `faq-${String(index + 1).padStart(2, '0')}`),
  'siteSettings',
]
assert.equal(ids.length, 40)
assert.equal(new Set(ids).size, ids.length)

const [sourceDocs, sourceDrafts, targetDocs] = await Promise.all([
  preview.fetch('*[_id in $ids]', {ids}),
  preview.fetch('*[_id in $ids]{_id}', {ids: ids.map(id => `drafts.${id}`)}),
  production.fetch('*[_id in $ids]', {ids}),
])
const sources = new Map(sourceDocs.map(doc => [doc._id, doc]))
const targets = new Map(targetDocs.map(doc => [doc._id, doc]))
const missing = ids.filter(id => !sources.has(id))
if (missing.length) throw new Error(`Missing preview documents: ${missing.join(', ')}`)
if (sourceDrafts.length) throw new Error(`Unpublished editor changes need review: ${sourceDrafts.map(doc => doc._id).join(', ')}`)
if (products.some(product => sources.get(`product-${product.id}`).archived)) throw new Error('An approved bracelet is archived in preview.')
for (const [a, b] of COUPLES) {
  const doc = sources.get(`couple-set-${a}-${b}`)
  assert.deepEqual(doc.products.map(ref => ref._ref), [`product-${a}`, `product-${b}`])
}

const assetIds = new Set()
function visit(value) {
  if (Array.isArray(value)) return value.forEach(visit)
  if (!value || typeof value !== 'object') return
  if (typeof value._ref === 'string' && /^(?:image|file)-/.test(value._ref)) assetIds.add(value._ref)
  for (const child of Object.values(value)) visit(child)
}
sourceDocs.forEach(visit)
const sourceAssets = new Map()
for (const id of assetIds) {
  const asset = await preview.getDocument(id)
  if (!asset || !/^https:\/\/cdn\.sanity\.io\/(?:images|files)\/ni1oz9ks\/preview\//.test(asset.url || '')) throw new Error(`Missing or unexpected preview asset: ${id}`)
  sourceAssets.set(id, asset)
}

const [allTargetCount, existingAssets] = await Promise.all([
  production.fetch('count(*[!(_type in ["system.group", "system.retention", "sanity.imageAsset", "sanity.fileAsset"])])'),
  production.fetch('*[_type in ["sanity.imageAsset", "sanity.fileAsset"]]{_id, url, originalFilename, "dimensions": metadata.dimensions}'),
])
console.log(`Preview: ${sourceDocs.length} approved documents, ${assetIds.size} referenced assets, ${sourceDrafts.length} drafts.`)
console.log(`Production: ${allTargetCount} content documents, ${existingAssets.length} assets, ${targetDocs.length} matching approved IDs.`)
if (allTargetCount && !targetDocs.length) throw new Error('Production contains other content; review conflicts before promoting.')
if (!apply) {
  console.log('Dry run complete. No production changes made.')
  process.exit(0)
}
const backup = path.join(root, '.backup/sanity-production-before-promotion-2026-12-10.tar.gz')
if ((await stat(backup)).size < 100) throw new Error('Production backup is missing or too small.')

const assetMap = new Map()
const existingByFilename = new Map()
for (const asset of existingAssets) {
  const filename = asset.originalFilename
  if (existingByFilename.has(filename)) throw new Error(`Ambiguous production asset filename: ${filename}`)
  existingByFilename.set(filename, asset)
}
for (const [id, asset] of sourceAssets) {
  const existing = existingByFilename.get(asset.originalFilename)
  if (existing) {
    if (!existing.url?.includes('/ni1oz9ks/production/') || (id.startsWith('image-') && (existing.dimensions?.width !== asset.metadata?.dimensions?.width || existing.dimensions?.height !== asset.metadata?.dimensions?.height))) throw new Error(`Production asset conflict: ${asset.originalFilename}`)
    assetMap.set(id, existing._id)
    console.log(`Reusing asset: ${id} -> ${existing._id}`)
    continue
  }
  console.log(`Uploading asset: ${id}`)
  const response = await fetch(asset.url, {signal: AbortSignal.timeout(30000)})
  if (!response.ok || !response.body) throw new Error(`Could not download ${id}: ${response.status}`)
  const kind = id.startsWith('image-') ? 'image' : 'file'
  const uploaded = await production.assets.upload(kind, Readable.fromWeb(response.body), {
    filename: asset.originalFilename || id,
    contentType: asset.mimeType,
  })
  assetMap.set(id, uploaded._id)
  console.log(`Asset ready: ${id} -> ${uploaded._id}`)
}

function promoted(doc) {
  const copy = structuredClone(doc)
  for (const key of ['_rev', '_createdAt', '_updatedAt']) delete copy[key]
  function rewrite(value) {
    if (Array.isArray(value)) return value.map(rewrite)
    if (!value || typeof value !== 'object') return value
    if (typeof value._ref === 'string' && assetMap.has(value._ref)) value._ref = assetMap.get(value._ref)
    for (const [key, child] of Object.entries(value)) value[key] = rewrite(child)
    return value
  }
  return rewrite(copy)
}
function comparable(doc) {
  const copy = structuredClone(doc)
  for (const key of ['_rev', '_createdAt', '_updatedAt']) delete copy[key]
  return copy
}
const documents = ids.map(id => promoted(sources.get(id)))
for (const doc of documents) {
  if (targets.has(doc._id)) assert.deepEqual(comparable(targets.get(doc._id)), doc, `Production conflict at ${doc._id}`)
}
let transaction = production.transaction()
for (const doc of documents) transaction = transaction.createIfNotExists(doc)
await transaction.commit()
const verified = await production.fetch('*[_id in $ids]', {ids})
const byId = new Map(verified.map(doc => [doc._id, doc]))
for (const doc of documents) assert.deepEqual(comparable(byId.get(doc._id)), doc, `Promotion verification failed at ${doc._id}`)
console.log(`Promotion verified: ${documents.length} documents and ${assetMap.size} referenced assets in production.`)
