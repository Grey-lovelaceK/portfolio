export interface CaseStudy {
  slug: string
  name: string
  tagline: string
  /** El problema real, no la descripción del producto. */
  problem: string
  /** Dos o tres decisiones de diseño, con su porqué. */
  decisions: { title: string; body: string }[]
  /** Lo que se midió contra el sistema corriendo, no lo que se supone. */
  measured: string[]
  stack: string[]
  /** Captura del sistema corriendo, tomada del sitio vivo. */
  imagen?: string
  demo: string
  repo: string
  /** De dónde salen las cifras que se muestran en vivo. */
  statsEndpoint?: string
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'relay',
    name: 'Relay',
    tagline: 'Entrega de webhooks con reintentos, idempotencia y cola en Postgres',
    problem:
      'Un webhook que falla una vez se pierde para siempre si nadie lo reintenta, y uno que se reintenta sin control llega dos veces y cobra dos veces. El problema no es enviar el POST: es qué pasa cuando el destino está caído, responde lento o el mismo evento llega duplicado desde el origen.',
    decisions: [
      {
        title: 'La cola es Postgres, no un servicio de colas',
        body: 'FOR UPDATE SKIP LOCKED permite que varios trabajadores tomen lotes distintos sin pisarse, con la misma base que ya guarda los datos. Una pieza de infraestructura menos que operar, y la entrega queda en la misma transacción que el registro del intento.',
      },
      {
        title: 'La idempotencia es una restricción, no una verificación',
        body: 'UNIQUE (endpoint_id, idempotency_key) con ON CONFLICT DO NOTHING. Un chequeo previo "¿ya existe?" tiene una ventana entre la lectura y la escritura; la restricción no la tiene. Duplicado enviado es duplicado rechazado por la base, no por el código.',
      },
      {
        title: 'Un trabajador que muere no bloquea su lote',
        body: 'Cada evento tomado lleva locked_at y locked_by. Un barrido recupera los que llevan demasiado tiempo tomados y los devuelve a la cola, porque en serverless el proceso puede desaparecer a mitad de camino.',
      },
    ],
    measured: [
      'Idempotencia: 4 eventos enviados dos veces → 4 insertados, 4 duplicados rechazados.',
      'Recuperación: 12 eventos quedaron colgados por un bug y el barrido los devolvió a la cola solo.',
      'Dos fallas reales corregidas en producción, ambas en el historial del repo: un worker que perdía el registro de entregas por depender de una invocación que moría, y un 42P08 de Postgres por usar el mismo parámetro como enum y como texto.',
    ],
    stack: ['Next.js', 'TypeScript', 'Postgres (Neon)', 'HMAC', 'Vercel'],
    imagen: '/capturas/relay.png',
    demo: 'https://relay-steel-six-91.vercel.app',
    repo: 'https://github.com/Grey-lovelaceK/relay',
    statsEndpoint: 'https://relay-steel-six-91.vercel.app/api/stats',
  },
  {
    slug: 'agent-console',
    name: 'Agent Console',
    tagline: 'Agentes con herramientas, traza auditable y freno humano',
    problem:
      'Un agente con herramientas que escriben es un proceso automatizado con permisos de escritura y sin registro. Cuando algo sale mal, lo único que queda es la respuesta final en lenguaje natural, que es la parte menos confiable de todo el sistema.',
    decisions: [
      {
        title: 'Lo que cambia datos detiene la ejecución',
        body: 'Cada herramienta declara si muta. Si lo hace, el runner no la ejecuta: crea una aprobación pendiente y la ejecución queda en espera. Es una rama del código, no una línea del prompt — y la diferencia es medible.',
      },
      {
        title: 'Una ejecución es una secuencia de pasos, no una respuesta',
        body: 'Cada llamada al modelo y a herramienta se guarda con sus argumentos, su resultado, sus tokens y su duración. La respuesta final es el último paso, no el único dato.',
      },
      {
        title: 'El estado vive entero en la base',
        body: 'Reanudar tras una aprobación es el mismo camino que arrancar: nada quedó en memoria, así que la decisión puede llegar media hora después y desde otra invocación.',
      },
    ],
    measured: [
      'Pedir confirmación en el prompt no es un control: con esa instrucción, el modelo respondió "¿Confirmas crear el pedido?" y terminó la ejecución sin llamar nunca a la herramienta. La aprobación era texto generado, sin registro y sin que nadie decidiera.',
      'Ciclo completo verificado contra la base: stock 14 → aprobado un pedido de 3 → 11. Rechazado, el stock no se mueve y el agente explica qué quedó sin hacer.',
      'Una suite de evaluación puede fallar por estar mal escrita: dos casos exigían una herramienta concreta y castigaban a un agente que resolvía la pregunta en una llamada en vez de dos. Suites actuales: 6/6.',
    ],
    stack: ['Next.js', 'TypeScript', 'Postgres (Neon)', 'Tool calling', 'Vercel'],
    imagen: '/capturas/agent-console.png',
    demo: 'https://agent-console-rouge.vercel.app',
    repo: 'https://github.com/Grey-lovelaceK/agent-console',
  },
]

export interface SmallProject {
  name: string
  description: string
  stack: string[]
  demo?: string
  repo?: string
  image?: string
}

export const PROJECTS: SmallProject[] = [
  {
    name: 'Faro° — Auditoría de visibilidad web',
    description:
      'Nota de 0 a 100 sobre 20 verificaciones de SEO, metadatos sociales, datos estructurados y salud técnica. Integra PageSpeed Insights para Core Web Vitals reales y un modelo de lenguaje con salida JSON forzada para evaluar si un asistente de IA citaría ese sitio. La prospección sobre Google Places usa teselado hexagonal para cubrir un sector completo sin huecos ni gastar cuota de más.',
    stack: ['JavaScript', 'Vercel Functions', 'Postgres (Neon)', 'Google Places', 'PageSpeed'],
    demo: 'https://faro-landing-alpha.vercel.app',
    repo: 'https://github.com/Grey-lovelaceK/faro-landing',
    image: '/capturas/faro.png',
  },
  {
    name: 'grey.stock — Rotación de inventario',
    description:
      'Conecta el stock en tiempo real desde la API de Bsale con el histórico de ventas y compras en Supabase. Calcula rotación, quiebre y sobrestock producto por producto, con sincronización diaria por cron. Lectura pública y escritura restringida a service role con Row-Level Security.',
    stack: ['Next.js', 'Supabase', 'RLS', 'API Bsale', 'Vercel Cron'],
    repo: 'https://github.com/Grey-lovelaceK/greystock',
  },
  {
    name: 'Sistema Casa Azul — Gestión académica',
    description:
      'Matrículas, asistencia, evaluaciones ponderadas y notas finales, a pedido del jefe de carrera como apoyo externo a una fundación educativa. Modelo relacional completo: tablas normalizadas con restricciones, roles y permisos por perfil, y reportes en PDF.',
    stack: ['PHP', 'MySQL', 'Bootstrap'],
    demo: 'https://casa-azul.cl',
    image: '/capturas/casa-azul.png',
  },
  {
    name: 'Control de asistencia — Django REST + React',
    description:
      'API REST con Django y un frontend React desacoplado, con autenticación por token y registro de marcaciones.',
    stack: ['Django REST', 'React', 'PostgreSQL'],
    demo: 'https://front-asistencia.vercel.app',
    repo: 'https://github.com/Grey-lovelaceK/asitencia_rest_api',
    image: '/capturas/asistencia.png',
  },
]

export const STACK = [
  { group: 'Lenguajes', items: ['PHP', 'Python', 'TypeScript', 'JavaScript', 'SQL'] },
  { group: 'Backend', items: ['Laravel', 'Django REST', 'Fastify', 'Flask', 'Node.js'] },
  { group: 'Frontend', items: ['Vue', 'React', 'Next.js', 'Astro', 'Tailwind'] },
  { group: 'Datos', items: ['PostgreSQL', 'MySQL', 'Supabase', 'Neon'] },
  { group: 'Infraestructura', items: ['AWS EC2', 'Linux', 'nginx', 'Docker', 'Vercel', 'Git'] },
  { group: 'IA en el flujo diario', items: ['Claude', 'Tool calling', 'GitHub Copilot'] },
]
