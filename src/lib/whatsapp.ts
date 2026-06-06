// Construye un enlace de WhatsApp con mensaje pre-llenado.
export function whatsappLink(numero?: string, mensaje?: string) {
  const clean = (numero ?? '').replace(/[^\d]/g, '')
  const base = `https://wa.me/${clean}`
  if (!mensaje) return base
  return `${base}?text=${encodeURIComponent(mensaje)}`
}

export function instagramLink(usuario?: string) {
  if (!usuario) return '#'
  const handle = usuario.replace(/^@/, '')
  return `https://instagram.com/${handle}`
}
