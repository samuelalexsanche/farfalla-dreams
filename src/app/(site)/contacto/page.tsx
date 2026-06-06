import type { Metadata } from 'next'

import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PinIcon,
  WhatsAppIcon,
} from '@/components/ui/icons'
import { instagramLink, whatsappLink } from '@/lib/whatsapp'
import { getSiteSettings } from '@/sanity/lib/data'

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Escríbenos por WhatsApp o Instagram. Atención personalizada.',
}

export default async function ContactoPage() {
  const settings = await getSiteSettings()
  const mensaje = 'Hola, me gustaría más información sobre sus piezas.'

  return (
    <>
      <PageHeader
        eyebrow="Contacto"
        title="Hablemos"
        description="Atendemos cada mensaje de forma personal. Escríbenos por el medio que prefieras."
      />

      <section className="container-editorial pb-28 md:pb-40">
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          {/* Canales directos */}
          <Reveal>
            <div className="space-y-2">
              {settings.whatsapp && (
                <a
                  href={whatsappLink(settings.whatsapp, mensaje)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-t border-line py-6 transition-colors hover:border-gold"
                >
                  <span className="flex items-center gap-4">
                    <WhatsAppIcon className="h-5 w-5 text-gold" />
                    <span className="font-serif text-2xl font-light text-ink">WhatsApp</span>
                  </span>
                  <span className="font-sans text-xs uppercase tracking-wide2 text-muted transition-colors group-hover:text-gold">
                    Escribir
                  </span>
                </a>
              )}

              {settings.instagram && (
                <a
                  href={instagramLink(settings.instagram)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-t border-line py-6 transition-colors hover:border-gold"
                >
                  <span className="flex items-center gap-4">
                    <InstagramIcon className="h-5 w-5 text-gold" />
                    <span className="font-serif text-2xl font-light text-ink">
                      @{settings.instagram}
                    </span>
                  </span>
                  <span className="font-sans text-xs uppercase tracking-wide2 text-muted transition-colors group-hover:text-gold">
                    Seguir
                  </span>
                </a>
              )}

              {settings.facebook && (
                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-t border-line py-6 transition-colors hover:border-gold"
                >
                  <span className="flex items-center gap-4">
                    <FacebookIcon className="h-5 w-5 text-gold" />
                    <span className="font-serif text-2xl font-light text-ink">Facebook</span>
                  </span>
                  <span className="font-sans text-xs uppercase tracking-wide2 text-muted transition-colors group-hover:text-gold">
                    Visitar
                  </span>
                </a>
              )}

              {settings.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="group flex items-center justify-between border-y border-line py-6 transition-colors hover:border-gold"
                >
                  <span className="flex items-center gap-4">
                    <MailIcon className="h-5 w-5 text-gold" />
                    <span className="font-serif text-2xl font-light text-ink">Correo</span>
                  </span>
                  <span className="font-sans text-xs uppercase tracking-wide2 text-muted transition-colors group-hover:text-gold">
                    {settings.email}
                  </span>
                </a>
              )}
            </div>
          </Reveal>

          {/* Datos / ubicación */}
          <Reveal index={1}>
            <div className="bg-cream p-10 md:p-12">
              <p className="eyebrow mb-5">Atención</p>
              <h2 className="font-serif text-3xl font-light text-ink">
                Joyería hecha a mano, atención hecha a la medida
              </h2>
              <p className="mt-5 font-sans text-sm font-light leading-relaxed text-muted">
                Cada pieza puede personalizarse. Cuéntanos qué buscas y te acompañamos en todo el
                proceso, desde la elección hasta la entrega.
              </p>

              {settings.ciudad && (
                <div className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                  <PinIcon className="h-5 w-5 text-gold" />
                  <span className="font-sans text-sm font-light text-ink">{settings.ciudad}</span>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
