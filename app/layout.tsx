import type { Metadata } from 'next'
import { Bebas_Neue, Oswald, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
})

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'CG Production & Marketing — We Create. You Grow.',
  description: 'Videography, Photography, Influencer Marketing, Event Promotion, Social Media Marketing & Brand Collaborations.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebas.variable} ${oswald.variable} ${inter.variable}`}>
      <body className="bg-brand-black text-white font-body antialiased overflow-x-hidden">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
