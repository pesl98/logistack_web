import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { ButtonLink } from '@/components/ui/button'

const capabilities = [
  { title: 'Autonomous Sourcing', description: 'AI agents that analyze spend patterns, identify sourcing opportunities, evaluate supplier proposals, and recommend optimal awards — all within the Ariba Sourcing module.' },
  { title: 'Intelligent Contract Management', description: 'Agents that monitor contract compliance, flag expiring agreements, benchmark pricing against market data, and initiate renegotiations proactively.' },
  { title: 'Smart Catalog Management', description: 'Automated catalog enrichment, price benchmarking, and maverick spend detection that keeps procurement on contract and on budget.' },
  { title: 'Supplier Risk Monitoring', description: 'Continuous monitoring of supplier financial health, ESG scores, and delivery performance — with automatic escalation when risk thresholds are breached.' },
]

export default function AribaPage() {
  return (
    <main id="main-content">
      <HeroText overline="SAP Ariba" title="Procurement, Reimagined with AI Agents" />

      <section className="py-16 md:py-20">
        <div className="container-wide max-w-3xl">
          <p className="font-sans text-body-lg text-text-secondary mb-6">
            Procurement is one of the highest-impact areas for AI agent deployment. LogiStack builds intelligent agents that work within SAP Ariba to automate sourcing, manage supplier relationships, and optimize every dollar of spend.
          </p>
          <p className="font-sans text-body-md text-text-secondary">
            Our agents connect Ariba with your S/4HANA backend and external market data, creating a procurement function that anticipates needs instead of just processing requests.
          </p>
        </div>
      </section>

      <div className="container-wide"><hr className="border-gray-200" /></div>

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <SectionHeader overline="Capabilities" title="What Our Agents Do in Ariba" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {capabilities.map((c) => (
              <div key={c.title}>
                <h3 className="font-serif text-heading-lg text-text-primary mb-3">{c.title}</h3>
                <p className="font-sans text-body-sm text-text-secondary">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Automate Your Procurement</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            See how AI agents can reduce procurement cycle times by up to 70% while improving compliance and spend under management.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Schedule a Demo</ButtonLink>
        </div>
      </section>
    </main>
  )
}
