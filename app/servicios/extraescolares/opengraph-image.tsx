import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Actividades extraescolares | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Extraescolares', subtitulo: 'Multideporte para colegios', foto: '/fotos/extraescolares/1.webp', y: 0.5 })
}
