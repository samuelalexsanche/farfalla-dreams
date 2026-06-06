'use client'

import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const variants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: i * 0.08,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

interface RevealProps {
  children: ReactNode
  className?: string
  /** índice para escalonar (stagger) varias entradas */
  index?: number
  as?: 'div' | 'section' | 'li' | 'article' | 'span'
}

// Entrada suave al hacer scroll. Discreta y elegante.
export function Reveal({ children, className, index = 0, as = 'div' }: RevealProps) {
  const MotionTag = motion[as]
  return (
    <MotionTag
      className={className}
      custom={index}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
    >
      {children}
    </MotionTag>
  )
}
