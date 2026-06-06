'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

import { SmartImage } from '@/components/ui/SmartImage'
import { ArrowIcon } from '@/components/ui/icons'
import type { SiteSettings } from '@/sanity/lib/types'

export function Hero({ settings }: { settings: SiteSettings }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  // Parallax discreto sobre la imagen del hero.
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const overlay = useTransform(scrollYProgress, [0, 1], [0.45, 0.7])

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-carbon">
      <motion.div style={{ y }} className="absolute inset-0 h-[118%]">
        <SmartImage
          source={settings.heroImagen}
          alt={settings.heroTitulo}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <motion.div style={{ opacity: overlay }} className="absolute inset-0 bg-carbon" />
      <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 via-transparent to-carbon/20" />

      <div className="container-editorial relative flex h-full flex-col items-start justify-end pb-24 md:justify-center md:pb-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="max-w-3xl"
        >
          {settings.tagline && (
            <p className="eyebrow mb-6 text-gold-soft">{settings.tagline}</p>
          )}
          <h1 className="font-serif text-5xl font-light leading-[1.04] text-bone md:text-7xl lg:text-8xl">
            {settings.heroTitulo}
          </h1>
          {settings.heroSubtitulo && (
            <p className="mt-7 max-w-xl font-sans text-base font-light leading-relaxed text-bone/75 md:text-lg">
              {settings.heroSubtitulo}
            </p>
          )}
          <Link
            href="/colecciones"
            className="group mt-10 inline-flex items-center gap-3 border border-bone/40 px-8 py-4 font-sans text-xs uppercase tracking-luxe text-bone transition-all duration-500 ease-silk hover:border-gold hover:bg-gold hover:text-carbon"
          >
            {settings.heroBoton || 'Ver colecciones'}
            <ArrowIcon className="h-4 w-4 transition-transform duration-500 ease-silk group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      {/* indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <span className="block h-12 w-px bg-gradient-to-b from-bone/0 via-bone/50 to-bone/0" />
      </motion.div>
    </section>
  )
}
