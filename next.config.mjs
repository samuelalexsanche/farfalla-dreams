/** @type {import('next').NextConfig} */
const isExport = process.env.NEXT_OUTPUT === 'export'

const nextConfig = {
  reactStrictMode: true,

  // Solo activo en el build de GitHub Pages (NEXT_OUTPUT=export).
  // En desarrollo y en Vercel, el sitio usa el servidor normal.
  ...(isExport && {
    output: 'export',
    // basePath del repo en GitHub Pages: /farfalla-dreams
    basePath: '/farfalla-dreams',
    trailingSlash: true,
  }),

  images: {
    // GitHub Pages no tiene servidor de optimización de imágenes;
    // en modo export desactivamos el procesado automático.
    unoptimized: isExport,
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
}

export default nextConfig
