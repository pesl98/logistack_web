import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { ButtonLink } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const components = [
  { title: 'SAP AI Core & AI Launchpad', description: 'We deploy and manage AI models on SAP AI Core, using AI Launchpad for lifecycle management, monitoring, and scaling of agent workloads.' },
  { title: 'SAP Integration Suite', description: 'Our agents communicate across your landscape via Integration Suite — connecting S/4HANA, Ariba, IBP, and third-party systems through event-driven architectures.' },
  { title: 'SAP Build', description: 'We use SAP Build to create agent interfaces and dashboards that give your teams visibility into what agents are doing and why.' },
  { title: 'HANA Cloud', description: 'The high-performance data layer that powers our agents. Real-time analytics, vector search for RAG pipelines, and graph processing for supply network analysis.' },
]

export default function BTPPage() {
  return (
    <main id="main-content">
      <HeroText overline="SAP BTP" title="The Platform Where AI Agents Come to Life" />

      <section className="py-16 md:py-20">
        <div className="container-wide max-w-3xl">
          <p className="font-sans text-body-lg text-text-secondary mb-6">
            SAP Business Technology Platform is the runtime environment for the next generation of enterprise intelligence. LogiStack builds agentic applications on BTP that connect your entire SAP ecosystem with autonomous decision-making.
          </p>
          <p className="font-sans text-body-md text-text-secondary">
            We leverage every layer of BTP — from HANA Cloud for data processing to AI Core for model hosting to Integration Suite for cross-system orchestration — creating agents that are truly embedded in your enterprise architecture.
          </p>
        </div>
      </section>

      <div className="container-wide"><hr className="border-gray-200" /></div>

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <SectionHeader overline="Architecture" title="BTP Components We Leverage" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {components.map((c) => (
              <div key={c.title}>
                <h3 className="font-serif text-heading-lg text-text-primary mb-3">{c.title}</h3>
                <p className="font-sans text-body-sm text-text-secondary">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-surface-raised">
        <div className="container-wide">
          <SectionHeader overline="Tech stack" title="Our Agent Technology Stack" />
          <div className="flex flex-wrap gap-3">
            {['SAP AI Core', 'HANA Cloud', 'Cloud Foundry', 'Kyma Runtime', 'Integration Suite', 'Event Mesh', 'Python', 'LangChain', 'LangGraph', 'Kubernetes'].map((t) => (
              <Badge key={t} variant="outline">{t}</Badge>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Build on BTP with LogiStack</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            We&apos;ll architect and deploy your first agentic application on SAP BTP.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Start Building</ButtonLink>
        </div>
      </section>
    </main>
  )
}
