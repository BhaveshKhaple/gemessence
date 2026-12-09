import {createClient} from '@sanity/client'
import {readFile, stat} from 'node:fs/promises'
import {createReadStream} from 'node:fs'
import {fileURLToPath} from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const products = JSON.parse(await readFile(path.join(root, 'src/data/products.json'), 'utf8'))
const apply = process.argv.includes('--apply')
const dataset = process.env.SANITY_DATASET || 'preview'
if (dataset !== 'preview') throw new Error('This importer only writes to the preview dataset.')
if (apply && !process.env.SANITY_API_TOKEN) throw new Error('Set SANITY_API_TOKEN in your environment to import.')
const client = createClient({projectId: 'ni1oz9ks', dataset, apiVersion: '2025-02-19', token: process.env.SANITY_API_TOKEN, useCdn: false})
const tagQuiz = {calm: ['calm'], energy: ['confidence'], wealth: ['growth'], protection: ['protection'], spiritual: ['clarity'], chakra: ['balance']}
const fields = ['name', 'stone', 'aka', 'aka_hi', 'aka_mr', 'intention', 'tags', 'description', 'benefits', 'details', 'keywords', 'association', 'care', 'meaning', 'wear', 'gift']
const uploaded = new Map()

async function photo(image, alt) {
  const absolute = path.resolve(root, image)
  if (!absolute.startsWith(root + path.sep)) throw new Error('Image path outside project')
  await stat(absolute)
  if (!apply) return null
  if (!uploaded.has(absolute)) uploaded.set(absolute, await client.assets.upload('image', createReadStream(absolute), {filename: path.basename(absolute)}))
  return {_type: 'productPhoto', asset: {_type: 'reference', _ref: uploaded.get(absolute)._id}, alt: alt || 'Bracelet'}
}

for (const [index, item] of products.entries()) {
  const id = `product.${item.id}`
  if (apply && await client.getDocument(id)) {
    console.log(`Skipped existing ${id}`)
    continue
  }
  const main = await photo(item.image, item.alt)
  const gallery = []
  for (const [i, image] of (item.gallery || []).entries()) {
    if (image.image === item.image) continue
    const entry = await photo(image.image, image.alt)
    if (entry) gallery.push({...entry, _key: `image-${i}`})
  }
  const document = {_id: id, _type: 'product', slug: {_type: 'slug', current: item.id}, archived: false, sortOrder: index, quizIntentions: [...new Set((item.tags || []).flatMap(tag => tagQuiz[tag] || []))]}
  for (const field of fields) if (item[field] != null) document[field] = item[field]
  if (main) document.mainImage = main
  if (gallery.length) document.gallery = gallery
  if (apply) await client.createIfNotExists(document)
  console.log(`${apply ? 'Imported' : 'Would import'} ${id}`)
}
console.log(apply ? 'Preview product import complete.' : 'Dry run complete; no changes made. Add --apply to import.')
