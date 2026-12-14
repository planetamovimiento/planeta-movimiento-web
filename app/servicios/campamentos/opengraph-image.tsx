import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Campamentos en Cuenca | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Campamentos', subtitulo: 'Verano · Navidad · Semana Santa', foto: '/fotos/campamentos/10.webp', y: 0.15 })
}
