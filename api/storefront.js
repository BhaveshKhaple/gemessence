const {readFileSync} = require('node:fs')
const path = require('node:path')

module.exports = async function storefront(request, response) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD')
    return response.status(405).end()
  }
  const page = String(request.query.page || '')
  const slug = String(request.query.slug || '')
  if (!['home', 'collection', 'product', 'faq', 'quiz', 'sitemap', 'products', 'config', 'catalog'].includes(page) || (page === 'product' && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))) return response.status(404).end()
  try {
    const [{fetchPublishedContent}, {renderPublishedPage}] = await Promise.all([
      import('../sanity-studio/lib/published-content.mjs'),
      import('../scripts/build-pages.mjs'),
    ])
    const content = await fetchPublishedContent()
    response.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=15')
    if (page === 'product' && !content.products.some(product => product.id === slug)) {
      response.setHeader('Location', '/bracelets')
      return response.status(307).end()
    }
    if (page === 'products') {
      response.setHeader('Content-Type', 'application/json; charset=utf-8')
      return response.status(200).send(JSON.stringify(content.products))
    }
    if (page === 'catalog') {
      const url = content.settings.catalogUrl
      if (!/^https:\/\/cdn\.sanity\.io\/files\/ni1oz9ks\//.test(url || '')) throw new Error('Catalog asset is missing')
      const file = await fetch(url, {cache: 'no-store', signal: AbortSignal.timeout(8000)})
      if (!file.ok) throw new Error(`Catalog asset request failed (${file.status})`)
      response.setHeader('Content-Type', 'application/pdf')
      response.setHeader('Content-Disposition', 'attachment; filename="Bracelet_Catalogue_GEB.pdf"')
      return response.status(200).send(Buffer.from(await file.arrayBuffer()))
    }
    if (page === 'config') {
      response.setHeader('Content-Type', 'application/javascript; charset=utf-8')
      const base = readFileSync(path.join(__dirname, '../js/site-config.js'), 'utf8')
      const settings = content.settings
      const overrides = {phoneWa: settings.phoneWa, phoneDisplay: settings.phoneDisplay, email: settings.email, instagram: settings.instagram}
      return response.status(200).send(base + '\nObject.assign(window.GE_CONFIG, ' + JSON.stringify(overrides).replace(/</g, '\\u003c') + ');\n')
    }
    const markup = renderPublishedPage(page, content, slug)
    response.setHeader('Content-Type', page === 'sitemap' ? 'application/xml; charset=utf-8' : 'text/html; charset=utf-8')
    return response.status(200).send(markup)
  } catch (error) {
    console.error('Published content unavailable:', error)
    response.setHeader('Cache-Control', 'no-store')
    response.setHeader('Retry-After', '30')
    return response.status(503).send('The shop is temporarily unavailable. Please try again shortly.')
  }
}
