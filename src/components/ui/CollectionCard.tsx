import Link from 'next/link'

import { SmartImage } from './SmartImage'
import type { CollectionListItem } from '@/sanity/lib/types'

interface Props {
  collection: CollectionListItem
  /** proporción de la imagen */
  aspect?: 'tall' | 'wide' | 'square'
  sizes?: string
}

const aspectClass = {
  tall: 'aspect-[3/4]',
  wide: 'aspect-[4/3]',
  square: 'aspect-square',
}

export function CollectionCard({ collection, aspect = 'tall', sizes }: Props) {
  return (
    <Link href={`/colecciones/${collection.slug}`} className="group block">
      <div className={`relative w-full overflow-hidden bg-cream ${aspectClass[aspect]}`}>
        <SmartImage
          source={collection.portada}
          alt={collection.nombre}
          fill
          sizes={sizes ?? '(max-width: 768px) 100vw, 50vw'}
          className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-carbon/0 transition-colors duration-700 ease-silk group-hover:bg-carbon/15" />
      </div>
      <div className="mt-5">
        <h3 className="font-serif text-2xl font-light text-ink transition-colors duration-500 group-hover:text-gold md:text-3xl">
          {collection.nombre}
        </h3>
        {collection.descripcion && (
          <p className="mt-2 line-clamp-2 max-w-md font-sans text-sm font-light leading-relaxed text-muted">
            {collection.descripcion}
          </p>
        )}
      </div>
    </Link>
  )
}
