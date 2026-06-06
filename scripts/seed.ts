/**
 * Script de datos de ejemplo (seed).
 *
 * Sube a Sanity las colecciones y piezas de demostración, incluyendo
 * las imágenes. Útil para arrancar el sitio ya poblado.
 *
 * Uso:
 *   1. Rellena .env.local con NEXT_PUBLIC_SANITY_PROJECT_ID y SANITY_API_WRITE_TOKEN
 *   2. Ejecuta:  npm run seed
 */
import { createClient } from '@sanity/client'

import {
  demoAbout as about,
  demoCollections as collections,
  demoPieces as pieces,
  demoSiteSettings as settings,
} from '../src/sanity/lib/demoData'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token = process.env.SANITY_API_WRITE_TOKEN

if (!projectId || !token) {
  console.error(
    '\nFaltan variables de entorno.\n' +
      'Necesitas NEXT_PUBLIC_SANITY_PROJECT_ID y SANITY_API_WRITE_TOKEN en .env.local\n',
  )
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: '2024-10-01',
  useCdn: false,
})

// Sube una imagen desde una URL y devuelve la referencia de Sanity.
async function uploadImage(url: string, alt?: string) {
  const res = await fetch(url)
  const buffer = Buffer.from(await res.arrayBuffer())
  const asset = await client.assets.upload('image', buffer, {
    filename: url.split('/').pop()?.split('?')[0] || 'imagen.jpg',
  })
  return {
    _type: 'image',
    asset: { _type: 'reference', _ref: asset._id },
    ...(alt ? { alt } : {}),
  }
}

async function run() {
  console.log('Subiendo datos de ejemplo a Sanity…\n')

  // --- siteSettings ---
  console.log('· Configuración del sitio')
  const heroImg = settings.heroImagen as { _demoUrl: string; alt?: string }
  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    nombre: settings.nombre,
    tagline: settings.tagline,
    heroImagen: await uploadImage(heroImg._demoUrl, heroImg.alt),
    heroTitulo: settings.heroTitulo,
    heroSubtitulo: settings.heroSubtitulo,
    heroBoton: settings.heroBoton,
    whatsapp: settings.whatsapp,
    instagram: settings.instagram,
    email: settings.email,
    ciudad: settings.ciudad,
    seoTitulo: settings.seoTitulo,
    seoDescripcion: settings.seoDescripcion,
  })

  // --- about ---
  console.log('· Página "Nosotros"')
  const aboutImg = about.imagenPrincipal as { _demoUrl: string; alt?: string }
  await client.createOrReplace({
    _id: 'about',
    _type: 'about',
    titulo: about.titulo,
    imagenPrincipal: await uploadImage(aboutImg._demoUrl, aboutImg.alt),
    historia: about.historia,
    secciones: (about.secciones || []).map((s, i) => ({
      _key: `sec-${i}`,
      _type: 'object',
      titulo: s.titulo,
      texto: s.texto,
    })),
  })

  // --- colecciones ---
  const colIdMap: Record<string, string> = {}
  let rank = 0
  for (const col of collections) {
    console.log(`· Colección: ${col.nombre}`)
    const id = `collection-${col.slug}`
    colIdMap[col.slug] = id
    const portada = col.portada as { _demoUrl: string; alt?: string }
    const galeria = []
    for (const g of col.galeria || []) {
      const gi = g as { _demoUrl: string; alt?: string }
      galeria.push({ _key: Math.random().toString(36).slice(2), ...(await uploadImage(gi._demoUrl, gi.alt)) })
    }
    await client.createOrReplace({
      _id: id,
      _type: 'collection',
      nombre: col.nombre,
      slug: { _type: 'slug', current: col.slug },
      descripcion: col.descripcion,
      destacada: col.destacada,
      portada: await uploadImage(portada._demoUrl, portada.alt),
      galeria,
      orderRank: String(rank++).padStart(5, '0'),
    })
  }

  // --- piezas ---
  rank = 0
  for (const p of pieces) {
    console.log(`· Pieza: ${p.nombre}`)
    const galeria = []
    for (const g of p.galeria) {
      galeria.push({ _key: Math.random().toString(36).slice(2), ...(await uploadImage(g._demoUrl, g.alt)) })
    }
    await client.createOrReplace({
      _id: `piece-${p.slug}`,
      _type: 'piece',
      nombre: p.nombre,
      slug: { _type: 'slug', current: p.slug },
      coleccion: { _type: 'reference', _ref: colIdMap[p.coleccionSlug!] },
      galeria,
      descripcion: p.descripcion,
      materiales: p.materiales,
      precio: p.precio,
      disponible: p.disponible,
      destacada: p.destacada,
      orderRank: String(rank++).padStart(5, '0'),
    })
  }

  console.log('\n¡Listo! Datos de ejemplo cargados en Sanity.\n')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
