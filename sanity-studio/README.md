# Gem Essence Studio (preview)

This separate Studio defaults to the `preview` dataset of Sanity project `ni1oz9ks`. It does not connect or modify the live storefront. Install dependencies with `npm install`, then start with `npm run dev`.

The product importer validates the local catalog and images without changing Sanity by default:

```sh
npm run import:preview
```

For an authorized preview import, set `SANITY_API_TOKEN` in the process environment and run `npm run import:preview -- --apply`. Do not put tokens in the repository. The importer only targets `preview`, uses stable product document IDs, and skips existing product documents to preserve editor changes. Quiz intentions are initial suggestions derived from existing categories and must be reviewed by the owner.

This is an initial Studio and product migration, not a finished storefront integration. Content types, migration of other site content, dynamic storefront routes, and security and end-to-end checks must be completed before production use.
