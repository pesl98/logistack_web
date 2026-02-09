import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { SubNav } from '@/components/navigation/sub-nav'
import { ButtonLink } from '@/components/ui/button'
import { subNavLinks } from '@/lib/data'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    title: 'AI Agent Implementation',
    href: '/services/ai-agents',
    description:
      'We design and deploy autonomous AI agents that operate within your SAP environment — handling procurement decisions, demand sensing, anomaly detection, and more, without manual intervention.',
    features: ['Autonomous decision-making', 'SAP-native integration', 'Continuous learning loops'],
  },
  {
    title: 'SAP Transformation',
    href: '/services/sap',
    description:
      'Modernize your SAP landscape with an AI-first approach. We guide S/4HANA migrations, BTP adoption, and system architecture redesign to make your ERP ready for intelligent automation.',
    features: ['S/4HANA migration', 'BTP enablement', 'Architecture modernization'],
  },
  {
    title: 'Supply Chain Optimization',
    href: '/services/supply-chain',
    description:
      'Transform your supply chain from reactive to predictive. Our AI-powered solutions deliver real-time visibility, automated planning, and resilient operations across your entire network.',
    features: ['End-to-end visibility', 'Predictive planning', 'Risk mitigation'],
  },
  {
    title: 'Process Automation',
    href: '/services/automation',
    description:
      'Eliminate manual bottlenecks across your supply chain operations. We identify high-impact automation opportunities and deploy agent-based workflows that scale with your business.',
    features: ['Process mining & analysis', 'Workflow automation', 'Exception handling agents'],
  },
]

export default function ServicesPage() {
  return (
    <main id="main-content">
      <HeroText overline="Our Services" title="Intelligent Solutions for Complex Supply Chains" />
      <SubNav prefix="Services" links={subNavLinks} />

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {services.map((service) => (
              <a key={service.href} href={service.href} className="group block">
                <h3 className="font-serif text-heading-lg text-text-primary mb-4 group-hover:text-accent transition-colors duration-fast">
                  {service.title}
                </h3>
                <p className="font-sans text-body-md text-text-secondary mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((f) => (
                    <li key={f} className="font-sans text-body-sm text-text-secondary flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-2 font-sans text-label-lg uppercase tracking-[0.06em] text-text-primary group-hover:text-accent transition-colors duration-fast">
                  Learn More <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">
            Not Sure Where to Start?
          </h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            Our consultants will assess your current SAP landscape and identify the highest-impact opportunities for AI agent deployment.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>
            Schedule a Consultation
          </ButtonLink>
        </div>
      </section>
    </main>
  )
}
