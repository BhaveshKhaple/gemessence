import {normalizeProduct} from './catalog.mjs'

export const CONTENT_QUERY = `{
  "products": *[_type == "product"] | order(sortOrder asc, name asc) {
    _id, name, stone, aka, aka_hi, aka_mr, intention, tags, quizIntentions,
    description, benefits, details, keywords, association, care, meaning, wear, gift,
    archived, "id": slug.current,
    "main": mainImage{alt, "url": asset->url, "dimensions": asset->metadata.dimensions},
    "photos": gallery[]{_key, alt, "url": asset->url, "dimensions": asset->metadata.dimensions}
  },
  "coupleSets": *[_type == "coupleSet"] | order(sortOrder asc) {
    _id, title, description, "productIds": products[]->slug.current
  },
  "faqs": *[_type == "faq"] | order(sortOrder asc) {question, answer},
  "settings": *[_id == "siteSettings"][0] {
    heroTitle, heroText, aboutTitle, aboutText, phoneWa, phoneDisplay, email, instagram,
    "catalogUrl": catalog.asset->url
  }
}`

export function normalizeContent(result) {
  if (!result || !Array.isArray(result.products) || !Array.isArray(result.coupleSets) || !Array.isArray(result.faqs) || !result.settings) throw new Error('Incomplete published content')
  const products = result.products.filter(p => p.archived !== true).map(normalizeProduct).filter(Boolean)
  const byId = new Set(products.map(p => p.id))
  return {
    products,
    coupleSets: result.coupleSets.filter(set => Array.isArray(set.productIds) && set.productIds.length === 2 && new Set(set.productIds).size === 2 && set.productIds.every(id => byId.has(id))),
    faqs: result.faqs.filter(item => item.question && item.answer),
    settings: result.settings,
  }
}

export async function fetchPublishedContent({dataset = process.env.SANITY_DATASET || (process.env.VERCEL_ENV === 'production' ? 'production' : 'preview'), fetcher = fetch} = {}) {
  if (!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(dataset)) throw new Error('Invalid Sanity dataset')
  const url = new URL(`https://ni1oz9ks.api.sanity.io/v2025-02-19/data/query/${dataset}`)
  url.searchParams.set('query', CONTENT_QUERY)
  url.searchParams.set('perspective', 'published')
  const response = await fetcher(url, {cache: 'no-store', signal: AbortSignal.timeout(8000)})
  if (!response.ok) throw new Error(`Published content request failed (${response.status})`)
  const data = await response.json()
  return normalizeContent(data.result)
}
