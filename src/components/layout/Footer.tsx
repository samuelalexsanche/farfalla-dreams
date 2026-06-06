import Link from 'next/link'

import type { SiteSettings } from '@/sanity/lib/types'
import { instagramLink, whatsappLink } from '@/lib/whatsapp'
import { FacebookIcon, InstagramIcon, MailIcon, WhatsAppIcon } from '@/components/ui/icons'

export function Footer({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-carbon text-bone">
      <div className="container-editorial grid gap-12 py-20 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl tracking-wide2">{settings.nombre}</p>
          {settings.tagline && (
            <p className="mt-3 max-w-xs font-sans text-sm font-light text-bone/60">
              {settings.tagline}
            </p>
          )}
        </div>

        <div>
          <p className="eyebrow mb-5">Navegar</p>
          <ul className="space-y-3 font-sans text-sm font-light text-bone/80">
            <li>
              <Link href="/colecciones" className="link-underline">
                Colecciones
              </Link>
            </li>
            <li>
              <Link href="/nosotros" className="link-underline">
                Nosotros
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="link-underline">
                Contacto
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5">Contacto</p>
          <ul className="space-y-4 font-sans text-sm font-light text-bone/80">
            {settings.whatsapp && (
              <li>
                <a
                  href={whatsappLink(settings.whatsapp, 'Hola, me interesa su joyería.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-gold-soft"
                >
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
              </li>
            )}
            {settings.instagram && (
              <li>
                <a
                  href={instagramLink(settings.instagram)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-gold-soft"
                >
                  <InstagramIcon className="h-4 w-4" /> @{settings.instagram}
                </a>
              </li>
            )}
            {settings.facebook && (
              <li>
                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-gold-soft"
                >
                  <FacebookIcon className="h-4 w-4" /> Facebook
                </a>
              </li>
            )}
            {settings.email && (
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-gold-soft"
                >
                  <MailIcon className="h-4 w-4" /> {settings.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-bone/10">
        <div className="container-editorial flex flex-col items-center justify-between gap-3 py-6 font-sans text-xs font-light text-bone/40 md:flex-row">
          <p>
            © {year} {settings.nombre}
            {settings.ciudad ? ` · ${settings.ciudad}` : ''}
          </p>
          <p className="tracking-wide2">Hecho a mano en México</p>
        </div>
      </div>
    </footer>
  )
}
