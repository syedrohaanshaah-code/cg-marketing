import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import { ArrowRight, Camera, Video, Users, Megaphone, Share2, Handshake, CheckCircle2 } from 'lucide-react'

const services = [
  {
    id: '01',
    icon: Video,
    title: 'Videography',
    subtitle: 'Cinematic Brand Films',
    desc: 'From concept to final cut, we produce stunning video content that tells your brand story with emotional depth and visual precision. Commercials, brand films, reels, and beyond.',
    features: ['Brand & Commercial Films', 'Social Media Reels & Shorts', 'Event Videography', 'Drone Footage', 'Post-Production & Editing'],
  },
  {
    id: '02',
    icon: Camera,
    title: 'Photography',
    subtitle: 'Visual Identity Creation',
    desc: 'Professional photography that elevates your brand\'s visual identity. Products, events, portraits, and editorial shoots — all crafted to be scroll-stopping.',
    features: ['Product Photography', 'Event & Event Coverage', 'Brand Portraits', 'Editorial Shoots', 'Content Library Creation'],
  },
  {
    id: '03',
    icon: Users,
    title: 'Influencer Marketing',
    subtitle: 'Authentic Amplification',
    desc: 'We connect your brand with creators whose audiences trust them. Authentic partnerships that drive real engagement, not just vanity metrics.',
    features: ['Creator Sourcing & Vetting', 'Campaign Strategy', 'Contract Negotiation', 'Performance Tracking', 'Long-term Ambassador Programs'],
  },
  {
    id: '04',
    icon: Megaphone,
    title: 'Event Promotion',
    subtitle: 'Fill Seats. Create Buzz.',
    desc: 'High-impact promotional campaigns that build hype, sell tickets, and create experiences people talk about long after the event ends.',
    features: ['Pre-Event Campaigns', 'Live Coverage & Content', 'Ticket Sales Strategy', 'Sponsor Activation', 'Post-Event Recaps'],
  },
  {
    id: '05',
    icon: Share2,
    title: 'Social Media Marketing',
    subtitle: 'Grow Your Digital Presence',
    desc: 'Data-driven social strategies that build communities, drive engagement, and convert followers into customers across all major platforms.',
    features: ['Content Strategy & Planning', 'Platform Management', 'Paid Social Ads', 'Community Management', 'Analytics & Reporting'],
  },
  {
    id: '06',
    icon: Handshake,
    title: 'Brand Collaborations',
    subtitle: 'Strategic Partnerships',
    desc: 'We broker and manage powerful brand-to-brand collaborations that expand your audience, enhance your credibility, and create mutual value.',
    features: ['Partner Identification', 'Co-Marketing Campaigns', 'Joint Content Creation', 'Revenue-Sharing Structures', 'Campaign Execution'],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-6 bg-brand-black overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'linear-gradient(to right, #E01F26 1px, transparent 1px), linear-gradient(to bottom, #E01F26 1px, transparent 1px)',
              backgroundSize: '80px 80px'
            }}
          />
          <div className="absolute top-20 right-0 w-1/2 h-full bg-brand-red/5 clip-diagonal" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-4">What We Offer</div>
          <h1 className="font-display text-7xl sm:text-8xl lg:text-9xl leading-none text-white">
            OUR<br />
            <span className="text-brand-red">SERVICES</span>
          </h1>
          <div className="mt-8 max-w-xl">
            <p className="text-white/50 font-body text-lg leading-relaxed">
              A full suite of creative and marketing services designed to take your brand from invisible to unforgettable.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-brand-gray-dark py-6 px-6">
        <div className="max-w-7xl mx-auto space-y-px">
          {services.map(({ id, icon: Icon, title, subtitle, desc, features }, i) => (
            <ScrollReveal key={id} delay={i * 60}>
              <div className="group grid grid-cols-1 lg:grid-cols-12 bg-brand-black hover:bg-brand-gray-dark transition-all duration-300 border border-transparent hover:border-brand-red/20">
                {/* Number */}
                <div className="lg:col-span-1 p-8 border-b lg:border-b-0 lg:border-r border-white/5 flex lg:flex-col items-center lg:items-start justify-between lg:justify-start gap-4">
                  <span className="font-display text-4xl text-brand-red/30 group-hover:text-brand-red/60 transition-colors duration-300">{id}</span>
                  <div className="w-10 h-10 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center group-hover:bg-brand-red group-hover:border-brand-red transition-all duration-300 mt-4">
                    <Icon size={18} className="text-brand-red group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>
                {/* Content */}
                <div className="lg:col-span-5 p-8 border-b lg:border-b-0 lg:border-r border-white/5">
                  <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-2">{subtitle}</div>
                  <h2 className="font-display text-4xl text-white mb-4 group-hover:text-brand-red transition-colors duration-300">{title}</h2>
                  <p className="text-white/40 font-body text-sm leading-relaxed">{desc}</p>
                </div>
                {/* Features */}
                <div className="lg:col-span-5 p-8 flex flex-col justify-center">
                  <ul className="space-y-2">
                    {features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-white/50 text-sm font-body">
                        <CheckCircle2 size={14} className="text-brand-red flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6 bg-brand-black">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="mb-16">
              <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-3">How We Work</div>
              <h2 className="font-display text-6xl lg:text-7xl text-white leading-none">
                THE <span className="text-stroke">PROCESS</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
            {[
              { step: '01', title: 'Discovery', desc: 'We learn your brand, goals, audience, and competitive landscape inside and out.' },
              { step: '02', title: 'Strategy', desc: 'We build a tailored creative and marketing roadmap aligned to your objectives.' },
              { step: '03', title: 'Execution', desc: 'Our team produces and deploys every element with precision and speed.' },
              { step: '04', title: 'Growth', desc: 'We track results, optimize campaigns, and scale what\'s working.' },
            ].map(({ step, title, desc }, i) => (
              <ScrollReveal key={step} delay={i * 100}>
                <div className="bg-brand-black p-10 hover:bg-brand-gray-dark transition-colors duration-300 h-full">
                  <div className="font-display text-5xl text-brand-red/20 mb-6">{step}</div>
                  <div className="w-8 h-0.5 bg-brand-red mb-6" />
                  <h3 className="font-heading font-bold text-white text-xl mb-3">{title}</h3>
                  <p className="text-white/40 text-sm font-body leading-relaxed">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-brand-gray-dark relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red to-transparent" />
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="font-display text-6xl sm:text-7xl text-white leading-none mb-8">
              READY TO<br />
              <span className="text-brand-red">START?</span>
            </h2>
            <p className="text-white/50 font-body text-lg mb-10">
              Tell us about your project and let's figure out the best way to make it happen.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-brand-red px-12 py-5 font-heading font-semibold uppercase tracking-widest hover:bg-brand-red-dark transition-colors duration-300"
            >
              Contact Us <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
