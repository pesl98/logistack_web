import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { ButtonLink } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const useCases = [
  { title: 'Intelligent Order Management', description: 'AI agents that prioritize, allocate, and route orders based on real-time inventory, capacity, and customer priority — automatically handling exceptions.' },
  { title: 'Predictive Material Planning', description: 'Replace MRP runs with continuous, ML-driven material planning that anticipates demand shifts and adjusts procurement schedules proactively.' },
  { title: 'Automated Financial Close', description: 'Agents that reconcile intercompany transactions, match invoices, and accelerate the period-end close within S/4HANA Finance.' },
  { title: 'Smart Manufacturing Execution', description: 'Production scheduling agents that optimize throughput, minimize changeovers, and react to equipment availability in real time.' },
]

export default function S4HANAPage() {
  return (
    <main id="main-content">
      <HeroText overline="SAP S/4HANA" title="The Intelligent Core of Your Supply Chain" />

      <section className="py-16 md:py-20">
        <div className="container-wide max-w-3xl">
          <p className="font-sans text-body-lg text-text-secondary mb-6">
            S/4HANA is more than an ERP upgrade — it&apos;s the foundation for autonomous supply chain operations. LogiStack helps you unlock its full potential by deploying AI agents that extend native capabilities with intelligent automation.
          </p>
          <p className="font-sans text-body-md text-text-secondary">
            From embedded analytics to real-time material ledger, we leverage every S/4HANA innovation to create a system that doesn&apos;t just process transactions — it makes decisions.
          </p>
        </div>
      </section>

      <div className="container-wide"><hr className="border-gray-200" /></div>

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <SectionHeader overline="Use cases" title="AI Agents on S/4HANA" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {useCases.map((uc) => (
              <div key={uc.title}>
                <h3 className="font-serif text-heading-lg text-text-primary mb-3">{uc.title}</h3>
                <p className="font-sans text-body-sm text-text-secondary">{uc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-surface-raised">
        <div className="container-wide">
          <SectionHeader overline="Modules" title="Where We Deploy Agents" />
          <div className="flex flex-wrap gap-3">
            {['MM (Materials)', 'SD (Sales)', 'PP (Production)', 'FI/CO (Finance)', 'EWM (Warehouse)', 'TM (Transport)', 'QM (Quality)', 'PM (Maintenance)'].map((m) => (
              <Badge key={m} variant="outline">{m}</Badge>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Make Your S/4HANA Intelligent</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            Whether you&apos;re already on S/4HANA or planning a migration, we&apos;ll show you the path to autonomous operations.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Get Started</ButtonLink>
        </div>
      </section>
    </main>
  )
}
