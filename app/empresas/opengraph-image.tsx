import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Actividades para empresas | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Actividades para empresas', subtitulo: 'Team building y eventos en Cuenca', foto: '/fotos/monitor-juvenil/2.webp', y: 0.4 })
}
