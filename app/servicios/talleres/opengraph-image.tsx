import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Talleres de Circo para eventos | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Talleres de Circo', subtitulo: 'Ayuntamientos · Empresas · AMPAs', foto: '/fotos/talleres/12.webp', y: 0.3 })
}
