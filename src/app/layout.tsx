import type { Metadata, Viewport } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ScrollReveal'
import SiteMotion from '@/components/SiteMotion'
import { siteUrl } from './site-metadata'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: '/logo.png', apple: '/logo.png' },
  manifest: '/manifest.json',
}

export const viewport: Viewport = { themeColor: '#101019' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <ScrollReveal />
        <SiteMotion />
      </body>
    </html>
  )
}
