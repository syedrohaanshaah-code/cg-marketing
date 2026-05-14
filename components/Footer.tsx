import Link from 'next/link'
import { Instagram, Facebook, Phone, Globe, Mail, MapPin } from 'lucide-react'

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
  </svg>
)

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.123 1.533 5.853L0 24l6.305-1.513A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.893 0-3.67-.502-5.207-1.382l-.371-.223-3.865.929.972-3.765-.243-.389A9.936 9.936 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
)

export default function Footer() {
  return (
    <footer className="bg-brand-gray-dark border-t border-white/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="relative w-14 h-14">
              <svg viewBox="0 0 100 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path d="M30 22 C28 10, 20 8, 18 2 C22 6, 30 8, 32 18Z" fill="#E01F26"/>
                <path d="M70 22 C72 10, 80 8, 82 2 C78 6, 70 8, 68 18Z" fill="#E01F26"/>
                <path d="M75 25 C75 25, 88 30, 90 50 C92 70, 82 85, 65 90 C50 95, 25 90, 18 72 C12 58, 15 35, 28 26 C35 21, 45 20, 50 20 C57 20, 68 22, 75 25Z" fill="#E01F26" stroke="#000" strokeWidth="2"/>
                <path d="M68 32 C68 32, 78 38, 78 55 C78 70, 68 80, 55 82 C42 84, 28 76, 25 62 C22 50, 26 36, 36 30 C42 26, 50 25, 56 26 C61 27, 65 29, 68 32Z" fill="white"/>
                <text x="32" y="72" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="42" fill="#E01F26">G</text>
              </svg>
            </div>
            <div>
              <div className="font-display text-2xl tracking-wider">
                <span className="text-brand-red">CG</span> PRODUCTION
              </div>
              <div className="text-white/40 text-xs tracking-widest uppercase">& Marketing</div>
            </div>
          </div>
          <p className="text-white/50 font-body text-sm leading-relaxed max-w-xs mb-6">
            We turn your vision into measurable impact. Creative production meets strategic marketing for brands that want to grow.
          </p>
          <p className="font-heading text-brand-red font-semibold tracking-widest text-sm uppercase">
            We Create. You Grow.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-semibold uppercase tracking-widest text-sm text-white/80 mb-6 pb-2 border-b border-brand-red/40">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {[
              { href: '/', label: 'Home' },
              { href: '/about', label: 'About Us' },
              { href: '/services', label: 'Services' },
              { href: '/contact', label: 'Contact' },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-white/50 hover:text-brand-red transition-colors text-sm font-body flex items-center gap-2 group"
                >
                  <span className="w-4 h-px bg-brand-red/40 group-hover:w-6 group-hover:bg-brand-red transition-all duration-300" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-semibold uppercase tracking-widest text-sm text-white/80 mb-6 pb-2 border-b border-brand-red/40">
            Contact
          </h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-white/50 text-sm">
              <Phone size={14} className="text-brand-red flex-shrink-0" />
              <a href="tel:+13313390766" className="hover:text-white transition-colors">+1 (331) 339-0766</a>
            </li>
            <li className="flex items-center gap-3 text-white/50 text-sm">
              <Globe size={14} className="text-brand-red flex-shrink-0" />
              <a href="https://www.cgpromarketing.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">cgpromarketing.com</a>
            </li>
            <li className="flex items-start gap-3 text-white/50 text-sm mt-6">
              <div className="flex gap-3 mt-6">
                {[
                  { icon: <Instagram size={18} />, href: '#', label: 'Instagram' },
                  { icon: <Facebook size={18} />, href: '#', label: 'Facebook' },
                  { icon: <TikTokIcon />, href: '#', label: 'TikTok' },
                  { icon: <WhatsAppIcon />, href: '#', label: 'WhatsApp' },
                ].map(({ icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-9 h-9 flex items-center justify-center border border-white/20 text-white/60 hover:border-brand-red hover:text-brand-red hover:bg-brand-red/10 transition-all duration-200"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-white/30 text-xs font-body">
          <span>© {new Date().getFullYear()} CG Production & Marketing. All rights reserved.</span>
          <span className="text-brand-red/50">We Create. You Grow.</span>
        </div>
      </div>
    </footer>
  )
}
