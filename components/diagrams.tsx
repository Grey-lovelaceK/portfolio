/**
 * Los dos diagramas.
 *
 * No son ilustración: cada uno dibuja el camino que el sistema recorre de
 * verdad, con los nombres que usa el código. El de Relay muestra por qué un
 * duplicado no entra y qué pasa con un evento que agota sus intentos; el de
 * Agent Console muestra dónde se parte la ejecución cuando la herramienta
 * toca datos.
 *
 * Están dibujados a mano en SVG y no son capturas, por dos razones: una
 * captura de panel se ve como un panel, y un trazado vive en la paleta de la
 * página —las mismas cuatro tintas significando lo mismo que en el resto—.
 *
 * El `viewBox` hace todo el trabajo responsive: el dibujo escala con su
 * contenedor sin un solo breakpoint. Los textos van en unidades del viewBox,
 * así que la relación entre caja y letra nunca se rompe.
 */

const CAJA = 'fill-[var(--d-caja)] stroke-[var(--d-borde)]'
const ETIQUETA = 'fill-[var(--d-texto)] text-[11px]'
const TENUE = 'fill-[var(--d-tenue)] text-[9.5px]'

function Flecha({ id, color }: { id: string; color: string }) {
  return (
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="9"
      refY="5"
      markerWidth="5"
      markerHeight="5"
      orient="auto-start-reverse"
    >
      <path d="M 0 0 L 10 5 L 0 10 z" fill={color} />
    </marker>
  )
}


/**
 * Los dos juegos de color del diagrama.
 *
 * El dibujo se publica sobre el papel hueso y sobre las bandas de tinta, así
 * que no puede llevar colores fijos: se declaran como variables en el propio
 * <svg> y cada trazo las usa. Los valores son los mismos de globals.css, con
 * sus contrastes ya medidos.
 */
function paleta(oscuro: boolean): React.CSSProperties {
  return oscuro
    ? ({
        '--d-caja': '#1b1e25',
        '--d-borde': '#43474f',
        '--d-texto': '#e9e5dd',
        '--d-tenue': '#9aa0ab',
        '--d-verde': '#6fcf97',
        '--d-ambar': '#e3b25f',
        '--d-rojo': '#ff7a5c',
        '--d-azul': '#8fa4ff',
      } as React.CSSProperties)
    : ({
        '--d-caja': '#faf8f5',
        '--d-borde': '#dbd6cb',
        '--d-texto': '#15171c',
        '--d-tenue': '#6b7079',
        '--d-verde': '#15663f',
        '--d-ambar': '#8a5a06',
        '--d-rojo': '#b02a10',
        '--d-azul': '#1d3bd6',
      } as React.CSSProperties)
}

export function DiagramaRelay({ oscuro = false }: { oscuro?: boolean }) {
  return (
    <figure className="mt-10">
      <svg
        style={paleta(oscuro)}
        viewBox="0 0 640 250"
        role="img"
        aria-labelledby="relay-dia-t relay-dia-d"
        className="w-full"
      >
        <title id="relay-dia-t">Camino de un evento dentro de Relay</title>
        <desc id="relay-dia-d">
          Un evento que entra pasa por una restricción única: si su clave ya existe se rechaza como
          duplicado y no entra a la cola. Si entra, el trabajador lo toma con FOR UPDATE SKIP
          LOCKED, lo firma y lo entrega. Si el destino falla, vuelve a la cola con una espera que
          se duplica en cada intento, y al agotarlos queda en la dead letter en vez de perderse.
        </desc>

        <defs>
          <Flecha id="f-tenue" color="var(--d-tenue)" />
          <Flecha id="f-verde" color="var(--d-verde)" />
          <Flecha id="f-ambar" color="var(--d-ambar)" />
          <Flecha id="f-rojo" color="var(--d-rojo)" />
        </defs>

        {/* entrada */}
        <g>
          <rect x="4" y="52" width="104" height="40" rx="5" className={CAJA} strokeWidth="1" />
          <text x="56" y="70" textAnchor="middle" className={ETIQUETA}>
            POST evento
          </text>
          <text x="56" y="83" textAnchor="middle" className={TENUE}>
            del emisor
          </text>
        </g>

        <path
          d="M108 72 H150"
          stroke="var(--d-tenue)"
          strokeWidth="1.2"
          fill="none"
          markerEnd="url(#f-tenue)"
        />

        {/* la restriccion */}
        <g>
          <rect
            x="152"
            y="44"
            width="116"
            height="56"
            rx="5"
            className="fill-[var(--d-caja)]"
            stroke="var(--d-azul)"
            strokeWidth="1.2"
          />
          <text x="210" y="64" textAnchor="middle" className="fill-[var(--d-azul)] text-[11px]">
            UNIQUE
          </text>
          <text x="210" y="78" textAnchor="middle" className={TENUE}>
            endpoint_id +
          </text>
          <text x="210" y="90" textAnchor="middle" className={TENUE}>
            idempotency_key
          </text>
        </g>

        {/* duplicado rechazado */}
        <path
          d="M210 100 V140 H152"
          stroke="var(--d-ambar)"
          strokeWidth="1.2"
          fill="none"
          strokeDasharray="3 3"
          markerEnd="url(#f-ambar)"
        />
        <text x="214" y="135" className="fill-[var(--d-ambar)] text-[9.5px]">
          ya existe → rechazado, no entra
        </text>

        {/* a la cola */}
        <path
          d="M268 72 H312"
          stroke="var(--d-tenue)"
          strokeWidth="1.2"
          fill="none"
          markerEnd="url(#f-tenue)"
        />

        <g>
          <rect x="314" y="52" width="104" height="40" rx="5" className={CAJA} strokeWidth="1" />
          <text x="366" y="70" textAnchor="middle" className={ETIQUETA}>
            cola en Postgres
          </text>
          <text x="366" y="83" textAnchor="middle" className={TENUE}>
            SKIP LOCKED
          </text>
        </g>

        <path
          d="M418 72 H462"
          stroke="var(--d-tenue)"
          strokeWidth="1.2"
          fill="none"
          markerEnd="url(#f-tenue)"
        />

        <g>
          <rect x="464" y="52" width="104" height="40" rx="5" className={CAJA} strokeWidth="1" />
          <text x="516" y="70" textAnchor="middle" className={ETIQUETA}>
            entrega firmada
          </text>
          <text x="516" y="83" textAnchor="middle" className={TENUE}>
            HMAC + timestamp
          </text>
        </g>

        {/* entregado */}
        <path
          d="M568 72 H612"
          stroke="var(--d-verde)"
          strokeWidth="1.4"
          fill="none"
          markerEnd="url(#f-verde)"
        />
        <text x="612" y="60" textAnchor="end" className="fill-[var(--d-verde)] text-[10px]">
          2xx · entregado
        </text>

        {/* reintento */}
        <path
          d="M516 92 V128 H366 V92"
          stroke="var(--d-ambar)"
          strokeWidth="1.2"
          fill="none"
          markerEnd="url(#f-ambar)"
        />
        <text x="441" y="124" textAnchor="middle" className="fill-[var(--d-ambar)] text-[9.5px]">
          falla → vuelve con espera que se duplica (1s, 2s, 4s…)
        </text>

        {/* dead letter */}
        <path
          d="M516 92 V176 H464"
          stroke="var(--d-rojo)"
          strokeWidth="1.2"
          fill="none"
          markerEnd="url(#f-rojo)"
        />
        <g>
          <rect
            x="348"
            y="156"
            width="114"
            height="40"
            rx="5"
            className="fill-[var(--d-caja)]"
            stroke="var(--d-rojo)"
            strokeWidth="1.2"
          />
          <text x="405" y="174" textAnchor="middle" className="fill-[var(--d-rojo)] text-[11px]">
            dead letter
          </text>
          <text x="405" y="187" textAnchor="middle" className={TENUE}>
            esperando reenvío
          </text>
        </g>
        <text x="522" y="150" className="fill-[var(--d-rojo)] text-[9.5px]">
          agotó los intentos
        </text>

        {/* recuperacion */}
        <path
          d="M366 92 V222 H612"
          stroke="var(--d-tenue)"
          strokeWidth="1"
          fill="none"
          strokeDasharray="2 4"
        />
        <text x="612" y="217" textAnchor="end" className={TENUE}>
          un trabajador que muere deja locked_at vencido: el barrido lo devuelve a la cola
        </text>
      </svg>
    </figure>
  )
}

export function DiagramaAgente({ oscuro = false }: { oscuro?: boolean }) {
  return (
    <figure className="mt-10">
      <svg
        style={paleta(oscuro)}
        viewBox="0 0 640 250"
        role="img"
        aria-labelledby="ag-dia-t ag-dia-d"
        className="w-full"
      >
        <title id="ag-dia-t">Dónde se detiene una ejecución en Agent Console</title>
        <desc id="ag-dia-d">
          El modelo elige una herramienta. Si la herramienta solo lee, se ejecuta y el resultado
          vuelve al modelo. Si la herramienta cambia datos, la ejecución se detiene y espera la
          aprobación de una persona: aprobada se ejecuta, rechazada el agente recibe el rechazo
          como resultado y sigue explicándolo.
        </desc>

        <defs>
          <Flecha id="g-tenue" color="var(--d-tenue)" />
          <Flecha id="g-verde" color="var(--d-verde)" />
          <Flecha id="g-rojo" color="var(--d-rojo)" />
          <Flecha id="g-azul" color="var(--d-azul)" />
        </defs>

        <g>
          <rect x="4" y="100" width="100" height="42" rx="5" className={CAJA} strokeWidth="1" />
          <text x="54" y="119" textAnchor="middle" className={ETIQUETA}>
            el modelo
          </text>
          <text x="54" y="132" textAnchor="middle" className={TENUE}>
            elige herramienta
          </text>
        </g>

        <path
          d="M104 121 H146"
          stroke="var(--d-tenue)"
          strokeWidth="1.2"
          fill="none"
          markerEnd="url(#g-tenue)"
        />

        {/* la bifurcacion */}
        <g>
          <rect
            x="148"
            y="94"
            width="118"
            height="54"
            rx="5"
            className="fill-[var(--d-caja)]"
            stroke="var(--d-azul)"
            strokeWidth="1.2"
          />
          <text x="207" y="115" textAnchor="middle" className="fill-[var(--d-azul)] text-[11px]">
            tool.mutates
          </text>
          <text x="207" y="130" textAnchor="middle" className={TENUE}>
            una rama del código,
          </text>
          <text x="207" y="141" textAnchor="middle" className={TENUE}>
            no una regla del prompt
          </text>
        </g>

        {/* solo lectura */}
        <path
          d="M266 108 H330"
          stroke="var(--d-verde)"
          strokeWidth="1.3"
          fill="none"
          markerEnd="url(#g-verde)"
        />
        <text x="298" y="100" textAnchor="middle" className="fill-[var(--d-verde)] text-[9.5px]">
          false
        </text>
        <g>
          <rect
            x="332"
            y="88"
            width="118"
            height="40"
            rx="5"
            className="fill-[var(--d-caja)]"
            stroke="var(--d-verde)"
            strokeWidth="1.1"
          />
          <text x="391" y="105" textAnchor="middle" className="fill-[var(--d-verde)] text-[11px]">
            se ejecuta
          </text>
          <text x="391" y="118" textAnchor="middle" className={TENUE}>
            buscar · consultar · calcular
          </text>
        </g>

        {/* muta */}
        <path
          d="M266 136 H330"
          stroke="var(--d-rojo)"
          strokeWidth="1.3"
          fill="none"
          markerEnd="url(#g-rojo)"
        />
        <text x="298" y="152" textAnchor="middle" className="fill-[var(--d-rojo)] text-[9.5px]">
          true
        </text>
        <g>
          <rect
            x="332"
            y="152"
            width="118"
            height="46"
            rx="5"
            className="fill-[var(--d-caja)]"
            stroke="var(--d-rojo)"
            strokeWidth="1.3"
          />
          <text x="391" y="170" textAnchor="middle" className="fill-[var(--d-rojo)] text-[11px]">
            la ejecución se detiene
          </text>
          <text x="391" y="184" textAnchor="middle" className={TENUE}>
            crear pedido · ajustar stock
          </text>
        </g>

        <path
          d="M450 175 H500"
          stroke="var(--d-tenue)"
          strokeWidth="1.2"
          fill="none"
          markerEnd="url(#g-tenue)"
        />
        <g>
          <rect x="502" y="155" width="110" height="40" rx="5" className={CAJA} strokeWidth="1" />
          <text x="557" y="172" textAnchor="middle" className={ETIQUETA}>
            una persona
          </text>
          <text x="557" y="185" textAnchor="middle" className={TENUE}>
            aprueba o rechaza
          </text>
        </g>

        {/* vuelta al modelo */}
        <path
          d="M391 88 V58 H54 V100"
          stroke="var(--d-tenue)"
          strokeWidth="1.2"
          fill="none"
          markerEnd="url(#g-tenue)"
        />
        <text x="222" y="52" textAnchor="middle" className={TENUE}>
          el resultado vuelve al modelo y la traza guarda argumentos, tokens y duración
        </text>

        <path
          d="M557 195 V228 H54 V142"
          stroke="var(--d-tenue)"
          strokeWidth="1"
          fill="none"
          strokeDasharray="2 4"
        />
        <text x="300" y="224" textAnchor="middle" className={TENUE}>
          rechazada: el agente recibe el rechazo como resultado y lo explica, en vez de cortarse
        </text>
      </svg>
    </figure>
  )
}

export const DIAGRAMAS: Record<string, (p: { oscuro?: boolean }) => React.JSX.Element> = {
  relay: DiagramaRelay,
  'agent-console': DiagramaAgente,
}
