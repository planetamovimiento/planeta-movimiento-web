import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Todas las actividades | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Todas las actividades', subtitulo: 'Educación · Deporte · Ocio en Cuenca', foto: '/fotos/excursiones/2.webp', y: 0.55 })
}
