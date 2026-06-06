import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppIcon, InstagramIcon } from '@/components/ui/icons'
import { instagramLink, whatsappLink } from '@/lib/whatsapp'
import type { SiteSettings } from '@/sanity/lib/types'

export function ContactCTA({
  settings,
  mensaje = 'Hola, me interesa su joyería. ¿Me puede dar más información?',
}: {
  settings: SiteSettings
  mensaje?: string
}) {
  return (
    <section className="relative overflow-hidden bg-carbon py-28 text-bone md:py-40">
      <div className="container-editorial text-center">
        <Reveal>
          <p className="eyebrow mb-5 text-gold-soft">¿Te enamoraste de una pieza?</p>
          <h2 className="mx-auto max-w-3xl font-serif text-4xl font-light leading-tight md:text-6xl">
            Escríbenos y te ayudamos a encontrar la joya perfecta
          </h2>
        </Reveal>

        <Reveal index={1}>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {settings.whatsapp && (
              <a
                href={whatsappLink(settings.whatsapp, mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-gold px-9 py-4 font-sans text-xs uppercase tracking-luxe text-carbon transition-all duration-500 ease-silk hover:bg-gold-soft"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Escribir por WhatsApp
              </a>
            )}
            {settings.instagram && (
              <a
                href={instagramLink(settings.instagram)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 border border-bone/30 px-9 py-4 font-sans text-xs uppercase tracking-luxe text-bone transition-all duration-500 ease-silk hover:border-gold hover:text-gold-soft"
              >
                <InstagramIcon className="h-4 w-4" />
                Síguenos en Instagram
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
