import Link from 'next/link'
import { getServicios } from '@/lib/servicios/store'
import { createAdminClient } from '@/lib/supabase/admin'
import { AdminHeader, SetupNotice } from '@/components/admin/ui'
import ServiciosClient from './ServiciosClient'
import { requireSeccion } from '@/lib/admin/auth'

export const dynamic = 'force-dynamic'

export default async function ServiciosPage() {
  await requireSeccion('servicios')
  const servicios = await getServicios()

  // ¿Está la migración aplicada? (columna contenido en services)
  let migrado = true
  try {
    const db = createAdminClient()
    const { error } = await db.from('services').select('contenido').limit(1)
    if (error) migrado = false
  } catch { migrado = false }

  return (
    <>
      <AdminHeader titulo="Servicios" subtitulo="Edita cualquier servicio de la web — Club y Empresa" />
      <div className="p-6 lg:p-8 space-y-6">
        <Link href="/admin/horarios-reserva"
          className="flex items-center gap-3 bg-pm-navy text-white rounded-2xl px-5 py-4 hover:bg-pm-navy/90 transition-colors">
          <span className="text-2xl">🗓️</span>
          <div>
            <div className="font-black text-sm">Horarios de reserva</div>
            <div className="text-white/60 text-xs">Franjas horarias y plazas de los servicios reservables online</div>
          </div>
          <span className="ml-auto font-bold text-sm">Configurar →</span>
        </Link>
        <Link href="/admin/navidad"
          className="flex items-center gap-3 bg-red-800 text-white rounded-2xl px-5 py-4 hover:bg-red-900 transition-colors">
          <span className="text-2xl">🎅</span>
          <div>
            <div className="font-black text-sm">La Fábrica de Papá Noel</div>
            <div className="text-white/70 text-xs">Fechas y horarios de los pases, precios, fotos de las 3 paradas y reservas</div>
          </div>
          <span className="ml-auto font-bold text-sm">Gestionar →</span>
        </Link>
        {!migrado && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-amber-800">
            <div className="font-black mb-1">⚙️ Falta aplicar la migración del editor</div>
            <p className="text-amber-700 leading-relaxed">
              Ejecuta una vez <code className="bg-amber-100 px-1.5 py-0.5 rounded">supabase/migration_editor.sql</code> en
              el SQL Editor de Supabase para poder guardar la edición completa de servicios. Mientras tanto puedes
              ver las fichas pero el guardado fallará.
            </p>
          </div>
        )}
        <ServiciosClient servicios={servicios} />
      </div>
    </>
  )
}
