# Gem Essence Studio (preview)

This separate Studio defaults to the `preview` dataset of Sanity project `ni1oz9ks`. Install dependencies with `npm install`, then start with `npm run dev`. Products, Couple Sets, FAQs, and the Website Settings singleton are in the Studio navigation. Archive a product to hide it from the shop; restore it by clearing Archived. Product URL identifiers are locked after publication.

The importer validates the local catalog, galleries and alt text, seven couple sets, 12 FAQs, homepage and contact content, and the catalog PDF without changing Sanity by default. It checks existing published documents and drafts so it can report conflicts before import:

```sh
npm run import:preview
```

For local validation without network access, use `npm run import:preview -- --offline`. This cannot check remote conflicts.

For an authorized preview import, either set `SANITY_API_TOKEN` in the process environment and run `npm run import:preview -- --apply`, or sign in with `npx sanity login` and run `npx sanity exec scripts/import-products.mjs --with-user-token -- --apply --cli`. Do not put tokens in the repository. The importer only targets `preview`, uses stable document IDs, and skips existing documents and drafts to preserve editor changes. Quiz intentions are initial suggestions derived from existing categories and must be reviewed by the owner.

Sanity exposes root document IDs to anonymous readers. The first preview import used dotted IDs, so `scripts/migrate-private-ids.mjs` copied and verified the current records under stable root IDs. The old private copies are retained pending owner-approved cleanup and hidden from the normal Studio lists.

Do not point the production storefront at `preview`. Complete the storefront integration and preview verification before owner approval and production promotion.
