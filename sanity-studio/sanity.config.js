import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schema/index.js'

export default defineConfig({
  name: 'gemessence',
  title: 'Gem Essence Management',
  projectId: 'ni1oz9ks',
  dataset: import.meta.env.SANITY_STUDIO_DATASET || 'preview',
  plugins: [structureTool({structure: S => S.list().title('Gem Essence content').items([
    S.documentTypeListItem('product').title('Products'),
    S.documentTypeListItem('coupleSet').title('Couple Sets'),
    S.documentTypeListItem('faq').title('FAQs'),
    S.divider(),
    S.listItem().title('Website Settings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
  ])})],
  document: {
    actions: (previous, context) => context.schemaType === 'product' || context.schemaType === 'siteSettings'
      ? previous.filter(action => action.action !== 'delete')
      : previous,
    newDocumentOptions: (previous) => previous.filter(template => template.templateId !== 'siteSettings'),
  },
  schema: {types: schemaTypes},
})
