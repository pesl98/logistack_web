import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { SubNav } from '@/components/navigation/sub-nav'
import { ButtonLink } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArticleScroll } from '@/components/sections/article-grid'
import { articles, subNavLinks } from '@/lib/data'

const capabilities = [
  {
    title: 'Procurement Agents',
    description: 'Autonomous agents that monitor supplier performance, trigger purchase orders, negotiate terms based on market conditions, and manage exceptions — all within SAP Ariba and S/4HANA.',
  },
  {
    title: 'Demand Sensing Agents',
    description: 'ML-powered agents that continuously analyze POS data, market signals, and external factors to generate real-time demand forecasts that feed directly into SAP IBP.',
  },
  {
    title: 'Logistics Orchestration Agents',
    description: 'Intelligent agents that optimize transport routing, manage carrier selection, and dynamically adjust shipment plans based on real-time disruptions and cost constraints.',
  },
  {
    title: 'Quality & Compliance Agents',
    description: 'Agents that monitor production quality metrics, flag deviations, trigger corrective workflows, and ensure regulatory compliance across your supply chain.',
  },
  {
    title: 'Inventory Optimization Agents',
    description: 'Autonomous agents that balance stock levels across your network, trigger replenishment, and reduce carrying costs while maintaining service levels.',
  },
  {
    title: 'Exception Handling Agents',
    description: 'Agents that detect anomalies in orders, shipments, and invoices, automatically resolve routine exceptions, and escalate complex issues with full context.',
  },
]

export default function AIAgentsPage() {
  const relatedArticles = articles.filter((a) => a.category === 'AI Agents' || a.category === 'Automation')

  return (
    <main id="main-content">
      <HeroText overline="AI Agent Implementation" title="Deploy Autonomous Intelligence Across Your SAP Landscape" />
      <SubNav
        prefix="Services"
        links={subNavLinks.map((l) => ({ ...l, active: l.href === '/services/ai-agents' }))}
      />

      {/* Intro */}
      <section className="py-16 md:py-20">
        <div className="container-wide">
          <div className="max-w-3xl">
            <p className="font-sans text-body-lg text-text-secondary mb-6">
              AI agents are not chatbots. They are autonomous software entities that perceive their environment, make decisions, and take actions within your enterprise systems. At LogiStack, we build agents that live inside your SAP landscape and handle complex supply chain tasks that previously required teams of people.
            </p>
            <p className="font-sans text-body-md text-text-secondary">
              Our agents integrate natively with SAP S/4HANA, SAP Ariba, SAP IBP, and SAP BTP. They learn from your data, respect your business rules, and improve continuously — delivering measurable ROI from day one.
            </p>
          </div>
        </div>
      </section>

      <div className="container-wide"><hr className="border-gray-200" /></div>

      {/* Capabilities */}
      <section className="py-16 md:py-20">
        <div className="container-wide">
          <SectionHeader overline="Capabilities" title="Agents We Build" />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {capabilities.map((cap) => (
              <div key={cap.title}>
                <h3 className="font-serif text-heading-lg text-text-primary mb-3">{cap.title}</h3>
                <p className="font-sans text-body-sm text-text-secondary">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 md:py-20 bg-surface-raised">
        <div className="container-wide">
          <SectionHeader overline="Technology" title="Built on SAP, Powered by AI" />
          <div className="flex flex-wrap gap-3">
            {['SAP S/4HANA', 'SAP Ariba', 'SAP IBP', 'SAP BTP', 'SAP AI Core', 'LangChain', 'Python', 'RAG Pipelines', 'Vector Databases', 'Kubernetes'].map((t) => (
              <Badge key={t} variant="outline">{t}</Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      {relatedArticles.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="container-wide">
            <SectionHeader overline="Related insights" title="Deep Dives on AI Agents" />
            <ArticleScroll articles={relatedArticles} />
          </div>
        </section>
      )}

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">
            Ready to Deploy Your First AI Agent?
          </h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            We start with a focused pilot — one high-impact process, one agent, measurable results within weeks.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>
            Start a Pilot
          </ButtonLink>
        </div>
      </section>
    </main>
  )
}
