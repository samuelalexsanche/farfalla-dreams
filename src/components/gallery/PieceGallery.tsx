'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import { SmartImage } from '@/components/ui/SmartImage'
import { ChevronLeft, ChevronRight, CloseIcon } from '@/components/ui/icons'
import type { ImageSource } from '@/sanity/lib/types'

export function PieceGallery({ imagenes, nombre }: { imagenes: ImageSource[]; nombre: string }) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)

  const total = imagenes.length

  const next = useCallback(() => setActive((i) => (i + 1) % total), [total])
  const prev = useCallback(() => setActive((i) => (i - 1 + total) % total), [total])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, next, prev])

  if (!total) return null

  return (
    <div>
      {/* Imagen principal */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block aspect-[4/5] w-full overflow-hidden bg-cream"
        aria-label="Ampliar imagen"
      >
        <SmartImage
          source={imagenes[active]}
          alt={`${nombre} — imagen ${active + 1}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-4 right-4 bg-bone/85 px-3 py-1.5 font-sans text-[0.65rem] uppercase tracking-wide2 text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          Ampliar
        </span>
      </button>

      {/* Miniaturas */}
      {total > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {imagenes.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={`relative aspect-square overflow-hidden bg-cream transition-opacity duration-300 ${
                i === active ? 'ring-1 ring-gold' : 'opacity-60 hover:opacity-100'
              }`}
              aria-label={`Ver imagen ${i + 1}`}
              aria-current={i === active}
            >
              <SmartImage source={img} fill sizes="20vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-carbon/97"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`Galería de ${nombre}`}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-5 top-5 z-10 text-bone/70 transition-colors hover:text-bone"
              aria-label="Cerrar"
            >
              <CloseIcon className="h-7 w-7" />
            </button>

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    prev()
                  }}
                  className="absolute left-3 z-10 text-bone/60 transition-colors hover:text-bone md:left-8"
                  aria-label="Anterior"
                >
                  <ChevronLeft className="h-9 w-9" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    next()
                  }}
                  className="absolute right-3 z-10 text-bone/60 transition-colors hover:text-bone md:right-8"
                  aria-label="Siguiente"
                >
                  <ChevronRight className="h-9 w-9" />
                </button>
              </>
            )}

            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-[82svh] w-[90vw] max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <SmartImage
                source={imagenes[active]}
                alt={`${nombre} — imagen ${active + 1}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </motion.div>

            {total > 1 && (
              <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-sans text-xs tracking-wide2 text-bone/50">
                {active + 1} / {total}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
