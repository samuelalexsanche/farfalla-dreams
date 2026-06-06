import Link from 'next/link'

import { SmartImage } from '@/components/ui/SmartImage'
import { Reveal } from '@/components/ui/Reveal'
import { ArrowIcon } from '@/components/ui/icons'
import type { ImageSource } from '@/sanity/lib/types'

export function BrandStory({ imagen }: { imagen?: ImageSource }) {
  return (
    <section className="container-editorial py-24 md:py-36">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream">
            <SmartImage
              source={imagen}
              alt="El taller de Farfalla Dreams"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal index={1}>
          <p className="eyebrow mb-5">La marca</p>
          <h2 className="font-serif text-4xl font-light leading-tight text-ink md:text-5xl">
            Una joya no es un objeto: es un recuerdo que se puede tocar
          </h2>
          <p className="mt-7 max-w-md font-sans text-base font-light leading-relaxed text-muted">
            Cada pieza nace en nuestro taller y se hace a mano, una a una, con la paciencia que
            exige lo que aspira a durar toda una vida.
          </p>
          <Link
            href="/nosotros"
            className="group mt-9 inline-flex items-center gap-3 font-sans text-xs uppercase tracking-luxe text-ink transition-colors hover:text-gold"
          >
            Conocer nuestra historia
            <ArrowIcon className="h-4 w-4 transition-transform duration-500 ease-silk group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
