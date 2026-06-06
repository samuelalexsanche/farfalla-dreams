import { PortableText, type PortableTextComponents } from '@portabletext/react'

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-6 font-sans text-base font-light leading-relaxed text-muted md:text-lg">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="mb-5 mt-10 font-serif text-3xl font-light text-ink">{children}</h2>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-2 border-gold pl-6 font-serif text-2xl font-light italic text-ink">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-medium text-ink">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
  },
}

export function RichText({ value }: { value?: unknown[] }) {
  if (!value || !Array.isArray(value) || value.length === 0) return null
  // @ts-expect-error — el valor es Portable Text proveniente de Sanity
  return <PortableText value={value} components={components} />
}
