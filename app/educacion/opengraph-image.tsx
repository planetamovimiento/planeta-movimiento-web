import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Educación en movimiento | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Educación en movimiento', subtitulo: 'Colegios · Institutos · AMPAs', foto: '/fotos/talleres/2.webp', y: 0.5 })
}
