import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { PieceGallery } from '@/components/gallery/PieceGallery'
import { ArrowIcon, InstagramIcon, WhatsAppIcon } from '@/components/ui/icons'
import { getPieceBySlug, getPieceSlugs, getSiteSettings } from '@/sanity/lib/data'
import { instagramLink, whatsappLink } from '@/lib/whatsapp'
import { ogImageUrl } from '@/lib/seo'

export async function generateStaticParams() {
  const slugs = await getPieceSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const piece = await getPieceBySlug(params.slug)
  if (!piece) return {}
  const og = ogImageUrl(piece.galeria?.[0])
  return {
    title: piece.nombre,
    description: piece.descripcion || `${piece.nombre} — Farfalla Dreams`,
    openGraph: og ? { images: [{ url: og, width: 1200, height: 630 }] } : undefined,
  }
}

export default async function PiecePage({ params }: { params: { slug: string } }) {
  const [piece, settings] = await Promise.all([
    getPieceBySlug(params.slug),
    getSiteSettings(),
  ])

  if (!piece) notFound()

  const mensaje = `Hola, me interesa la pieza "${piece.nombre}". ¿Me puede dar más información?`

  return (
    <article className="container-editorial pb-24 pt-32 md:pt-40">
      {/* Migas de pan */}
      <nav className="mb-10 font-sans text-xs uppercase tracking-wide2 text-muted" aria-label="Ruta">
        <Link href="/colecciones" className="transition-colors hover:text-gold">
          Colecciones
        </Link>
        {piece.coleccionSlug && piece.coleccionNombre && (
          <>
            <span className="mx-2 text-line">/</span>
            <Link
              href={`/colecciones/${piece.coleccionSlug}`}
              className="transition-colors hover:text-gold"
            >
              {piece.coleccionNombre}
            </Link>
          </>
        )}
      </nav>

      <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
        {/* Galería */}
        <div>
          <PieceGallery imagenes={piece.galeria ?? []} nombre={piece.nombre} />
        </div>

        {/* Información */}
        <div className="md:pt-6">
          {piece.coleccionNombre && (
            <p className="eyebrow mb-4">{piece.coleccionNombre}</p>
          )}
          <h1 className="font-serif text-4xl font-light leading-tight text-ink md:text-5xl">
            {piece.nombre}
          </h1>

          {piece.precio && (
            <p className="mt-5 font-sans text-lg font-light text-ink/80">{piece.precio}</p>
          )}

          {piece.disponible === false && (
            <p className="mt-3 inline-block bg-cream px-3 py-1 font-sans text-xs uppercase tracking-wide2 text-muted">
              Pieza no disponible por el momento
            </p>
          )}

          {piece.descripcion && (
            <p className="mt-7 max-w-md font-sans text-base font-light leading-relaxed text-muted">
              {piece.descripcion}
            </p>
          )}

          {piece.materiales && (
            <dl className="mt-8 border-t border-line pt-6">
              <dt className="font-sans text-xs uppercase tracking-wide2 text-muted">Materiales</dt>
              <dd className="mt-1 font-sans text-sm font-light text-ink">{piece.materiales}</dd>
            </dl>
          )}

          {/* Acciones de contacto */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            {settings.whatsapp && (
              <a
                href={whatsappLink(settings.whatsapp, mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-1 items-center justify-center gap-3 bg-carbon px-8 py-4 font-sans text-xs uppercase tracking-luxe text-bone transition-all duration-500 ease-silk hover:bg-gold hover:text-carbon"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Consultar por WhatsApp
              </a>
            )}
            {settings.instagram && (
              <a
                href={instagramLink(settings.instagram)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 border border-line px-8 py-4 font-sans text-xs uppercase tracking-luxe text-ink transition-all duration-500 ease-silk hover:border-gold hover:text-gold"
              >
                <InstagramIcon className="h-4 w-4" />
                Instagram
              </a>
            )}
          </div>

          {piece.coleccionSlug && (
            <Link
              href={`/colecciones/${piece.coleccionSlug}`}
              className="group mt-10 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-wide2 text-muted transition-colors hover:text-gold"
            >
              <ArrowIcon className="h-4 w-4 rotate-180 transition-transform duration-500 group-hover:-translate-x-1" />
              Volver a {piece.coleccionNombre}
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
