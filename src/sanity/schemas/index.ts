import { type SchemaTypeDefinition } from 'sanity'

import { siteSettings } from './siteSettings'
import { collection } from './collection'
import { piece } from './piece'
import { about } from './about'
import { lookbook } from './lookbook'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [siteSettings, collection, piece, about, lookbook],
}
