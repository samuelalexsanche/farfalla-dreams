import type { Metadata } from 'next'

import { PageHeader } from '@/components/ui/PageHeader'
import { CollectionCard } from '@/components/ui/CollectionCard'
import { Reveal } from '@/components/ui/Reveal'
import { ContactCTA } from '@/components/home/ContactCTA'
import { getCollectionsList, getSiteSettings } from '@/sanity/lib/data'

export const metadata: Metadata = {
  title: 'Colecciones',
  description: 'Explora todas las colecciones de joyería de autor de Farfalla Dreams.',
}

export default async function ColeccionesPage() {
  const [collections, settings] = await Promise.all([
    getCollectionsList(),
    getSiteSettings(),
  ])

  return (
    <>
      <PageHeader
        eyebrow="Colecciones"
        title="Cada colección, un universo"
        description="Joyería hecha a mano, organizada en colecciones que nacen de una misma idea."
      />

      <section className="container-editorial pb-24 md:pb-36">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:gap-x-8 md:gap-y-16 lg:grid-cols-3">
          {collections.map((c, i) => (
            <Reveal key={c._id} index={i % 3} as="article">
              <CollectionCard
                collection={c}
                aspect="tall"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
              />
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCTA settings={settings} />
    </>
  )
}
