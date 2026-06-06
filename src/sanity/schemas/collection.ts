import { defineField, defineType } from 'sanity'
import { orderRankField } from '@sanity/orderable-document-list'

// Colección de joyería (p. ej. "Mariposas", "Nupcial").
export const collection = defineType({
  name: 'collection',
  title: 'Colección',
  type: 'document',
  fields: [
    defineField({
      name: 'nombre',
      title: 'Nombre de la colección',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Dirección en internet (slug)',
      description: 'Se genera sola desde el nombre. Es la parte final del enlace de la colección.',
      type: 'slug',
      options: { source: 'nombre', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'portada',
      title: 'Imagen de portada',
      description: 'La foto principal que representa esta colección.',
      type: 'image',
      options: { hotspot: true },
      validation: (r) => r.required(),
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo (accesibilidad)',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'galeria',
      title: 'Galería de imágenes',
      description: 'Arrastra para reordenar. Toca el "+" para subir fotos y la papelera para borrarlas.',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Texto alternativo',
              type: 'string',
            },
          ],
        },
      ],
      options: { layout: 'grid' },
    }),
    defineField({
      name: 'destacada',
      title: '¿Mostrar en la página de inicio?',
      description: 'Actívalo para que esta colección aparezca destacada en la home.',
      type: 'boolean',
      initialValue: false,
    }),
    orderRankField({ type: 'collection' }),
  ],
  preview: {
    select: { title: 'nombre', media: 'portada', destacada: 'destacada' },
    prepare({ title, media, destacada }) {
      return {
        title,
        subtitle: destacada ? '★ Destacada en inicio' : 'Colección',
        media,
      }
    },
  },
})
