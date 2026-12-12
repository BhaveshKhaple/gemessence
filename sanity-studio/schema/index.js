import {defineArrayMember, defineField, defineType} from 'sanity'

const intentions = ['protection', 'wealth', 'calm', 'energy', 'healing', 'spiritual', 'chakra']
const strings = (name, title) => defineField({name, title, type: 'array', of: [defineArrayMember({type: 'string'})]})
const photo = defineType({name: 'productPhoto', title: 'Product photo', type: 'image', options: {hotspot: true}, fields: [defineField({name: 'alt', title: 'Image description', type: 'string', validation: r => r.required()})]})

const product = defineType({
  name: 'product', title: 'Products', type: 'document',
  initialValue: {archived: false, sortOrder: 100},
  fields: [
    defineField({name: 'name', title: 'Product name', type: 'string', validation: r => r.required()}),
    defineField({name: 'slug', title: 'Product URL identifier', description: 'Locked after the first publication so existing links keep working.', type: 'slug', options: {source: 'name'}, validation: r => r.required().custom(async (value, context) => {
      if (!value?.current) return true
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current)) return 'Use lowercase letters, numbers, and hyphens.'
      const id = context.document?._id?.replace(/^drafts\./, '')
      if (!id) return true
      const client = context.getClient({apiVersion: '2025-02-19', perspective: 'published'})
      const published = await client.getDocument(id)
      if (published?.slug?.current && published.slug.current !== value.current) return 'Published URLs cannot change. Edit the product name instead.'
      // Exclude this document's draft and the private IDs left by the initial
      // preview import. Those legacy copies are hidden from public readers.
      const excludedIds = [id, `drafts.${id}`, `product.${value.current}`]
      const duplicate = await client.fetch('count(*[_type == "product" && slug.current == $slug && !(_id in $excludedIds)])', {slug: value.current, excludedIds})
      return duplicate === 0 || 'Another product already uses this URL.'
    })}),
    defineField({name: 'archived', title: 'Archived (hidden from shop)', type: 'boolean'}),
    defineField({name: 'sortOrder', title: 'Display order', type: 'number'}),
    defineField({name: 'stone', title: 'Stone name', type: 'string'}),
    defineField({name: 'aka', title: 'Also known as', type: 'string'}),
    defineField({name: 'aka_hi', title: 'Hindi name', type: 'string'}),
    defineField({name: 'aka_mr', title: 'Marathi name', type: 'string'}),
    defineField({name: 'intention', title: 'Short intention', type: 'string'}),
    defineField({name: 'tags', title: 'Collection categories', type: 'array', of: [defineArrayMember({type: 'string'})], options: {list: intentions}}),
    defineField({name: 'quizIntentions', title: 'Quiz intentions', type: 'array', of: [defineArrayMember({type: 'string'})], options: {list: ['calm', 'confidence', 'growth', 'protection', 'clarity', 'balance']}}),
    defineField({name: 'description', title: 'Description', type: 'text'}),
    strings('benefits', 'Benefits'),
    ...['details', 'keywords', 'association', 'care', 'meaning', 'wear', 'gift'].map(name => defineField({name, title: name[0].toUpperCase() + name.slice(1), type: 'text', rows: 3})),
    defineField({name: 'mainImage', title: 'Main image', type: 'productPhoto', validation: r => r.required()}),
    defineField({name: 'gallery', title: 'Additional images', type: 'array', of: [defineArrayMember({type: 'productPhoto'})]}),
  ],
  preview: {select: {title: 'name', subtitle: 'stone', media: 'mainImage'}},
})

const coupleSet = defineType({name: 'coupleSet', title: 'Couple sets', type: 'document', fields: [
  defineField({name: 'title', type: 'string', title: 'Name', validation: r => r.required()}),
  defineField({name: 'products', type: 'array', title: 'Bracelets', of: [defineArrayMember({type: 'reference', to: [{type: 'product'}]})], validation: r => r.required().length(2).unique()}),
  defineField({name: 'description', type: 'text', title: 'Description'}),
  defineField({name: 'sortOrder', type: 'number', title: 'Display order'}),
]})

const faq = defineType({name: 'faq', title: 'Frequently asked questions', type: 'document', fields: [
  defineField({name: 'question', type: 'string', validation: r => r.required()}),
  defineField({name: 'answer', type: 'text', validation: r => r.required()}),
  defineField({name: 'sortOrder', type: 'number', title: 'Display order'}),
], preview: {select: {title: 'question'}}})

const customBracelet = defineType({
  name: 'customBracelet', title: 'Custom bracelet designs', type: 'document',
  initialValue: {archived: false, sortOrder: 100},
  orderings: [{title: 'Display order', name: 'displayOrder', by: [{field: 'sortOrder', direction: 'asc'}, {field: 'title', direction: 'asc'}]}],
  fields: [
    defineField({name: 'title', type: 'string', validation: r => r.required()}),
    defineField({name: 'stones', type: 'string', description: 'List the stones in the order they should appear on the card.', validation: r => r.required()}),
    defineField({name: 'beadPattern', type: 'string', title: 'Suggested 24-bead pattern', validation: r => r.required()}),
    defineField({name: 'designNotes', type: 'text', title: 'Why these beads', rows: 3, validation: r => r.required()}),
    defineField({name: 'symbolism', type: 'text', title: 'Traditional symbolism', rows: 3, validation: r => r.required()}),
    defineField({name: 'image', type: 'productPhoto', title: 'Concept image', validation: r => r.required()}),
    defineField({name: 'sortOrder', type: 'number', title: 'Display order', validation: r => r.integer().min(0)}),
    defineField({name: 'archived', type: 'boolean', title: 'Archived (hidden from website)'}),
  ],
  preview: {select: {title: 'title', subtitle: 'stones', media: 'image'}},
})

const siteSettings = defineType({name: 'siteSettings', title: 'Website content and contact', type: 'document', fields: [
  defineField({name: 'title', type: 'string', title: 'Internal name', initialValue: 'Website settings'}),
  defineField({name: 'heroTitle', type: 'string', title: 'Homepage headline'}),
  defineField({name: 'heroText', type: 'text', title: 'Homepage introduction'}),
  defineField({name: 'aboutTitle', type: 'string', title: 'Our story heading'}),
  defineField({name: 'aboutText', type: 'text', title: 'Our story'}),
  defineField({name: 'phoneWa', type: 'string', title: 'WhatsApp number with country code'}),
  defineField({name: 'phoneDisplay', type: 'string', title: 'Displayed phone number'}),
  defineField({name: 'email', type: 'email', title: 'Contact email'}),
  defineField({name: 'instagram', type: 'url', title: 'Instagram URL'}),
  defineField({name: 'catalog', type: 'file', title: 'Downloadable catalog PDF', options: {accept: 'application/pdf'}}),
]})

export const schemaTypes = [photo, product, coupleSet, faq, customBracelet, siteSettings]
