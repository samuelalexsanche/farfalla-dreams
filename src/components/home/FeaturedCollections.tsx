import Link from 'next/link'

import { CollectionCard } from '@/components/ui/CollectionCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { ArrowIcon } from '@/components/ui/icons'
import type { CollectionListItem } from '@/sanity/lib/types'

export function FeaturedCollections({ collections }: { collections: CollectionListItem[] }) {
  if (!collections.length) return null

  // Muestra máximo 3 colecciones destacadas en la home.
  const visible = collections.slice(0, 3)

  return (
    <section className="container-editorial py-24 md:py-36">
      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow="Nuestras colecciones" title="Piezas que cuentan una historia" />
        <Reveal index={1}>
          <Link
            href="/colecciones"
            className="group inline-flex items-center gap-2 font-sans text-xs uppercase tracking-luxe text-ink transition-colors hover:text-gold"
          >
            Ver todas
            <ArrowIcon className="h-4 w-4 transition-transform duration-500 ease-silk group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      {/* Retícula uniforme: 3 columnas iguales, misma proporción */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-3 md:gap-x-8 md:gap-y-14">
        {visible.map((c, i) => (
          <Reveal key={c._id} index={i} as="article">
            <CollectionCard
              collection={c}
              aspect="tall"
              sizes="(max-width: 640px) 100vw, 33vw"
            />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
