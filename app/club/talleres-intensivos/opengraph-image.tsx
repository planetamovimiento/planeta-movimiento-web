import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Talleres Intensivos | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Talleres Intensivos', subtitulo: 'Club Deportivo Origen', foto: '/fotos/talleres-intensivos/1.webp', y: 0.5 })
}
