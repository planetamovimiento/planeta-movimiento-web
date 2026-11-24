import Link from 'next/link'
import { redirect } from 'next/navigation'
import { requireSeccion } from '@/lib/admin/auth'
import { getMonitores } from '@/lib/monitores/data'
import { cumplesConMonitores } from '@/lib/monitores/reglas'
import ImprimirBoton from '@/app/admin/circo-inclusivo/participantes/[id]/informe/ImprimirBoton'

export const dynamic = 'force-dynamic'

// Hoja A4 con los cumpleaños de un mes y sus monitores (para mandar a los
// monitores o a la tesorera para las nóminas). Se guarda como PDF desde el navegador.

const pad = (n: number) => String(n).padStart(2, '0')
const minutos = (h: string) => { const [a, b] = h.split(':').map(Number); return a * 60 + b }
const fmtH = (min: number) => (min ? `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ''}` : '—')

export default async function ImprimirCumplesPage({ searchParams }: { searchParams: Promise<{ mes?: string }> }) {
  const admin = await requireSeccion('monitores')
  if (admin.role === 'monitor') redirect('/admin/monitores')
  const sp = await searchParams
  const hoy = new Date()
  const [y, m] = /^\d{4}-\d{2}$/.test(sp.mes ?? '') ? sp.mes!.split('-').map(Number) : [hoy.getFullYear(), hoy.getMonth() + 1]
  const ultimo = new Date(y, m, 0).getDate()
  const desde = `${y}-${pad(m)}-01`, hasta = `${y}-${pad(m)}-${pad(ultimo)}`
  const mesDe = (d: number) => { const x = new Date(y, m - 1 + d, 1); return `${x.getFullYear()}-${pad(x.getMonth() + 1)}` }

  const [cumples, monitores] = await Promise.all([cumplesConMonitores(desde, hasta), getMonitores()])
  const nombre = new Map(monitores.map(x => [x.id, `${x.nombre} ${x.apellidos}`.trim() || x.email]))
  const nom = (id: string) => nombre.get(id) ?? '—'
  const titulo = new Date(y, m - 1, 1).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })

  // Resumen por monitor: nº de cumpleaños y horas (si la reserva trae hora de inicio y fin).
  const resumen = new Map<string, { n: number; min: number }>()
  for (const c of cumples) for (const id of c.monitores) {
    const r = resumen.get(id) ?? { n: 0, min: 0 }
    r.n++
    if (c.ini && c.fin) r.min += Math.max(0, minutos(c.fin) - minutos(c.ini))
    resumen.set(id, r)
  }
  const filasResumen = [...resumen].sort((a, b) => b[1].n - a[1].n || nom(a[0]).localeCompare(nom(b[0]), 'es'))

  return (
    <div className="bg-gray-100 min-h-screen py-6">
      <div className="pm-no-print max-w-3xl mx-auto px-4 mb-4 flex items-center justify-between gap-3 flex-wrap">
        <Link href="/admin/monitores" className="text-sm text-gray-500 hover:text-pm-red">← Volver a Monitores</Link>
        <div className="flex items-center gap-2">
          <Link href={`?mes=${mesDe(-1)}`} className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 bg-white text-pm-navy hover:border-pm-red">‹</Link>
          <span className="font-black text-pm-navy capitalize w-36 text-center">{titulo}</span>
          <Link href={`?mes=${mesDe(1)}`} className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 bg-white text-pm-navy hover:border-pm-red">›</Link>
        </div>
        <ImprimirBoton />
      </div>

      <div className="pm-print-root max-w-3xl mx-auto bg-white shadow-sm rounded-lg p-8 text-pm-navy">
        <div className="flex items-center gap-4 border-b-2 border-pm-red pb-4 mb-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Planeta Movimiento" className="h-14 w-auto" />
          <div className="flex-1">
            <div className="font-black text-lg leading-tight">Cumpleaños y monitores</div>
            <div className="text-xs text-gray-500">Planeta Movimiento</div>
          </div>
          <div className="text-right">
            <div className="font-black capitalize">{titulo}</div>
            <div className="text-xs text-gray-500">{cumples.length} cumpleaños</div>
          </div>
        </div>

        {cumples.length ? (
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-pm-navy text-white text-xs uppercase tracking-wider">
                <th className="text-left px-2 py-2 w-32">Fecha</th>
                <th className="text-left px-2 py-2 w-24">Hora</th>
                <th className="text-left px-2 py-2">Cumpleaños</th>
                <th className="text-left px-2 py-2">Monitores</th>
              </tr>
            </thead>
            <tbody>
              {cumples.map(c => {
                const d = new Date(c.evento.fecha + 'T12:00:00')
                const finde = d.getDay() === 0 || d.getDay() === 5 || d.getDay() === 6
                return (
                  <tr key={c.evento.id} className={`border-b border-gray-200 align-top ${finde ? 'bg-pm-red-light/30' : ''}`}>
                    <td className="px-2 py-2 font-bold capitalize whitespace-nowrap">{d.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })}</td>
                    <td className="px-2 py-2 whitespace-nowrap">{c.ini || '—'}{c.fin ? `–${c.fin}` : ''}</td>
                    <td className="px-2 py-2">{c.evento.detalle || c.evento.titulo}</td>
                    <td className="px-2 py-2 font-semibold">
                      {c.monitores.length ? c.monitores.map(nom).join(' · ') : <span className="text-red-600">Sin monitor</span>}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        ) : <p className="text-gray-400 italic py-6 text-center">No hay cumpleaños confirmados este mes.</p>}

        {filasResumen.length > 0 && (
          <div className="mt-8" style={{ breakInside: 'avoid' }}>
            <h3 className="font-black mb-2">Resumen por monitor</h3>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-pm-navy text-xs uppercase tracking-wider text-gray-500">
                  <th className="text-left px-2 py-1.5">Monitor</th>
                  <th className="text-right px-2 py-1.5">Cumpleaños</th>
                  <th className="text-right px-2 py-1.5">Horas</th>
                </tr>
              </thead>
              <tbody>
                {filasResumen.map(([id, r]) => (
                  <tr key={id} className="border-b border-gray-200">
                    <td className="px-2 py-1.5 font-semibold">{nom(id)}</td>
                    <td className="px-2 py-1.5 text-right font-black">{r.n}</td>
                    <td className="px-2 py-1.5 text-right">{fmtH(r.min)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-6 pt-3 border-t border-gray-200 text-[10px] text-gray-400 flex justify-between">
          <span>Solo reservas de cumpleaños confirmadas. Fondo rosado = viernes, sábado o domingo.</span>
          <span>Generado el {hoy.toLocaleDateString('es-ES')}</span>
        </div>
      </div>
    </div>
  )
}
