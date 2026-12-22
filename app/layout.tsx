import type { Metadata } from 'next'
import { Bricolage_Grotesque, Geist, Geist_Mono, Palanquin_Dark } from 'next/font/google'
import './globals.css'

const geist = Geist({ variable: '--font-geist', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

/**
 * La voz de display.
 *
 * Bricolage Grotesque, variable, con los ejes de ancho y tamaño óptico
 * abiertos. Importa que sean variables: el titular de apertura se compone a
 * ancho 85 y óptico 48 —estrecho y de cartel—, y los subtítulos vuelven a 100
 * y 20 para leerse como texto. Con una fuente estática eso serían dos
 * archivos y dos nombres; acá es el mismo tipo moviéndose, que es lo que hace
 * que la página se vea compuesta y no ensamblada.
 */
const bricolage = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  axes: ['opsz', 'wdth'],
})

/**
 * La display del panel de inteligencia, en /demo/analitica.
 *
 * No es una eleccion de este portafolio: es la que usa el sistema real que
 * ese panel reproduce, y cambiarla por la del portafolio seria justamente
 * dejar de mostrar como es. Solo la componen esas paginas.
 */
const palanquin = Palanquin_Dark({
  variable: '--font-palanquin',
  subsets: ['latin'],
  weight: '700',
})

const DESCRIPTION =
  'Desarrollador full-stack en Santiago de Chile. Sostengo en producción los sistemas de un grupo de retail y distribución: seis tiendas, el ERP que las abastece y la analítica que las mide. PHP/Laravel, Python, TypeScript, Next.js, PostgreSQL.'

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio-chi-lyart-84.vercel.app'),
  title: 'Cristian Florez Revilla — Desarrollador Full-Stack',
  description: DESCRIPTION,
  openGraph: {
    title: 'Cristian Florez Revilla — Desarrollador Full-Stack',
    description: DESCRIPTION,
    locale: 'es_CL',
    type: 'profile',
  },
  twitter: {
    card: 'summary',
    title: 'Cristian Florez Revilla — Desarrollador Full-Stack',
    description: DESCRIPTION,
  },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="es"
      className={`${geist.variable} ${geistMono.variable} ${bricolage.variable} ${palanquin.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bone-100 font-sans text-ink-900">
        {children}
      </body>
    </html>
  )
}
