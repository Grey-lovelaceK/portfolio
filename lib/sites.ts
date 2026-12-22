/**
 * Las tiendas en producción.
 *
 * Son sitios de cara al público de un grupo de retail y distribución, y lo
 * que se muestra es exactamente lo que ve cualquiera que entre: la vitrina.
 * Los paneles internos —pedidos, ventas, clientes— no aparecen acá por una
 * razón que no es estética: tienen datos de personas y de negocio que no me
 * corresponde publicar.
 *
 * Las capturas se toman del sitio vivo, no son maquetas.
 *
 * `productos` es el catálogo publicado de cada tienda, medido el 22-dic-2026
 * contra su propio sitemap —y en el caso de la tienda principal contra la API
 * de la plataforma, porque sus URLs de producto no se distinguen de las de
 * contenido—. Se eligió ese número y no la venta por dos razones: cualquiera
 * puede repetir la cuenta desde afuera, y la facturación de estas tiendas es
 * del negocio, no mía para publicarla.
 */

export interface Sitio {
  nombre: string
  dominio: string
  url: string
  imagen: string
  /** Qué es, en términos del negocio. */
  rol: string
  /** Qué sostengo yo ahí. Nada que no haga de verdad. */
  trabajo: string
  /** Productos publicados, contados en el sitemap el 22-dic-2026. */
  productos: number
}

export const SITIOS: Sitio[] = [
  {
    nombre: 'Astro Grow & Smoke',
    dominio: 'astrogrowshop.cl',
    url: 'https://astrogrowshop.cl',
    imagen: '/capturas/astrogrowshop.png',
    rol: 'La tienda principal del retail del grupo.',
    trabajo:
      'Catálogo, filtros y fichas; el tema a nivel de código; la sincronización de stock contra la distribuidora por cron; el retiro express, desde la insignia en la ficha hasta el checkout; y la capa de SEO técnico y datos estructurados.',
    productos: 2741
  },
  {
    nombre: 'DLDS Distribuidores',
    dominio: 'dlds.cl',
    url: 'https://dlds.cl',
    imagen: '/capturas/dlds.png',
    rol: 'La distribuidora: venta mayorista, con su propio catálogo y sus precios por lista.',
    trabajo:
      'El buscador y su medición semanal de búsquedas sin resultado, las promociones, y las APIs que conectan el catálogo con el ERP y con las tiendas del grupo.',
    productos: 867
  },
  {
    nombre: 'Bonglab',
    dominio: 'bonglab.cl',
    url: 'https://bonglab.cl',
    imagen: '/capturas/bonglab.png',
    rol: 'Marca propia con tienda aparte, que consolida su venta en la misma cuenta del retail.',
    trabajo: 'Tema, catálogo y la integración de stock y facturación compartida.',
    productos: 350
  },
  {
    nombre: 'Galaxy Grinder',
    dominio: 'galaxygrinder.cl',
    url: 'https://galaxygrinder.cl',
    imagen: '/capturas/galaxygrinder.png',
    rol: 'Marca propia de molinillos, con su propia vitrina.',
    trabajo: 'Montaje de la tienda y su catálogo, sobre la misma plataforma del grupo.',
    productos: 20
  },
  {
    nombre: 'Delight Chile',
    dominio: 'delightchile.cl',
    url: 'https://delightchile.cl',
    imagen: '/capturas/delightchile.png',
    rol: 'Iluminación LED para investigación, universidades y cultivo medicinal: catálogo técnico, no de consumo.',
    trabajo:
      'Montaje de la tienda, el catálogo por tipo de proyecto y la calculadora de consumo, sobre la misma plataforma del grupo.',
    productos: 59
  },
  {
    nombre: 'Vapes Chile',
    dominio: 'vapeschile.cl',
    url: 'https://vapeschile.cl',
    imagen: '/capturas/vapeschile.png',
    rol: 'Tienda construida desde cero, fuera de la plataforma del resto.',
    trabajo:
      'Todo: la plantilla de ficha, el comparador contra el fabricante, las guías del blog, los datos estructurados y el despliegue.',
    productos: 309
  },
]

/**
 * El catálogo que sostienen las seis vitrinas juntas.
 *
 * Se suma de la lista en vez de escribirse a mano, para que agregar o quitar
 * una tienda no deje el total mintiendo en la portada.
 */
export const TOTAL_PRODUCTOS = SITIOS.reduce((t, s) => t + s.productos, 0)
