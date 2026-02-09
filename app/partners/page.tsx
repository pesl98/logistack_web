import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { ButtonLink } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const partners = [
  { name: 'SAP', type: 'Technology Partner', description: 'As an SAP partner, we have deep access to the latest platform capabilities, early adoption programs, and co-innovation initiatives across S/4HANA, BTP, and AI Core.' },
  { name: 'Microsoft Azure', type: 'Cloud Partner', description: 'We leverage Azure for hybrid cloud deployments, Azure OpenAI Service for LLM-powered agents, and Azure DevOps for enterprise-grade CI/CD pipelines.' },
  { name: 'Celonis', type: 'Process Intelligence', description: 'We use Celonis process mining to identify the highest-impact automation opportunities before deploying AI agents into SAP workflows.' },
  { name: 'LangChain', type: 'AI Framework', description: 'Our agent architectures are built on LangChain and LangGraph, the leading frameworks for building reliable, production-grade AI agent applications.' },
]

export default function PartnersPage() {
  return (
    <main id="main-content">
      <HeroText overline="Partners" title="An Ecosystem of Excellence" />

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <p className="font-sans text-body-lg text-text-secondary max-w-3xl mb-16">
            LogiStack partners with leading technology companies to deliver best-in-class solutions. Our partnerships give clients access to the latest innovations and enterprise-grade support.
          </p>

          <div className="space-y-0 divide-y divide-gray-200">
            {partners.map((p) => (
              <div key={p.name} className="py-10 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6">
                <div>
                  <h3 className="font-serif text-heading-lg text-text-primary">{p.name}</h3>
                  <Badge variant="muted" className="mt-2">{p.type}</Badge>
                </div>
                <p className="font-sans text-body-md text-text-secondary">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Become a Partner</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            Interested in partnering with LogiStack? We&apos;re always open to collaborations that benefit our clients.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Get in Touch</ButtonLink>
        </div>
      </section>
    </main>
  )
}
