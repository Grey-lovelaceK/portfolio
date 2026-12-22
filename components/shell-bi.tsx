import Link from 'next/link'

/**
 * El armazón del panel de inteligencia.
 *
 * Reproduce el sistema que escribí y mantengo: dos columnas con la barra
 * lateral fija y colapsable, la topbar delgada de 56 px, el encabezado de
 * página en su propia banda y el contenido en tarjetas blancas sobre gris
 * pálido. Los hex, los radios y los rótulos en versalita son los del tema
 * real, no una aproximación.
 *
 * Lo único cambiado es la marca —el negocio se llama Nordia acá, y no existe—
 * y los datos. La estructura del menú sí es la real: lo que un panel de BI
 * agrupa, y en qué orden, es parte del trabajo que esta página viene a
 * mostrar.
 */

const MENU: { grupo: string; items: { label: string; activo?: boolean }[] }[] = [
  {
    grupo: 'General',
    items: [{ label: 'Resumen', activo: true }, { label: 'Diario' }, { label: 'Seguimiento' }],
  },
  {
    grupo: 'Ventas',
    items: [
      { label: 'Por categoría' },
      { label: 'Por marca' },
      { label: 'Por canal' },
      { label: 'Clientes' },
    ],
  },
  {
    grupo: 'Inventario',
    items: [{ label: 'Cobertura' }, { label: 'Costos' }, { label: 'Margen negativo' }],
  },
  {
    grupo: 'Demanda',
    items: [{ label: 'Páginas' }, { label: 'Embudo' }, { label: 'Keywords' }, { label: 'Merchant' }],
  },
]

export function ShellBI({
  titulo,
  bajada,
  periodo,
  children,
}: {
  titulo: string
  bajada: string
  periodo: string
  children: React.ReactNode
}) {
  return (
    <div className="faro min-h-screen">
      <AvisoFicticio />

      <div className="flex">
        {/* ------------------------------------------------ barra lateral */}
        <aside
          className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col lg:flex"
          style={{ background: 'var(--f-bg)', borderRight: '1px solid var(--f-line)' }}
        >
          <div
            className="flex h-16 shrink-0 items-center justify-between px-4"
            style={{ borderBottom: '1px solid var(--f-line)' }}
          >
            <span className="flex flex-col">
              <span
                className="f-title text-lg"
                style={{ fontFamily: 'var(--font-palanquin)', letterSpacing: '-0.03em' }}
              >
                Nordia
              </span>
              <span className="f-label mt-0.5" style={{ fontSize: '.62rem' }}>
                Panel de inteligencia
              </span>
            </span>
            <span style={{ color: 'var(--f-faint)' }} aria-hidden>
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M9 4v16" />
              </svg>
            </span>
          </div>

          <nav className="flex-1 space-y-4 overflow-y-auto py-4">
            {MENU.map((g) => (
              <div key={g.grupo}>
                <p className="f-label px-4 pb-1.5">{g.grupo}</p>
                {g.items.map((i) => (
                  <span
                    key={i.label}
                    className="f-nav"
                    aria-current={i.activo ? 'page' : undefined}
                  >
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: i.activo ? 'var(--f-accent)' : 'var(--f-line-strong)' }}
                    />
                    {i.label}
                  </span>
                ))}
              </div>
            ))}
          </nav>

          <div className="px-4 py-4" style={{ borderTop: '1px solid var(--f-line)' }}>
            <Link href="/" className="f-btn inline-flex items-center gap-1.5">
              ← Volver al portafolio
            </Link>
          </div>
        </aside>

        {/* ---------------------------------------------- columna derecha */}
        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <header
            className="sticky top-0 z-20 flex h-14 items-center gap-3 px-4"
            style={{ background: 'var(--f-bg)', borderBottom: '1px solid var(--f-line)' }}
          >
            <Link href="/" className="f-btn lg:hidden">
              ← Portafolio
            </Link>
            <div className="ml-auto flex items-center gap-3">
              <span className="f-btn">✕ Limpiar filtros</span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium"
                style={{ background: 'var(--f-good-tint)', color: 'var(--f-good)' }}
              >
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
                Datos al día
              </span>
              <span className="flex items-center gap-2 text-sm" style={{ color: 'var(--f-ink-2)' }}>
                <span
                  aria-hidden
                  className="grid h-7 w-7 place-items-center rounded-full text-[11px] font-semibold"
                  style={{ background: 'var(--f-accent-tint)', color: 'var(--f-accent)' }}
                >
                  CF
                </span>
                <span className="hidden sm:inline">Cristian F.</span>
              </span>
            </div>
          </header>

          <div style={{ background: 'var(--f-bg)', borderBottom: '1px solid var(--f-line)' }}>
            <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                <div>
                  <h1 className="f-title text-2xl">{titulo}</h1>
                  <p className="mt-1.5 max-w-[72ch] text-sm" style={{ color: 'var(--f-muted)' }}>
                    {bajada}
                  </p>
                </div>
                <span className="f-btn shrink-0">{periodo} ▾</span>
              </div>
            </div>
          </div>

          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-7 sm:px-6 lg:px-8">
            {children}
          </main>

          <footer
            className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8"
            style={{ color: 'var(--f-faint)' }}
          >
            <p className="text-[11px] leading-relaxed">
              Reproducción del panel de inteligencia que escribí y mantengo, con un negocio y datos
              inventados ·{' '}
              <Link href="/demo/gestion" style={{ color: 'var(--f-accent)' }}>
                Ver la intranet de operación
              </Link>
            </p>
          </footer>
        </div>
      </div>
    </div>
  )
}

/**
 * La franja de arriba.
 *
 * Va fija, encima de la barra lateral y de todo lo demás. El riesgo de
 * reproducir un sistema real con fidelidad es exactamente que se lea como el
 * sistema real: alguien llega por un enlace, ve cifras y se las cree. Decirlo
 * al pie no alcanza; se dice antes de la primera cifra y se queda ahí.
 */
export function AvisoFicticio() {
  return (
    <div
      className="sticky top-0 z-40"
      style={{ background: '#1e2a44', borderBottom: '1px solid #2d3b5a' }}
    >
      <p
        className="mx-auto w-full max-w-[110rem] px-4 py-2 text-[11px] leading-relaxed sm:px-6"
        style={{ color: '#e3b25f' }}
      >
        <span className="font-semibold">Demostración.</span> Reproduce la interfaz de un sistema
        que escribí, con un negocio inventado: ni una cifra, cliente ni producto de esta pantalla
        existe. Los datos reales son de la empresa, no míos, y no se publican.
      </p>
    </div>
  )
}

/** Una tarjeta del panel. */
export function Card({
  titulo,
  nota,
  className = '',
  children,
}: {
  titulo?: string
  nota?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section className={`f-card min-w-0 p-5 ${className}`}>
      {titulo ? (
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="f-title text-[15px]">{titulo}</h2>
          {nota ? (
            <p className="text-[11px]" style={{ color: 'var(--f-faint)' }}>
              {nota}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  )
}

/** Un KPI de la fila de arriba. */
export function Kpi({
  rotulo,
  valor,
  delta,
  signo,
}: {
  rotulo: string
  valor: string
  delta?: string
  signo?: 'good' | 'warn' | 'fail'
}) {
  const color = signo ? `var(--f-${signo})` : 'var(--f-muted)'
  const fondo = signo ? `var(--f-${signo}-tint)` : 'var(--f-bubble)'
  return (
    <div className="f-card p-5">
      <p className="f-label">{rotulo}</p>
      <p className="f-num mt-2.5 text-[1.75rem]">{valor}</p>
      {delta ? (
        <p
          className="mt-2.5 inline-block rounded-md px-1.5 py-0.5 text-[11px] font-semibold"
          style={{ color, background: fondo }}
        >
          {delta}
        </p>
      ) : null}
    </div>
  )
}
