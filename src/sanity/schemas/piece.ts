import { defineField, defineType } from 'sanity'
import { orderRankField } from '@sanity/orderable-document-list'

// Pieza / joya individual.
export const piece = defineType({
  name: 'piece',
  title: 'Pieza',
  type: 'document',
  fields: [
    defineField({
      name: 'nombre',
      title: 'Nombre de la pieza',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Dirección en internet (slug)',
      type: 'slug',
      options: { source: 'nombre', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'coleccion',
      title: 'Colección a la que pertenece',
      type: 'reference',
      to: [{ type: 'collection' }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'galeria',
      title: 'Galería de fotos',
      description:
        'Las fotos de la pieza. Arrastra para reordenar, toca "+" para subir nuevas y la papelera para borrar. La primera foto es la principal.',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Texto alternativo (accesibilidad)',
              type: 'string',
            },
          ],
        },
      ],
      options: { layout: 'grid' },
      validation: (r) => r.min(1).error('Sube al menos una foto.'),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'materiales',
      title: 'Material(es)',
      description: 'Ejemplo: Plata .925, baño de oro, perla cultivada.',
      type: 'string',
    }),
    defineField({
      name: 'precio',
      title: 'Precio',
      description: 'Texto libre. Puedes escribir "Precio a consultar" si prefieres.',
      type: 'string',
    }),
    defineField({
      name: 'disponible',
      title: '¿Disponible?',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'destacada',
      title: '¿Mostrar en la página de inicio?',
      type: 'boolean',
      initialValue: false,
    }),
    orderRankField({ type: 'piece' }),
  ],
  preview: {
    select: {
      title: 'nombre',
      coleccion: 'coleccion.nombre',
      media: 'galeria.0',
      disponible: 'disponible',
    },
    prepare({ title, coleccion, media, disponible }) {
      return {
        title,
        subtitle: `${coleccion || 'Sin colección'}${disponible ? '' : ' · No disponible'}`,
        media,
      }
    },
  },
})
