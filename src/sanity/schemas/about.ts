import { defineField, defineType } from 'sanity'

// Singleton: página "Nosotros".
export const about = defineType({
  name: 'about',
  title: 'Página "Nosotros"',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título de la página',
      type: 'string',
      initialValue: 'Nuestra historia',
    }),
    defineField({
      name: 'imagenPrincipal',
      title: 'Imagen principal',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Texto alternativo', type: 'string' }],
    }),
    defineField({
      name: 'historia',
      title: 'Historia de la marca',
      description: 'Escribe libremente. Puedes usar negritas y separar en párrafos.',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'secciones',
      title: 'Secciones / Valores',
      description: 'Bloques cortos editables (por ejemplo: Artesanía, Materiales, Compromiso).',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'titulo', title: 'Título', type: 'string' },
            { name: 'texto', title: 'Texto', type: 'text', rows: 3 },
          ],
          preview: { select: { title: 'titulo', subtitle: 'texto' } },
        },
      ],
    }),
    defineField({
      name: 'galeria',
      title: 'Galería de imágenes',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', title: 'Texto alternativo', type: 'string' }],
        },
      ],
      options: { layout: 'grid' },
    }),
  ],
  preview: { prepare: () => ({ title: 'Página "Nosotros"' }) },
})
