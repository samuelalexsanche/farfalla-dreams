import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SmartImage } from '@/components/ui/SmartImage'
import { PieceCard } from '@/components/ui/PieceCard'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ContactCTA } from '@/components/home/ContactCTA'
import {
  getCollectionBySlug,
  getCollectionSlugs,
  getSiteSettings,
} from '@/sanity/lib/data'
import { ogImageUrl } from '@/lib/seo'

export async function generateStaticParams() {
  const slugs = await getCollectionSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const col = await getCollectionBySlug(params.slug)
  if (!col) return {}
  const og = ogImageUrl(col.portada)
  return {
    title: col.nombre,
    description: col.descripcion,
    openGraph: og ? { images: [{ url: og, width: 1200, height: 630 }] } : undefined,
  }
}

export default async function CollectionPage({ params }: { params: { slug: string } }) {
  const [col, settings] = await Promise.all([
    getCollectionBySlug(params.slug),
    getSiteSettings(),
  ])

  if (!col) notFound()

  return (
    <>
      {/* Portada full-bleed */}
      <section className="relative h-[70svh] min-h-[480px] w-full overflow-hidden bg-carbon">
        <SmartImage
          source={col.portada}
          alt={col.nombre}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 via-carbon/20 to-carbon/30" />
        <div className="container-editorial relative flex h-full flex-col justify-end pb-16">
          <p className="eyebrow mb-4 text-gold-soft">Colección</p>
          <h1 className="font-serif text-5xl font-light text-bone md:text-7xl">{col.nombre}</h1>
          {col.descripcion && (
            <p className="mt-5 max-w-xl font-sans text-base font-light leading-relaxed text-bone/75">
              {col.descripcion}
            </p>
          )}
        </div>
      </section>

      {/* Galería editorial de la colección */}
      {col.galeria && col.galeria.length > 0 && (
        <section className="container-editorial py-20 md:py-28">
          <div className="grid gap-6 md:grid-cols-3 md:gap-8">
            {col.galeria.map((img, i) => (
              <Reveal
                key={i}
                index={i}
                className={`relative overflow-hidden bg-cream ${
                  i % 3 === 0 ? 'aspect-[3/4] md:row-span-2 md:aspect-[3/5]' : 'aspect-square'
                }`}
              >
                <SmartImage
                  source={img}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1.4s] ease-silk hover:scale-105"
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Piezas de la colección */}
      {col.piezas && col.piezas.length > 0 && (
        <section className="bg-cream py-24 md:py-32">
          <div className="container-editorial">
            <SectionHeading eyebrow="Las piezas" title={`Piezas de ${col.nombre}`} className="mb-14" />
            <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 md:gap-x-8">
              {col.piezas.map((p, i) => (
                <Reveal key={p._id} index={i} as="article">
                  <PieceCard piece={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCTA settings={settings} mensaje={`Hola, me interesa la colección ${col.nombre}.`} />
    </>
  )
}
