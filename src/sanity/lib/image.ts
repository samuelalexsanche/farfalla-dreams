import createImageUrlBuilder from '@sanity/image-url'
import type { Image } from 'sanity'

import { dataset, projectId } from '../env'

const builder = createImageUrlBuilder({ projectId: projectId || 'placeholder', dataset })

// Construye URLs optimizadas desde el CDN de Sanity, respetando
// el hotspot/crop que la clienta define en el Studio.
export function urlForImage(source: Image) {
  return builder.image(source).auto('format').fit('max')
}
