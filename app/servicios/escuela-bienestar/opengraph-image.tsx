import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Escuela de Bienestar en Cuenca | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Escuela de Bienestar', subtitulo: 'Pilates · Yoga · Baile', foto: '/fotos/escuela-bienestar/6.webp', y: 0.5 })
}
