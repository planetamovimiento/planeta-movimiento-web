import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'PIEA | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'PIEA', subtitulo: 'Integración y Envejecimiento Activo', foto: '/fotos/circo-inclusivo/3.webp', y: 0.6 })
}
