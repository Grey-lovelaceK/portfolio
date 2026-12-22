import { CASE_STUDIES, PROJECTS, STACK } from '@/lib/projects'
import { LiveReading, readRelay, readAgentConsole, combine } from '@/components/live-reading'
import { ArrowUpRight } from '@/components/icons'
import { TechLogo } from '@/components/tech-logos'
import { DIAGRAMAS } from '@/components/diagrams'
import { SITIOS } from '@/lib/sites'
import Image from 'next/image'

// Las cifras en vivo se revalidan cada 5 minutos: frescas, sin golpear las
// APIs de los proyectos en cada visita.
export const revalidate = 300

const EMAIL = 'greyc9404@gmail.com'
const GITHUB = 'https://github.com/Grey-lovelaceK'
const LINKEDIN = 'https://www.linkedin.com/in/cristian-florez-revilla/'

export default async function Home() {
  // En paralelo: una API lenta no debe retrasar a la otra.
  const [relay, agentConsole] = await Promise.all([readRelay(), readAgentConsole()])
  const readings: Record<string, Awaited<ReturnType<typeof readRelay>>> = {
    relay,
    'agent-console': agentConsole,
  }
  const sources: Record<string, string> = {
    relay: 'relay-steel-six-91.vercel.app',
    'agent-console': 'agent-console-rouge.vercel.app',
  }
  const resumen = combine(relay, agentConsole)

  return (
    <main className="mx-auto w-full max-w-5xl px-6 pb-32 sm:px-10">
      {/* ======================================================== apertura */}
      <header className="pt-24 sm:pt-36">
        <p
          className="rise rotulo max-w-[16ch] text-[clamp(3.25rem,11vw,7.5rem)] text-cream-50"
          style={{ animationDelay: '60ms' }}
        >
          Dos sistemas míos
          <br />
          están corriendo
          <br />
          <em className="not-italic text-signal">ahora mismo.</em>
        </p>

        <p
          className="rise mt-10 max-w-[52ch] text-pretty text-[clamp(1.15rem,2.1vw,1.4rem)] leading-[1.6] text-cream-200"
          style={{ animationDelay: '200ms' }}
        >
          Las cifras de abajo no son capturas. Se leen de la API de cada uno cada vez que alguien
          abre esta página, y si uno se cae el bloque desaparece en vez de mentir.
        </p>

        {resumen ? (
          <div className="rise" style={{ animationDelay: '320ms' }}>
            <LiveReading readings={resumen} source="sus dos APIs" />
          </div>
        ) : (
          <div className="rise mt-8" style={{ animationDelay: '320ms' }}>
            <div className="rule" />
            <p className="py-6 text-cream-400">
              Ninguno de los dos sistemas respondió en este momento. Los casos de abajo siguen en
              pie; las cifras vuelven cuando vuelvan ellos.
            </p>
            <div className="rule" />
          </div>
        )}

        <div
          className="rise mt-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          style={{ animationDelay: '440ms' }}
        >
          <div>
            <h1 className="rotulo-suave text-[clamp(1.75rem,3vw,2.25rem)] text-cream-50">
              Cristian Florez Revilla
            </h1>
            <p className="mt-2 text-cream-400">
              Desarrollador full-stack · Santiago, Chile ·{' '}
              <span className="text-savia">disponible</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Action href={`mailto:${EMAIL}`} primary>
              Escribirme
            </Action>
            <Action href="/CV-Cristian-Florez-Revilla.pdf">CV</Action>
            <Action href={GITHUB}>GitHub</Action>
            <Action href={LINKEDIN}>LinkedIn</Action>
          </div>
        </div>

        <p
          className="rise mt-16 max-w-[68ch] text-pretty text-lg leading-relaxed text-cream-200"
          style={{ animationDelay: '560ms' }}
        >
          Sostengo en producción los sistemas propios de un grupo de retail y distribución: el
          punto donde el ERP, el e-commerce y la analítica tienen que hablarse sin romperse, todos
          los días, con plata de verdad pasando por el medio.{' '}
          <span className="text-cream-400">
            Lo que sé hacer no es escribir una función: es que un proceso que corre solo a las
            cuatro de la mañana falle de una forma que alguien pueda arreglar a las nueve.
          </span>
        </p>
      </header>

      {/* =================================================== casos de estudio */}
      <section className="mt-24 sm:mt-32">
        <div className="space-y-28 sm:space-y-40">
          {CASE_STUDIES.map((c) => (
            <article key={c.slug}>
              <div className="rule" />

              <div className="grid gap-x-12 gap-y-6 pt-8 lg:grid-cols-[1fr_2.1fr]">
                <div className="lg:sticky lg:top-12 lg:self-start">
                  <h2 className="rotulo text-[clamp(2.5rem,5.5vw,3.75rem)] text-cream-50">
                    {c.name}
                  </h2>
                  <p className="mt-3 text-pretty leading-relaxed text-cream-400">{c.tagline}</p>

                  <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-cream-600">
                    {c.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <Action href={c.demo} primary>
                      Ver funcionando
                    </Action>
                    <Action href={c.repo}>Código</Action>
                  </div>
                </div>

                <div>
                  {readings[c.slug] ? (
                    <div className="mb-10 lg:-mt-2">
                      <LiveReading readings={readings[c.slug]!} source={sources[c.slug]} />
                    </div>
                  ) : null}

                  <p className="text-pretty text-xl leading-relaxed text-cream-50 sm:text-[1.4rem] sm:leading-[1.55]">
                    {c.problem}
                  </p>

                  {DIAGRAMAS[c.slug]
                    ? (() => {
                        const Diagrama = DIAGRAMAS[c.slug]!
                        return <Diagrama />
                      })()
                    : null}

                  {c.imagen ? (
                    <a href={c.demo} className="group mt-10 block" rel="noreferrer noopener">
                      <div className="overflow-hidden rounded-sm border border-ink-800 transition-colors duration-300 group-hover:border-cream-600">
                        <Image
                          src={c.imagen}
                          alt={`${c.name} funcionando`}
                          width={1440}
                          height={900}
                          sizes="(min-width: 1024px) 60vw, 92vw"
                          className="h-auto w-full"
                        />
                      </div>
                    </a>
                  ) : null}

                  <div className="mt-12">
                    <h3 className="rotulo-suave text-xl text-cream-50">Decisiones</h3>
                    <ol className="mt-5 space-y-7">
                      {c.decisions.map((d, i) => (
                        <li key={d.title} className="grid grid-cols-[2ch_1fr] gap-x-5">
                          <span className="pt-[5px] font-mono text-xs text-anil">
                            {i + 1}
                          </span>
                          <div>
                            <p className="font-medium text-cream-50">{d.title}</p>
                            <p className="mt-1.5 text-pretty leading-relaxed text-cream-400">
                              {d.body}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-12">
                    <h3 className="rotulo-suave text-xl text-cream-50">Lo que se midió</h3>
                    <ul className="mt-5 space-y-5">
                      {c.measured.map((m) => (
                        <li
                          key={m}
                          className="text-pretty leading-relaxed text-cream-200 [text-indent:-1.15rem] [padding-left:1.15rem]"
                        >
                          <span aria-hidden className="pr-[0.5rem] font-mono text-savia">
                            ·
                          </span>
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =============================================== de cara al cliente */}
      <section className="mt-32 sm:mt-44">
        <div className="rule" />
        <h2 className="rotulo pt-8 text-[clamp(2.5rem,5.5vw,3.75rem)] text-cream-50">
          De cara al cliente
        </h2>
        <p className="mt-6 max-w-[62ch] text-pretty text-lg leading-relaxed text-cream-200">
          Seis tiendas en producción de un grupo de retail y distribución. No son maquetas: las
          imágenes se toman del sitio vivo.{' '}
          <span className="text-cream-400">
            Los paneles internos con los que trabajo todos los días —pedidos, ventas, clientes— no
            están acá, y no por estética: tienen datos de personas y de negocio que no me
            corresponde publicar.
          </span>
        </p>

        <ul className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2">
          {SITIOS.map((s) => (
            <li key={s.dominio}>
              <a
                href={s.url}
                className="group block focus-visible:outline-none"
                rel="noreferrer noopener"
              >
                <div className="overflow-hidden rounded-sm border border-ink-800 bg-ink-900 transition-colors duration-300 group-hover:border-cream-600">
                  <Image
                    src={s.imagen}
                    alt={`Portada de ${s.dominio}`}
                    width={1440}
                    height={900}
                    sizes="(min-width: 640px) 42vw, 90vw"
                    className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <h3 className="rotulo-suave mt-5 text-xl text-cream-50">{s.nombre}</h3>
                <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-anil">
                  {s.dominio}
                  <ArrowUpRight className="h-2.5 w-2.5 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
                </p>
              </a>
              <p className="mt-3 text-pretty leading-relaxed text-cream-200">{s.rol}</p>
              <p className="mt-2 text-pretty leading-relaxed text-cream-400">{s.trabajo}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ================================================== otros proyectos */}
      <section className="mt-32 sm:mt-44">
        <div className="rule" />
        <h2 className="rotulo pt-8 text-[clamp(2.5rem,5.5vw,3.75rem)] text-cream-50">
          Lo demás que construí
        </h2>

        <ul className="mt-10">
          {PROJECTS.map((p) => (
            <li key={p.name} className="border-t border-ink-850 py-10 first:border-t-0 first:pt-0">
              <div className="grid gap-x-12 gap-y-5 lg:grid-cols-[1fr_2.1fr]">
                <div>
                  {p.image ? (
                    <div className="mb-4 overflow-hidden rounded-sm border border-ink-800">
                      <Image
                        src={p.image}
                        alt={`${p.name} en pantalla`}
                        width={1440}
                        height={900}
                        sizes="(min-width: 1024px) 30vw, 92vw"
                        className="h-auto w-full"
                      />
                    </div>
                  ) : null}
                  <h3 className="rotulo-suave text-pretty text-lg leading-snug text-cream-50">
                    {p.name}
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-cream-600">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-pretty leading-relaxed text-cream-400">{p.description}</p>
                  {p.demo || p.repo ? (
                    <p className="mt-3 flex flex-wrap gap-5 text-sm">
                      {p.demo ? <Quiet href={p.demo}>ver sitio</Quiet> : null}
                      {p.repo ? <Quiet href={p.repo}>código</Quiet> : null}
                    </p>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ============================================================ stack */}
      <section className="mt-32 sm:mt-44">
        <div className="rule" />
        <h2 className="rotulo pt-8 text-[clamp(2.5rem,5.5vw,3.75rem)] text-cream-50">
          Con qué trabajo
        </h2>
        <dl className="mt-12 space-y-10">
          {STACK.map((g) => (
            <div key={g.group} className="grid gap-x-12 gap-y-4 lg:grid-cols-[1fr_2.1fr]">
              <dt className="font-mono text-xs leading-6 tracking-wide text-cream-600 lg:pt-1">
                {g.group}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-x-4 gap-y-7">
                  {g.items.map((i) => (
                    <TechLogo key={i} nombre={i} />
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ========================================================= contacto */}
      <footer className="mt-28 sm:mt-36">
        <div className="rule" />
        <p className="rotulo max-w-[15ch] pt-10 text-[clamp(2.75rem,7.5vw,5rem)] text-cream-50">
          Abierto a un rol full-stack.
        </p>
        <p className="mt-6 max-w-[58ch] text-pretty text-lg leading-relaxed text-cream-400">
          Backend con datos de verdad, integraciones que tienen que cuadrar, y sistemas que alguien
          va a tener que mantener después de mí.
        </p>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <Action href={`mailto:${EMAIL}`} primary>
            {EMAIL}
          </Action>
          <Action href={LINKEDIN}>LinkedIn</Action>
          <Action href={GITHUB}>GitHub</Action>
        </div>

        <p className="mt-20 font-mono text-[11px] leading-relaxed text-cream-600">
          Next.js sobre Vercel. El código de esta página está en{' '}
          <a
            className="underline decoration-ink-700 transition-colors hover:text-cream-400 hover:decoration-cream-600"
            href={`${GITHUB}/portfolio`}
          >
            github.com/Grey-lovelaceK/portfolio
          </a>
          .
        </p>
      </footer>
    </main>
  )
}

function Action({
  href,
  children,
  primary,
}: {
  href: string
  children: React.ReactNode
  primary?: boolean
}) {
  return (
    <a
      href={href}
      className={
        primary
          ? 'rounded-full bg-signal px-4 py-2 text-sm font-medium text-ink-950 transition-colors duration-200 hover:bg-cream-50'
          : 'rounded-full border border-ink-700 px-4 py-2 text-sm text-cream-200 transition-colors duration-200 hover:border-cream-600 hover:text-cream-50'
      }
    >
      {children}
    </a>
  )
}

function Quiet({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-1 text-cream-400 underline decoration-ink-700 transition-colors duration-200 hover:text-anil hover:decoration-anil/50"
    >
      {children}
      <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
    </a>
  )
}
