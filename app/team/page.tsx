import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { ButtonLink } from '@/components/ui/button'

const team = [
  { name: 'Thomas van der Berg', role: 'Managing Partner', bio: 'Former SAP S/4HANA solution architect with 15 years at a Big Four firm. Leads LogiStack\u2019s strategy and client relationships.' },
  { name: 'Sophie de Vries', role: 'Head of AI Engineering', bio: 'PhD in Machine Learning from TU Eindhoven. Built AI agent systems for Fortune 500 supply chains before co-founding LogiStack.' },
  { name: 'Marcus Janssen', role: 'SAP Practice Lead', bio: 'SAP-certified architect across S/4HANA, BTP, and IBP. Has led 30+ SAP transformation programs across manufacturing and retail.' },
  { name: 'Elena Petrova', role: 'Supply Chain Director', bio: 'Former VP Supply Chain at a global FMCG company. Brings operator perspective to every engagement.' },
  { name: 'David Bakker', role: 'Senior AI Engineer', bio: 'Specializes in agentic workflows, LangChain/LangGraph, and SAP AI Core deployments. Contributor to open-source agent frameworks.' },
  { name: 'Lisa Vermeer', role: 'SAP Integration Architect', bio: 'Expert in SAP Integration Suite, Event Mesh, and cross-system orchestration. Ensures agents communicate seamlessly across the landscape.' },
]

export default function TeamPage() {
  return (
    <main id="main-content">
      <HeroText overline="Our Team" title="SAP Experts. AI Engineers. Supply Chain Operators." />

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <p className="font-sans text-body-lg text-text-secondary max-w-3xl mb-16">
            LogiStack brings together a rare combination of deep SAP platform expertise, cutting-edge AI engineering talent, and real-world supply chain operating experience. Every consultant on our team has delivered measurable results for enterprises.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {team.map((person) => (
              <div key={person.name} className="border-t border-gray-200 pt-6">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <span className="font-serif text-heading-md text-gray-400">
                    {person.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-serif text-heading-lg text-text-primary">{person.name}</h3>
                <span className="block font-sans text-label-md uppercase text-accent mt-1 mb-3">{person.role}</span>
                <p className="font-sans text-body-sm text-text-secondary">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Join Our Team</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            We&apos;re always looking for talented SAP consultants and AI engineers.
          </p>
          <ButtonLink href="/careers" variant="accent" withArrow>View Open Positions</ButtonLink>
        </div>
      </section>
    </main>
  )
}
