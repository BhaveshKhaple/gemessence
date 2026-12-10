import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import path from 'node:path'
import {createClient} from '@sanity/client'
import {COUPLES} from '../lib/seed-content.mjs'

// Sanity's public dataset ACL only exposes root document IDs. The first import
// used dotted IDs, so this one-time migration copies their current content to
// stable root IDs. Private copies are retained pending owner-approved cleanup.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const products = JSON.parse(await readFile(path.join(root, 'src/data/products.json'), 'utf8'))
const mapping = new Map([
  ...products.map(product => [`product.${product.id}`, `product-${product.id}`]),
  ...COUPLES.map(([a, b]) => [`coupleSet.${a}.${b}`, `couple-set-${a}-${b}`]),
  ...Array.from({length: 12}, (_, i) => {
    const number = String(i + 1).padStart(2, '0')
    return [`faq.${number}`, `faq-${number}`]
  }),
])
const mode = process.argv.includes('--apply') ? 'apply' : 'dry-run'
const dataset = process.env.SANITY_DATASET || 'preview'
if (dataset !== 'preview') throw new Error('Only the preview dataset may be migrated by this script.')
if (mode !== 'dry-run' && !process.argv.includes('--cli')) throw new Error('Run writes with sanity exec --with-user-token and --cli.')
const client = process.argv.includes('--cli')
  ? (await import('sanity/cli')).getCliClient({apiVersion: '2025-02-19'}).withConfig({projectId: 'ni1oz9ks', dataset, useCdn: false, perspective: 'raw'})
  : createClient({projectId: 'ni1oz9ks', dataset, apiVersion: '2025-02-19', useCdn: false, perspective: 'raw'})
const ids = [...mapping.keys()]
const targets = [...mapping.values()]
const records = await client.fetch('*[_id in $ids || _id in $targets || _id in $draftIds]', {
  ids, targets, draftIds: ids.map(id => `drafts.${id}`),
})
const byId = new Map(records.map(doc => [doc._id, doc]))
const drafts = records.filter(doc => doc._id.startsWith('drafts.'))
if (drafts.length) throw new Error(`Editor drafts require manual review: ${drafts.map(doc => doc._id).join(', ')}`)
const missing = ids.filter(id => !byId.has(id))
if (missing.length) throw new Error(`Original documents missing: ${missing.join(', ')}`)

function migrated(old) {
  const copy = structuredClone(old)
  delete copy._createdAt
  delete copy._updatedAt
  delete copy._rev
  copy._id = mapping.get(old._id)
  if (copy._type === 'coupleSet') {
    copy.products = copy.products.map(reference => ({...reference, _ref: mapping.get(reference._ref) || reference._ref}))
  }
  return copy
}
function comparable(doc) {
  const copy = structuredClone(doc)
  delete copy._createdAt
  delete copy._updatedAt
  delete copy._rev
  return copy
}
for (const oldId of ids) {
  const target = migrated(byId.get(oldId))
  const found = byId.get(target._id)
  if (found) assert.deepEqual(comparable(found), target, `Conflicting editor content at ${target._id}`)
}
console.log(`${mode}: ${ids.length} private source documents, ${targets.filter(id => byId.has(id)).length} matching public targets, no conflicting drafts or content.`)
if (mode === 'dry-run') process.exit(0)

for (const oldId of ids) {
  const target = migrated(byId.get(oldId))
  await client.createIfNotExists(target)
  assert.deepEqual(comparable(await client.getDocument(target._id)), target, `Copy verification failed for ${target._id}`)
  console.log(`Verified ${oldId} -> ${target._id}`)
}
console.log('All public copies verified. Private copies retained pending owner approval.')
