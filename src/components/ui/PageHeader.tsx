import { Reveal } from './Reveal'

// Encabezado de páginas internas. Incluye el espacio superior para la nav fija.
export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <header className="container-editorial pb-12 pt-36 md:pb-16 md:pt-48">
      <Reveal>
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h1 className="max-w-4xl font-serif text-5xl font-light leading-[1.05] text-ink md:text-7xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-xl font-sans text-base font-light leading-relaxed text-muted">
            {description}
          </p>
        )}
      </Reveal>
    </header>
  )
}
