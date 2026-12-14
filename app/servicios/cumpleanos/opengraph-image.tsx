import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Cumpleaños infantiles en Cuenca | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Cumpleaños', subtitulo: 'Fiestas infantiles en Cuenca', foto: '/fotos/cumpleanos/1.webp', y: 0.5 })
}
