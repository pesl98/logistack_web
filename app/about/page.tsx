import { HeroImage } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { ButtonLink } from '@/components/ui/button'

const values = [
  { title: 'Technical Depth', description: 'We are engineers and architects first. Every recommendation we make is grounded in deep SAP platform knowledge and hands-on AI implementation experience.' },
  { title: 'Measurable Impact', description: 'We don\u2019t do strategy decks that sit on shelves. Every engagement is designed to deliver quantifiable business results within weeks, not months.' },
  { title: 'Client Partnership', description: 'We work embedded with your teams, transferring knowledge at every step. When we leave, your organization is more capable than when we arrived.' },
  { title: 'Pragmatic Innovation', description: 'We deploy proven AI agent patterns, not science projects. Innovation is only valuable when it runs reliably in production.' },
]

const stats = [
  { value: '50+', label: 'AI agent deployments' },
  { value: '85%', label: 'Client retention rate' },
  { value: '3x', label: 'Average ROI within year one' },
  { value: '12', label: 'SAP-certified consultants' },
]

export default function AboutPage() {
  return (
    <main id="main-content">
      <HeroImage
        title="About LogiStack"
        description="We are a specialized consulting firm at the intersection of AI agent technology and SAP enterprise systems. Based in Eindhoven, we help companies across Europe build intelligent, autonomous supply chains."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=900&fit=crop"
      />

      {/* Mission */}
      <section className="py-16 md:py-20">
        <div className="container-wide">
          <div className="max-w-3xl">
            <SectionHeader overline="Our mission" title="Making Enterprise Systems Intelligent" />
            <p className="font-sans text-body-lg text-text-secondary mb-6">
              Founded in Eindhoven &mdash; the heart of Europe&apos;s technology corridor &mdash; LogiStack was born from a simple observation: SAP systems hold extraordinary amounts of supply chain intelligence, but most organizations only scratch the surface of what&apos;s possible.
            </p>
            <p className="font-sans text-body-md text-text-secondary">
              We bring together deep SAP platform expertise with cutting-edge AI agent technology to help companies transform their supply chains from manual and reactive to autonomous and predictive. Our consultants have delivered projects across manufacturing, retail, logistics, and consumer goods, and every one has left our clients with measurably better operations.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-20 bg-gray-950">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <span className="block font-serif text-display-lg text-accent">{s.value}</span>
                <span className="block font-sans text-label-lg uppercase text-white/60 mt-2">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20">
        <div className="container-wide">
          <SectionHeader overline="Our values" title="What We Stand For" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {values.map((v) => (
              <div key={v.title}>
                <h3 className="font-serif text-heading-lg text-text-primary mb-3">{v.title}</h3>
                <p className="font-sans text-body-sm text-text-secondary">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 md:py-20 bg-surface-raised">
        <div className="container-wide">
          <SectionHeader overline="Our office" title="Based in Eindhoven" />
          <div className="max-w-lg">
            <p className="font-sans text-body-md text-text-secondary mb-4">
              Lichtstraat 50<br />
              5611 XA Eindhoven<br />
              The Netherlands
            </p>
            <p className="font-sans text-body-md text-text-secondary mb-6">
              Phone: <a href="tel:+31634204037" className="text-text-primary hover:text-accent transition-colors duration-fast">+31 6 34 20 40 37</a>
            </p>
            <ButtonLink href="/contact" variant="accent" size="sm" withArrow>
              Get in Touch
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  )
}
