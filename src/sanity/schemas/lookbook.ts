import { defineField, defineType } from 'sanity'

// Singleton: galería editorial / lookbook (imágenes a sangre completa).
export const lookbook = defineType({
  name: 'lookbook',
  title: 'Lookbook (galería editorial)',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título',
      type: 'string',
      initialValue: 'Lookbook',
    }),
    defineField({
      name: 'imagenes',
      title: 'Imágenes editoriales',
      description: 'Fotos grandes a sangre completa. Arrastra para reordenar.',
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
  preview: { prepare: () => ({ title: 'Lookbook (galería editorial)' }) },
})
