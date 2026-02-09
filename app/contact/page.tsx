import { HeroText } from '@/components/sections/hero'
import { MapPin, Phone, Mail } from 'lucide-react'

export default function ContactPage() {
  return (
    <main id="main-content">
      <HeroText overline="Contact" title="Let&rsquo;s Start a Conversation" />

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <h2 className="font-serif text-heading-lg text-text-primary mb-6">Send Us a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-label-md uppercase text-text-secondary mb-2">First Name</label>
                    <input type="text" className="w-full h-12 px-4 bg-white border border-gray-200 rounded-input font-sans text-body-md text-text-primary focus:border-accent outline-none transition-colors duration-fast" />
                  </div>
                  <div>
                    <label className="block font-sans text-label-md uppercase text-text-secondary mb-2">Last Name</label>
                    <input type="text" className="w-full h-12 px-4 bg-white border border-gray-200 rounded-input font-sans text-body-md text-text-primary focus:border-accent outline-none transition-colors duration-fast" />
                  </div>
                </div>
                <div>
                  <label className="block font-sans text-label-md uppercase text-text-secondary mb-2">Email</label>
                  <input type="email" className="w-full h-12 px-4 bg-white border border-gray-200 rounded-input font-sans text-body-md text-text-primary focus:border-accent outline-none transition-colors duration-fast" />
                </div>
                <div>
                  <label className="block font-sans text-label-md uppercase text-text-secondary mb-2">Company</label>
                  <input type="text" className="w-full h-12 px-4 bg-white border border-gray-200 rounded-input font-sans text-body-md text-text-primary focus:border-accent outline-none transition-colors duration-fast" />
                </div>
                <div>
                  <label className="block font-sans text-label-md uppercase text-text-secondary mb-2">What can we help you with?</label>
                  <select className="w-full h-12 px-4 bg-white border border-gray-200 rounded-input font-sans text-body-md text-text-primary focus:border-accent outline-none transition-colors duration-fast">
                    <option value="">Select a topic</option>
                    <option value="ai-agents">AI Agent Implementation</option>
                    <option value="sap">SAP Transformation</option>
                    <option value="supply-chain">Supply Chain Optimization</option>
                    <option value="automation">Process Automation</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-sans text-label-md uppercase text-text-secondary mb-2">Message</label>
                  <textarea rows={5} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-input font-sans text-body-md text-text-primary focus:border-accent outline-none transition-colors duration-fast resize-none" />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-button bg-accent text-black font-sans text-label-lg uppercase tracking-[0.06em] hover:bg-accent-hover hover:-translate-y-px transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact info */}
            <div>
              <h2 className="font-serif text-heading-lg text-text-primary mb-6">Get in Touch Directly</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" strokeWidth={1.5} />
                  <div>
                    <h3 className="font-sans text-heading-sm text-text-primary mb-1">Visit Us</h3>
                    <p className="font-sans text-body-md text-text-secondary">
                      Lichtstraat 50<br />
                      5611 XA Eindhoven<br />
                      The Netherlands
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-accent shrink-0 mt-1" strokeWidth={1.5} />
                  <div>
                    <h3 className="font-sans text-heading-sm text-text-primary mb-1">Call Us</h3>
                    <a href="tel:+31634204037" className="font-sans text-body-md text-text-secondary hover:text-accent transition-colors duration-fast">
                      +31 6 34 20 40 37
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-accent shrink-0 mt-1" strokeWidth={1.5} />
                  <div>
                    <h3 className="font-sans text-heading-sm text-text-primary mb-1">Email Us</h3>
                    <a href="mailto:info@logistack.nl" className="font-sans text-body-md text-text-secondary hover:text-accent transition-colors duration-fast">
                      info@logistack.nl
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-surface-raised rounded-input">
                <h3 className="font-serif text-heading-lg text-text-primary mb-3">Prefer a Quick Call?</h3>
                <p className="font-sans text-body-sm text-text-secondary mb-4">
                  Book a 30-minute discovery call with one of our consultants. No commitment, just a conversation about your SAP and supply chain challenges.
                </p>
                <a href="tel:+31634204037" className="font-sans text-label-lg uppercase tracking-[0.06em] text-accent hover:text-accent-hover transition-colors duration-fast">
                  +31 6 34 20 40 37 &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
