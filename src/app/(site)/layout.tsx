import Script from 'next/script'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { getSiteSettings } from '@/sanity/lib/data'
import { organizationJsonLd } from '@/lib/jsonld'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings()

  return (
    <>
      <Script
        id="org-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(settings)) }}
      />
      <Navbar marca={settings.nombre} />
      <main className="min-h-screen">{children}</main>
      <Footer settings={settings} />
    </>
  )
}
