import { NextStudio } from 'next-sanity/studio'

import config from '../../../../sanity.config'

// Renderiza el Sanity Studio embebido en /studio.
export const dynamic = 'force-static'

export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  return <NextStudio config={config} />
}
