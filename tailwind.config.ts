import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/sanity/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Tokens de marca — controlados desde variables CSS en globals.css
        carbon: 'var(--color-carbon)',
        ink: 'var(--color-ink)',
        bone: 'var(--color-bone)',
        cream: 'var(--color-cream)',
        gold: 'var(--color-gold)',
        'gold-soft': 'var(--color-gold-soft)',
        muted: 'var(--color-muted)',
        line: 'var(--color-line)',
      },
      fontFamily: {
        serif: ['var(--font-display)', 'Cormorant Garamond', 'serif'],
        sans: ['var(--font-body)', 'Jost', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.22em',
        wide2: '0.12em',
      },
      maxWidth: {
        editorial: '88rem',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
}

export default config
