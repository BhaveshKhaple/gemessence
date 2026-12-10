import {createClient} from '@sanity/client'
import {readFile, stat} from 'node:fs/promises'
import {createReadStream} from 'node:fs'
import {fileURLToPath} from 'node:url'
import path from 'node:path'
import vm from 'node:vm'
import {COUPLES, siteFaq} from '../lib/seed-content.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const products = JSON.parse(await readFile(path.join(root, 'src/data/products.json'), 'utf8'))
const html = await readFile(path.join(root, 'index.html'), 'utf8')
const sandbox = {window: {}}
vm.runInNewContext(await readFile(path.join(root, 'js/site-config.js'), 'utf8'), sandbox)
const config = sandbox.window.GE_CONFIG
const apply = process.argv.includes('--apply')
const offline = process.argv.includes('--offline')
const cli = process.argv.includes('--cli')
const dataset = process.env.SANITY_DATASET || 'preview'
if (dataset !== 'preview') throw new Error('This importer only writes to the preview dataset.')
if (apply && offline) throw new Error('--apply cannot be combined with --offline.')
if (apply && !process.env.SANITY_API_TOKEN && !cli) throw new Error('Set SANITY_API_TOKEN or run with sanity exec --with-user-token and --cli.')
const client = cli
  ? (await import('sanity/cli')).getCliClient({apiVersion: '2025-02-19'}).withConfig({projectId: 'ni1oz9ks', dataset, useCdn: false, perspective: 'raw'})
  : createClient({projectId: 'ni1oz9ks', dataset, apiVersion: '2025-02-19', token: process.env.SANITY_API_TOKEN, useCdn: false, perspective: 'raw'})
const tagQuiz = {calm: ['calm'], energy: ['confidence'], wealth: ['growth'], protection: ['protection'], spiritual: ['clarity'], chakra: ['balance']}
const fields = ['name', 'stone', 'aka', 'aka_hi', 'aka_mr', 'intention', 'tags', 'description', 'benefits', 'details', 'keywords', 'association', 'care', 'meaning', 'wear', 'gift']
const uploaded = new Map()

function localFile(relative) {
  const absolute = path.resolve(root, relative)
  if (!absolute.startsWith(root + path.sep)) throw new Error(`Path outside project: ${relative}`)
  return absolute
}

function capture(pattern, label) {
  const found = html.match(pattern)?.[1]
  if (!found) throw new Error(`Missing homepage ${label}`)
  return found.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()
}

async function image(relative, alt) {
  const absolute = localFile(relative)
  await stat(absolute)
  if (!alt?.trim()) throw new Error(`Missing alt text: ${relative}`)
  if (!apply) return undefined
  if (!uploaded.has(absolute)) uploaded.set(absolute, await client.assets.upload('image', createReadStream(absolute), {filename: path.basename(absolute)}))
  return {_type: 'productPhoto', asset: {_type: 'reference', _ref: uploaded.get(absolute)._id}, alt}
}

const ids = new Set()
const slugs = new Set()
const planned = []
for (const [index, item] of products.entries()) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id) || !item.name) throw new Error(`Invalid product: ${item.id}`)
  if (slugs.has(item.id)) throw new Error(`Duplicate product slug: ${item.id}`)
  slugs.add(item.id)
  const document = {_id: `product-${item.id}`, _type: 'product', slug: {_type: 'slug', current: item.id}, archived: false, sortOrder: index, quizIntentions: [...new Set((item.tags || []).flatMap(tag => tagQuiz[tag] || []))]}
  for (const field of fields) if (item[field] != null) document[field] = item[field]
  planned.push({document, images: [item, ...(item.gallery || []).filter(photo => photo.image !== item.image)]})
}
for (const [index, [a, b, description]] of COUPLES.entries()) {
  if (!slugs.has(a) || !slugs.has(b)) throw new Error(`Unknown couple product: ${a} / ${b}`)
  planned.push({document: {_id: `couple-set-${a}-${b}`, _type: 'coupleSet', title: `${products.find(p => p.id === a).name} + ${products.find(p => p.id === b).name}`, description, sortOrder: index, products: [a, b].map((id, i) => ({_key: `product-${i}`, _type: 'reference', _ref: `product-${id}`}))}})
}
for (const [index, [question, answer]] of siteFaq(config).entries()) {
  planned.push({document: {_id: `faq-${String(index + 1).padStart(2, '0')}`, _type: 'faq', question, answer, sortOrder: index}})
}
const catalogPath = 'downloads/Bracelet_Catalogue_GEB.pdf'
await stat(localFile(catalogPath))
planned.push({document: {
  _id: 'siteSettings', _type: 'siteSettings', title: 'Website settings',
  heroTitle: capture(/<h1 class="hero-title">([\s\S]*?)<\/h1>/, 'headline'),
  heroText: capture(/<p class="hero-sub">([\s\S]*?)<\/p>/, 'introduction'),
  aboutTitle: capture(/<h2 class="about-title">([\s\S]*?)<\/h2>/, 'story heading'),
  aboutText: capture(/<div class="about-body">([\s\S]*?)<\/div>/, 'story'),
  phoneWa: config.phoneWa, phoneDisplay: config.phoneDisplay, email: config.email, instagram: config.instagram,
}, file: catalogPath})

for (const {document, images, file} of planned) {
  if (ids.has(document._id)) throw new Error(`Duplicate document ID: ${document._id}`)
  ids.add(document._id)
  for (const photo of images || []) await image(photo.image, photo.alt)
  if (file) await stat(localFile(file))
}

let existing = new Set()
if (!offline) {
  const records = await client.fetch('*[_id in $ids || _id in $draftIds]{_id}', {ids: [...ids], draftIds: [...ids].map(id => `drafts.${id}`)})
  existing = new Set(records.map(record => record._id.replace(/^drafts\./, '')))
}
const conflicts = [...existing].filter(id => ids.has(id))
console.log(`Validated ${products.length} products, ${COUPLES.length} couple sets, ${siteFaq(config).length} FAQs, website settings, and catalog PDF.`)
console.log(`${conflicts.length} existing documents will be preserved${offline ? ' (remote conflicts not checked offline)' : ''}.`)
for (const id of conflicts) console.log(`Preserve existing editor content: ${id}`)
if (!apply) {
  console.log(`Dry run complete: ${planned.length - conflicts.length} new documents would be created. No changes made.`)
  process.exit(0)
}

for (const entry of planned) {
  const document = entry.document
  if (existing.has(document._id)) continue
  if (entry.images) {
    document.mainImage = await image(entry.images[0].image, entry.images[0].alt)
    document.gallery = []
    for (const [index, photo] of entry.images.slice(1).entries()) document.gallery.push({...await image(photo.image, photo.alt), _key: `image-${index}`})
  }
  if (entry.file) {
    const absolute = localFile(entry.file)
    const asset = await client.assets.upload('file', createReadStream(absolute), {filename: path.basename(absolute), contentType: 'application/pdf'})
    document.catalog = {_type: 'file', asset: {_type: 'reference', _ref: asset._id}}
  }
  await client.createIfNotExists(document)
  console.log(`Created if absent: ${document._id}`)
}
console.log('Preview import complete. Existing documents and drafts were preserved.')
