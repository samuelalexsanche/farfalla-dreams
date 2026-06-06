import { Hero } from '@/components/home/Hero'
import { FeaturedCollections } from '@/components/home/FeaturedCollections'
import { FeaturedPieces } from '@/components/home/FeaturedPieces'
import { BrandStory } from '@/components/home/BrandStory'
import { ContactCTA } from '@/components/home/ContactCTA'
import {
  getAbout,
  getFeaturedCollections,
  getFeaturedPieces,
  getSiteSettings,
} from '@/sanity/lib/data'

export default async function HomePage() {
  const [settings, collections, pieces, about] = await Promise.all([
    getSiteSettings(),
    getFeaturedCollections(),
    getFeaturedPieces(),
    getAbout(),
  ])

  return (
    <>
      <Hero settings={settings} />
      <FeaturedCollections collections={collections} />
      <FeaturedPieces pieces={pieces} />
      <BrandStory imagen={about.imagenPrincipal} />
      <ContactCTA settings={settings} />
    </>
  )
}
