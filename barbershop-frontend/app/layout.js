import '../styles/globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Preloader } from '@/components/ui/Preloader'
import { siteConfig } from '@/data'

export const metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: 'Barbershop premium di Jakarta Selatan. Potong rambut, jenggot, perawatan kepala, dan lebih. Booking online mudah dan cepat.',
  keywords: ['barbershop jakarta', 'potong rambut', 'skin fade', 'beard sculpt'],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: 'Barbershop premium di Jakarta Selatan.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Preloader />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
