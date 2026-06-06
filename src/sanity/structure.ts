import type { StructureResolver } from 'sanity/structure'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'

// Estructura del escritorio del Studio, en español y ordenada para
// que la clienta encuentre todo de forma intuitiva.
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Contenido')
    .items([
      // Singleton: Configuración del sitio
      S.listItem()
        .title('Configuración del sitio')
        .id('siteSettings')
        .child(
          S.document().schemaType('siteSettings').documentId('siteSettings'),
        ),

      S.divider(),

      // Colecciones (reordenables por arrastre)
      orderableDocumentListDeskItem({
        type: 'collection',
        title: 'Colecciones',
        S,
        context,
      }),

      // Piezas (reordenables por arrastre)
      orderableDocumentListDeskItem({
        type: 'piece',
        title: 'Piezas',
        S,
        context,
      }),

      S.divider(),

      // Singleton: Nosotros
      S.listItem()
        .title('Página "Nosotros"')
        .id('about')
        .child(S.document().schemaType('about').documentId('about')),

      // Singleton: Lookbook
      S.listItem()
        .title('Lookbook')
        .id('lookbook')
        .child(S.document().schemaType('lookbook').documentId('lookbook')),
    ])
