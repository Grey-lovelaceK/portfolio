import type { Metadata } from 'next'
import { datosAnalitica, MONEDA } from '@/lib/demo-datos'
import { PanelShell, Lectura, Metrica, Seccion, OtroPanel } from '@/components/panel'

export const metadata: Metadata = {
  title: 'Panel de analítica (demostración) — Cristian Florez Revilla',
  description:
    'Panel de analítica comercial con datos inventados: venta del mes, canales, rotación y cobertura de inventario. Escrito para el portafolio; no es el sistema de nadie.',
  // Es una demostración, no una página que deba competir en búsquedas ni
  // aparecer suelta en un resultado sin el contexto de quién la escribió.
  robots: { index: false, follow: true },
}

export default function Analitica() {
  const d = datosAnalitica()
  const variacion = (d.netoMes - d.netoMesAnterior) / d.netoMesAnterior
  const maxDia = Math.max(...d.dias.map((x) => x.neto))
  const maxCanal = Math.max(...d.canales.map((c) => c.neto))

  return (
    <PanelShell
      titulo="Analítica comercial"
      bajada="La vista con la que se decide qué reponer y dónde está entrando la plata: venta del mes contra el anterior, el día a día, el peso de cada canal, qué rota y qué se va a quebrar. Es la forma de los tableros que mantengo; las cifras son inventadas."
    >
      <Lectura pie="mes en curso, cerrado al día 30 · comparación contra el mismo tramo del mes anterior">
        <Metrica
          valor={MONEDA(d.netoMes)}
          rotulo="venta neta del mes"
          nota={`${variacion > 0 ? '+' : ''}${(variacion * 100).toFixed(1)}% vs. mes anterior`}
          tinta={variacion >= 0 ? 'text-verde-claro' : 'text-rojo-claro'}
        />
        <Metrica valor={d.pedidosMes.toLocaleString('es-CL')} rotulo="pedidos" tinta="text-azul-claro" />
        <Metrica valor={MONEDA(d.ticket)} rotulo="ticket promedio" tinta="text-azul-claro" />
        <Metrica
          valor={`${(d.margenMedio * 100).toFixed(1)}%`}
          rotulo="margen medio"
          nota="neto sobre costo medio"
          tinta="text-ambar-claro"
        />
      </Lectura>

      {/* ---------------------------------------------------- serie diaria */}
      <Seccion titulo="Venta por día" nota="la barra clara es fin de semana">
        <div
          className="flex h-52 items-end gap-[3px]"
          role="img"
          aria-label={`Venta diaria de los últimos 30 días. Máximo ${MONEDA(maxDia)} el día ${
            d.dias.find((x) => x.neto === maxDia)?.dia
          }.`}
        >
          {d.dias.map((x) => {
            const diaSemana = (x.dia + 2) % 7
            const finde = diaSemana === 0 || diaSemana === 6
            return (
              <div
                key={x.dia}
                className="group relative flex-1"
                style={{ height: `${(x.neto / maxDia) * 100}%` }}
              >
                <div
                  className={`h-full w-full rounded-t-[2px] transition-colors ${
                    finde ? 'bg-ink-700' : 'bg-azul-claro/70'
                  } group-hover:bg-bone-50`}
                />
                {/* El dato al pasar el mouse: en un panel real nadie lee un
                    eje, lee el punto que le interesa. */}
                <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded border border-ink-700 bg-ink-950 px-2 py-1 font-mono text-[11px] text-bone-100 group-hover:block">
                  día {x.dia} · {MONEDA(x.neto)} · {x.pedidos} pedidos
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[11px] text-bone-400">
          <span>día 1</span>
          <span>día 30</span>
        </div>
      </Seccion>

      {/* --------------------------------------------------------- canales */}
      <Seccion titulo="De dónde viene la venta" nota="por canal, mes en curso">
        <ul className="space-y-4">
          {d.canales.map((c) => (
            <li key={c.nombre} className="grid grid-cols-[9rem_1fr_auto] items-center gap-4">
              <span className="text-sm text-bone-200">{c.nombre}</span>
              <span className="h-2 rounded-full bg-ink-800">
                <span
                  className="block h-2 rounded-full bg-azul-claro/70"
                  style={{ width: `${(c.neto / maxCanal) * 100}%` }}
                />
              </span>
              <span className="cifra shrink-0 font-mono text-[13px] text-bone-100">
                {MONEDA(c.neto)}
                <span className="ml-2 text-bone-400">
                  {((c.neto / d.netoMes) * 100).toFixed(0)}%
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Seccion>

      {/* ------------------------------------------------------- cobertura */}
      <Seccion
        titulo="Lo que se va a quebrar"
        nota={`${d.quiebres} ${d.quiebres === 1 ? 'producto' : 'productos'} bajo los 7 días de cobertura`}
      >
        <p className="mb-5 max-w-[70ch] text-pretty leading-relaxed text-bone-300">
          Días de stock al ritmo de venta del mes. Es la tabla que de verdad se mira a diario:
          el ranking de lo más vendido dice qué pasó, y esta dice qué va a pasar la semana que
          viene si nadie compra.
        </p>
        <Tabla
          cabeceras={['SKU', 'producto', 'stock', 'venta diaria', 'días']}
          alineacion={['', '', 'text-right', 'text-right', 'text-right']}
          filas={d.cobertura.slice(0, 8).map((c) => [
            <span key="s" className="font-mono text-[11px] text-bone-400">{c.sku}</span>,
            c.nombre,
            <span key="k" className="cifra font-mono">{c.stock}</span>,
            <span key="d" className="cifra font-mono text-bone-400">{c.diarias.toFixed(1)}</span>,
            <span
              key="c"
              className={`cifra font-mono font-medium ${
                c.dias <= 3 ? 'text-rojo-claro' : c.dias <= 7 ? 'text-ambar-claro' : 'text-verde-claro'
              }`}
            >
              {c.dias}
            </span>,
          ])}
        />
      </Seccion>

      {/* -------------------------------------------------------- rotación */}
      <Seccion titulo="Lo que más vendió" nota="neto del mes, por producto">
        <Tabla
          cabeceras={['SKU', 'producto', 'marca', 'unidades', 'neto', 'margen']}
          alineacion={['', '', '', 'text-right', 'text-right', 'text-right']}
          filas={d.productos.slice(0, 8).map((p) => [
            <span key="s" className="font-mono text-[11px] text-bone-400">{p.sku}</span>,
            p.nombre,
            <span key="m" className="text-bone-400">{p.marca}</span>,
            <span key="u" className="cifra font-mono">{p.unidades}</span>,
            <span key="n" className="cifra font-mono">{MONEDA(p.neto)}</span>,
            <span
              key="g"
              className={`cifra font-mono ${
                p.margen < 0.08 ? 'text-rojo-claro' : p.margen < 0.25 ? 'text-ambar-claro' : 'text-verde-claro'
              }`}
            >
              {(p.margen * 100).toFixed(0)}%
            </span>,
          ])}
        />
        {d.margenNegativo > 0 ? (
          <p className="mt-4 border-l border-rojo-claro pl-4 text-sm leading-relaxed text-bone-300">
            <span className="text-rojo-claro">{d.margenNegativo} productos bajo 8% de margen.</span>{' '}
            En un panel de verdad esto no es un color: es la lista que se exporta y se manda a
            quien pone los precios, porque un producto que vende mucho y deja poco cuesta más
            cuanto mejor se vende.
          </p>
        ) : null}
      </Seccion>

      <OtroPanel href="/demo/gestion" nombre="Ver el panel de operación" />
    </PanelShell>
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
    <div className="overflow-x-auto border-y border-ink-700">
      <table className="w-full min-w-[42rem] text-left text-sm">
        <thead>
          <tr className="font-mono text-[11px] uppercase tracking-wide text-bone-400">
            {cabeceras.map((c, i) => (
              <th key={c} className={`px-3 py-3 font-normal ${alineacion[i] ?? ''}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-800">
          {filas.map((f, i) => (
            <tr key={i} className="transition-colors hover:bg-ink-850">
              {f.map((celda, j) => (
                <td key={j} className={`px-3 py-3 ${alineacion[j] ?? ''}`}>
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
