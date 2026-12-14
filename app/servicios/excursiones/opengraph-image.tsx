import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Excursiones escolares en Cuenca | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Excursiones escolares', subtitulo: 'Naturaleza y aventura en Cuenca', foto: '/fotos/excursiones/1.webp', y: 0.6 })
}
