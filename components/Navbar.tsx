'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-brand-black/95 backdrop-blur-md border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12">
            {/* SVG Logo (CG devil icon) */}
            <svg viewBox="0 0 100 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              {/* Devil horns */}
              <path d="M30 22 C28 10, 20 8, 18 2 C22 6, 30 8, 32 18Z" fill="#E01F26"/>
              <path d="M70 22 C72 10, 80 8, 82 2 C78 6, 70 8, 68 18Z" fill="#E01F26"/>
              {/* Outer C shape */}
              <path d="M75 25 C75 25, 88 30, 90 50 C92 70, 82 85, 65 90 C50 95, 25 90, 18 72 C12 58, 15 35, 28 26 C35 21, 45 20, 50 20 C57 20, 68 22, 75 25Z" fill="#E01F26" stroke="#000" strokeWidth="2"/>
              {/* Inner white area */}
              <path d="M68 32 C68 32, 78 38, 78 55 C78 70, 68 80, 55 82 C42 84, 28 76, 25 62 C22 50, 26 36, 36 30 C42 26, 50 25, 56 26 C61 27, 65 29, 68 32Z" fill="white"/>
              {/* G letter */}
              <text x="32" y="72" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="42" fill="#E01F26">G</text>
            </svg>
          </div>
          <div className="hidden sm:block">
            <div className="font-display text-xl leading-none tracking-wider">
              <span className="text-brand-red">CG</span>
              <span className="text-white"> PRODUCTION</span>
            </div>
            <div className="text-white/50 text-xs tracking-widest uppercase font-body">& Marketing</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={`relative px-5 py-2 font-heading font-semibold text-sm uppercase tracking-widest transition-colors duration-200 group ${
                  active ? 'text-brand-red' : 'text-white/80 hover:text-white'
                }`}
              >
                {label}
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-brand-red transition-all duration-300 ${
                  active ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            )
          })}
          <Link
            href="/contact"
            className="ml-4 px-6 py-2.5 bg-brand-red text-white font-heading font-semibold text-sm uppercase tracking-widest hover:bg-brand-red-dark transition-colors duration-200 relative overflow-hidden group"
          >
            <span className="relative z-10">Get Started</span>
            <span className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-0 transition-transform duration-300 skew-x-12" />
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white p-2 hover:text-brand-red transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-400 overflow-hidden ${
        open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <nav className="bg-brand-gray-dark border-t border-white/10 px-6 py-6 flex flex-col gap-2">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={`py-3 px-4 font-heading font-semibold uppercase tracking-widest text-lg border-b border-white/5 transition-colors ${
                  active ? 'text-brand-red border-brand-red/30' : 'text-white/80 hover:text-brand-red'
                }`}
              >
                {label}
              </Link>
            )
          })}
          <Link
            href="/contact"
            className="mt-4 py-3 px-4 bg-brand-red text-white font-heading font-semibold uppercase tracking-widest text-center hover:bg-brand-red-dark transition-colors"
          >
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  )
}
