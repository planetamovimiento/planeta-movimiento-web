import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Ocio y tiempo libre | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Ocio y tiempo libre', subtitulo: 'Cumpleaños · Campamentos · Eventos', foto: '/fotos/cumpleanos/6.webp', y: 0.5 })
}
