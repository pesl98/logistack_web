import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { ButtonLink } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

const solutions = [
  {
    title: 'SAP S/4HANA',
    href: '/solutions/s4hana',
    description: 'The intelligent ERP at the heart of your supply chain. We deploy AI agents that extend S/4HANA with autonomous decision-making across procurement, manufacturing, and logistics.',
  },
  {
    title: 'SAP Ariba',
    href: '/solutions/ariba',
    description: 'Transform procurement from transactional to strategic. Our AI agents automate sourcing, manage supplier relationships, and optimize spend within the Ariba network.',
  },
  {
    title: 'SAP IBP',
    href: '/solutions/ibp',
    description: 'Supercharge integrated business planning with ML-driven demand sensing, autonomous scenario planning, and real-time supply chain simulations.',
  },
  {
    title: 'SAP BTP',
    href: '/solutions/btp',
    description: 'The platform where AI agents come to life. We build, deploy, and orchestrate intelligent agents on BTP that connect your entire SAP ecosystem.',
  },
]

export default function SolutionsPage() {
  return (
    <main id="main-content">
      <HeroText overline="Solutions" title="AI-Native Solutions for the SAP Ecosystem" />

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <div className="max-w-3xl mb-16">
            <p className="font-sans text-body-lg text-text-secondary">
              LogiStack builds on the SAP platforms your organization already runs. We don&apos;t replace your systems — we make them intelligent. Each solution combines deep SAP expertise with cutting-edge AI agent technology.
            </p>
          </div>

          <div className="space-y-0 divide-y divide-gray-200">
            {solutions.map((solution) => (
              <a key={solution.href} href={solution.href} className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-12 py-10">
                <h3 className="font-serif text-display-md text-text-primary md:w-1/3 shrink-0 group-hover:text-accent transition-colors duration-fast">
                  {solution.title}
                </h3>
                <p className="font-sans text-body-md text-text-secondary flex-1">
                  {solution.description}
                </p>
                <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-accent transition-colors duration-fast shrink-0 hidden md:block" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Which SAP Platform Should You Start With?</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            Let us help you identify where AI agents will have the greatest impact in your SAP landscape.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Talk to an Expert</ButtonLink>
        </div>
      </section>
    </main>
  )
}
