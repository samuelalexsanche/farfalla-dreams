import { Cormorant_Garamond, Jost } from 'next/font/google'

// Display serif de lujo para títulos.
export const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

// Sans geométrica y refinada para el cuerpo.
export const body = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-body',
  display: 'swap',
})
