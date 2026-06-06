# Farfalla Dreams

Sitio web de catálogo de lujo para **Farfalla Dreams**, marca mexicana de joyería hecha a mano. Es un escaparate (no tienda en línea): muestra colecciones y piezas con fotografía de alta calidad y convierte el interés en contacto por WhatsApp e Instagram.

La dueña administra **todo el contenido** (fotos, colecciones, piezas, textos) desde un panel visual en `/studio`, sin tocar código. Para el manual no técnico, ver **[GUIA-CLIENTA.md](./GUIA-CLIENTA.md)**.

---

## Tecnologías

- **Next.js 14** (App Router, React Server Components) + **TypeScript** (strict)
- **Tailwind CSS** con tokens de marca en variables CSS
- **Sanity v3** (CMS headless) con el Studio embebido en `/studio`
- **next/image** + `@sanity/image-url` (imágenes optimizadas, lazy-load, hotspot)
- **Framer Motion** (animaciones suaves)
- Fuentes vía `next/font`: Cormorant Garamond (títulos) y Jost (cuerpo)

> **Nota importante:** El sitio funciona **aunque Sanity no esté conectado**. Mientras `NEXT_PUBLIC_SANITY_PROJECT_ID` esté vacío, usa datos de demostración locales (fotos de Unsplash) para que puedas verlo poblado. Al conectar Sanity, el contenido real reemplaza automáticamente al de demo.

---

## 1. Correr el proyecto localmente

Requisitos: **Node.js 18.17+** (recomendado 20).

```bash
# 1. Instala dependencias
npm install

# 2. Crea tu archivo de variables de entorno
cp .env.example .env.local

# 3. Arranca el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). El panel de administración está en [http://localhost:3000/studio](http://localhost:3000/studio).

Scripts disponibles:

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila para producción |
| `npm run start` | Sirve la versión compilada |
| `npm run lint` | Revisa el código (ESLint) |
| `npm run format` | Formatea el código (Prettier) |
| `npm run seed` | Carga datos de ejemplo en Sanity (ver abajo) |

---

## 2. Configurar Sanity (el CMS)

### Paso 1 — Crear el proyecto en Sanity

1. Entra a [sanity.io/manage](https://www.sanity.io/manage) y crea una cuenta (gratis).
2. Crea un nuevo proyecto. Anota el **Project ID**.
3. El dataset por defecto se llama `production`. Déjalo así.

### Paso 2 — Rellenar `.env.local`

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=tu_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-10-01
NEXT_PUBLIC_SITE_URL=https://farfalladreams.mx
```

### Paso 3 — Autorizar el dominio (CORS)

Para que el Studio pueda leer/escribir contenido desde tu sitio:

1. En [sanity.io/manage](https://www.sanity.io/manage) → tu proyecto → **API** → **CORS origins**.
2. Agrega `http://localhost:3000` (desarrollo) y tu dominio de producción (ej. `https://farfalladreams.mx`), ambos con **"Allow credentials"** activado.

La primera vez que abras `/studio`, Sanity te mostrará exactamente qué URL agregar; puedes copiarla desde ahí.

### Paso 4 (opcional) — Cargar datos de ejemplo

Para arrancar Sanity ya poblado con las colecciones y piezas de demostración:

1. En [sanity.io/manage](https://www.sanity.io/manage) → **API** → **Tokens** → crea un token con permisos de **Editor**.
2. Agrégalo a `.env.local` como `SANITY_API_WRITE_TOKEN=...` (este token es secreto, **no lo subas a git**).
3. Ejecuta:
   ```bash
   npm run seed
   ```

Esto sube las imágenes y crea las colecciones/piezas en tu proyecto Sanity.

---

## 3. Desplegar en Vercel (paso a paso)

1. Sube el proyecto a un repositorio de GitHub.
2. Entra a [vercel.com](https://vercel.com), **New Project** e importa el repositorio.
   - Si el proyecto está dentro de la subcarpeta `farfalla-dreams/`, configura **Root Directory = `farfalla-dreams`** en la pantalla de importación.
3. En **Environment Variables**, agrega:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
   - `NEXT_PUBLIC_SANITY_API_VERSION` = `2024-10-01`
   - `NEXT_PUBLIC_SITE_URL` = tu dominio (ej. `https://farfalladreams.mx`)
   - `SANITY_REVALIDATE_SECRET` = una palabra secreta inventada por ti (ver sección 4)
4. **Deploy.** Vercel detecta Next.js automáticamente.
5. Una vez con dominio, vuelve a Sanity → **CORS origins** y agrega ese dominio.

El Studio quedará disponible en `https://tu-dominio.com/studio`.

---

## 4. Cómo aparecen los cambios de la clienta sin redesplegar (ISR + webhook)

El sitio usa **regeneración incremental (ISR)**:

- Cada página se sirve cacheada (rápida) y se revalida automáticamente cada 60 segundos.
- Además, hay **revalidación bajo demanda**: cuando la clienta publica un cambio en el Studio, Sanity avisa al sitio por un webhook y la página se actualiza casi al instante, **sin redesplegar**.

### Configurar el webhook (una sola vez)

1. Inventa un secreto y ponlo en Vercel como `SANITY_REVALIDATE_SECRET` (ej. `farfalla-2026-xyz`).
2. En [sanity.io/manage](https://www.sanity.io/manage) → tu proyecto → **API** → **Webhooks** → **Create webhook**:
   - **URL:** `https://tu-dominio.com/api/revalidate`
   - **Dataset:** `production`
   - **Trigger on:** Create, Update, Delete
   - **HTTP method:** `POST`
   - **API version:** `v2021-03-25` o más reciente
   - **Secret:** el mismo valor de `SANITY_REVALIDATE_SECRET`
3. Guarda. Listo: a partir de ahora, al publicar en el Studio el sitio se actualiza solo.

> Si no configuras el webhook, los cambios igual aparecen, pero pueden tardar hasta ~60 segundos (el tiempo de revalidación por defecto).

---

## 5. Variables de entorno

Todas están documentadas en [`.env.example`](./.env.example):

| Variable | Pública | Para qué sirve |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sí | ID del proyecto Sanity |
| `NEXT_PUBLIC_SANITY_DATASET` | Sí | Dataset (normalmente `production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sí | Versión de la API de Sanity |
| `NEXT_PUBLIC_SITE_URL` | Sí | URL pública (sitemap, SEO) |
| `SANITY_REVALIDATE_SECRET` | No | Secreto del webhook de revalidación |
| `SANITY_API_WRITE_TOKEN` | No | Token de escritura, solo para `npm run seed` |

---

## 6. Estructura del proyecto

```
src/
├── app/
│   ├── (site)/            Páginas públicas (home, colecciones, piezas, nosotros, contacto)
│   ├── studio/            Sanity Studio embebido (/studio)
│   ├── api/revalidate/    Webhook de revalidación (ISR)
│   ├── sitemap.ts         sitemap.xml dinámico
│   └── robots.ts          robots.txt
├── components/            Navbar, Footer, tarjetas, galería con lightbox, secciones
├── sanity/
│   ├── schemas/           Esquemas en español (colección, pieza, nosotros, etc.)
│   ├── lib/               Cliente, consultas, datos de respaldo y acceso de datos
│   └── structure.ts       Organización del panel del Studio
└── lib/                   Fuentes, SEO, JSON-LD, helpers de WhatsApp
scripts/seed.ts            Carga de datos de ejemplo
```

---

## 7. SEO, accesibilidad y rendimiento

- Metadata dinámica por página (título, descripción, Open Graph) vía la API de Metadata de Next.
- `sitemap.xml`, `robots.txt` y datos estructurados (JSON-LD de la organización).
- Texto alternativo (`alt`) en imágenes, tomado de un campo en Sanity.
- Imágenes optimizadas con `next/image` (formatos modernos, lazy-load, tamaños responsivos).
- Fuentes con `next/font` (sin parpadeo, sin peticiones externas bloqueantes).
- Respeta `prefers-reduced-motion` para quien prefiere menos animaciones.
