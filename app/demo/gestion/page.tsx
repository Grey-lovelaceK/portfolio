import type { Metadata } from 'next'
import { datosGestion, MONEDA, type EstadoPedido } from '@/lib/demo-datos'
import { PanelShell, Lectura, Metrica, Seccion, OtroPanel } from '@/components/panel'

export const metadata: Metadata = {
  title: 'Panel de operación (demostración) — Cristian Florez Revilla',
  description:
    'Panel de operación de pedidos con datos inventados: cola por estado, picking, alertas y despacho. Escrito para el portafolio; no es el sistema de nadie.',
  robots: { index: false, follow: true },
}

/**
 * La tinta de cada estado.
 *
 * Las mismas cuatro de todo el sistema, y por la misma razón: verde lo que
 * salió bien, ámbar lo que está esperando a propósito, azul una medición,
 * rojo lo que exige que alguien mire. Un pedido detenido no es "otro color":
 * es la única fila de la pantalla que pide una decisión.
 */
const TINTA: Record<EstadoPedido, string> = {
  'por preparar': 'text-bone-200',
  'en picking': 'text-azul-claro',
  listo: 'text-verde-claro',
  despachado: 'text-bone-400',
  detenido: 'text-rojo-claro',
}

export default function Gestion() {
  const d = datosGestion()
  const activos = d.pedidos.filter((p) => p.estado !== 'despachado')

  return (
    <PanelShell
      titulo="Operación del mesón"
      bajada="La pantalla que mira quien prepara los pedidos: qué entró, qué lleva esperando, qué se trabó y qué está listo para salir. Ordenada por tiempo en cola y no por número, porque lo que importa no es cuál llegó primero sino cuál lleva más rato esperando."
    >
      <Lectura pie="cola del día · la mediana dice si el mesón va al día o acumulando">
        <Metrica valor={String(d.porPreparar)} rotulo="por preparar" />
        <Metrica valor={String(d.enPicking)} rotulo="en picking" tinta="text-azul-claro" />
        <Metrica valor={String(d.listos)} rotulo="listos para salir" tinta="text-verde-claro" />
        <Metrica
          valor={`${d.medianaMinutos} min`}
          rotulo="mediana en cola"
          nota={d.medianaMinutos > 120 ? 'por encima del objetivo (2 h)' : 'dentro del objetivo'}
          tinta={d.medianaMinutos > 120 ? 'text-ambar-claro' : 'text-verde-claro'}
        />
      </Lectura>

      {/* ---------------------------------------------------------- alertas
          Arriba de la cola y no al costado: una alerta que hay que buscar no
          es una alerta. Si no hay ninguna, el bloque desaparece en vez de
          mostrar un "todo en orden" que nadie lee. */}
      {d.conAlerta > 0 ? (
        <Seccion titulo="Lo que pide una decisión" nota={`${d.conAlerta} de ${d.pedidos.length}`}>
          <ul className="space-y-3">
            {d.pedidos
              .filter((p) => p.alerta)
              .map((p) => (
                <li
                  key={p.numero}
                  className={`border-l pl-4 ${
                    p.estado === 'detenido' ? 'border-rojo-claro' : 'border-ambar-claro'
                  }`}
                >
                  <p className="text-sm text-bone-100">
                    <span className="cifra font-mono">#{p.numero}</span>
                    <span className="mx-2 text-bone-400">·</span>
                    {p.cliente}, {p.comuna}
                    <span className="mx-2 text-bone-400">·</span>
                    <span
                      className={p.estado === 'detenido' ? 'text-rojo-claro' : 'text-ambar-claro'}
                    >
                      {p.alerta}
                    </span>
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-bone-400">
                    {plural(p.lineas, 'línea')} · {plural(p.unidades, 'unidad', 'unidades')} ·{' '}
                    {MONEDA(p.total)} · {formatearEspera(p.minutos)} en cola
                  </p>
                </li>
              ))}
          </ul>
        </Seccion>
      ) : null}

      {/* ------------------------------------------------------------ cola */}
      {/* La cola muestra lo ACTIVO. Un pedido despachado ya salió: su tiempo
          en cola dejó de correr, y dejarlo acá lo pone arriba de todo —es el
          más viejo— empujando hacia abajo justamente lo que falta hacer. Se
          cuenta, no se lista. */}
      <Seccion
        titulo="Cola de pedidos"
        nota={`${activos.length} activos · ordenada por tiempo de espera`}
      >
        <div className="overflow-x-auto border-y border-ink-700">
          <table className="w-full min-w-[48rem] text-left text-sm">
            <thead>
              <tr className="font-mono text-[11px] uppercase tracking-wide text-bone-400">
                <th className="px-3 py-3 font-normal">pedido</th>
                <th className="px-3 py-3 font-normal">cliente</th>
                <th className="px-3 py-3 font-normal">entrega</th>
                <th className="px-3 py-3 text-right font-normal">líneas</th>
                <th className="px-3 py-3 text-right font-normal">total</th>
                <th className="px-3 py-3 text-right font-normal">espera</th>
                <th className="px-3 py-3 font-normal">estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-800">
              {activos.map((p) => (
                <tr key={p.numero} className="transition-colors hover:bg-ink-850">
                  <td className="cifra px-3 py-3 font-mono text-bone-100">#{p.numero}</td>
                  <td className="px-3 py-3">
                    {p.cliente}
                    <span className="block text-[12px] text-bone-400">{p.comuna}</span>
                  </td>
                  <td className="px-3 py-3 text-bone-300">
                    {p.despacho === 'retiro' ? 'retiro en tienda' : 'domicilio'}
                  </td>
                  <td className="cifra px-3 py-3 text-right font-mono">{p.lineas}</td>
                  <td className="cifra px-3 py-3 text-right font-mono">{MONEDA(p.total)}</td>
                  <td
                    className={`cifra px-3 py-3 text-right font-mono ${
                      p.minutos > 240 && p.estado !== 'listo'
                        ? 'text-ambar-claro'
                        : 'text-bone-300'
                    }`}
                  >
                    {formatearEspera(p.minutos)}
                  </td>
                  <td className={`px-3 py-3 ${TINTA[p.estado]}`}>
                    <span className="inline-flex items-center gap-1.5">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
                      {p.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Seccion>

      <Seccion titulo="Por qué está armada así">
        <ul className="max-w-[72ch] space-y-4 text-pretty leading-relaxed text-bone-300">
          <li>
            <span className="text-bone-50">Ordena por espera, no por número.</span> El mesón no
            atiende en orden de llegada: atiende lo que lleva más rato trabado. Con el orden por
            número, un pedido detenido a las nueve de la mañana se hunde bajo los que entraron
            después y nadie lo vuelve a ver.
          </li>
          <li>
            <span className="text-bone-50">El estado se escribe con su tinta, sin caja.</span> Una
            píldora de color por fila convierte la tabla en un tablero de botones y ya no se lee
            ninguna. El punto y la palabra alcanzan.
          </li>
          <li>
            <span className="text-bone-50">Las alertas van arriba y traen la acción.</span> No
            dicen «revisar»: dicen qué pasó y qué falta. Un pedido detenido sin stock no necesita
            un badge, necesita que alguien decida si se parte o se espera.
          </li>
          <li>
            <span className="text-bone-50">La mediana, no el promedio.</span> Un solo pedido
            trabado tres días mueve el promedio lo suficiente para que una cola sana parezca
            enferma. La mediana dice si el mesón va al día.
          </li>
        </ul>
      </Seccion>

      <OtroPanel href="/demo/analitica" nombre="Ver el panel de analítica" />
    </PanelShell>
  )
}

/** «1 líneas» delata una plantilla; en una pantalla de trabajo, también. */
function plural(n: number, singular: string, plural?: string) {
  return `${n} ${n === 1 ? singular : (plural ?? singular + 's')}`
}

function formatearEspera(minutos: number) {
  if (minutos < 60) return `${minutos} min`
  const h = Math.floor(minutos / 60)
  const m = minutos % 60
  return m === 0 ? `${h} h` : `${h} h ${m} min`
}
