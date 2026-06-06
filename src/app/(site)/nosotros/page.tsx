import type { Metadata } from 'next'

import { SmartImage } from '@/components/ui/SmartImage'
import { RichText } from '@/components/ui/RichText'
import { Reveal } from '@/components/ui/Reveal'
import { PageHeader } from '@/components/ui/PageHeader'
import { ContactCTA } from '@/components/home/ContactCTA'
import { getAbout, getSiteSettings } from '@/sanity/lib/data'

export const metadata: Metadata = {
  title: 'Nosotros',
  description: 'La historia detrás de Farfalla Dreams: joyería hecha a mano en México.',
}

export default async function NosotrosPage() {
  const [about, settings] = await Promise.all([getAbout(), getSiteSettings()])

  return (
    <>
      <PageHeader eyebrow="Nuestra historia" title={about.titulo} />

      <section className="container-editorial pb-20 md:pb-28">
        <div className="grid items-start gap-12 md:grid-cols-2 md:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream">
              <SmartImage
                source={about.imagenPrincipal}
                alt={about.titulo}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal index={1}>
            <div className="md:pt-4">
              <RichText value={about.historia} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Valores / secciones */}
      {about.secciones && about.secciones.length > 0 && (
        <section className="bg-cream py-20 md:py-28">
          <div className="container-editorial grid gap-12 md:grid-cols-3 md:gap-10">
            {about.secciones.map((s, i) => (
              <Reveal key={i} index={i}>
                <p className="eyebrow mb-3">0{i + 1}</p>
                <h3 className="font-serif text-2xl font-light text-ink">{s.titulo}</h3>
                <p className="mt-3 font-sans text-sm font-light leading-relaxed text-muted">
                  {s.texto}
                </p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Galería */}
      {about.galeria && about.galeria.length > 0 && (
        <section className="container-editorial py-20 md:py-28">
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {about.galeria.map((img, i) => (
              <Reveal
                key={i}
                index={i}
                className="relative aspect-[4/3] overflow-hidden bg-cream"
              >
                <SmartImage
                  source={img}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <ContactCTA settings={settings} />
    </>
  )
}
