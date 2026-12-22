interface Overview {
  received: number
  delivered: number
  in_queue: number
  dead: number
  attempts_total: number
  avg_attempts_to_deliver: number | null
  p95_duration_ms: number | null
  dedup_saved: number
}

export interface Reading {
  label: string
  value: string
  note?: string
  /**
   * La tinta con la que se escribe la cifra. No es decoración: dice qué
   * clase de hecho es. savia, lo que salió bien; ámbar, lo que el sistema
   * frenó a propósito; añil, una medición; cinabrio, lo que exige mirar.
   * Sin tinta, la cifra es solo contexto y va en crema.
   */
  tinta?: 'savia' | 'ambar' | 'anil' | 'signal'
}

const TINTA: Record<NonNullable<Reading['tinta']>, string> = {
  savia: 'text-savia',
  ambar: 'text-ambar',
  anil: 'text-anil',
  signal: 'text-signal',
}

/** Lee el tablero de Relay. Devuelve null si el sistema no responde. */
export async function readRelay(): Promise<Reading[] | null> {
  try {
    const res = await fetch('https://relay-steel-six-91.vercel.app/api/stats', {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(6000),
    })
    if (!res.ok) return null
    const { overview } = (await res.json()) as { overview: Overview }
    return [
      { label: 'eventos recibidos', value: String(overview.received) },
      { label: 'entregados', value: String(overview.delivered), tinta: 'savia' },
      {
        label: 'duplicados frenados',
        value: String(overview.dedup_saved),
        note: 'en la puerta de entrada',
        tinta: 'ambar',
      },
      {
        label: 'en dead letter',
        value: String(overview.dead),
        note: overview.dead === 0 ? 'ninguno se perdió' : 'esperando reenvío',
        tinta: overview.dead === 0 ? 'savia' : 'signal',
      },
      {
        label: 'p95 de entrega',
        value: overview.p95_duration_ms === null ? '—' : `${overview.p95_duration_ms} ms`,
        tinta: 'anil',
      },
    ]
  } catch {
    return null
  }
}

/**
 * Una sola lectura que cruza los dos sistemas, para la apertura.
 *
 * No repite las cifras de los casos de abajo: toma de cada uno la que prueba
 * su punto —que Relay frenó duplicados y que ninguna acción de Agent Console
 * se ejecutó sin que alguien la aprobara— porque una métrica repetida dos
 * veces en la misma página deja de leerse la segunda.
 */
export function combine(relay: Reading[] | null, agent: Reading[] | null): Reading[] | null {
  if (!relay && !agent) return null
  const pick = (rs: Reading[] | null, label: string) => rs?.find((r) => r.label === label)

  const out: Reading[] = []
  const entregados = pick(relay, 'entregados')
  const frenados = pick(relay, 'duplicados frenados')
  const ejecuciones = pick(agent, 'ejecuciones')
  const sinAprobar = pick(agent, 'acciones ejecutadas sin aprobación')

  if (entregados) out.push({ ...entregados, label: 'webhooks entregados', note: 'por Relay' })
  if (frenados) out.push({ ...frenados, label: 'duplicados frenados', note: 'antes de cobrar dos veces' })
  if (ejecuciones) out.push({ ...ejecuciones, label: 'ejecuciones trazadas', note: 'paso a paso' })
  if (sinAprobar) out.push(sinAprobar)

  return out.length > 0 ? out : null
}

/** Lee el tablero de Agent Console. */
export async function readAgentConsole(): Promise<Reading[] | null> {
  try {
    const res = await fetch('https://agent-console-rouge.vercel.app/api/stats', {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(6000),
    })
    if (!res.ok) return null
    const { overview: o } = (await res.json()) as {
      overview: {
        ejecuciones: number
        pasos: number
        costo_usd: number
        aprobadas: number
        rechazadas: number
        mutaciones_sin_aprobacion: number
      }
    }
    return [
      { label: 'ejecuciones', value: String(o.ejecuciones) },
      { label: 'pasos registrados', value: String(o.pasos), tinta: 'anil' },
      {
        label: 'acciones ejecutadas sin aprobación',
        value: String(o.mutaciones_sin_aprobacion),
        note: `${o.aprobadas} aprobadas · ${o.rechazadas} rechazadas`,
        // La cifra que importa es que sea cero. Si deja de serlo, la tinta
        // cambia sola: el color lo decide el dato, no yo al escribirlo.
        tinta: o.mutaciones_sin_aprobacion === 0 ? 'savia' : 'signal',
      },
      {
        label: 'costo acumulado',
        value: o.costo_usd > 0 ? `US$ ${o.costo_usd.toFixed(4)}` : 'US$ 0',
        tinta: 'ambar',
      },
    ]
  } catch {
    return null
  }
}

/**
 * Presenta las cifras como la lectura de un instrumento: una fila de datos
 * alineada a una línea base, no cuatro tarjetas iguales. Las tarjetas
 * sugieren que cada número es una sección; aquí son una sola medición
 * tomada en un momento.
 */
export function LiveReading({ readings, source }: { readings: Reading[]; source: string }) {
  return (
    <figure className="mt-8">
      <div className="rule" />
      <dl className="grid grid-cols-2 gap-x-8 gap-y-7 py-6 sm:grid-cols-4">
        {readings.map((r) => (
          <div key={r.label}>
            <dd
              className={`font-mono text-[1.75rem] leading-none tracking-tight ${
                r.tinta ? TINTA[r.tinta] : 'text-cream-50'
              }`}
            >
              {r.value}
            </dd>
            <dt className="mt-2.5 text-[13px] leading-snug text-cream-400">
              {r.label}
              {r.note ? <span className="block text-cream-600">{r.note}</span> : null}
            </dt>
          </div>
        ))}
      </dl>
      <div className="rule" />
      <figcaption className="mt-2.5 flex items-center gap-2 font-mono text-[11px] text-cream-600">
        <span
          aria-hidden
          className="inline-block h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_0_3px] shadow-signal/15"
        />
        leído de {source} al cargar esta página
      </figcaption>
    </figure>
  )
}
