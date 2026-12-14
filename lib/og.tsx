import { ImageResponse } from 'next/og'
import { SITE_URL } from './seo'

// ─────────────────────────────────────────────────────────────────────────────
// Imagen que se muestra al compartir un enlace (WhatsApp, Facebook, X…), siempre
// a 1200×630. La usan los opengraph-image.tsx de cada página, de tres formas:
//   · ogCartel(src)        → parte de arriba del cartel, sin nada encima.
//   · ogImage({ foto })    → foto del servicio con su nombre.
//   · ogImage({ titulo })  → tarjeta de texto (si no hay foto o no se pudo leer).
// ─────────────────────────────────────────────────────────────────────────────

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = 'image/jpeg'

// Se carga al dibujar y no arriba: Next importa este módulo también para los
// metadatos de cada página, y un fallo de sharp no debe poder tumbarlas.
const getSharp = async () => (await import('sharp')).default

// En local, las fotos de /public se leen del propio servidor de desarrollo.
const BASE = process.env.NODE_ENV === 'development' ? `http://localhost:${process.env.PORT || 3000}` : SITE_URL

/** Descarga una foto y la recorta a 1200×630. `y`: altura del recorte (0 = arriba, 1 = abajo). null si falla. */
async function recorte(src: string, y: number): Promise<Buffer | null> {
  try {
    const res = await fetch(new URL(src, BASE), { signal: AbortSignal.timeout(8000) })
    if (!res.ok) return null
    const { width, height } = OG_SIZE
    const sharp = await getSharp()
    const { data, info } = await sharp(Buffer.from(await res.arrayBuffer()))
      .rotate().resize(width, height, { fit: 'outside' }).toBuffer({ resolveWithObject: true })
    return await sharp(data).extract({
      left: Math.round((info.width - width) / 2), top: Math.round((info.height - height) * y), width, height,
    }).jpeg({ quality: 82 }).toBuffer()
  } catch (e) {
    console.error('og: no se pudo preparar la imagen', src, e)
    return null
  }
}

// JPEG y no PNG: WhatsApp descarta las imágenes de más de unos 600 KB.
const jpeg = (b: Buffer) => new Response(new Uint8Array(b), {
  headers: { 'Content-Type': OG_CONTENT_TYPE, 'Cache-Control': 'public, max-age=3600, s-maxage=86400' },
})

/** Cartel ya diseñado: se enseña la parte de arriba, que es donde va el título. */
export async function ogCartel(src: string, reserva: { titulo: string; subtitulo?: string }): Promise<Response> {
  const b = await recorte(src, 0)
  return b ? jpeg(b) : ogImage(reserva)
}

// Título más largo → letra más pequeña para que quepa sin recortarse.
function tamTitulo(t: string): number {
  const n = t.length
  if (n <= 13) return 96
  if (n <= 20) return 80
  if (n <= 30) return 64
  return 52
}

export async function ogImage({ titulo, subtitulo, kicker = 'PLANETA MOVIMIENTO · CUENCA', foto, y = 0.5 }: {
  titulo: string
  subtitulo?: string
  kicker?: string
  foto?: string
  y?: number
}): Promise<Response> {
  const fondo = foto ? await recorte(foto, y) : null
  const card = new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: 'linear-gradient(135deg, #0F1A3D 0%, #1c2c63 55%, #3a1733 100%)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {fondo && <img alt="" src={`data:image/jpeg;base64,${fondo.toString('base64')}`} width={1200} height={630} style={{ position: 'absolute', top: 0, left: 0 }} />}
        <div
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            display: 'flex', flexDirection: 'column',
            justifyContent: fondo ? 'flex-end' : 'center',
            padding: fondo ? '0 56px 40px' : '92px',
            background: fondo ? 'linear-gradient(180deg, rgba(15,26,61,0) 45%, rgba(15,26,61,0.92) 100%)' : 'transparent',
          }}
        >
          {!fondo && <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 32, letterSpacing: 8 }}>{kicker}</div>}
          <div style={{ width: 96, height: 9, background: '#e11d2a', borderRadius: 5, marginTop: 20, marginBottom: fondo ? 14 : 26 }} />
          <div style={{ color: '#ffffff', fontSize: tamTitulo(titulo), lineHeight: 1.05 }}>{titulo}</div>
          {subtitulo && (
            <div style={{ color: 'rgba(255,255,255,0.9)', fontSize: fondo ? 36 : 42, marginTop: fondo ? 12 : 26 }}>{subtitulo}</div>
          )}
        </div>
      </div>
    ),
    { ...OG_SIZE },
  )
  const png = Buffer.from(await card.arrayBuffer())
  try {
    const sharp = await getSharp()
    return jpeg(await sharp(png).jpeg({ quality: 82 }).toBuffer())
  } catch {
    return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
  }
}
