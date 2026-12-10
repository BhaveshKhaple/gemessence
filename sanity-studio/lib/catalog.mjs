// Shared preview-side normalization; the existing storefront remains unchanged.
export const PRODUCT_QUERY = `*[_type == "product" && !(_id in path("drafts.**")) && archived != true] | order(sortOrder asc, name asc) {
  ..., "id": slug.current,
  "main": mainImage{alt, "url": asset->url, "dimensions": asset->metadata.dimensions},
  "photos": gallery[]{alt, "url": asset->url, "dimensions": asset->metadata.dimensions}
}`

function normalizePhoto(photo) {
  if (!photo?.url) return null
  return {
    image: photo.url,
    imageJpg: photo.url,
    alt: photo.alt || '',
    imageWidth: photo.dimensions?.width || 800,
    imageHeight: photo.dimensions?.height || 800,
    srcWidths: [],
  }
}

export function normalizeProduct(product) {
  const main = normalizePhoto(product.main)
  if (!product.id || !product.name || !main) return null
  const gallery = [main, ...(product.photos || []).map(normalizePhoto).filter(Boolean)]
  return {...product, ...main, tags: product.tags || [], benefits: product.benefits || [], gallery}
}

export async function fetchCatalog({dataset = 'preview', fetcher = fetch} = {}) {
  if (!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(dataset)) throw new Error('Invalid Sanity dataset')
  const url = new URL(`https://ni1oz9ks.api.sanity.io/v2025-02-19/data/query/${dataset}`)
  url.searchParams.set('query', PRODUCT_QUERY)
  url.searchParams.set('perspective', 'published')
  const response = await fetcher(url)
  if (!response.ok) throw new Error(`Catalog request failed (${response.status})`)
  const data = await response.json()
  if (!Array.isArray(data.result)) throw new Error('Invalid catalog response')
  return data.result.map(normalizeProduct).filter(Boolean)
}
