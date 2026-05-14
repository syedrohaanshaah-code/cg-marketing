'use client'
import { useState } from 'react'
import ScrollReveal from '@/components/ScrollReveal'
import { Phone, Globe, Instagram, Facebook, Send, CheckCircle, MapPin } from 'lucide-react'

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

const services = [
  'Videography & Photography',
  'Influencer Marketing',
  'Event Promotion',
  'Social Media Marketing',
  'Brand Collaborations',
  'Full Package',
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', budget: '', message: ''
  })

  const toggleService = (s: string) => {
    setSelectedServices(prev =>
      prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 px-6 bg-brand-black overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-red/5 clip-diagonal" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-4">Reach Out</div>
          <h1 className="font-display text-7xl sm:text-8xl lg:text-9xl leading-none text-white mb-6">
            LET'S<br />
            <span className="text-brand-red">TALK</span>
          </h1>
          <p className="text-white/50 font-body text-lg max-w-lg">
            Whether you have a clear vision or just a spark of an idea — we're here to help you make it real.
          </p>
        </div>
      </section>

      {/* Contact Main */}
      <section className="py-12 px-6 bg-brand-gray-dark">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <ScrollReveal>
            <div className="space-y-8">
              <div>
                <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-6">Contact Info</div>
                <ul className="space-y-5">
                  <li className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center flex-shrink-0">
                      <Phone size={16} className="text-brand-red" />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs font-body uppercase tracking-wider mb-1">Phone</div>
                      <a href="tel:+13313390766" className="text-white font-heading font-semibold hover:text-brand-red transition-colors">
                        +1 (331) 339-0766
                      </a>
                    </div>
                  </li>
                  <li className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center flex-shrink-0">
                      <Globe size={16} className="text-brand-red" />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs font-body uppercase tracking-wider mb-1">Website</div>
                      <a href="https://www.cgpromarketing.com" target="_blank" rel="noopener noreferrer" className="text-white font-heading font-semibold hover:text-brand-red transition-colors">
                        cgpromarketing.com
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Social */}
              <div>
                <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-5">Follow Us</div>
                <div className="flex gap-3">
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
                      className="w-10 h-10 flex items-center justify-center border border-white/20 text-white/50 hover:border-brand-red hover:text-brand-red hover:bg-brand-red/10 transition-all duration-200"
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Tagline card */}
              <div className="bg-brand-red p-8 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                  }}
                />
                <p className="font-display text-4xl text-white relative z-10 leading-tight">
                  WE CREATE.<br />YOU GROW.
                </p>
                <div className="mt-4 text-white/70 text-sm font-body relative z-10">
                  Response within 24 hours guaranteed.
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <div className="lg:col-span-2">
            <ScrollReveal delay={100}>
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 border border-brand-red/20 bg-brand-black">
                  <div className="w-16 h-16 bg-brand-red/10 border border-brand-red/30 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={32} className="text-brand-red" />
                  </div>
                  <h3 className="font-display text-4xl text-white mb-4">MESSAGE SENT!</h3>
                  <p className="text-white/50 font-body max-w-sm">
                    Thanks for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 px-8 py-3 border border-brand-red text-brand-red font-heading uppercase tracking-widest text-sm hover:bg-brand-red hover:text-white transition-all duration-300"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-brand-black border border-white/10 p-8 lg:p-10 space-y-6">
                  <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-2">Start Your Project</div>
                  <h2 className="font-display text-4xl text-white mb-6">GET IN TOUCH</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { name: 'name', label: 'Full Name *', type: 'text', required: true },
                      { name: 'email', label: 'Email Address *', type: 'email', required: true },
                      { name: 'phone', label: 'Phone Number', type: 'tel', required: false },
                      { name: 'company', label: 'Company / Brand', type: 'text', required: false },
                    ].map(({ name, label, type, required }) => (
                      <div key={name}>
                        <label className="block text-white/40 text-xs font-body uppercase tracking-wider mb-2">{label}</label>
                        <input
                          type={type}
                          name={name}
                          required={required}
                          value={formData[name as keyof typeof formData]}
                          onChange={handleChange}
                          className="w-full bg-brand-gray-dark border border-white/10 px-4 py-3 text-white text-sm font-body focus:outline-none focus:border-brand-red transition-colors placeholder-white/20"
                          placeholder={label.replace(' *', '')}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="block text-white/40 text-xs font-body uppercase tracking-wider mb-2">Budget Range</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full bg-brand-gray-dark border border-white/10 px-4 py-3 text-white text-sm font-body focus:outline-none focus:border-brand-red transition-colors appearance-none"
                    >
                      <option value="">Select budget range</option>
                      <option value="under-1k">Under $1,000</option>
                      <option value="1k-5k">$1,000 – $5,000</option>
                      <option value="5k-15k">$5,000 – $15,000</option>
                      <option value="15k-plus">$15,000+</option>
                    </select>
                  </div>

                  {/* Services */}
                  <div>
                    <label className="block text-white/40 text-xs font-body uppercase tracking-wider mb-3">Services Interested In</label>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => toggleService(s)}
                          className={`px-4 py-2 text-xs font-heading uppercase tracking-wider border transition-all duration-200 ${
                            selectedServices.includes(s)
                              ? 'bg-brand-red border-brand-red text-white'
                              : 'border-white/20 text-white/50 hover:border-brand-red/50 hover:text-white'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-white/40 text-xs font-body uppercase tracking-wider mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full bg-brand-gray-dark border border-white/10 px-4 py-3 text-white text-sm font-body focus:outline-none focus:border-brand-red transition-colors placeholder-white/20 resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 bg-brand-red py-4 font-heading font-semibold uppercase tracking-widest text-sm hover:bg-brand-red-dark transition-colors duration-300 group"
                  >
                    Send Message
                    <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Follow Section */}
      <section className="py-16 px-6 bg-brand-black border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <ScrollReveal>
            <div className="text-brand-red font-heading text-xs uppercase tracking-widest mb-4">Follow For More Details</div>
            <div className="flex justify-center gap-4">
              {[
                { icon: <Instagram size={22} />, href: '#', label: 'Instagram' },
                { icon: <Facebook size={22} />, href: '#', label: 'Facebook' },
                { icon: <TikTokIcon />, href: '#', label: 'TikTok' },
                { icon: <WhatsAppIcon />, href: '#', label: 'WhatsApp' },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-12 h-12 flex items-center justify-center bg-brand-red/10 border border-brand-red/30 text-brand-red hover:bg-brand-red hover:text-white transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
