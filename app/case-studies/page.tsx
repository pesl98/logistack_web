import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { ButtonLink } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from 'lucide-react'

const caseStudies = [
  {
    title: 'Autonomous Procurement for a European Manufacturer',
    client: 'Global Industrial Equipment Manufacturer',
    industry: 'Manufacturing',
    result: '65% reduction in PO processing time',
    description: 'Deployed AI agents in SAP Ariba that autonomously handle 80% of purchase orders — from requisition to goods receipt — freeing procurement teams to focus on strategic sourcing.',
  },
  {
    title: 'Demand Sensing for FMCG Supply Chain',
    client: 'Top-10 European FMCG Company',
    industry: 'Consumer Goods',
    result: '22% improvement in forecast accuracy',
    description: 'Built ML-powered demand sensing agents integrated with SAP IBP that ingest POS data, promotional calendars, and weather forecasts to predict short-term demand with unprecedented accuracy.',
  },
  {
    title: 'S/4HANA Migration with AI-First Architecture',
    client: 'Multinational Logistics Provider',
    industry: 'Logistics',
    result: '40% faster period-end close',
    description: 'Led an ECC-to-S/4HANA migration designed from day one for AI agent deployment. Delivered automated financial close, intelligent order management, and predictive maintenance workflows.',
  },
  {
    title: 'Warehouse Intelligence for E-Commerce Fulfillment',
    client: 'Pan-European E-Commerce Retailer',
    industry: 'Retail',
    result: '3x faster exception resolution',
    description: 'Deployed exception handling agents in SAP EWM that detect, classify, and resolve warehouse anomalies autonomously — from misrouted inventory to capacity bottlenecks.',
  },
]

export default function CaseStudiesPage() {
  return (
    <main id="main-content">
      <HeroText overline="Case Studies" title="Real Results from Intelligent Automation" />

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <p className="font-sans text-body-lg text-text-secondary max-w-3xl mb-16">
            Every LogiStack engagement is designed to deliver measurable business impact. Here are some examples of how we&apos;ve helped companies transform their supply chains with AI agents and SAP.
          </p>

          <div className="space-y-0 divide-y divide-gray-200">
            {caseStudies.map((cs) => (
              <div key={cs.title} className="py-10">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge variant="muted">{cs.industry}</Badge>
                  <span className="font-sans text-label-md uppercase text-text-tertiary">{cs.client}</span>
                </div>
                <h3 className="font-serif text-heading-lg text-text-primary mb-3">{cs.title}</h3>
                <p className="font-sans text-body-md text-text-secondary mb-4 max-w-3xl">{cs.description}</p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-muted rounded-badge">
                  <span className="font-sans text-label-lg text-accent-text">{cs.result}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Want Results Like These?</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            Let&apos;s discuss how LogiStack can deliver measurable impact for your organization.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Start a Conversation</ButtonLink>
        </div>
      </section>
    </main>
  )
}
