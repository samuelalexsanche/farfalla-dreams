import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="container-editorial flex min-h-[80svh] flex-col items-center justify-center text-center">
      <p className="eyebrow mb-5">Error 404</p>
      <h1 className="font-serif text-5xl font-light text-ink md:text-7xl">
        Esta página no existe
      </h1>
      <p className="mt-5 max-w-md font-sans text-sm font-light text-muted">
        Es posible que el enlace haya cambiado o que la pieza ya no esté disponible.
      </p>
      <Link
        href="/"
        className="mt-9 inline-flex items-center gap-3 border border-line px-8 py-4 font-sans text-xs uppercase tracking-luxe text-ink transition-all duration-500 ease-silk hover:border-gold hover:text-gold"
      >
        Volver al inicio
      </Link>
    </section>
  )
}
