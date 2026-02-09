import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { ButtonLink } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from 'lucide-react'

const openings = [
  { title: 'Senior SAP S/4HANA Consultant', type: 'Full-time', location: 'Eindhoven / Hybrid', description: 'Lead S/4HANA transformation projects with a focus on supply chain modules (MM, PP, EWM, TM). 5+ years SAP experience required.' },
  { title: 'AI Agent Engineer', type: 'Full-time', location: 'Eindhoven / Remote', description: 'Build and deploy AI agents on SAP BTP using Python, LangChain, and SAP AI Core. Strong ML engineering background.' },
  { title: 'Supply Chain Consultant', type: 'Full-time', location: 'Eindhoven / Hybrid', description: 'Advise clients on supply chain strategy and translate business requirements into AI agent specifications. Industry experience required.' },
  { title: 'SAP Integration Developer', type: 'Full-time', location: 'Eindhoven / Remote', description: 'Design and implement integrations across SAP landscapes using Integration Suite, Event Mesh, and Cloud Foundry.' },
]

const perks = [
  'Work on cutting-edge AI + SAP projects',
  'Competitive salary + performance bonus',
  'Flexible hybrid/remote work',
  'Conference and training budget',
  'SAP certification sponsorship',
  'Team offsites and knowledge-sharing days',
]

export default function CareersPage() {
  return (
    <main id="main-content">
      <HeroText overline="Careers" title="Build the Future of Intelligent Supply Chains" />

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <div className="max-w-3xl mb-16">
            <p className="font-sans text-body-lg text-text-secondary mb-6">
              LogiStack is growing and we&apos;re looking for talented people who want to work at the intersection of AI and enterprise systems. If you&apos;re passionate about SAP, supply chains, or building AI agents — we&apos;d love to hear from you.
            </p>
          </div>

          <SectionHeader overline="Open positions" title="Current Openings" />
          <div className="space-y-0 divide-y divide-gray-200">
            {openings.map((job) => (
              <a key={job.title} href="/contact" className="group flex flex-col md:flex-row md:items-center gap-4 py-8">
                <div className="flex-1">
                  <h3 className="font-serif text-heading-lg text-text-primary group-hover:text-accent transition-colors duration-fast">
                    {job.title}
                  </h3>
                  <p className="font-sans text-body-sm text-text-secondary mt-1">{job.description}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <Badge variant="muted">{job.type}</Badge>
                  <Badge variant="outline">{job.location}</Badge>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-accent transition-colors duration-fast hidden md:block" strokeWidth={1.5} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-surface-raised">
        <div className="container-wide">
          <SectionHeader overline="Why LogiStack" title="What We Offer" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {perks.map((perk) => (
              <div key={perk} className="flex items-center gap-3 py-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                <span className="font-sans text-body-md text-text-primary">{perk}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Don&apos;t See Your Role?</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            Send us an open application — we&apos;re always interested in exceptional talent.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Send Application</ButtonLink>
        </div>
      </section>
    </main>
  )
}
