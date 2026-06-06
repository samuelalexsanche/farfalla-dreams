import Link from 'next/link'

import { SmartImage } from './SmartImage'
import type { PieceListItem } from '@/sanity/lib/types'

export function PieceCard({
  piece,
  sizes,
}: {
  piece: PieceListItem
  sizes?: string
}) {
  return (
    <Link href={`/piezas/${piece.slug}`} className="group block">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream">
        <SmartImage
          source={piece.portada}
          alt={piece.nombre}
          fill
          sizes={sizes ?? '(max-width: 768px) 50vw, 25vw'}
          className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-105"
        />
        {piece.disponible === false && (
          <span className="absolute left-4 top-4 bg-bone/90 px-3 py-1 font-sans text-[0.65rem] uppercase tracking-wide2 text-ink">
            No disponible
          </span>
        )}
      </div>
      <div className="mt-4">
        <h3 className="font-serif text-xl font-light text-ink transition-colors duration-500 group-hover:text-gold">
          {piece.nombre}
        </h3>
        {piece.coleccionNombre && (
          <p className="mt-0.5 font-sans text-xs uppercase tracking-wide2 text-muted">
            {piece.coleccionNombre}
          </p>
        )}
        {piece.precio && (
          <p className="mt-1 font-sans text-sm font-light text-ink/80">{piece.precio}</p>
        )}
      </div>
    </Link>
  )
}
