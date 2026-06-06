import { createClient } from '@sanity/client'

import { apiVersion, dataset, projectId } from '../env'

// Cliente de solo lectura para el sitio público.
// Usamos @sanity/client directamente (sin next-sanity) para mantener
// compatibilidad con exportación estática (GitHub Pages).
// La capa de caché ISR se controla desde data.ts con el fetch de Next.js.
export const client = createClient({
  projectId: projectId || 'placeholder',
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published',
})
