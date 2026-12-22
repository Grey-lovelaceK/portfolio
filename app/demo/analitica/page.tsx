import type { Metadata } from 'next'
import { datosAnalitica, MONEDA } from '@/lib/demo-datos'
import { ShellBI, Card, Kpi } from '@/components/shell-bi'

export const metadata: Metadata = {
  title: 'Panel de inteligencia (demostración) — Cristian Florez Revilla',
  description:
    'Reproducción del panel de inteligencia comercial que escribí y mantengo, con un negocio y datos inventados: venta del mes, canales, rotación y cobertura de inventario.',
  // Es una demostración, no una página que deba competir en búsquedas ni
  // aparecer suelta en un resultado sin el contexto de quién la escribió. El
  // sistema real tampoco se indexa: lleva `noindex` desde su propio layout.
  robots: { index: false, follow: true },
}

export default function Analitica() {
  const d = datosAnalitica()
  const variacion = (d.netoMes - d.netoMesAnterior) / d.netoMesAnterior
  const maxDia = Math.max(...d.dias.map((x) => x.neto))
  const maxCanal = Math.max(...d.canales.map((c) => c.neto))

  return (
    <ShellBI
      titulo="Resumen comercial"
      bajada="Cómo va el mes contra el anterior, de dónde viene la venta, qué rota y qué se va a quebrar."
      periodo="Últimos 30 días"
    >
      {/* ------------------------------------------------------------ KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi
          rotulo="Venta neta"
          valor={MONEDA(d.netoMes)}
          delta={`${variacion > 0 ? '▲' : '▼'} ${Math.abs(variacion * 100).toFixed(1)}% vs. mes anterior`}
          signo={variacion >= 0 ? 'good' : 'fail'}
        />
        <Kpi rotulo="Pedidos" valor={d.pedidosMes.toLocaleString('es-CL')} />
        <Kpi rotulo="Ticket promedio" valor={MONEDA(d.ticket)} />
        <Kpi
          rotulo="Margen medio"
          valor={`${(d.margenMedio * 100).toFixed(1)}%`}
          delta={`${d.margenNegativo} productos bajo 8%`}
          signo={d.margenNegativo > 0 ? 'warn' : 'good'}
        />
      </div>

      {/* ------------------------------------------- serie diaria + canal */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card titulo="Venta por día" nota="la barra pálida es fin de semana">
          <div
            className="flex h-56 items-end gap-[3px]"
            role="img"
            aria-label={`Venta diaria de los últimos 30 días. Máximo ${MONEDA(maxDia)} el día ${
              d.dias.find((x) => x.neto === maxDia)?.dia
            }.`}
          >
            {d.dias.map((x) => {
              const finde = (x.dia + 2) % 7 === 0 || (x.dia + 2) % 7 === 6
              return (
                <div key={x.dia} className="group relative flex-1" style={{ height: `${(x.neto / maxDia) * 100}%` }}>
                  <div
                    className="h-full w-full rounded-t-[3px]"
                    style={{ background: finde ? 'var(--f-line-strong)' : 'var(--f-accent)' }}
                  />
                  {/* En un panel de verdad nadie lee un eje: lee el punto que
                      le interesa, y para eso tiene que poder apuntarlo. */}
                  <div
                    className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg px-2 py-1 text-[11px] shadow-lg group-hover:block"
                    style={{ background: 'var(--f-ink)', color: '#fff' }}
                  >
                    día {x.dia} · {MONEDA(x.neto)} · {x.pedidos} pedidos
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-2 flex justify-between text-[11px]" style={{ color: 'var(--f-faint)' }}>
            <span>día 1</span>
            <span>día 30</span>
          </div>
        </Card>

        <Card titulo="De dónde viene" nota="por canal">
          <ul className="space-y-4">
            {d.canales.map((c) => (
              <li key={c.nombre}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[13px]" style={{ color: 'var(--f-ink-2)' }}>
                    {c.nombre}
                  </span>
                  <span className="f-num text-[13px]">{MONEDA(c.neto)}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full" style={{ background: 'var(--f-bubble)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${(c.neto / maxCanal) * 100}%`, background: 'var(--f-accent)' }}
                  />
                </div>
                <p className="mt-1 text-[11px]" style={{ color: 'var(--f-faint)' }}>
                  {((c.neto / d.netoMes) * 100).toFixed(0)}% · {c.pedidos.toLocaleString('es-CL')} pedidos
                </p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* --------------------------------------------- cobertura y ranking */}
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card
          titulo="Cobertura de inventario"
          nota={`${d.quiebres} ${d.quiebres === 1 ? 'producto' : 'productos'} bajo los 7 días`}
        >
          <p className="mb-4 text-[13px] leading-relaxed" style={{ color: 'var(--f-muted)' }}>
            Días de stock al ritmo de venta del mes. El ranking de lo más vendido dice qué pasó;
            esta tabla dice qué va a pasar la semana que viene si nadie compra.
          </p>
          <Tabla
            cabeceras={['SKU', 'Producto', 'Stock', 'Diaria', 'Días']}
            alineacion={['', '', 'text-right', 'text-right', 'text-right']}
            filas={d.cobertura.slice(0, 7).map((c) => [
              <Sku key="s">{c.sku}</Sku>,
              c.nombre,
              <N key="k">{c.stock}</N>,
              <N key="d" tenue>
                {c.diarias.toFixed(1)}
              </N>,
              <Pastilla key="c" signo={c.dias <= 3 ? 'fail' : c.dias <= 7 ? 'warn' : 'good'}>
                {c.dias}
              </Pastilla>,
            ])}
          />
        </Card>

        <Card titulo="Lo que más vendió" nota="neto del mes">
          <Tabla
            cabeceras={['SKU', 'Producto', 'Unid.', 'Neto', 'Margen']}
            alineacion={['', '', 'text-right', 'text-right', 'text-right']}
            filas={d.productos.slice(0, 7).map((p) => [
              <Sku key="s">{p.sku}</Sku>,
              <span key="n">
                {p.nombre}
                <span className="block text-[11px]" style={{ color: 'var(--f-faint)' }}>
                  {p.marca}
                </span>
              </span>,
              <N key="u">{p.unidades}</N>,
              <N key="e">{MONEDA(p.neto)}</N>,
              <Pastilla key="g" signo={p.margen < 0.08 ? 'fail' : p.margen < 0.25 ? 'warn' : 'good'}>
                {(p.margen * 100).toFixed(0)}%
              </Pastilla>,
            ])}
          />
        </Card>
      </div>

      <Card className="mt-4" titulo="Por qué está armado así">
        <ul className="grid gap-4 text-[13px] leading-relaxed sm:grid-cols-2" style={{ color: 'var(--f-muted)' }}>
          <li>
            <span style={{ color: 'var(--f-ink)' }}>La cobertura antes del ranking.</span> Lo más
            vendido es la pantalla que todos piden y la que menos decisiones habilita: ya pasó. De
            lo que se va a quebrar todavía se puede hacer algo.
          </li>
          <li>
            <span style={{ color: 'var(--f-ink)' }}>El margen va al lado del neto.</span> Separados
            en dos pantallas, un producto que vende mucho y deja poco parece un éxito en una y un
            problema en la otra, y nadie cruza las dos.
          </li>
          <li>
            <span style={{ color: 'var(--f-ink)' }}>Una sola comparación.</span> Cada cifra se mide
            contra el mismo tramo del mes anterior y nada más. Tres comparaciones a la vez obligan
            a elegir cuál mirar, y ahí cada uno elige la que le conviene.
          </li>
          <li>
            <span style={{ color: 'var(--f-ink)' }}>Los filtros se limpian de una.</span> El botón
            de la barra superior existe porque el error más caro de un panel es leer un número
            correcto de un período equivocado.
          </li>
        </ul>
      </Card>
    </ShellBI>
  )
}

/* ------------------------------------------------------------- utilidades */

function Sku({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px]" style={{ color: 'var(--f-faint)' }}>
      {children}
    </span>
  )
}

function N({ children, tenue }: { children: React.ReactNode; tenue?: boolean }) {
  return (
    <span className="f-num text-[13px]" style={tenue ? { color: 'var(--f-muted)' } : undefined}>
      {children}
    </span>
  )
}

function Pastilla({ children, signo }: { children: React.ReactNode; signo: 'good' | 'warn' | 'fail' }) {
  return (
    <span
      className="inline-block rounded-md px-1.5 py-0.5 text-[12px] font-semibold"
      style={{ color: `var(--f-${signo})`, background: `var(--f-${signo}-tint)` }}
    >
      {children}
    </span>
  )
}

function Tabla({
  cabeceras,
  filas,
  alineacion = [],
}: {
  cabeceras: string[]
  filas: React.ReactNode[][]
  alineacion?: string[]
}) {
  return (
    <div className="-mx-1 overflow-x-auto">
      <table className="w-full min-w-[30rem] text-left text-[13px]">
        <thead>
          <tr>
            {cabeceras.map((c, i) => (
              <th
                key={c}
                className={`f-label px-1 pb-2.5 ${alineacion[i] ?? ''}`}
                style={{ borderBottom: '1px solid var(--f-line)' }}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((f, i) => (
            <tr key={i} style={{ borderBottom: '1px solid var(--f-line)' }}>
              {f.map((celda, j) => (
                <td key={j} className={`px-1 py-2.5 ${alineacion[j] ?? ''}`} style={{ color: 'var(--f-ink-2)' }}>
                  {celda}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
