import { isDemoImage, type ImageSource } from '@/sanity/lib/types'
import { urlForImage } from '@/sanity/lib/image'

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://farfalladreams.mx'

// Resuelve una URL absoluta de imagen para Open Graph.
export function ogImageUrl(source?: ImageSource | null): string | undefined {
  if (!source) return undefined
  if (isDemoImage(source)) return source._demoUrl
  return urlForImage(source).width(1200).height(630).fit('crop').url()
}
