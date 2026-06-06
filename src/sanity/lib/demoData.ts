import type {
  AboutContent,
  Collection,
  CollectionListItem,
  PieceListItem,
  SiteSettings,
} from './types'

// Datos de demostración usados cuando Sanity aún no está conectado
// (NEXT_PUBLIC_SANITY_PROJECT_ID vacío). Permiten ver el sitio poblado.
// Las fotos provienen de Unsplash (uso libre).

const img = (id: string, alt: string) => ({
  _demoUrl: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`,
  alt,
})

export const demoSiteSettings: SiteSettings = {
  nombre: 'Farfalla Dreams',
  tagline: 'Joyería hecha a mano en México',
  heroImagen: img('1535632066927-ab7c9ab60908', 'Aretes de oro sobre fondo neutro'),
  heroTitulo: 'Joyería que se vuelve memoria',
  heroSubtitulo:
    'Piezas hechas a mano en México, pensadas para acompañar los momentos que merecen quedarse.',
  heroBoton: 'Ver colecciones',
  whatsapp: '5215512345678',
  instagram: 'farfalladreams',
  email: 'hola@farfalladreams.mx',
  ciudad: 'Ciudad de México',
  seoTitulo: 'Farfalla Dreams · Joyería de autor',
  seoDescripcion:
    'Joyería mexicana hecha a mano. Colecciones de autor en plata, oro y piedras naturales.',
}

export const demoCollections: Collection[] = [
  {
    _id: 'col-mariposas',
    nombre: 'Mariposas',
    slug: 'mariposas',
    destacada: true,
    descripcion:
      'Inspirada en el vuelo y la transformación. Líneas ligeras que capturan el movimiento de un instante.',
    portada: img('1611652022419-a9419f74343d', 'Collar de la colección Mariposas'),
    galeria: [
      img('1611652022419-a9419f74343d', 'Collar Mariposas'),
      img('1599643478518-a784e5dc4c8f', 'Anillo dorado'),
      img('1535632066927-ab7c9ab60908', 'Aretes de oro'),
    ],
  },
  {
    _id: 'col-nupcial',
    nombre: 'Nupcial',
    slug: 'nupcial',
    destacada: true,
    descripcion:
      'Para el día que se recuerda toda la vida. Joyería sobria y luminosa, pensada para brillar sin gritar.',
    portada: img('1605100804763-247f67b3557e', 'Anillo de la colección Nupcial'),
    galeria: [
      img('1605100804763-247f67b3557e', 'Anillo Nupcial'),
      img('1515562141207-7a88fb7ce338', 'Anillos de compromiso'),
      img('1602173574767-37ac01994b2a', 'Joyería en oro'),
    ],
  },
  {
    _id: 'col-esencia',
    nombre: 'Esencia',
    slug: 'esencia',
    destacada: true,
    descripcion:
      'Lo esencial, depurado. Piezas mínimas para el uso diario que se vuelven parte de ti.',
    portada: img('1599459183200-59c7687a0275', 'Pieza minimalista de la colección Esencia'),
    galeria: [
      img('1599459183200-59c7687a0275', 'Pieza Esencia'),
      img('1573408301185-9146fe634ad0', 'Collar minimalista'),
    ],
  },
  {
    _id: 'col-aura',
    nombre: 'Aura',
    slug: 'aura',
    destacada: false,
    descripcion:
      'Brillo contenido. Diamantes y piedras claras montadas con la mano más ligera posible.',
    portada: img('1515562141207-7a88fb7ce338', 'Anillo de la colección Aura'),
    galeria: [
      img('1515562141207-7a88fb7ce338', 'Anillo Aura'),
      img('1605100804763-247f67b3557e', 'Detalle Aura'),
    ],
  },
  {
    _id: 'col-raiz',
    nombre: 'Raíz',
    slug: 'raiz',
    destacada: false,
    descripcion:
      'Inspirada en lo orgánico. Formas que recuerdan a la naturaleza, en oro de tono cálido.',
    portada: img('1599643478518-a784e5dc4c8f', 'Pieza de la colección Raíz'),
    galeria: [
      img('1599643478518-a784e5dc4c8f', 'Pieza Raíz'),
      img('1602173574767-37ac01994b2a', 'Detalle Raíz'),
    ],
  },
  {
    _id: 'col-solsticio',
    nombre: 'Solsticio',
    slug: 'solsticio',
    destacada: false,
    descripcion:
      'El oro como protagonista. Piezas cálidas y luminosas para los días que se recuerdan.',
    portada: img('1617038220319-276d3cfab638', 'Aretes de la colección Solsticio'),
    galeria: [
      img('1617038220319-276d3cfab638', 'Aretes Solsticio'),
      img('1573408301185-9146fe634ad0', 'Detalle Solsticio'),
    ],
  },
]

interface DemoPiece extends PieceListItem {
  galeria: { _demoUrl: string; alt?: string }[]
  descripcion?: string
  materiales?: string
  destacada?: boolean
  coleccionSlug?: string
}

export const demoPieces: DemoPiece[] = [
  {
    _id: 'pz-vuelo',
    nombre: 'Collar Vuelo',
    slug: 'collar-vuelo',
    destacada: true,
    disponible: true,
    precio: '$2,400 MXN',
    materiales: 'Plata .925 con baño de oro de 18k',
    descripcion:
      'Un collar ligero con una mariposa suspendida que parece flotar sobre la piel. Cadena ajustable.',
    coleccionNombre: 'Mariposas',
    coleccionSlug: 'mariposas',
    portada: img('1611652022419-a9419f74343d', 'Collar Vuelo'),
    galeria: [
      img('1611652022419-a9419f74343d', 'Collar Vuelo, vista frontal'),
      img('1573408301185-9146fe634ad0', 'Collar Vuelo, detalle'),
    ],
  },
  {
    _id: 'pz-aurora',
    nombre: 'Aretes Aurora',
    slug: 'aretes-aurora',
    destacada: true,
    disponible: true,
    precio: '$1,850 MXN',
    materiales: 'Oro de 14k y perla cultivada',
    descripcion:
      'Aretes de gota con una perla luminosa. Pensados para acompañar tanto el día como la noche.',
    coleccionNombre: 'Mariposas',
    coleccionSlug: 'mariposas',
    portada: img('1535632066927-ab7c9ab60908', 'Aretes Aurora'),
    galeria: [img('1535632066927-ab7c9ab60908', 'Aretes Aurora')],
  },
  {
    _id: 'pz-promesa',
    nombre: 'Anillo Promesa',
    slug: 'anillo-promesa',
    destacada: true,
    disponible: true,
    precio: 'Precio a consultar',
    materiales: 'Oro blanco de 18k con diamante natural',
    descripcion:
      'El anillo de la colección Nupcial: una banda delgada que sostiene una piedra central con elegancia discreta.',
    coleccionNombre: 'Nupcial',
    coleccionSlug: 'nupcial',
    portada: img('1605100804763-247f67b3557e', 'Anillo Promesa'),
    galeria: [
      img('1605100804763-247f67b3557e', 'Anillo Promesa'),
      img('1515562141207-7a88fb7ce338', 'Anillo Promesa, detalle'),
    ],
  },
  {
    _id: 'pz-union',
    nombre: 'Argollas Unión',
    slug: 'argollas-union',
    destacada: false,
    disponible: true,
    precio: 'Precio a consultar',
    materiales: 'Oro amarillo de 14k',
    descripcion: 'Par de argollas de acabado satinado, cómodas para el uso diario.',
    coleccionNombre: 'Nupcial',
    coleccionSlug: 'nupcial',
    portada: img('1602173574767-37ac01994b2a', 'Argollas Unión'),
    galeria: [img('1602173574767-37ac01994b2a', 'Argollas Unión')],
  },
  {
    _id: 'pz-linea',
    nombre: 'Collar Línea',
    slug: 'collar-linea',
    destacada: true,
    disponible: true,
    precio: '$1,200 MXN',
    materiales: 'Plata .925',
    descripcion: 'Un collar mínimo, casi imperceptible. La definición de lujo silencioso.',
    coleccionNombre: 'Esencia',
    coleccionSlug: 'esencia',
    portada: img('1573408301185-9146fe634ad0', 'Collar Línea'),
    galeria: [img('1573408301185-9146fe634ad0', 'Collar Línea')],
  },
  {
    _id: 'pz-quietud',
    nombre: 'Anillo Quietud',
    slug: 'anillo-quietud',
    destacada: false,
    disponible: false,
    precio: '$980 MXN',
    materiales: 'Plata .925',
    descripcion: 'Banda lisa de perfil bajo. Sola o apilada con otras.',
    coleccionNombre: 'Esencia',
    coleccionSlug: 'esencia',
    portada: img('1599459183200-59c7687a0275', 'Anillo Quietud'),
    galeria: [img('1599459183200-59c7687a0275', 'Anillo Quietud')],
  },
  {
    _id: 'pz-destello',
    nombre: 'Anillo Destello',
    slug: 'anillo-destello',
    destacada: false,
    disponible: true,
    precio: 'Precio a consultar',
    materiales: 'Oro blanco de 18k con diamantes',
    descripcion: 'Una banda de diamantes que captura la luz desde cualquier ángulo.',
    coleccionNombre: 'Aura',
    coleccionSlug: 'aura',
    portada: img('1515562141207-7a88fb7ce338', 'Anillo Destello'),
    galeria: [img('1515562141207-7a88fb7ce338', 'Anillo Destello')],
  },
  {
    _id: 'pz-semilla',
    nombre: 'Aretes Semilla',
    slug: 'aretes-semilla',
    destacada: false,
    disponible: true,
    precio: '$1,650 MXN',
    materiales: 'Oro amarillo de 14k',
    descripcion: 'Formas orgánicas inspiradas en lo que crece. Ligeros y cálidos.',
    coleccionNombre: 'Raíz',
    coleccionSlug: 'raiz',
    portada: img('1599643478518-a784e5dc4c8f', 'Aretes Semilla'),
    galeria: [img('1599643478518-a784e5dc4c8f', 'Aretes Semilla')],
  },
  {
    _id: 'pz-sol',
    nombre: 'Argollas Sol',
    slug: 'argollas-sol',
    destacada: false,
    disponible: true,
    precio: '$2,100 MXN',
    materiales: 'Oro amarillo de 18k',
    descripcion: 'Argollas torcidas de tono cálido, el corazón de la colección Solsticio.',
    coleccionNombre: 'Solsticio',
    coleccionSlug: 'solsticio',
    portada: img('1617038220319-276d3cfab638', 'Argollas Sol'),
    galeria: [img('1617038220319-276d3cfab638', 'Argollas Sol')],
  },
]

export const demoAbout: AboutContent = {
  titulo: 'Nuestra historia',
  imagenPrincipal: img('1617038220319-276d3cfab638', 'Taller de joyería'),
  historia: [
    {
      _type: 'block',
      _key: 'h1',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's1',
          text: 'Farfalla Dreams nació de la idea de que una joya no es un objeto, sino un recuerdo que se puede tocar. Cada pieza se hace a mano en nuestro taller, una a una, con la paciencia que exige lo que aspira a durar.',
        },
      ],
    },
  ],
  secciones: [
    {
      titulo: 'Hecho a mano',
      texto: 'Cada pieza se elabora artesanalmente. No hay dos exactamente iguales.',
    },
    {
      titulo: 'Materiales nobles',
      texto: 'Trabajamos plata .925, oro y piedras naturales seleccionadas.',
    },
    {
      titulo: 'Para durar',
      texto: 'Diseñamos joyería pensada para acompañarte por años, no por temporadas.',
    },
  ],
  galeria: [
    img('1617038220319-276d3cfab638', 'Taller'),
    img('1515562141207-7a88fb7ce338', 'Proceso'),
  ],
}

// Helpers que imitan las consultas sobre los datos demo.
export const demoCollectionsList: CollectionListItem[] = demoCollections.map((c) => ({
  _id: c._id,
  nombre: c.nombre,
  slug: c.slug,
  descripcion: c.descripcion,
  portada: c.portada,
  destacada: c.destacada,
}))

export function demoCollectionBySlug(slug: string): Collection | null {
  const col = demoCollections.find((c) => c.slug === slug)
  if (!col) return null
  const piezas: PieceListItem[] = demoPieces
    .filter((p) => p.coleccionSlug === slug)
    .map((p) => ({
      _id: p._id,
      nombre: p.nombre,
      slug: p.slug,
      portada: p.portada,
      precio: p.precio,
      disponible: p.disponible,
    }))
  return { ...col, piezas }
}

export function demoPieceBySlug(slug: string) {
  return demoPieces.find((p) => p.slug === slug) ?? null
}
