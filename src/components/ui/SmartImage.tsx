import Image from 'next/image'

import { urlForImage } from '@/sanity/lib/image'
import { isDemoImage, type ImageSource } from '@/sanity/lib/types'

interface SmartImageProps {
  source?: ImageSource | null
  alt?: string
  fill?: boolean
  width?: number
  height?: number
  sizes?: string
  priority?: boolean
  className?: string
  /** ancho de referencia para pedir la imagen al CDN de Sanity */
  quality?: number
}

// Renderiza imágenes de Sanity (con hotspot/crop) o de demostración (URL),
// siempre vía next/image para lazy-loading y optimización.
export function SmartImage({
  source,
  alt,
  fill = false,
  width,
  height,
  sizes = '100vw',
  priority = false,
  className,
  quality = 82,
}: SmartImageProps) {
  if (!source) {
    return <div className={`bg-cream ${className ?? ''}`} aria-hidden />
  }

  const altText = alt ?? (source as { alt?: string }).alt ?? ''

  let src: string
  if (isDemoImage(source)) {
    src = source._demoUrl
  } else {
    const builder = urlForImage(source)
    src = (fill ? builder.width(1600) : builder.width(width ?? 1200)).url()
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={altText}
        fill
        sizes={sizes}
        priority={priority}
        quality={quality}
        className={className}
      />
    )
  }

  return (
    <Image
      src={src}
      alt={altText}
      width={width ?? 1200}
      height={height ?? 1500}
      sizes={sizes}
      priority={priority}
      quality={quality}
      className={className}
    />
  )
}
