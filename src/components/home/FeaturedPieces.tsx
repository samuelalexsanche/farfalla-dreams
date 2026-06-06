import { PieceCard } from '@/components/ui/PieceCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import type { PieceListItem } from '@/sanity/lib/types'

export function FeaturedPieces({ pieces }: { pieces: PieceListItem[] }) {
  if (!pieces.length) return null

  return (
    <section className="bg-cream py-24 md:py-36">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Selección"
          title="Piezas destacadas"
          align="center"
          className="mb-16"
        />
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 md:gap-x-8">
          {pieces.slice(0, 4).map((p, i) => (
            <Reveal key={p._id} index={i} as="article">
              <PieceCard piece={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
