import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Planeta TDAH | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Planeta TDAH', subtitulo: 'Tu universo. Tu foco. Tu poder.', foto: '/tdah/planet.png', y: 0.4 })
}
