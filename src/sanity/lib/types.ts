import type { Image } from 'sanity'

// Tipos del contenido tal como lo consumen las páginas.
// Las imágenes pueden ser de Sanity (objeto Image) o una URL directa
// (datos de demostración). El componente SmartImage resuelve ambos casos.

export type ImageSource =
  | (Image & { alt?: string })
  | { _demoUrl: string; alt?: string }

export interface SiteSettings {
  nombre: string
  tagline?: string
  logo?: ImageSource
  heroImagen?: ImageSource
  heroTitulo?: string
  heroSubtitulo?: string
  heroBoton?: string
  whatsapp?: string
  instagram?: string
  facebook?: string
  email?: string
  ciudad?: string
  seoTitulo?: string
  seoDescripcion?: string
  seoImagen?: ImageSource
}

export interface CollectionListItem {
  _id: string
  nombre: string
  slug: string
  descripcion?: string
  portada: ImageSource
  destacada?: boolean
}

export interface Collection extends CollectionListItem {
  galeria?: ImageSource[]
  piezas?: PieceListItem[]
}

export interface PieceListItem {
  _id: string
  nombre: string
  slug: string
  portada: ImageSource
  precio?: string
  disponible?: boolean
  coleccionNombre?: string
}

export interface Piece extends PieceListItem {
  galeria: ImageSource[]
  descripcion?: string
  materiales?: string
  destacada?: boolean
  coleccionSlug?: string
}

export interface AboutContent {
  titulo: string
  imagenPrincipal?: ImageSource
  // Portable Text — se renderiza como bloques
  historia?: unknown[]
  secciones?: { titulo?: string; texto?: string }[]
  galeria?: ImageSource[]
}

// Distingue una imagen de demostración (URL directa) de una de Sanity.
export function isDemoImage(
  src: ImageSource | undefined | null,
): src is { _demoUrl: string; alt?: string } {
  return !!src && typeof src === 'object' && '_demoUrl' in src
}
