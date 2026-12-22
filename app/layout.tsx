import type { Metadata } from 'next'
import { Fraunces, Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

/**
 * La voz de display.
 *
 * Fraunces, variable, con sus dos ejes raros: `SOFT` redondea los remates y
 * `WONK` deja que ciertas letras se tuerzan como lo hacían los tipos de plomo
 * mal entintados. Esos ejes son la razón de elegirla: dan una letra impresa y
 * con mano, no la grotesca neutra que lleva cualquier portafolio. Contra el
 * grano y la tinta cálida la página se lee como papel, que es el mundo que ya
 * estaba declarado y que ninguna sans iba a sostener.
 */
const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
  axes: ['SOFT', 'WONK', 'opsz'],
})

const DESCRIPTION =
  'Desarrollador full-stack en Santiago de Chile. Sostengo en producción los sistemas de un grupo de retail y distribución: ERP, e-commerce y analítica integrados. PHP/Laravel, Python, TypeScript, Next.js, PostgreSQL.'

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
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink-950 font-sans text-cream-200">
        {children}
      </body>
    </html>
  )
}
