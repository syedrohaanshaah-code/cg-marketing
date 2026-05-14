import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import { ArrowRight, Play, Camera, Users, Megaphone, Share2, Handshake, ChevronDown } from 'lucide-react'

const services = [
  { icon: Camera, title: 'Videography & Photography', desc: 'Cinematic content that captures your brand story with stunning visual clarity.' },
  { icon: Users, title: 'Influencer Marketing', desc: 'Strategic partnerships with creators who amplify your message authentically.' },
  { icon: Megaphone, title: 'Event Promotion', desc: 'High-impact campaigns that fill seats and create unforgettable experiences.' },
  { icon: Share2, title: 'Social Media Marketing', desc: 'Data-driven strategies that grow your audience and drive engagement.' },
  { icon: Handshake, title: 'Brand Collaborations', desc: 'Powerful partnerships that expand reach and create mutual brand value.' },
]

const stats = [
  { number: '200+', label: 'Projects Delivered' },
  { number: '50+', label: 'Brand Partners' },
  { number: '5M+', label: 'Reach Generated' },
  { number: '98%', label: 'Client Satisfaction' },
]

const marqueeItems = [
  'VIDEOGRAPHY', 'PHOTOGRAPHY', 'INFLUENCER MARKETING', 'EVENT PROMOTION',
  'SOCIAL MEDIA', 'BRAND COLLABORATIONS', 'WE CREATE', 'YOU GROW',
]

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-brand-black">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-red/5 clip-diagonal" />
          <div className="absolute top-20 right-20 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-64 h-64 bg-brand-red/5 rounded-full blur-2xl" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'linear-gradient(to right, #E01F26 1px, transparent 1px), linear-gradient(to bottom, #E01F26 1px, transparent 1px)',
              backgroundSize: '80px 80px'
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 flex flex-col lg:flex-row items-center gap-16">
          {/* Left Content */}
          <div className="flex-1 z-10">
            <div
              className="inline-flex items-center gap-2 border border-brand-red/40 bg-brand-red/10 px-4 py-1.5 mb-8 text-brand-red font-heading text-xs uppercase tracking-widest"
              style={{ animation: 'fadeIn 0.8s ease forwards' }}
            >
              <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
              Production & Marketing Agency
            </div>

            <h1
              className="font-display text-7xl sm:text-8xl lg:text-9xl leading-none mb-6 text-white"
              style={{ animation: 'fadeUp 0.8s ease 0.1s forwards', opacity: 0 }}
            >
              TURN
              <br />
              YOUR
              <br />
              <span className="text-brand-red red-glow-text">VISION</span>
            </h1>

            <div
              className="inline-block bg-brand-black px-6 py-3 border-l-4 border-brand-red mb-8"
              style={{ animation: 'slideRight 0.8s ease 0.3s forwards', opacity: 0 }}
            >
              <span className="font-heading text-2xl sm:text-3xl text-white font-semibold tracking-wide">
                Into Impact
              </span>
            </div>

            <p
              className="text-white/50 font-body text-base sm:text-lg max-w-md mb-10 leading-relaxed"
              style={{ animation: 'fadeUp 0.8s ease 0.4s forwards', opacity: 0 }}
            >
              We are CG Production & Marketing — your creative partner for content that converts, campaigns that captivate, and brands that dominate.
            </p>

            <div
              className="flex flex-wrap gap-4"
              style={{ animation: 'fadeUp 0.8s ease 0.5s forwards', opacity: 0 }}
            >
              <Link
                href="/services"
                className="group flex items-center gap-3 bg-brand-red px-8 py-4 font-heading font-semibold uppercase tracking-widest text-sm hover:bg-brand-red-dark transition-all duration-300 animate-pulse-red"
              >
                Our Services
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="flex items-center gap-3 border border-white/20 px-8 py-4 font-heading font-semibold uppercase tracking-widest text-sm hover:border-brand-red hover:text-brand-red transition-all duration-300"
              >
                <Play size={14} />
                Get Started
              </Link>
            </div>
          </div>

          {/* Right — Logo Display */}
          <div
            className="flex-shrink-0 z-10"
            style={{ animation: 'fadeIn 1s ease 0.3s forwards', opacity: 0 }}
          >
            <div className="relative w-64 h-64 lg:w-80 lg:h-80">
              {/* Rotating ring */}
              <div className="absolute inset-0 border-2 border-brand-red/20 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
              <div className="absolute inset-4 border border-brand-red/10 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
              {/* Logo */}
              <div className="absolute inset-8 bg-brand-gray-dark rounded-full flex items-center justify-center red-glow">
                <svg viewBox="0 0 100 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-32 h-32">
                  <path d="M30 22 C28 10, 20 8, 18 2 C22 6, 30 8, 32 18Z" fill="#E01F26"/>
                  <path d="M70 22 C72 10, 80 8, 82 2 C78 6, 70 8, 68 18Z" fill="#E01F26"/>
                  <path d="M75 25 C75 25, 88 30, 90 50 C92 70, 82 85, 65 90 C50 95, 25 90, 18 72 C12 58, 15 35, 28 26 C35 21, 45 20, 50 20 C57 20, 68 22, 75 25Z" fill="#E01F26" stroke="#000" strokeWidth="2"/>
                  <path d="M68 32 C68 32, 78 38, 78 55 C78 70, 68 80, 55 82 C42 84, 28 76, 25 62 C22 50, 26 36, 36 30 C42 26, 50 25, 56 26 C61 27, 65 29, 68 32Z" fill="white"/>
                  <text x="32" y="72" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="42" fill="#E01F26">G</text>
                </svg>
              </div>
              {/* Orbiting dots */}
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: '8s' }}>
                <div className="absolute top-2 left-1/2 w-3 h-3 bg-brand-red rounded-full -translate-x-1/2" />
              </div>
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: '12s', animationDirection: 'reverse' }}>
                <div className="absolute bottom-2 right-8 w-2 h-2 bg-brand-red/60 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 text-xs font-body uppercase tracking-widest animate-bounce">
          <span>Scroll</span>
          <ChevronDown size={16} />
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <section className="bg-brand-red py-4 overflow-hidden">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="font-display text-xl text-white px-8 flex items-center gap-8">
              {item}
              <span className="w-2 h-2 bg-white/50 rounded-full" />
            </span>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="bg-brand-gray-dark py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ number, label }, i) => (
            <ScrollReveal key={label} delay={i * 100}>
              <div className="text-center border border-white/5 bg-brand-black/50 p-8 hover:border-brand-red/40 transition-colors duration-300">
                <div className="font-display text-5xl text-brand-red mb-2">{number}</div>
                <div className="font-heading text-white/50 text-xs uppercase tracking-widest">{label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 px-6 bg-brand-black">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="mb-16">
              <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-3">What We Do</div>
              <h2 className="font-display text-6xl lg:text-7xl text-white leading-none">
                OUR <span className="text-stroke">SERVICES</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
            {services.map(({ icon: Icon, title, desc }, i) => (
              <ScrollReveal key={title} delay={i * 80}>
                <div className="group bg-brand-black p-8 hover:bg-brand-gray-dark transition-all duration-300 cursor-pointer hover-lift h-full">
                  <div className="w-12 h-12 bg-brand-red/10 border border-brand-red/30 flex items-center justify-center mb-6 group-hover:bg-brand-red group-hover:border-brand-red transition-all duration-300">
                    <Icon size={20} className="text-brand-red group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-white mb-3 group-hover:text-brand-red transition-colors duration-300">
                    {title}
                  </h3>
                  <p className="text-white/40 text-sm font-body leading-relaxed">{desc}</p>
                  <div className="flex items-center gap-2 mt-6 text-brand-red text-xs font-heading uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn More <ArrowRight size={12} />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={200}>
            <div className="mt-10 text-center">
              <Link
                href="/services"
                className="inline-flex items-center gap-3 border border-brand-red/40 px-10 py-4 font-heading font-semibold uppercase tracking-widest text-sm text-brand-red hover:bg-brand-red hover:text-white transition-all duration-300"
              >
                View All Services <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative py-32 px-6 overflow-hidden bg-brand-gray-dark">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red to-transparent" />
          <div className="absolute inset-0 bg-brand-red/5" />
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-brand-red/5 clip-diagonal-rev" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center z-10">
          <ScrollReveal>
            <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-4">Ready to Grow?</div>
            <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl text-white leading-none mb-8">
              LET'S CREATE
              <br />
              <span className="text-brand-red red-glow-text">SOMETHING</span>
              <br />
              GREAT
            </h2>
            <p className="text-white/50 font-body text-lg max-w-lg mx-auto mb-10 leading-relaxed">
              From concept to execution, we handle every aspect of your creative production and marketing strategy.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-brand-red px-12 py-5 font-heading font-semibold uppercase tracking-widest hover:bg-brand-red-dark transition-colors duration-300 text-lg"
            >
              Start Your Project <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
