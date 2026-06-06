import type { MetadataRoute } from 'next'

import { getCollectionSlugs, getPieceSlugs } from '@/sanity/lib/data'
import { siteUrl } from '@/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [collectionSlugs, pieceSlugs] = await Promise.all([
    getCollectionSlugs(),
    getPieceSlugs(),
  ])

  const now = new Date()

  const staticRoutes = ['', '/colecciones', '/nosotros', '/contacto'].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }))

  const collectionRoutes = collectionSlugs.map((slug) => ({
    url: `${siteUrl}/colecciones/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const pieceRoutes = pieceSlugs.map((slug) => ({
    url: `${siteUrl}/piezas/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...collectionRoutes, ...pieceRoutes]
}
