import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schema/index.js'

export default defineConfig({
  name: 'gemessence',
  title: 'Gem Essence Management',
  projectId: 'ni1oz9ks',
  dataset: import.meta.env.SANITY_STUDIO_DATASET || 'preview',
  plugins: [structureTool()],
  document: {
    actions: (previous, context) => context.schemaType === 'product'
      ? previous.filter(action => action.action !== 'delete')
      : previous,
  },
  schema: {types: schemaTypes},
})
