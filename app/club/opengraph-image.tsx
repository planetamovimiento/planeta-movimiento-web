import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Club Deportivo Origen | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({ titulo: 'Club Deportivo Origen', subtitulo: 'Acrobacia · Aéreos · Circo · Jiu-Jitsu', foto: '/fotos/telas-aereas/3.webp', y: 0.4 })
}
