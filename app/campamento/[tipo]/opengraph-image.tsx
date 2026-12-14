import { ogCartel, ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { getCampamentosConfig } from '@/lib/campamentos/store'
import { campamentoDeSlug } from '@/lib/campamentos/editable'

export const alt = 'Campamento en Cuenca | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default async function Image({ params }: { params: Promise<{ tipo: string }> }) {
  const id = campamentoDeSlug((await params).tipo) ?? 'navidad'
  const cfg = await getCampamentosConfig()
  const c = {
    navidad: { titulo: 'Campamento de Navidad', subida: cfg.navidadImagen, foto: '/fotos/campamento-navidad/2.webp', y: 0.1 },
    semanasanta: { titulo: 'Campamento de Semana Santa', subida: cfg.ssantaImagen, foto: '/fotos/campamento-semana-santa/1.webp', y: 0.42 },
    verano: { titulo: 'Campamento de Verano', subida: cfg.veranoImagen, foto: '/fotos/campamento-verano/1.webp', y: 0.62 },
  }[id]
  const texto = { titulo: c.titulo, subtitulo: 'Escuela de Superhéroes · Cuenca' }
  // Cartel subido desde el panel: manda sobre la foto.
  return c.subida.startsWith('http') ? ogCartel(c.subida, texto) : ogImage({ ...texto, foto: c.foto, y: c.y })
}
