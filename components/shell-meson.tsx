import Link from 'next/link'
import { AvisoFicticio } from '@/components/shell-bi'

/**
 * El armazón de la intranet del mesón.
 *
 * Reproduce la que escribí y mantengo: barra lateral oscura de 240 px con las
 * secciones agrupadas por lo que la persona viene a hacer —cotizar, vender,
 * abastecer, despachar, revisar—, el buscador con Ctrl K arriba de todo, las
 * pastillas ámbar de pendientes y, abajo, quién está operando.
 *
 * Ese orden no es decorativo y por eso se reproduce entero: es lo que se
 * aprende de memoria. Alguien que prepara pedidos ocho horas no lee el menú,
 * va al lugar donde estaba ayer.
 */

const GRUPOS: {
  nombre: string
  items: { label: string; badge?: number; activo?: boolean }[]
}[] = [
  { nombre: 'Cotizar', items: [{ label: 'Nueva cotización' }, { label: 'Cotizaciones' }, { label: 'Emitidas' }] },
  { nombre: 'Vender', items: [{ label: 'Clientes' }, { label: 'Sus listas' }, { label: 'Pizarra', badge: 2 }] },
  {
    nombre: 'Abastecer',
    items: [{ label: 'Pedidos', activo: true }, { label: 'Novedades', badge: 4 }, { label: 'Inventario' }, { label: 'Pendientes stock', badge: 1 }],
  },
  {
    nombre: 'Despachar',
    items: [{ label: 'Por boletear', badge: 3 }, { label: 'Impresión' }, { label: 'Retiros y manifiestos' }, { label: 'Envíos' }, { label: 'Problemas', badge: 1 }],
  },
  { nombre: 'Revisar', items: [{ label: 'Pagos' }, { label: 'Mejoras' }] },
]

export function ShellMeson({
  titulo,
  bajada,
  children,
}: {
  titulo: string
  bajada: string
  children: React.ReactNode
}) {
  return (
    <div className="meson min-h-screen">
      <AvisoFicticio />

      <div className="lg:flex">
        {/* ------------------------------------------------ barra lateral */}
        <aside
          className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col lg:flex"
          style={{ background: 'var(--lateral)', borderRight: '1px solid var(--regla)' }}
        >
          <div
            className="flex h-16 shrink-0 items-center gap-2.5 px-4"
            style={{ borderBottom: '1px solid var(--regla)' }}
          >
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[13px] font-bold"
              style={{ background: 'var(--acento)', color: '#fff' }}
            >
              N
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-[15px] font-semibold" style={{ color: 'var(--tinta)' }}>
                Nordia
              </span>
              <span className="truncate text-[11px]" style={{ color: 'var(--tinta-fantasma)' }}>
                Mesón · gestión
              </span>
            </span>
          </div>

          {/* El buscador va arriba del menú, no en la topbar: desde cualquier
              pantalla, Ctrl K es más rápido que recorrer cinco grupos. */}
          <div className="px-3 py-3">
            <span
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px]"
              style={{ background: 'var(--hoja)', border: '1px solid var(--regla)', color: 'var(--tinta-fantasma)' }}
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              Buscar o ir a…
              <kbd
                className="ml-auto rounded px-1.5 py-0.5 text-[10px]"
                style={{ background: 'var(--hoja-alta)', color: 'var(--tinta-tenue)' }}
              >
                Ctrl K
              </kbd>
            </span>
          </div>

          <nav className="flex-1 space-y-3.5 overflow-y-auto pb-3">
            {GRUPOS.map((g) => (
              <div key={g.nombre}>
                <p className="rotulo-ops px-4 pb-1.5">{g.nombre}</p>
                {g.items.map((i) => (
                  <span key={i.label} className="nav-item" aria-current={i.activo ? 'page' : undefined}>
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: i.activo ? 'var(--acento-texto)' : 'var(--regla-fuerte)' }}
                    />
                    <span className="truncate">{i.label}</span>
                    {i.badge ? <span className="cuenta">{i.badge}</span> : null}
                  </span>
                ))}
              </div>
            ))}
          </nav>

          {/* Quién opera. No es un login: es atribución —quién preparó este
              pedido—, y por eso vive acá y no en un menú de cuenta. */}
          <div className="px-3 py-3" style={{ borderTop: '1px solid var(--regla)' }}>
            <span className="mb-2.5 flex items-center gap-2.5 px-1">
              <span
                aria-hidden
                className="grid h-7 w-7 place-items-center rounded-full text-[11px] font-semibold"
                style={{ background: 'var(--hoja-alta)', color: 'var(--tinta-clara)' }}
              >
                MA
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-[13px]" style={{ color: 'var(--tinta-clara)' }}>
                  M. Aravena
                </span>
                <span className="text-[11px]" style={{ color: 'var(--tinta-fantasma)' }}>
                  en el mesón
                </span>
              </span>
            </span>
            <Link
              href="/"
              className="block rounded-lg px-2.5 py-1.5 text-[12px] transition-colors"
              style={{ background: 'var(--hoja)', border: '1px solid var(--regla)', color: 'var(--tinta-media)' }}
            >
              ← Volver al portafolio
            </Link>
          </div>
        </aside>

        {/* ---------------------------------------------- columna derecha */}
        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <header
            className="sticky top-0 z-20 flex h-14 items-center gap-3 px-4 sm:px-6"
            style={{ background: 'var(--papel)', borderBottom: '1px solid var(--regla)' }}
          >
            <Link
              href="/"
              className="rounded-lg px-2.5 py-1 text-[12px] lg:hidden"
              style={{ background: 'var(--hoja)', border: '1px solid var(--regla)', color: 'var(--tinta-media)' }}
            >
              ← Portafolio
            </Link>
            <p className="hidden text-[13px] sm:block" style={{ color: 'var(--tinta-tenue)' }}>
              Abastecer <span style={{ color: 'var(--tinta-fantasma)' }}>/</span>{' '}
              <span style={{ color: 'var(--tinta-clara)' }}>Pedidos</span>
            </p>
            <span className="ml-auto flex items-center gap-2.5">
              <span
                className="rounded-lg px-2.5 py-1 text-[12px] font-medium"
                style={{ background: 'var(--acento)', color: '#fff' }}
              >
                + Nueva cotización
              </span>
            </span>
          </header>

          <div className="px-4 pb-2 pt-6 sm:px-6">
            <h1 className="text-[1.6rem] font-semibold" style={{ color: 'var(--tinta)' }}>
              {titulo}
            </h1>
            <p className="mt-1.5 max-w-[78ch] text-sm leading-relaxed" style={{ color: 'var(--tinta-media)' }}>
              {bajada}
            </p>
          </div>

          <main className="flex-1 px-4 py-5 sm:px-6">{children}</main>

          <footer className="px-4 pb-10 sm:px-6" style={{ color: 'var(--tinta-fantasma)' }}>
            <p className="text-[11px] leading-relaxed">
              Reproducción de la intranet de operación que escribí y mantengo, con un negocio y
              datos inventados ·{' '}
              <Link href="/demo/analitica" style={{ color: 'var(--acento-texto)' }}>
                Ver el panel de inteligencia
              </Link>
            </p>
          </footer>
        </div>
      </div>
    </div>
  )
}

/** Una tarjeta de la intranet. */
export function Hoja({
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
    <section className={`hoja min-w-0 p-4 sm:p-5 ${className}`}>
      {titulo ? (
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="text-[15px] font-semibold" style={{ color: 'var(--tinta)' }}>
            {titulo}
          </h2>
          {nota ? (
            <p className="text-[11px]" style={{ color: 'var(--tinta-fantasma)' }}>
              {nota}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  )
}

/** Un contador de la fila de arriba. */
export function Contador({
  rotulo,
  valor,
  nota,
  tinta,
}: {
  rotulo: string
  valor: string
  nota?: string
  tinta?: string
}) {
  return (
    <div className="hoja p-4">
      <p className="rotulo-ops">{rotulo}</p>
      <p
        className="cifra-ops mt-2 text-[1.7rem] font-semibold leading-none"
        style={{ color: tinta ?? 'var(--tinta)' }}
      >
        {valor}
      </p>
      {nota ? (
        <p className="mt-2 text-[11px]" style={{ color: 'var(--tinta-fantasma)' }}>
          {nota}
        </p>
      ) : null}
    </div>
  )
}
