import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { SubNav } from '@/components/navigation/sub-nav'
import { ButtonLink } from '@/components/ui/button'
import { ArticleScroll } from '@/components/sections/article-grid'
import { articles, subNavLinks } from '@/lib/data'

const phases = [
  {
    number: '01',
    title: 'Assess & Strategize',
    description: 'We audit your current SAP landscape, identify AI-readiness gaps, and build a transformation roadmap aligned with your business goals.',
  },
  {
    number: '02',
    title: 'Architect & Design',
    description: 'We design a future-state architecture that positions SAP as the intelligent backbone of your operations — with clean data, modular integration, and AI-native workflows.',
  },
  {
    number: '03',
    title: 'Migrate & Modernize',
    description: 'We execute the migration to S/4HANA and BTP with minimal disruption, using proven accelerators and automated testing to ensure quality at every step.',
  },
  {
    number: '04',
    title: 'Activate & Scale',
    description: 'We deploy AI agents into the modernized landscape, train your teams, and establish governance frameworks for continuous optimization.',
  },
]

export default function SAPPage() {
  const relatedArticles = articles.filter((a) => a.category === 'SAP')

  return (
    <main id="main-content">
      <HeroText overline="SAP Transformation" title="Modernize SAP with AI at the Core" />
      <SubNav
        prefix="Services"
        links={subNavLinks.map((l) => ({ ...l, active: l.href === '/services/sap' }))}
      />

      <section className="py-16 md:py-20">
        <div className="container-wide max-w-3xl">
          <p className="font-sans text-body-lg text-text-secondary mb-6">
            Most S/4HANA migrations focus on technical lift-and-shift. We take a fundamentally different approach: every decision is made with AI agent deployment in mind. The result is an SAP landscape that isn&apos;t just modern — it&apos;s intelligent.
          </p>
          <p className="font-sans text-body-md text-text-secondary">
            Whether you&apos;re planning a greenfield S/4HANA implementation, migrating from ECC, or expanding onto SAP BTP, LogiStack ensures your transformation unlocks the full potential of AI-driven supply chain operations.
          </p>
        </div>
      </section>

      <div className="container-wide"><hr className="border-gray-200" /></div>

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <SectionHeader overline="Our approach" title="Four Phases to an AI-Ready SAP Landscape" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {phases.map((phase) => (
              <div key={phase.number} className="flex gap-6">
                <span className="font-serif text-display-md text-gray-200 shrink-0 leading-none">{phase.number}</span>
                <div>
                  <h3 className="font-serif text-heading-lg text-text-primary mb-3">{phase.title}</h3>
                  <p className="font-sans text-body-sm text-text-secondary">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {relatedArticles.length > 0 && (
        <section className="py-16 md:py-20 bg-surface-raised">
          <div className="container-wide">
            <SectionHeader overline="Related insights" title="SAP Transformation Thinking" />
            <ArticleScroll articles={relatedArticles} />
          </div>
        </section>
      )}

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Plan Your SAP Transformation</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            Get a free assessment of your SAP landscape and a roadmap to AI-readiness.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Request Assessment</ButtonLink>
        </div>
      </section>
    </main>
  )
}
