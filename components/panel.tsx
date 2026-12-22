import Link from 'next/link'
import { ArrowUpRight } from '@/components/icons'

/**
 * El armazón de los dos paneles de demostración.
 *
 * Los paneles son oscuros aunque el portafolio sea papel, y eso no es un
 * descuido: un panel de operación se mira durante horas seguidas y el papel
 * a pantalla completa cansa. El portafolio es un documento que se lee una
 * vez; esto es una herramienta. Las tintas son las mismas de todo el sistema,
 * en su versión para fondo oscuro.
 */

export function PanelShell({
  titulo,
  bajada,
  volverA = '/',
  children,
}: {
  titulo: string
  bajada: string
  volverA?: string
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-ink-900 text-bone-200">
      <AvisoFicticio />

      <header className="border-b border-ink-700">
        <div className="mx-auto w-full max-w-6xl px-6 py-7 sm:px-10">
          <Link
            href={volverA}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-bone-400 transition-colors hover:text-azul-claro"
          >
            ← volver al portafolio
          </Link>
          <h1 className="rotulo mt-4 text-[clamp(1.75rem,4vw,2.75rem)] text-bone-50">{titulo}</h1>
          <p className="mt-2 max-w-[68ch] text-pretty leading-relaxed text-bone-300">{bajada}</p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 py-10 sm:px-10">{children}</main>

      <footer className="mx-auto w-full max-w-6xl px-6 pb-16 sm:px-10">
        <div className="rule-oscuro" />
        <p className="pt-5 font-mono text-[11px] leading-relaxed text-bone-400">
          Panel de demostración escrito para este portafolio. No es el sistema de nadie y sus datos
          no existen · <Link className="underline hover:text-azul-claro" href="/">Cristian Florez Revilla</Link>
        </p>
      </footer>
    </div>
  )
}

/**
 * La franja de arriba.
 *
 * Va fija y en ámbar porque el riesgo de un panel de demostración bien hecho
 * es justamente que se confunda con uno real: alguien llega por un enlace, ve
 * cifras y se las cree. Decirlo una vez al pie no alcanza — se dice arriba,
 * antes de la primera cifra, y se queda ahí mientras se lee.
 */
function AvisoFicticio() {
  return (
    <div className="sticky top-0 z-40 border-b border-ambar-claro/30 bg-ambar-claro/10 backdrop-blur-sm">
      <p className="mx-auto w-full max-w-6xl px-6 py-2 font-mono text-[11px] leading-relaxed text-ambar-claro sm:px-10">
        Datos inventados. Ninguna cifra de esta pantalla sale de un sistema real: los paneles con
        los que trabajo tienen pedidos y clientes de un negocio que no me corresponde publicar.
      </p>
    </div>
  )
}

/** Una cifra de cabecera. */
export function Metrica({
  valor,
  rotulo,
  nota,
  tinta = 'text-bone-50',
}: {
  valor: string
  rotulo: string
  nota?: string
  tinta?: string
}) {
  return (
    <div>
      <p className={`cifra font-mono text-[1.6rem] leading-none tracking-tight ${tinta}`}>
        {valor}
      </p>
      <p className="mt-2.5 text-[13px] leading-snug text-bone-300">
        {rotulo}
        {nota ? <span className="block text-bone-400">{nota}</span> : null}
      </p>
    </div>
  )
}

/** Fila de métricas entre filetes, el mismo instrumento de todo el sistema. */
export function Lectura({ children, pie }: { children: React.ReactNode; pie?: string }) {
  return (
    <figure>
      <div className="rule-oscuro" />
      <div className="grid grid-cols-2 gap-x-8 gap-y-8 py-7 sm:grid-cols-4">{children}</div>
      <div className="rule-oscuro" />
      {pie ? (
        <figcaption className="mt-2.5 font-mono text-[11px] text-bone-400">{pie}</figcaption>
      ) : null}
    </figure>
  )
}

export function Seccion({
  titulo,
  nota,
  children,
}: {
  titulo: string
  nota?: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-14">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="rotulo-suave text-xl text-bone-50">{titulo}</h2>
        {nota ? <p className="font-mono text-[11px] text-bone-400">{nota}</p> : null}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  )
}

/** El enlace al otro panel, al pie de cada uno. */
export function OtroPanel({ href, nombre }: { href: string; nombre: string }) {
  return (
    <Link
      href={href}
      className="group mt-14 inline-flex items-center gap-1.5 rounded-full border border-ink-700 px-4 py-2 text-sm text-bone-200 transition-colors hover:border-azul-claro hover:text-azul-claro"
    >
      {nombre}
      <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
    </Link>
  )
}
