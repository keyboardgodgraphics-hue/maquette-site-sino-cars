import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'SINO CARS | Véhicules Premium Chinois pour l\'Afrique',
  description: 'Importez des véhicules de qualité premium de Chine vers l\'Afrique. SINO CARS livre des SUV, Berlines, Pickups et véhicules de luxe fiables au Mali, Bénin, Côte d\'Ivoire, Cameroun et Togo.',
  keywords: 'voitures chinoises, importation véhicules, Afrique, Mali, Bénin, Côte d\'Ivoire, Cameroun, Togo, SUV, Berline, Pickup, véhicules de luxe',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'SINO CARS | Véhicules Premium Chinois pour l\'Afrique',
    description: 'Votre partenaire de confiance pour l\'importation de véhicules premium de Chine vers l\'Afrique.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#1e40af',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
