import {buildPages} from '../api/_lib/render-pages.mjs'

buildPages().catch(error => {
  console.error(error)
  process.exit(1)
})
