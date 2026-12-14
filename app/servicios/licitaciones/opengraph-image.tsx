import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Licitaciones y contratos públicos | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Licitaciones', subtitulo: 'Contratos públicos', foto: '/fotos/talleres/8.webp', y: 0.6 })
}
