import { ogCartel, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { getAjustesNavidad } from '@/lib/navidad/store'

export const alt = 'La Fábrica de Papá Noel | Planeta Movimiento'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const dynamic = 'force-dynamic'   // el cartel se cambia desde el panel

export default async function Image() {
  return ogCartel((await getAjustesNavidad()).imagenHero, { titulo: 'La Fábrica de Papá Noel', subtitulo: 'Diciembre en Cuenca' })
}
