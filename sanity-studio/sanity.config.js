import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schema/index.js'

export default defineConfig({
  name: 'gemessence',
  title: 'Gem Essence Management',
  projectId: 'ni1oz9ks',
  dataset: import.meta.env.SANITY_STUDIO_DATASET || 'preview',
  plugins: [structureTool({structure: S => S.list().title('Gem Essence content').items([
    S.listItem().title('Products').child(S.documentTypeList('product').title('Products').filter('_type == "product" && !(_id in path("product.**"))')),
    S.listItem().title('Couple Sets').child(S.documentTypeList('coupleSet').title('Couple Sets').filter('_type == "coupleSet" && !(_id in path("coupleSet.**"))')),
    S.documentTypeListItem('customBracelet').title('Custom Bracelets'),
    S.listItem().title('FAQs').child(S.documentTypeList('faq').title('FAQs').filter('_type == "faq" && !(_id in path("faq.**"))')),
    S.divider(),
    S.listItem().title('Website Settings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
  ])})],
  document: {
    actions: (previous, context) => ['product', 'siteSettings', 'customBracelet'].includes(context.schemaType)
      ? previous.filter(action => action.action !== 'delete')
      : previous,
    newDocumentOptions: (previous) => previous.filter(template => template.templateId !== 'siteSettings'),
  },
  schema: {types: schemaTypes},
})
