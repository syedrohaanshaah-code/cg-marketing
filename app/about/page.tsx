import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import { ArrowRight, Target, Eye, Zap, Award, Users, TrendingUp } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Results-Driven',
    desc: 'Every campaign we build is engineered to deliver measurable outcomes. We don\'t just create content — we create impact.'
  },
  {
    icon: Eye,
    title: 'Creative Vision',
    desc: 'We approach every project with fresh eyes and bold ideas, crafting content that cuts through the noise.'
  },
  {
    icon: Zap,
    title: 'Agile Execution',
    desc: 'Fast-moving markets need fast-moving teams. We deliver at the speed your brand demands.'
  },
  {
    icon: Users,
    title: 'Community-First',
    desc: 'We build genuine connections between brands and their audiences — not just impressions.'
  },
]

const team = [
  { name: 'Creative Director', role: 'Videography & Photography Lead', initials: 'CD' },
  { name: 'Marketing Strategist', role: 'Social Media & Influencer', initials: 'MS' },
  { name: 'Brand Manager', role: 'Collaborations & Events', initials: 'BM' },
  { name: 'Content Producer', role: 'Production & Post-Edit', initials: 'CP' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-6 bg-brand-black overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-2/3 h-1/2 bg-brand-red/5 clip-diagonal" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-4">Our Story</div>
          <h1 className="font-display text-7xl sm:text-8xl lg:text-9xl leading-none text-white mb-8">
            WHO<br />
            <span className="text-stroke">WE</span><br />
            <span className="text-brand-red">ARE</span>
          </h1>
          <div className="max-w-2xl">
            <p className="text-white/60 font-body text-lg leading-relaxed">
              CG Production & Marketing is a full-service creative agency built for brands that refuse to be ordinary. We combine cinematic production with data-driven marketing to create work that actually moves people — and moves the needle.
            </p>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="bg-brand-gray-dark py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/5">
          <ScrollReveal>
            <div className="bg-brand-gray-dark p-12 lg:p-16">
              <div className="w-12 h-1 bg-brand-red mb-8" />
              <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-4">Our Mission</div>
              <h2 className="font-display text-5xl text-white mb-6 leading-tight">WE CREATE.<br />YOU GROW.</h2>
              <p className="text-white/50 font-body leading-relaxed text-sm">
                Our mission is simple: transform your creative vision into real-world impact. We handle the production, the strategy, and the storytelling — you focus on running your business and watching it scale.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="bg-brand-black p-12 lg:p-16">
              <div className="w-12 h-1 bg-brand-red mb-8" />
              <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-4">Our Vision</div>
              <h2 className="font-display text-5xl text-white mb-6 leading-tight">THE FUTURE<br />IS BOLD.</h2>
              <p className="text-white/50 font-body leading-relaxed text-sm">
                We envision a world where every ambitious brand has access to agency-level creative talent. We're building the infrastructure for brands to compete with the big players — regardless of their size.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-brand-black">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="mb-16">
              <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-3">What Drives Us</div>
              <h2 className="font-display text-6xl lg:text-7xl text-white leading-none">
                OUR <span className="text-stroke">VALUES</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <ScrollReveal key={title} delay={i * 80}>
                <div className="group flex gap-6 p-8 border border-white/5 bg-brand-gray-dark hover:border-brand-red/40 transition-all duration-300 hover-lift">
                  <div className="flex-shrink-0 w-12 h-12 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center group-hover:bg-brand-red group-hover:border-brand-red transition-all duration-300">
                    <Icon size={20} className="text-brand-red group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-white text-lg mb-2">{title}</h3>
                    <p className="text-white/40 text-sm font-body leading-relaxed">{desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 bg-brand-gray-dark">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="mb-16">
              <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-3">The Crew</div>
              <h2 className="font-display text-6xl lg:text-7xl text-white leading-none">
                MEET THE <span className="text-brand-red">TEAM</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(({ name, role, initials }, i) => (
              <ScrollReveal key={name} delay={i * 100}>
                <div className="group text-center">
                  <div className="relative aspect-square bg-brand-black border border-white/10 group-hover:border-brand-red/40 transition-all duration-300 mb-4 flex items-center justify-center overflow-hidden">
                    <div className="font-display text-6xl text-brand-red/20 group-hover:text-brand-red/40 transition-colors duration-300">{initials}</div>
                    <div className="absolute inset-0 bg-brand-red/0 group-hover:bg-brand-red/5 transition-colors duration-300" />
                  </div>
                  <div className="font-heading font-bold text-white text-sm">{name}</div>
                  <div className="text-white/40 text-xs mt-1 font-body">{role}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-brand-red relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <ScrollReveal>
            <h2 className="font-display text-6xl sm:text-7xl text-white leading-none mb-6">
              READY TO<br />WORK WITH US?
            </h2>
            <p className="text-white/70 font-body text-lg mb-10 max-w-md mx-auto">
              Let's build something that makes your competition take notice.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-white text-brand-red px-10 py-4 font-heading font-bold uppercase tracking-widest hover:bg-brand-black hover:text-white transition-all duration-300"
            >
              Get In Touch <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
