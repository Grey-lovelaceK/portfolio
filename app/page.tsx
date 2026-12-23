import { CASE_STUDIES, PROJECTS, STACK } from '@/lib/projects'
import { LiveReading, readRelay, readAgentConsole, combine } from '@/components/live-reading'
import { ArrowUpRight } from '@/components/icons'
import { TechLogo } from '@/components/tech-logos'
import { DIAGRAMAS } from '@/components/diagrams'
import { SITIOS, TOTAL_PRODUCTOS } from '@/lib/sites'
import Image from 'next/image'
import Link from 'next/link'

// Las cifras en vivo se revalidan cada 5 minutos: frescas, sin golpear las
// APIs de los proyectos en cada visita.
export const revalidate = 300

const EMAIL = 'greyc9404@gmail.com'
const GITHUB = 'https://github.com/Grey-lovelaceK'
const LINKEDIN = 'https://www.linkedin.com/in/cristian-florez-revilla/'

/** El ancho de texto del sitio. Una sola medida, para que nada baile. */
const CAJA = 'mx-auto w-full max-w-5xl px-6 sm:px-10'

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
    <>
      {/* ===================================================== barra superior
          Los tres segundos que todos los portafolios resuelven y el anterior
          no: quién es y dónde escribirle, sin bajar. No lleva menú de
          secciones — la página es una sola y el menú sería decorado. */}
      <div className="sticky top-0 z-40 border-b border-bone-300 bg-bone-100/85 backdrop-blur-sm">
        <div className={`${CAJA} flex h-14 items-center justify-between gap-4`}>
          <span className="rotulo-suave text-[15px] tracking-tight">Cristian Florez Revilla</span>
          <nav className="flex items-center gap-5 text-[13px]">
            <a
              className="hidden text-ink-700 transition-colors hover:text-azul sm:inline"
              href={GITHUB}
            >
              GitHub
            </a>
            <a
              className="hidden text-ink-700 transition-colors hover:text-azul sm:inline"
              href={LINKEDIN}
            >
              LinkedIn
            </a>
            <a
              className="rounded-full bg-azul-vivo px-3.5 py-1.5 font-medium text-white transition-colors hover:bg-ink-900"
              href={`mailto:${EMAIL}`}
            >
              Escribirme
            </a>
          </nav>
        </div>
      </div>

      <main>
        {/* ========================================================= apertura */}
        <header className={`${CAJA} pt-14 sm:pt-20`}>
          <p
            className="rise font-mono text-xs tracking-wide text-ink-500"
            style={{ animationDelay: '40ms' }}
          >
            Santiago de Chile
            <span className="mx-2 text-bone-400">·</span>
            <span className="text-verde">disponible para un rol full-stack</span>
          </p>

          {/* El titular y el retrato comparten fila y se alinean arriba: la
              foto no es un pie de página del texto, es la otra mitad de la
              presentación. Los cortes de línea los decide el ancho, no un
              <br/> — con uno fijo el titular se desarma en cuanto cambia el
              tamaño de la ventana, que fue exactamente lo que pasó. */}
          <div className="mt-6 grid items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_15rem]">
            <h1
              className="rise rotulo max-w-[13ch] text-balance text-[clamp(2.5rem,7vw,5rem)]"
              style={{ animationDelay: '110ms' }}
            >
              Construyo y sostengo los sistemas que una empresa usa{' '}
              <em className="not-italic text-azul">todos los días.</em>
            </h1>

            <figure
              className="rise grupo-retrato order-first w-[9.5rem] lg:order-none lg:w-full"
              style={{ animationDelay: '160ms' }}
            >
              <div className="overflow-hidden rounded-[1.75rem] border border-bone-300 bg-bone-200">
                <Image
                  src="/retrato/cristian.jpg"
                  alt="Cristian Florez Revilla"
                  width={2000}
                  height={2000}
                  priority
                  sizes="(min-width: 1024px) 15rem, 9.5rem"
                  className="retrato h-auto w-full"
                />
              </div>
            </figure>
          </div>

          <p
            className="rise mt-9 max-w-[58ch] text-pretty text-[clamp(1.05rem,1.8vw,1.25rem)] leading-[1.6] text-ink-700"
            style={{ animationDelay: '200ms' }}
          >
            Desarrollador full-stack. Seis tiendas en producción, el ERP que las abastece y la
            analítica que las mide: el punto donde todo eso tiene que hablarse sin romperse, con
            plata de verdad pasando por el medio. Lo construyo con agentes de IA, sobre un arnés
            que escribí para que no rompan nada.
          </p>

          <div
            className="rise mt-8 flex flex-wrap items-center gap-2.5"
            style={{ animationDelay: '290ms' }}
          >
            <Action href={`mailto:${EMAIL}`} primary>
              {EMAIL}
            </Action>
            <Action href="/CV-Cristian-Florez-Revilla.pdf">Descargar CV</Action>
          </div>
        </header>

        {/* ===================================== la cinta de cifras duras
            Reemplaza al contador de vanidad que llevan todos los templates
            ("+500 proyectos"). Cada número de acá se puede verificar desde
            afuera: el catálogo contando el sitemap de cada tienda, y los dos
            sistemas pidiéndole a su propia API. */}
        <section className={`${CAJA} mt-20 sm:mt-28`}>
          <div className="rule" />
          <dl className="grid grid-cols-2 gap-x-8 gap-y-9 py-9 sm:grid-cols-4">
            <Cifra valor="6" rotulo="tiendas en producción" />
            <Cifra
              valor={TOTAL_PRODUCTOS.toLocaleString('es-CL')}
              rotulo="productos publicados"
              nota="contados en sus sitemaps"
              tinta="text-azul"
            />
            <Cifra valor="2" rotulo="sistemas propios corriendo" tinta="text-azul" />
            {/* 2 y no 4: la fecha sale del CV, y cuenta desde que el cargo es de
                desarrollo (ene 2025 → hoy), no desde el ingreso a la empresa
                (ene 2023, operaciones). Un número de años inflado es justo la
                clase de cifra que el resto de esta página existe para no tener. */}
            <Cifra valor="2" rotulo="años sosteniendo producción" />
          </dl>
          <div className="rule" />
          <p className="pt-3 font-mono text-[11px] text-ink-500">
            medido el 22-dic-2026 · el catálogo se puede recontar desde el sitemap de cada tienda
          </p>
        </section>

        {/* ==================================================== en vivo */}
        <section className={`${CAJA} mt-20 sm:mt-28`}>
          <h2 className="rotulo text-[clamp(2rem,4.5vw,3rem)]">
            Dos de esos sistemas son míos,
            <br />y están corriendo ahora.
          </h2>
          <p className="mt-6 max-w-[58ch] text-pretty text-lg leading-relaxed text-ink-700">
            Las cifras de abajo no son capturas. Se leen de la API de cada uno cada vez que alguien
            abre esta página, y si uno se cae el bloque desaparece en vez de mentir.
          </p>

          {resumen ? (
            <LiveReading readings={resumen} source="sus dos APIs" />
          ) : (
            <div className="mt-8">
              <div className="rule" />
              <p className="py-6 text-ink-500">
                Ninguno de los dos sistemas respondió en este momento. Los casos de abajo siguen en
                pie; las cifras vuelven cuando vuelvan ellos.
              </p>
              <div className="rule" />
            </div>
          )}
        </section>

        {/* ================================================ el arnés de agentes
            Va acá, antes de los casos, porque es el cómo de todo lo que sigue.
            Y va con los nombres de los chequeos, no con la palabra "IA" suelta:
            "trabajo con agentes" lo dice cualquiera: lo que no dice cualquiera
            es qué pasa cuando el agente se equivoca. */}
        <section className={`${CAJA} mt-20 sm:mt-28`}>
          <h2 className="rotulo text-[clamp(2rem,4.5vw,3rem)]">
            Trabajo con agentes de IA.
            <br />
            El arnés que los frena lo escribí yo.
          </h2>
          <p className="mt-6 max-w-[62ch] text-pretty text-lg leading-relaxed text-ink-700">
            Todo lo de esta página se construyó con Claude Code, Cursor y Copilot en el flujo
            diario. Eso solo no es una habilidad: lo que decide si sirve o arruina un sistema en
            producción es qué lo detiene cuando se equivoca. Esa parte es código mío, no una
            instrucción en el prompt.
          </p>
          <div className="mt-9">
            <div className="rule" />
            <dl className="grid gap-x-8 gap-y-7 py-8 sm:grid-cols-3">
              {[
                {
                  t: 'Lectura por defecto',
                  d: 'Toda mutación de base de datos, tienda o servidor exige aprobación explícita y pasa antes por un dry-run. El agente propone; la ejecución es una decisión humana.',
                },
                {
                  t: '13 chequeos que bloquean',
                  d: 'Un verificador propio audita el contexto del proyecto en cada cierre: topes, punteros rotos, hechos sin verificar que alimentan una mutación. Si falla, no entra.',
                },
                {
                  t: 'Dos ventanas no se pisan',
                  d: 'Control de escritura concurrente entre sesiones y un hook de pre-commit que aborta el commit que borra archivos o toca de más. Nació de medir un commit que se llevó 52.',
                },
              ].map((x) => (
                <div key={x.t}>
                  <dt className="rotulo-suave text-lg">{x.t}</dt>
                  <dd className="mt-2 text-pretty leading-relaxed text-ink-700">{x.d}</dd>
                </div>
              ))}
            </dl>
            <div className="rule" />
          </div>
        </section>

        {/* =============================================== casos de estudio
            Cada caso ocupa una banda a ancho completo y alternan papel y
            tinta. La alternancia hace el trabajo que antes hacía un título:
            se ve de un vistazo que son dos piezas distintas y del mismo
            rango, sin numerarlas ni anunciarlas. */}
        {CASE_STUDIES.map((c, idx) => {
          const oscuro = idx % 2 === 1
          const Diagrama = DIAGRAMAS[c.slug]
          return (
            <section
              key={c.slug}
              className={`mt-24 py-20 sm:mt-32 sm:py-28 ${
                oscuro ? 'bg-ink-900 text-bone-200' : 'border-y border-bone-300 bg-bone-50'
              }`}
            >
              <article className={CAJA}>
                <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[1fr_2.1fr]">
                  <div className="lg:sticky lg:top-24 lg:self-start">
                    <p
                      className={`font-mono text-xs ${oscuro ? 'text-bone-400' : 'text-ink-500'}`}
                    >
                      {String(idx + 1).padStart(2, '0')} — sistema propio
                    </p>
                    <h2
                      className={`rotulo mt-3 text-[clamp(2.25rem,5vw,3.5rem)] ${
                        oscuro ? 'text-bone-50' : 'text-ink-900'
                      }`}
                    >
                      {c.name}
                    </h2>
                    <p
                      className={`mt-3 text-pretty leading-relaxed ${
                        oscuro ? 'text-bone-300' : 'text-ink-700'
                      }`}
                    >
                      {c.tagline}
                    </p>

                    <ul
                      className={`mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] ${
                        oscuro ? 'text-bone-400' : 'text-ink-500'
                      }`}
                    >
                      {c.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <Action href={c.demo} primary oscuro={oscuro}>
                        Ver funcionando
                      </Action>
                      <Action href={c.repo} oscuro={oscuro}>
                        Código
                      </Action>
                    </div>
                  </div>

                  <div>
                    {readings[c.slug] ? (
                      <div className="mb-10 lg:-mt-2">
                        <LiveReading
                          readings={readings[c.slug]!}
                          source={sources[c.slug]}
                          oscuro={oscuro}
                        />
                      </div>
                    ) : null}

                    <p
                      className={`text-pretty text-xl leading-relaxed sm:text-[1.35rem] sm:leading-[1.55] ${
                        oscuro ? 'text-bone-50' : 'text-ink-900'
                      }`}
                    >
                      {c.problem}
                    </p>

                    {Diagrama ? <Diagrama oscuro={oscuro} /> : null}

                    {c.imagen ? (
                      <a href={c.demo} className="group mt-10 block" rel="noreferrer noopener">
                        <div
                          className={`overflow-hidden rounded-lg border transition-colors duration-300 ${
                            oscuro
                              ? 'border-ink-700 group-hover:border-bone-400'
                              : 'border-bone-300 group-hover:border-azul'
                          }`}
                        >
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
                      <h3
                        className={`rotulo-suave text-xl ${oscuro ? 'text-bone-50' : 'text-ink-900'}`}
                      >
                        Decisiones
                      </h3>
                      <ol className="mt-5 space-y-7">
                        {c.decisions.map((d, i) => (
                          <li key={d.title} className="grid grid-cols-[2ch_1fr] gap-x-5">
                            <span
                              className={`cifra pt-[5px] font-mono text-xs ${
                                oscuro ? 'text-azul-claro' : 'text-azul'
                              }`}
                            >
                              {i + 1}
                            </span>
                            <div>
                              <p className={`font-medium ${oscuro ? 'text-bone-50' : 'text-ink-900'}`}>
                                {d.title}
                              </p>
                              <p
                                className={`mt-1.5 text-pretty leading-relaxed ${
                                  oscuro ? 'text-bone-300' : 'text-ink-700'
                                }`}
                              >
                                {d.body}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="mt-12">
                      <h3
                        className={`rotulo-suave text-xl ${oscuro ? 'text-bone-50' : 'text-ink-900'}`}
                      >
                        Lo que se midió
                      </h3>
                      <ul className="mt-5 space-y-5">
                        {c.measured.map((m) => (
                          <li
                            key={m}
                            className={`text-pretty leading-relaxed [padding-left:1.15rem] [text-indent:-1.15rem] ${
                              oscuro ? 'text-bone-200' : 'text-ink-700'
                            }`}
                          >
                            <span
                              aria-hidden
                              className={`pr-[0.5rem] font-mono ${
                                oscuro ? 'text-verde-claro' : 'text-verde'
                              }`}
                            >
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
            </section>
          )
        })}

        {/* =============================================== de cara al cliente */}
        <section className={`${CAJA} mt-28 sm:mt-36`}>
          <h2 className="rotulo text-[clamp(2.25rem,5vw,3.5rem)]">De cara al cliente</h2>
          <p className="mt-6 max-w-[64ch] text-pretty text-lg leading-relaxed text-ink-700">
            Seis tiendas en producción de un grupo de retail y distribución. No son maquetas: las
            imágenes se toman del sitio vivo y el catálogo de cada una está contado.{' '}
            <span className="text-ink-500">
              Lo que no está acá es la trastienda: los paneles con los que trabajo todos los días
              tienen pedidos, clientes y montos que no me corresponde publicar. Esos los volví a
              escribir con datos inventados, más abajo.
            </span>
          </p>

          <ul className="mt-14 grid gap-x-10 gap-y-16 sm:grid-cols-2">
            {SITIOS.map((s) => (
              <li key={s.dominio}>
                <a
                  href={s.url}
                  className="group block focus-visible:outline-none"
                  rel="noreferrer noopener"
                >
                  <div className="overflow-hidden rounded-lg border border-bone-300 bg-bone-50 transition-colors duration-300 group-hover:border-azul">
                    <Image
                      src={s.imagen}
                      alt={`Portada de ${s.dominio}`}
                      width={1440}
                      height={900}
                      sizes="(min-width: 640px) 42vw, 90vw"
                      className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="rotulo-suave text-xl">{s.nombre}</h3>
                    <p className="cifra shrink-0 font-mono text-[13px] text-azul">
                      {s.productos.toLocaleString('es-CL')}
                      <span className="ml-1 text-[11px] text-ink-500">productos</span>
                    </p>
                  </div>
                  <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-ink-500 transition-colors group-hover:text-azul">
                    {s.dominio}
                    <ArrowUpRight className="h-2.5 w-2.5 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
                  </p>
                </a>
                <p className="mt-3 text-pretty leading-relaxed text-ink-900">{s.rol}</p>
                <p className="mt-2 text-pretty leading-relaxed text-ink-700">{s.trabajo}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ================================================ análisis y gestión
            La contracara de las vitrinas: la parte del trabajo que vive detrás
            del mostrador y que por definición no se puede enseñar. En vez de
            describirla, acá está escrita de nuevo con un negocio inventado. */}
        <section className={`${CAJA} mt-28 sm:mt-36`}>
          <h2 className="rotulo text-[clamp(2.25rem,5vw,3.5rem)]">Análisis y gestión</h2>
          <p className="mt-6 max-w-[64ch] text-pretty text-lg leading-relaxed text-ink-700">
            La mitad del trabajo no se ve desde la calle: decidir qué reponer antes del quiebre,
            saber qué deja margen y qué lo come, y que el mesón sepa cuál pedido lleva cuatro
            horas trabado. Los dos sistemas que hacen eso los escribí y los mantengo yo, pero sus
            pantallas están llenas de pedidos, clientes y montos reales. Así que{' '}
            <span className="text-ink-900">
              reproduje la interfaz de cada uno sobre un negocio inventado
            </span>
            : misma estructura, mismo tema, mismos colores; otros datos.
          </p>

          <ul className="mt-12 grid gap-10 sm:grid-cols-2">
            {[
              {
                href: '/demo/analitica',
                imagen: '/capturas/demo-analitica.jpg',
                nombre: 'Panel de inteligencia',
                que: 'Venta del mes contra el anterior, el día a día, el peso de cada canal, qué rota y qué se va a quebrar.',
                detalle:
                  'Laravel + Inertia + Vue en el original; acá la misma interfaz en Next. Tema claro, cifras en Palanquin Dark, serie de 30 días en SVG sin librería de gráficos.',
              },
              {
                href: '/demo/gestion',
                imagen: '/capturas/demo-gestion.jpg',
                nombre: 'Intranet del mesón',
                que: 'La cola de pedidos ordenada por tiempo de espera, con lo que se trabó arriba de todo.',
                detalle:
                  'Vive abierta el día entero en el monitor del mostrador, y por eso es oscura. Menú agrupado por lo que vas a hacer, pastillas de pendientes y quién opera al pie.',
              },
            ].map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="group block">
                  {/* El panel es oscuro y el papel es claro: el borde en tinta
                      lo sostiene en vez de dejarlo flotando sobre el hueso. */}
                  <div className="overflow-hidden rounded-lg border border-ink-800 bg-ink-900 transition-colors duration-300 group-hover:border-azul">
                    <Image
                      src={p.imagen}
                      alt={`Pantalla del panel de ${p.nombre.toLowerCase()}`}
                      width={1442}
                      height={840}
                      sizes="(min-width: 640px) 42vw, 90vw"
                      className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <h3 className="rotulo-suave mt-5 flex items-center gap-1.5 text-xl transition-colors group-hover:text-azul">
                    {p.nombre}
                    <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
                  </h3>
                  <p className="mt-3 text-pretty leading-relaxed text-ink-900">{p.que}</p>
                  <p className="mt-2 text-pretty leading-relaxed text-ink-700">{p.detalle}</p>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-[64ch] border-l border-ambar pl-4 text-pretty leading-relaxed text-ink-700">
            <span className="text-ambar">El negocio y los datos son inventados</span>, y cada
            panel lo dice en una franja fija antes de la primera cifra. Lo que sí es real es la
            interfaz: cómo está armada una pantalla de trabajo, qué se pone primero, qué se mide y
            qué decisión habilita. Cada panel cierra explicando por qué quedó así.
          </p>
        </section>

        {/* ==================================================== otros proyectos */}
        <section className={`${CAJA} mt-28 sm:mt-36`}>
          <div className="rule" />
          <h2 className="rotulo pt-8 text-[clamp(2.25rem,5vw,3.5rem)]">Lo demás que construí</h2>

          <ul className="mt-10">
            {PROJECTS.map((p) => (
              <li
                key={p.name}
                className="border-t border-bone-300 py-10 first:border-t-0 first:pt-0"
              >
                <div className="grid gap-x-12 gap-y-5 lg:grid-cols-[1fr_2.1fr]">
                  <div>
                    {p.image ? (
                      <div className="mb-4 overflow-hidden rounded-lg border border-bone-300">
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
                    <h3 className="rotulo-suave text-pretty text-lg leading-snug">{p.name}</h3>
                    <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-ink-500">
                      {p.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-pretty leading-relaxed text-ink-700">{p.description}</p>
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
        <section className={`${CAJA} mt-28 sm:mt-36`}>
          <div className="rule" />
          <h2 className="rotulo pt-8 text-[clamp(2.25rem,5vw,3.5rem)]">Con qué trabajo</h2>
          <dl className="mt-12 space-y-10">
            {STACK.map((g) => (
              <div key={g.group} className="grid gap-x-12 gap-y-4 lg:grid-cols-[1fr_2.1fr]">
                <dt className="font-mono text-xs leading-6 tracking-wide text-ink-500 lg:pt-1">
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
        <footer className="mt-28 bg-ink-900 py-24 text-bone-200 sm:mt-36">
          <div className={CAJA}>
            <div className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-[1fr_11rem]">
              <div>
                {/* El guion de "full-stack" es un guion duro (U+2011): con el
                    guion normal el navegador partía la palabra al final de la
                    línea y el cierre de la página decía "full‑ / stack." */}
                <p className="rotulo max-w-[13ch] text-[clamp(2.5rem,6.5vw,4.5rem)] text-bone-50">
                  Abierto a un rol full&#8209;stack.
                </p>
                <p className="mt-6 max-w-[58ch] text-pretty text-lg leading-relaxed text-bone-300">
                  Backend con datos de verdad, integraciones que tienen que cuadrar, y sistemas que
                  alguien va a tener que mantener después de mí.
                </p>
                <div className="mt-9 flex flex-wrap gap-2.5">
                  <Action href={`mailto:${EMAIL}`} primary oscuro>
                    {EMAIL}
                  </Action>
                  <Action href={LINKEDIN} oscuro>
                    LinkedIn
                  </Action>
                  <Action href={GITHUB} oscuro>
                    GitHub
                  </Action>
                </div>
              </div>

              <figure className="grupo-retrato order-first lg:order-none">
                <div className="overflow-hidden rounded-full border border-ink-700">
                  <Image
                    src="/retrato/cristian.jpg"
                    alt="Cristian Florez Revilla"
                    width={400}
                    height={400}
                    sizes="11rem"
                    className="retrato h-auto w-full max-w-[9rem] lg:max-w-none"
                  />
                </div>
              </figure>
            </div>

            <div className="rule-oscuro mt-20" />
            <p className="pt-5 font-mono text-[11px] leading-relaxed text-bone-400">
              Next.js sobre Vercel. El código de esta página está en{' '}
              <a
                className="underline decoration-ink-700 transition-colors hover:text-bone-100 hover:decoration-bone-400"
                href={`${GITHUB}/portfolio`}
              >
                github.com/Grey-lovelaceK/portfolio
              </a>
              .
            </p>
          </div>
        </footer>
      </main>
    </>
  )
}

/** Una cifra de la cinta de apertura. */
function Cifra({
  valor,
  rotulo,
  nota,
  tinta = 'text-ink-900',
}: {
  valor: string
  rotulo: string
  nota?: string
  tinta?: string
}) {
  return (
    <div>
      <dd className={`cifra rotulo text-[clamp(2.25rem,5vw,3.25rem)] ${tinta}`}>{valor}</dd>
      <dt className="mt-2 text-[13px] leading-snug text-ink-700">
        {rotulo}
        {nota ? <span className="block text-ink-500">{nota}</span> : null}
      </dt>
    </div>
  )
}

function Action({
  href,
  children,
  primary,
  oscuro,
}: {
  href: string
  children: React.ReactNode
  primary?: boolean
  oscuro?: boolean
}) {
  const base = 'rounded-full px-4 py-2 text-sm transition-colors duration-200'
  if (primary) {
    return (
      <a
        href={href}
        className={`${base} bg-azul-vivo font-medium text-white hover:bg-ink-900 ${
          oscuro ? 'hover:bg-bone-50 hover:text-ink-900' : ''
        }`}
      >
        {children}
      </a>
    )
  }
  return (
    <a
      href={href}
      className={`${base} border ${
        oscuro
          ? 'border-ink-700 text-bone-200 hover:border-bone-400 hover:text-bone-50'
          : 'border-bone-400 text-ink-700 hover:border-azul hover:text-azul'
      }`}
    >
      {children}
    </a>
  )
}

function Quiet({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-1 text-ink-700 underline decoration-bone-400 transition-colors duration-200 hover:text-azul hover:decoration-azul/50"
    >
      {children}
      <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
    </a>
  )
}
