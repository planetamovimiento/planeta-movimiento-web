import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Curso Monitor de Actividades Juveniles | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Monitor de Actividades Juveniles', subtitulo: 'Curso oficial 2026', foto: '/fotos/monitor-juvenil/hero.webp', y: 0.7 })
}
