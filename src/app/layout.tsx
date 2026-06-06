import type { Metadata } from 'next'

import './globals.css'
import { body, display } from '@/lib/fonts'
import { getSiteSettings } from '@/sanity/lib/data'
import { ogImageUrl, siteUrl } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings()
  const title = s.seoTitulo || `${s.nombre} · Joyería`
  const description =
    s.seoDescripcion || s.tagline || 'Joyería mexicana hecha a mano.'
  const og = ogImageUrl(s.seoImagen) || ogImageUrl(s.heroImagen)

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s · ${s.nombre}`,
    },
    description,
    openGraph: {
      title,
      description,
      url: siteUrl,
      siteName: s.nombre,
      locale: 'es_MX',
      type: 'website',
      ...(og ? { images: [{ url: og, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(og ? { images: [og] } : {}),
    },
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  )
}
