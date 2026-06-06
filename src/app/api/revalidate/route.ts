import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

import { revalidateSecret } from '@/sanity/env'

// Webhook de Sanity: revalida el contenido cuando la clienta publica cambios.
// Configuración del webhook en el README. El secreto debe coincidir con
// SANITY_REVALIDATE_SECRET.
export async function POST(req: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<{ _type: string }>(
      req,
      revalidateSecret,
    )

    if (!isValidSignature) {
      return new NextResponse('Firma inválida', { status: 401 })
    }

    if (!body?._type) {
      return new NextResponse('Falta el tipo de documento', { status: 400 })
    }

    // Revalida por tipo de documento.
    revalidateTag(body._type)

    return NextResponse.json({ revalidated: true, type: body._type, now: Date.now() })
  } catch (err) {
    console.error('Error en revalidación:', err)
    return new NextResponse('Error', { status: 500 })
  }
}
