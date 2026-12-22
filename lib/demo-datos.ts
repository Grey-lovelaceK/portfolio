/**
 * Los datos de los dos paneles de demostración.
 *
 * TODO lo que sale de acá es inventado. Ni una cifra viene de un sistema
 * real: los paneles con los que trabajo todos los días tienen pedidos,
 * clientes, RUTs y montos de un negocio que no es mío para publicarlo, así
 * que estos dos se escribieron desde cero, con un catálogo y una operación
 * ficticios, para enseñar la forma del trabajo sin enseñar los datos.
 *
 * El generador es DETERMINISTA a propósito: un PRNG con semilla fija. Si los
 * números cambiaran en cada carga, dos visitas al mismo panel mostrarían
 * cosas distintas, el gráfico bailaría entre el render del servidor y el del
 * cliente, y una captura de pantalla no se podría volver a reproducir. Con
 * semilla, el panel de demostración es el mismo siempre, igual que lo sería
 * un panel de verdad leyendo un mes cerrado.
 */

/** PRNG mulberry32: corto, rápido y estable entre Node y el navegador. */
function prng(semilla: number) {
  let a = semilla
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const entero = (r: () => number, min: number, max: number) =>
  Math.floor(r() * (max - min + 1)) + min

export const MONEDA = (n: number) =>
  '$' + Math.round(n).toLocaleString('es-CL', { maximumFractionDigits: 0 })

// ---------------------------------------------------------------- catálogo

/** Marcas y productos inventados, de un rubro inventado. */
const PRODUCTOS = [
  { sku: 'TRM-1420', nombre: 'Termo de acero 1,4 L', marca: 'Vallarta', costo: 9800 },
  { sku: 'TRM-0750', nombre: 'Termo de acero 750 ml', marca: 'Vallarta', costo: 6400 },
  { sku: 'MOL-ALU-55', nombre: 'Molinillo de aluminio 55 mm', marca: 'Kestrel', costo: 7200 },
  { sku: 'MOL-ALU-40', nombre: 'Molinillo de aluminio 40 mm', marca: 'Kestrel', costo: 4900 },
  { sku: 'BAL-DIG-3K', nombre: 'Balanza digital 3 kg', marca: 'Nordhal', costo: 12400 },
  { sku: 'BAL-DIG-500', nombre: 'Balanza de precisión 500 g', marca: 'Nordhal', costo: 8700 },
  { sku: 'FIL-CAR-10', nombre: 'Filtro de carbón, pack de 10', marca: 'Lumbra', costo: 3100 },
  { sku: 'LUZ-LED-120', nombre: 'Panel LED 120 W', marca: 'Lumbra', costo: 48000 },
  { sku: 'LUZ-LED-240', nombre: 'Panel LED 240 W', marca: 'Lumbra', costo: 91000 },
  { sku: 'SUS-COC-50', nombre: 'Sustrato de coco 50 L', marca: 'Terrano', costo: 5600 },
  { sku: 'SUS-PRE-20', nombre: 'Sustrato premium 20 L', marca: 'Terrano', costo: 7900 },
  { sku: 'MED-PH-01', nombre: 'Medidor de pH de bolsillo', marca: 'Nordhal', costo: 14300 },
  { sku: 'VEN-EXT-150', nombre: 'Extractor en línea 150 mm', marca: 'Kestrel', costo: 38000 },
  { sku: 'VEN-EXT-200', nombre: 'Extractor en línea 200 mm', marca: 'Kestrel', costo: 52000 },
  { sku: 'CAR-TIE-90', nombre: 'Carpa de cultivo 90×90', marca: 'Terrano', costo: 44000 },
]

const CANALES = [
  { nombre: 'Tienda web', peso: 0.46 },
  { nombre: 'Mostrador', peso: 0.29 },
  { nombre: 'Marketplace', peso: 0.17 },
  { nombre: 'Mayorista', peso: 0.08 },
]

// --------------------------------------------------------------- analítica

export interface Dia {
  dia: number
  neto: number
  pedidos: number
}

export interface FilaProducto {
  sku: string
  nombre: string
  marca: string
  unidades: number
  neto: number
  margen: number
}

export function datosAnalitica() {
  const r = prng(20261222)

  // 30 días, con la semana marcada: sábado y domingo caen, y hay un pico de
  // campaña a mitad de mes. Una serie plana no se parece a una venta real y
  // un panel de demostración con una serie plana no enseña nada.
  const dias: Dia[] = []
  for (let d = 1; d <= 30; d++) {
    const diaSemana = (d + 2) % 7
    const finde = diaSemana === 0 || diaSemana === 6 ? 0.62 : 1
    const campana = d >= 14 && d <= 17 ? 1.8 : 1
    const base = 980_000 * finde * campana
    const neto = Math.round(base * (0.82 + r() * 0.36))
    dias.push({ dia: d, neto, pedidos: Math.round(neto / entero(r, 26_000, 41_000)) })
  }

  const netoMes = dias.reduce((t, d) => t + d.neto, 0)
  const pedidosMes = dias.reduce((t, d) => t + d.pedidos, 0)

  // El mes anterior, para la variación. Se deriva del actual con un factor
  // fijo para que la comparación tampoco baile entre cargas.
  const netoMesAnterior = Math.round(netoMes / 1.173)

  const canales = CANALES.map((c) => ({
    nombre: c.nombre,
    neto: Math.round(netoMes * c.peso),
    pedidos: Math.round(pedidosMes * c.peso),
  }))

  const productos: FilaProducto[] = PRODUCTOS.map((p) => {
    const unidades = entero(r, 8, 190)
    const precio = Math.round((p.costo * (1.55 + r() * 0.75)) / 990) * 990 + 990
    const neto = Math.round((unidades * precio) / 1.19)
    const margen = (neto - unidades * p.costo) / neto
    return { sku: p.sku, nombre: p.nombre, marca: p.marca, unidades, neto, margen }
  }).sort((a, b) => b.neto - a.neto)

  // Cobertura: cuántos días de stock quedan al ritmo de venta del mes. Es la
  // vista que de verdad se mira a diario, más que el ranking de ventas.
  const cobertura = PRODUCTOS.map((p) => {
    const diarias = entero(r, 1, 9) / 2
    const stock = entero(r, 0, 120)
    return {
      sku: p.sku,
      nombre: p.nombre,
      stock,
      diarias,
      dias: diarias > 0 ? Math.round(stock / diarias) : 999,
    }
  }).sort((a, b) => a.dias - b.dias)

  return {
    netoMes,
    netoMesAnterior,
    pedidosMes,
    ticket: Math.round(netoMes / pedidosMes),
    margenMedio: productos.reduce((t, p) => t + p.margen, 0) / productos.length,
    dias,
    canales,
    productos,
    cobertura,
    /** Los que ya están bajo el umbral de reposición. */
    quiebres: cobertura.filter((c) => c.dias <= 7).length,
    /** Vendidos por debajo de su costo: el que paga el error. */
    margenNegativo: productos.filter((p) => p.margen < 0.08).length,
  }
}

// ----------------------------------------------------------------- gestión

export type EstadoPedido =
  | 'por preparar'
  | 'en picking'
  | 'listo'
  | 'despachado'
  | 'detenido'

export interface Pedido {
  numero: number
  cliente: string
  comuna: string
  estado: EstadoPedido
  lineas: number
  unidades: number
  total: number
  despacho: 'retiro' | 'domicilio'
  minutos: number
  alerta?: string
}

const NOMBRES = [
  'M. Aravena', 'J. Fuenzalida', 'C. Pizarro', 'R. Molina', 'A. Tapia',
  'S. Carrasco', 'D. Urrutia', 'P. Sepúlveda', 'L. Riquelme', 'N. Bustos',
  'F. Cáceres', 'V. Lagos', 'I. Mardones', 'B. Zúñiga', 'G. Olivares',
  'T. Henríquez', 'E. Valdés', 'H. Contreras',
]
const COMUNAS = [
  'Macul', 'Ñuñoa', 'Providencia', 'La Florida', 'Maipú', 'Puente Alto',
  'Santiago', 'San Miguel', 'Peñalolén', 'Quilicura', 'Valparaíso', 'Rancagua',
]

export function datosGestion() {
  // La semilla se eligió, entre las primeras que probé, por el reparto de
  // estados que produce: una cola con pedidos en los cinco estados y sin dos
  // tiempos de espera idénticos. Con la anterior salían cero pedidos listos
  // —posible en una cola real, pero una pantalla de demostración que nunca
  // enseña uno de sus estados no demuestra ese estado— y dos esperas clavadas
  // en el mismo minuto, que se leen como un error de cálculo y no como azar.
  const r = prng(994404)
  const estados: EstadoPedido[] = [
    'por preparar', 'por preparar', 'por preparar', 'en picking', 'en picking',
    'listo', 'despachado', 'detenido',
  ]

  const pedidos: Pedido[] = Array.from({ length: 18 }, (_, i) => {
    const estado = estados[entero(r, 0, estados.length - 1)]
    const lineas = entero(r, 1, 7)
    const total = entero(r, 12, 240) * 990 + 9900
    const minutos = entero(r, 2, 310)
    const pedido: Pedido = {
      numero: 99412 + i * 3 + entero(r, 0, 2),
      cliente: NOMBRES[i % NOMBRES.length],
      comuna: COMUNAS[entero(r, 0, COMUNAS.length - 1)],
      estado,
      lineas,
      unidades: lineas + entero(r, 0, 6),
      total,
      despacho: r() > 0.62 ? 'retiro' : 'domicilio',
      minutos,
    }
    // Las alertas no son decoración: son la razón de que exista la pantalla.
    if (estado === 'detenido') pedido.alerta = 'sin stock en bodega'
    else if (estado === 'por preparar' && minutos > 240) pedido.alerta = 'lleva más de 4 h en cola'
    else if (estado === 'listo' && pedido.despacho === 'retiro' && minutos > 180)
      pedido.alerta = 'listo y sin retirar'
    return pedido
  }).sort((a, b) => b.minutos - a.minutos)

  const cuenta = (e: EstadoPedido) => pedidos.filter((p) => p.estado === e).length

  return {
    pedidos,
    porPreparar: cuenta('por preparar'),
    enPicking: cuenta('en picking'),
    listos: cuenta('listo'),
    detenidos: cuenta('detenido'),
    conAlerta: pedidos.filter((p) => p.alerta).length,
    unidadesHoy: pedidos.reduce((t, p) => t + p.unidades, 0),
    /** Mediana del tiempo en cola: el número que dice si el mesón va al día. */
    medianaMinutos: (() => {
      const m = pedidos.map((p) => p.minutos).sort((a, b) => a - b)
      return m[Math.floor(m.length / 2)]
    })(),
  }
}
