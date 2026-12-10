const dataset = process.argv[2] || 'preview'
if (!['preview', 'production'].includes(dataset)) throw new Error('Expected preview or production dataset')
const endpoint = `https://ni1oz9ks.api.sanity.io/v2025-02-19/data/query/${dataset}`
for (const query of ['count(*[_type == "product"])', 'count(*[_type == "faq"])', 'count(*)']) {
  for (const fresh of [false, true]) {
    const url = new URL(endpoint)
    url.searchParams.set('query', query)
    url.searchParams.set('perspective', 'published')
    if (fresh) url.searchParams.set('tag', `verify.${Date.now()}`)
    const response = await fetch(url, {cache: 'no-store'})
    console.log(JSON.stringify({query, fresh, status: response.status, age: response.headers.get('age'), cache: response.headers.get('x-cache'), body: await response.text()}))
  }
}
