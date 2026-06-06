import type { SiteSettings } from '@/sanity/lib/types'
import { instagramLink } from '@/lib/whatsapp'
import { siteUrl } from '@/lib/seo'

// Datos estructurados (JSON-LD) de la organización para buscadores.
export function organizationJsonLd(settings: SiteSettings) {
  const sameAs: string[] = []
  if (settings.instagram) sameAs.push(instagramLink(settings.instagram))
  if (settings.facebook) sameAs.push(settings.facebook)

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.nombre,
    url: siteUrl,
    description: settings.seoDescripcion,
    ...(sameAs.length ? { sameAs } : {}),
    ...(settings.email ? { email: settings.email } : {}),
    ...(settings.ciudad
      ? { address: { '@type': 'PostalAddress', addressLocality: settings.ciudad } }
      : {}),
  }
}
