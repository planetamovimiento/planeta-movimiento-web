import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Planeta Shop | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Planeta Shop', subtitulo: 'Colchonetas profesionales y equipación', foto: '/fotos/shop/quitamiedos.webp', y: 0.4 })
}
