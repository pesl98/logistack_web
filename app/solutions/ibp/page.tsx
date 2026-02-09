import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { ButtonLink } from '@/components/ui/button'

const features = [
  { title: 'AI-Powered Demand Sensing', description: 'Go beyond statistical forecasting. Our agents ingest POS data, market signals, weather patterns, and social media trends to generate hyper-accurate short-term demand predictions.' },
  { title: 'Autonomous S&OP', description: 'AI agents that prepare Sales & Operations Planning scenarios, evaluate trade-offs, and recommend consensus plans — reducing the S&OP cycle from weeks to days.' },
  { title: 'Supply Chain Digital Twin', description: 'A real-time simulation of your supply network that agents use to test decisions before execution — predicting the downstream impact of every change.' },
  { title: 'Intelligent Allocation', description: 'When supply is constrained, agents optimize allocation across channels and customers based on margin, contractual obligations, and strategic priority.' },
]

export default function IBPPage() {
  return (
    <main id="main-content">
      <HeroText overline="SAP IBP" title="Integrated Planning, Elevated by AI" />

      <section className="py-16 md:py-20">
        <div className="container-wide max-w-3xl">
          <p className="font-sans text-body-lg text-text-secondary mb-6">
            SAP Integrated Business Planning is the most powerful planning platform in the enterprise world. LogiStack makes it even more powerful by deploying AI agents that automate the planning processes themselves.
          </p>
          <p className="font-sans text-body-md text-text-secondary">
            Our agents don&apos;t just generate forecasts — they sense demand, simulate scenarios, recommend plans, and even execute adjustments autonomously when confidence levels are high enough.
          </p>
        </div>
      </section>

      <div className="container-wide"><hr className="border-gray-200" /></div>

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <SectionHeader overline="Features" title="AI Agents for IBP" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {features.map((f) => (
              <div key={f.title}>
                <h3 className="font-serif text-heading-lg text-text-primary mb-3">{f.title}</h3>
                <p className="font-sans text-body-sm text-text-secondary">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Upgrade Your Planning Capability</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            Transform IBP from a planning tool into an autonomous planning system.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Learn More</ButtonLink>
        </div>
      </section>
    </main>
  )
}
