import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { SubNav } from '@/components/navigation/sub-nav'
import { ButtonLink } from '@/components/ui/button'
import { subNavLinks } from '@/lib/data'

const steps = [
  {
    title: 'Process Discovery',
    description: 'We use process mining and task analysis to map your current workflows, identify bottlenecks, and quantify the automation opportunity across your SAP operations.',
  },
  {
    title: 'Agent Design',
    description: 'We design intelligent agents tailored to each process — defining their decision boundaries, escalation rules, learning mechanisms, and SAP integration points.',
  },
  {
    title: 'Implementation & Testing',
    description: 'We build, integrate, and rigorously test each agent in your SAP environment, ensuring they handle edge cases gracefully and operate within your governance framework.',
  },
  {
    title: 'Monitoring & Optimization',
    description: 'We deploy real-time monitoring dashboards and establish feedback loops so your agents continuously improve their accuracy, speed, and business impact.',
  },
]

const useCases = [
  'Invoice matching and three-way reconciliation',
  'Purchase order creation and approval routing',
  'Goods receipt and quality inspection workflows',
  'Supplier onboarding and compliance verification',
  'Demand-supply exception management',
  'Transport booking and carrier allocation',
  'Inventory rebalancing across distribution centers',
  'Production scheduling adjustments',
]

export default function AutomationPage() {
  return (
    <main id="main-content">
      <HeroText overline="Process Automation" title="Automate the Work That Slows Your Supply Chain" />
      <SubNav
        prefix="Services"
        links={[
          ...subNavLinks.map((l) => ({ ...l, active: false })),
          { label: 'Automation', href: '/services/automation', active: true },
        ]}
      />

      <section className="py-16 md:py-20">
        <div className="container-wide max-w-3xl">
          <p className="font-sans text-body-lg text-text-secondary mb-6">
            Supply chain teams spend up to 60% of their time on repetitive, rule-based tasks that could be handled by intelligent automation. LogiStack identifies these opportunities and deploys AI agents that eliminate manual work while improving accuracy and speed.
          </p>
          <p className="font-sans text-body-md text-text-secondary">
            Unlike traditional RPA, our agent-based approach handles unstructured data, adapts to exceptions, and makes contextual decisions — all within your SAP ecosystem.
          </p>
        </div>
      </section>

      <div className="container-wide"><hr className="border-gray-200" /></div>

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <SectionHeader overline="Methodology" title="From Discovery to Deployment" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {steps.map((step, i) => (
              <div key={step.title} className="flex gap-6">
                <span className="font-serif text-display-md text-gray-200 shrink-0 leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-serif text-heading-lg text-text-primary mb-3">{step.title}</h3>
                  <p className="font-sans text-body-sm text-text-secondary">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-surface-raised">
        <div className="container-wide">
          <SectionHeader overline="Use cases" title="Processes We Automate" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {useCases.map((uc) => (
              <div key={uc} className="flex items-start gap-3 py-3 border-b border-gray-200">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                <span className="font-sans text-body-md text-text-primary">{uc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Identify Your Automation Potential</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            We&apos;ll map your SAP processes and show you exactly where AI agents can save time and money.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Get a Process Audit</ButtonLink>
        </div>
      </section>
    </main>
  )
}
