// Lee y valida las variables de entorno de Sanity.
// Si el proyecto aún no está conectado, `isSanityConfigured` será false
// y el sitio usará los datos de demostración locales.

export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-10-01'

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''

// El sitio funciona con datos demo hasta que se rellene el projectId.
export const isSanityConfigured = projectId.trim().length > 0

export const revalidateSecret = process.env.SANITY_REVALIDATE_SECRET || ''
