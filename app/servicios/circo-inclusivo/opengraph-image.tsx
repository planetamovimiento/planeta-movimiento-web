import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Circo Inclusivo | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Circo Inclusivo', subtitulo: 'Psicomotricidad adaptada', foto: '/fotos/circo-inclusivo/4.webp', y: 0.5 })
}
