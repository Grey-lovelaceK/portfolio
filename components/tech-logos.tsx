import * as si from 'simple-icons'

/**
 * Los logos del stack.
 *
 * Vienen de Simple Icons (los trazados son CC0): son las marcas reales, no
 * aproximaciones dibujadas a ojo, y todas comparten grilla y grosor, que es
 * lo que impide que una fila de logos se vea como un collage.
 *
 * Se pintan en crema y toman su color de marca al pasar el mouse. Pintarlos
 * a color de entrada convierte la sección en un arcoíris de marcas ajenas y
 * le roba el mundo a la página; en crema son una familia, y el color aparece
 * como respuesta a un gesto.
 *
 * Lo que la librería no trae —AWS retiró su marca del set, y SQL, Django REST
 * o «Tool calling» no son productos con logo— se muestra igual, con su nombre
 * sobre un hueco del mismo tamaño. Un stack con agujeros es honesto; inventar
 * un logo no lo es.
 */

type Icono = { path: string; hex: string }

const MAPA: Record<string, string> = {
  PHP: 'siPhp',
  Python: 'siPython',
  TypeScript: 'siTypescript',
  JavaScript: 'siJavascript',
  Laravel: 'siLaravel',
  'Django REST': 'siDjango',
  Fastify: 'siFastify',
  Flask: 'siFlask',
  'Node.js': 'siNodedotjs',
  Vue: 'siVuedotjs',
  React: 'siReact',
  'Next.js': 'siNextdotjs',
  Astro: 'siAstro',
  Tailwind: 'siTailwindcss',
  PostgreSQL: 'siPostgresql',
  MySQL: 'siMysql',
  Supabase: 'siSupabase',
  Neon: 'siNeon',
  Linux: 'siLinux',
  nginx: 'siNginx',
  Docker: 'siDocker',
  Vercel: 'siVercel',
  Git: 'siGit',
  Claude: 'siClaude',
  'GitHub Copilot': 'siGithubcopilot',
}

/**
 * Marcas cuyo color oficial es blanco o casi: invisibles sobre el papel
 * hueso, así que se oscurecen hasta la tinta del sitio. Antes esta tabla
 * hacía lo contrario —aclaraba las negras sobre fondo oscuro—; al pasar la
 * página a papel el problema se dio vuelta.
 */
const SOBRE_CLARO: Record<string, string> = {
  siNextdotjs: '#15171c',
  siVercel: '#15171c',
  siFastify: '#15171c',
  siFlask: '#15171c',
  siExpress: '#15171c',
  siSqlite: '#1f3b57',
}

export function logoDe(nombre: string): Icono | null {
  const clave = MAPA[nombre]
  if (!clave) return null
  const icono = (si as unknown as Record<string, { path: string; hex: string } | undefined>)[clave]
  if (!icono) return null
  return { path: icono.path, hex: SOBRE_CLARO[clave] ?? `#${icono.hex}` }
}

export function TechLogo({ nombre }: { nombre: string }) {
  const icono = logoDe(nombre)

  return (
    <li className="group flex w-[5.5rem] flex-col items-center gap-2 text-center">
      <span className="flex h-11 w-11 items-center justify-center">
        {icono ? (
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="h-7 w-7 fill-ink-500 transition-[fill,transform] duration-300 ease-out group-hover:scale-110 group-hover:fill-[var(--marca)]"
            style={{ ['--marca' as string]: icono.hex }}
          >
            <path d={icono.path} />
          </svg>
        ) : (
          /* Sin logo: un hueco del mismo tamaño con la inicial, para que la
             fila no se desarme donde falta una marca. */
          <span
            aria-hidden
            className="flex h-7 w-7 items-center justify-center rounded-sm border border-bone-400 font-mono text-[11px] text-ink-500 transition-colors duration-300 group-hover:border-azul group-hover:text-azul"
          >
            {nombre.slice(0, 2).toLowerCase()}
          </span>
        )}
      </span>
      <span className="text-[11px] leading-tight text-ink-500 transition-colors duration-300 group-hover:text-ink-900">
        {nombre}
      </span>
    </li>
  )
}
