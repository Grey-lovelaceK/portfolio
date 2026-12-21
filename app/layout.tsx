import type { Metadata } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

/**
 * La voz de display. Un serif de contraste alto contra el mono de los datos
 * es lo que separa esta página de un panel de administración: el texto se
 * lee, las cifras se miden, y cada uno tiene su letra.
 */
const instrument = Instrument_Serif({
  variable: '--font-instrument',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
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
      className={`${geistSans.variable} ${geistMono.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink-950 font-sans text-cream-200">
        {children}
      </body>
    </html>
  )
}
