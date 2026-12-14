import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Eventos y celebraciones | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Eventos y celebraciones', subtitulo: 'Animación y espectáculos', foto: '/fotos/eventos/1.webp', y: 0.4 })
}
