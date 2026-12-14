import { ogCartel, ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { getTallerBySlug } from '@/lib/talleres/store'

export const alt = 'Taller intensivo | Club Deportivo Origen'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const t = await getTallerBySlug((await params).slug)
  const texto = { titulo: t?.nombre ?? 'Talleres Intensivos', subtitulo: 'Club Deportivo Origen' }
  return t?.imagen ? ogCartel(t.imagen, texto) : ogImage({ ...texto, foto: '/fotos/talleres-intensivos/1.webp' })
}
