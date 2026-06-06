import { Reveal } from './Reveal'

interface Props {
  eyebrow?: string
  title: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({ eyebrow, title, align = 'left', className }: Props) {
  return (
    <Reveal
      className={`${align === 'center' ? 'text-center' : ''} ${className ?? ''}`}
    >
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="font-serif text-4xl font-light leading-tight text-ink md:text-5xl lg:text-6xl">
        {title}
      </h2>
    </Reveal>
  )
}
