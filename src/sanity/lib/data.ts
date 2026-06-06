import { client } from './client'
import { isSanityConfigured } from '../env'
import * as Q from './queries'
import {
  demoAbout,
  demoCollectionBySlug,
  demoCollections,
  demoCollectionsList,
  demoPieceBySlug,
  demoPieces,
  demoSiteSettings,
} from './demoData'
import type {
  AboutContent,
  Collection,
  CollectionListItem,
  Piece,
  PieceListItem,
  SiteSettings,
} from './types'

// Etiquetas de caché para revalidación bajo demanda (webhook de Sanity).
const TAGS = ['siteSettings', 'collection', 'piece', 'about', 'lookbook']

// Envoltorio del fetch de Sanity con ISR (revalida por tiempo + por tag).
async function sanityFetch<T>(query: string, params: Record<string, unknown> = {}) {
  return client.fetch<T>(query, params, {
    next: { revalidate: 60, tags: TAGS },
  })
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSanityConfigured) return demoSiteSettings
  const data = await sanityFetch<SiteSettings | null>(Q.siteSettingsQuery)
  return data ?? demoSiteSettings
}

export async function getCollectionsList(): Promise<CollectionListItem[]> {
  if (!isSanityConfigured) return demoCollectionsList
  const data = await sanityFetch<CollectionListItem[]>(Q.collectionsListQuery)
  return data?.length ? data : demoCollectionsList
}

export async function getFeaturedCollections(): Promise<CollectionListItem[]> {
  if (!isSanityConfigured) return demoCollectionsList.filter((c) => c.destacada)
  const data = await sanityFetch<CollectionListItem[]>(Q.featuredCollectionsQuery)
  return data?.length ? data : demoCollectionsList.filter((c) => c.destacada)
}

export async function getCollectionBySlug(slug: string): Promise<Collection | null> {
  if (!isSanityConfigured) return demoCollectionBySlug(slug)
  return sanityFetch<Collection | null>(Q.collectionBySlugQuery, { slug })
}

export async function getCollectionSlugs(): Promise<string[]> {
  if (!isSanityConfigured) return demoCollections.map((c) => c.slug)
  const data = await sanityFetch<string[]>(Q.collectionSlugsQuery)
  return data ?? []
}

export async function getFeaturedPieces(): Promise<PieceListItem[]> {
  if (!isSanityConfigured)
    return demoPieces
      .filter((p) => p.destacada)
      .map((p) => ({
        _id: p._id,
        nombre: p.nombre,
        slug: p.slug,
        portada: p.portada,
        precio: p.precio,
        disponible: p.disponible,
        coleccionNombre: p.coleccionNombre,
      }))
  const data = await sanityFetch<PieceListItem[]>(Q.featuredPiecesQuery)
  return data ?? []
}

export async function getPieceBySlug(slug: string): Promise<Piece | null> {
  if (!isSanityConfigured) return demoPieceBySlug(slug) as Piece | null
  return sanityFetch<Piece | null>(Q.pieceBySlugQuery, { slug })
}

export async function getPieceSlugs(): Promise<string[]> {
  if (!isSanityConfigured) return demoPieces.map((p) => p.slug)
  const data = await sanityFetch<string[]>(Q.pieceSlugsQuery)
  return data ?? []
}

export async function getAbout(): Promise<AboutContent> {
  if (!isSanityConfigured) return demoAbout
  const data = await sanityFetch<AboutContent | null>(Q.aboutQuery)
  return data ?? demoAbout
}
