import type { Metadata } from 'next'
import { datosGestion, MONEDA, type EstadoPedido } from '@/lib/demo-datos'
import { ShellMeson, Hoja, Contador } from '@/components/shell-meson'

export const metadata: Metadata = {
  title: 'Intranet de operación (demostración) — Cristian Florez Revilla',
  description:
    'Reproducción de la intranet del mesón que escribí y mantengo, con un negocio y datos inventados: cola de pedidos por estado, picking, alertas y despacho.',
  robots: { index: false, follow: true },
}

/**
 * El color de cada estado.
 *
 * Verde es lo que ya está, azul lo que alguien está haciendo ahora mismo,
 * ámbar lo que espera y rojo lo que se trabó. Un pedido detenido no es «otro
 * color»: es la única fila de la pantalla que pide una decisión, y esa es
 * toda la razón de que haya colores.
 */
const TINTA: Record<EstadoPedido, string> = {
  'por preparar': 'var(--tinta-media)',
  'en picking': 'var(--acento-texto)',
  listo: 'var(--ok-vivo)',
  despachado: 'var(--tinta-fantasma)',
  detenido: 'var(--peligro-vivo)',
}

export default function Gestion() {
  const d = datosGestion()
  const activos = d.pedidos.filter((p) => p.estado !== 'despachado')

  return (
    <ShellMeson
      titulo="Pedidos del día"
      bajada="Qué entró, qué lleva esperando, qué se trabó y qué está listo para salir. Ordenado por tiempo en cola y no por número: lo que importa no es cuál llegó primero, sino cuál lleva más rato esperando."
    >
      {/* ------------------------------------------------------ contadores */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Contador rotulo="Por preparar" valor={String(d.porPreparar)} />
        <Contador rotulo="En picking" valor={String(d.enPicking)} tinta="var(--acento-texto)" />
        <Contador rotulo="Listos para salir" valor={String(d.listos)} tinta="var(--ok-vivo)" />
        <Contador
          rotulo="Mediana en cola"
          valor={`${d.medianaMinutos} min`}
          nota={d.medianaMinutos > 120 ? 'por encima del objetivo (2 h)' : 'dentro del objetivo'}
          tinta={d.medianaMinutos > 120 ? 'var(--atencion-vivo)' : 'var(--ok-vivo)'}
        />
      </div>

      {/* --------------------------------------------------------- alertas
          Arriba de la cola, no al costado: una alerta que hay que buscar no es
          una alerta. Si no hay ninguna, el bloque desaparece en vez de mostrar
          un «todo en orden» que nadie lee. */}
      {d.conAlerta > 0 ? (
        <Hoja className="mt-3" titulo="Pide una decisión" nota={`${d.conAlerta} de ${d.pedidos.length}`}>
          <ul className="space-y-2.5">
            {d.pedidos
              .filter((p) => p.alerta)
              .map((p) => {
                const grave = p.estado === 'detenido'
                return (
                  <li
                    key={p.numero}
                    // El sistema real marca los avisos con fondo suave de
                    // estado, no con una barra de color al costado. Y tiene
                    // razón: a cuatro avisos seguidos las barras forman una
                    // columna de rayas que compite con la tabla de abajo.
                    className="rounded-lg px-3 py-2.5"
                    style={{
                      background: grave ? 'var(--peligro-suave)' : 'var(--atencion-suave)',
                      border: `1px solid ${grave ? 'var(--peligro-suave)' : 'var(--atencion-suave)'}`,
                    }}
                  >
                    <p className="text-[13px]" style={{ color: 'var(--tinta-clara)' }}>
                      <span className="cifra-ops font-semibold">#{p.numero}</span>
                      <span style={{ color: 'var(--tinta-fantasma)' }}> · </span>
                      {p.cliente}, {p.comuna}
                      <span style={{ color: 'var(--tinta-fantasma)' }}> · </span>
                      <span style={{ color: grave ? 'var(--peligro-vivo)' : 'var(--atencion-vivo)' }}>
                        {p.alerta}
                      </span>
                    </p>
                    <p className="mt-1 text-[11px]" style={{ color: 'var(--tinta-fantasma)' }}>
                      {plural(p.lineas, 'línea')} · {plural(p.unidades, 'unidad', 'unidades')} ·{' '}
                      {MONEDA(p.total)} · {formatearEspera(p.minutos)} en cola
                    </p>
                  </li>
                )
              })}
          </ul>
        </Hoja>
      ) : null}

      {/* ------------------------------------------------------------ cola
          Solo lo ACTIVO. Un pedido despachado ya salió: su tiempo en cola dejó
          de correr, y dejarlo acá lo pone arriba de todo —es el más viejo—
          empujando hacia abajo justamente lo que falta hacer. */}
      <Hoja className="mt-3" titulo="Cola" nota={`${activos.length} activos · por tiempo de espera`}>
        <div className="-mx-1 overflow-x-auto">
          <table className="w-full min-w-[46rem] text-left text-[13px]">
            <thead>
              <tr>
                {['Pedido', 'Cliente', 'Entrega', 'Líneas', 'Total', 'Espera', 'Estado'].map((c, i) => (
                  <th
                    key={c}
                    className={`rotulo-ops px-2 pb-2.5 ${i >= 3 && i <= 5 ? 'text-right' : ''}`}
                    style={{ borderBottom: '1px solid var(--regla)' }}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {activos.map((p) => (
                <tr key={p.numero} style={{ borderBottom: '1px solid var(--regla-suave)' }}>
                  <td className="cifra-ops px-2 py-2.5 font-medium" style={{ color: 'var(--tinta)' }}>
                    #{p.numero}
                  </td>
                  <td className="px-2 py-2.5" style={{ color: 'var(--tinta-clara)' }}>
                    {p.cliente}
                    <span className="block text-[11px]" style={{ color: 'var(--tinta-fantasma)' }}>
                      {p.comuna}
                    </span>
                  </td>
                  <td className="px-2 py-2.5" style={{ color: 'var(--tinta-media)' }}>
                    {p.despacho === 'retiro' ? 'retiro en tienda' : 'domicilio'}
                  </td>
                  <td className="cifra-ops px-2 py-2.5 text-right" style={{ color: 'var(--tinta-clara)' }}>
                    {p.lineas}
                  </td>
                  <td className="cifra-ops px-2 py-2.5 text-right" style={{ color: 'var(--tinta-clara)' }}>
                    {MONEDA(p.total)}
                  </td>
                  <td
                    className="cifra-ops px-2 py-2.5 text-right"
                    style={{
                      color:
                        p.minutos > 240 && p.estado !== 'listo'
                          ? 'var(--atencion-vivo)'
                          : 'var(--tinta-media)',
                    }}
                  >
                    {formatearEspera(p.minutos)}
                  </td>
                  <td className="px-2 py-2.5">
                    <span className="inline-flex items-center gap-1.5" style={{ color: TINTA[p.estado] }}>
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
                      {p.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Hoja>

      <Hoja className="mt-3" titulo="Por qué está armada así">
        <ul className="grid gap-4 text-[13px] leading-relaxed sm:grid-cols-2" style={{ color: 'var(--tinta-media)' }}>
          <li>
            <span style={{ color: 'var(--tinta)' }}>Ordena por espera, no por número.</span> El
            mesón no atiende en orden de llegada: atiende lo que lleva más rato trabado. Por
            número, un pedido detenido a las nueve se hunde bajo los que entraron después y nadie
            lo vuelve a ver.
          </li>
          <li>
            <span style={{ color: 'var(--tinta)' }}>El estado se escribe con su color, sin caja.</span>{' '}
            Una píldora por fila convierte la tabla en un tablero de botones y ya no se lee
            ninguna. El punto y la palabra alcanzan.
          </li>
          <li>
            <span style={{ color: 'var(--tinta)' }}>Las alertas traen la acción.</span> No dicen
            «revisar»: dicen qué pasó y qué falta. Un pedido detenido sin stock no necesita un
            distintivo, necesita que alguien decida si se parte o se espera.
          </li>
          <li>
            <span style={{ color: 'var(--tinta)' }}>La mediana, no el promedio.</span> Un solo
            pedido trabado tres días mueve el promedio lo suficiente para que una cola sana
            parezca enferma.
          </li>
          <li>
            <span style={{ color: 'var(--tinta)' }}>El menú se agrupa por lo que vas a hacer.</span>{' '}
            Cotizar, vender, abastecer, despachar. No por tabla de la base de datos, que es como
            sale solo si nadie lo piensa.
          </li>
          <li>
            <span style={{ color: 'var(--tinta)' }}>Quién opera está abajo y no es un login.</span>{' '}
            Es atribución: quién preparó este pedido. Que lo pregunte la pantalla y no el jefe
            ahorra la mitad de las discusiones.
          </li>
        </ul>
      </Hoja>
    </ShellMeson>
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
