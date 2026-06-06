'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import { CloseIcon, MenuIcon } from '@/components/ui/icons'

const links = [
  { href: '/colecciones', label: 'Colecciones' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
]

export function Navbar({ marca }: { marca: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // En la home la nav arranca transparente sobre el hero.
  const overHero = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const solid = scrolled || !overHero || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-silk ${
        solid
          ? 'border-b border-line/60 bg-bone/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        className="container-editorial flex items-center justify-between"
        aria-label="Navegación principal"
      >
        <Link
          href="/"
          className={`font-serif text-xl tracking-wide2 transition-colors md:text-2xl ${
            solid ? 'text-ink' : 'text-bone'
          }`}
        >
          {marca}
        </Link>

        {/* Enlaces escritorio */}
        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`link-underline font-sans text-xs uppercase tracking-wide2 transition-colors ${
                  solid ? 'text-ink hover:text-gold' : 'text-bone/90 hover:text-bone'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Botón móvil */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden ${solid ? 'text-ink' : 'text-bone'}`}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {/* Menú móvil */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line/60 bg-bone md:hidden"
          >
            <ul className="container-editorial flex flex-col gap-6 py-8">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-serif text-2xl text-ink"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
