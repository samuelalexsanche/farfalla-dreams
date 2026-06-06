// groq = identity tag for GROQ syntax highlighting
const groq = (strings: TemplateStringsArray, ...values: unknown[]) => String.raw({ raw: strings }, ...values)

// --- Consultas GROQ ----------------------------------------

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0]{
    nombre, tagline, logo, heroImagen, heroTitulo, heroSubtitulo, heroBoton,
    whatsapp, instagram, facebook, email, ciudad,
    seoTitulo, seoDescripcion, seoImagen
  }
`

export const collectionsListQuery = groq`
  *[_type == "collection"] | order(orderRank){
    _id, nombre, "slug": slug.current, descripcion, "portada": portada, destacada
  }
`

export const featuredCollectionsQuery = groq`
  *[_type == "collection" && destacada == true] | order(orderRank){
    _id, nombre, "slug": slug.current, descripcion, "portada": portada, destacada
  }
`

export const collectionBySlugQuery = groq`
  *[_type == "collection" && slug.current == $slug][0]{
    _id, nombre, "slug": slug.current, descripcion, portada, galeria, destacada,
    "piezas": *[_type == "piece" && references(^._id)] | order(orderRank){
      _id, nombre, "slug": slug.current, "portada": galeria[0], precio, disponible
    }
  }
`

export const collectionSlugsQuery = groq`*[_type == "collection" && defined(slug.current)].slug.current`

export const featuredPiecesQuery = groq`
  *[_type == "piece" && destacada == true] | order(orderRank){
    _id, nombre, "slug": slug.current, "portada": galeria[0], precio, disponible,
    "coleccionNombre": coleccion->nombre
  }
`

export const pieceBySlugQuery = groq`
  *[_type == "piece" && slug.current == $slug][0]{
    _id, nombre, "slug": slug.current, galeria, descripcion, materiales, precio,
    disponible, destacada,
    "coleccionNombre": coleccion->nombre,
    "coleccionSlug": coleccion->slug.current
  }
`

export const pieceSlugsQuery = groq`*[_type == "piece" && defined(slug.current)].slug.current`

export const aboutQuery = groq`
  *[_type == "about"][0]{ titulo, imagenPrincipal, historia, secciones, galeria }
`
