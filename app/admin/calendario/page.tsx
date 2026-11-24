import { requireSeccion, can } from '@/lib/admin/auth'
import { getEventosCalendario } from '@/lib/calendario/data'
import { monitoresDeEventos } from '@/lib/monitores/reglas'
import { getMonitores } from '@/lib/monitores/data'
import { AdminHeader } from '@/components/admin/ui'
import CalendarioClient from './CalendarioClient'

export const dynamic = 'force-dynamic'

export default async function CalendarioPage() {
  const admin = await requireSeccion('calendario')
  const [{ eventos, ok }, monitoresTodos] = await Promise.all([getEventosCalendario(), getMonitores()])
  // Monitores reales de cada evento: los editados a mano o, si no, los de las reglas.
  const asignaciones = await monitoresDeEventos(eventos)
  // Solo nombre e id: no hace falta mandar más datos del monitor al navegador.
  const monitores = monitoresTodos
    .filter(m => m.estado !== 'inactivo')
    .map(m => ({ id: m.id, nombre: `${m.nombre} ${m.apellidos}`.trim() || m.email }))

  const servicios = Array.from(new Set(eventos.map(e => e.servicio).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'es'))

  return (
    <>
      <AdminHeader
        titulo="Calendario y disponibilidad"
        subtitulo="Reservas, campamentos, eventos del centro y actividades de todo el año"
      />
      <div className="p-4 lg:p-6">
        <CalendarioClient
          eventos={eventos}
          servicios={servicios}
          monitores={monitores}
          asignaciones={asignaciones}
          puedeEditar={admin ? can.edit(admin.role) : false}
          gestionOk={ok}
        />
      </div>
    </>
  )
}
