import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Waves from '@/components/Waves'
import type { Metadata } from 'next'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Taller Mecánico - Expertos Automotrices en Santiago',
  description: 'Taller mecánico profesional con más de 15 años de experiencia. Servicios de mantenimiento, reparación y diagnóstico automotriz. Cambio de aceite, frenos, baterías y más.',
  keywords: 'taller mecánico, reparación automotriz, cambio aceite, frenos, baterías, Santiago, Chile',
  authors: [{ name: 'Taller Mecánico' }],
  creator: 'Taller Mecánico',
  publisher: 'Taller Mecánico',
  robots: 'index, follow',
  openGraph: {
    title: 'Taller Mecánico - Expertos Automotrices',
    description: 'Servicios profesionales de mecánica automotriz en Santiago',
    url: 'https://tallermecano.cl',
    siteName: 'Taller Mecánico',
    locale: 'es_CL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Taller Mecánico - Expertos Automotrices',
    description: 'Servicios profesionales de mecánica automotriz en Santiago',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#2563eb',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={inter.className}>
        {/* Waves Background Global */}
        <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none" style={{ zIndex: -1 }}>
          <Waves
            lineColor="#ff4444"
            backgroundColor="rgba(0, 0, 0, 0.95)"
            waveSpeedX={0.03}
            waveSpeedY={0.015}
            waveAmpX={50}
            waveAmpY={25}
            friction={0.9}
            tension={0.01}
            maxCursorMove={150}
            xGap={10}
            yGap={30}
          />
        </div>
        
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
