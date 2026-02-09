import { HeroText } from '@/components/sections/hero'
import { SectionHeader } from '@/components/ui/section-header'
import { SubNav } from '@/components/navigation/sub-nav'
import { ButtonLink } from '@/components/ui/button'
import { ArticleScroll } from '@/components/sections/article-grid'
import { articles, subNavLinks } from '@/lib/data'

const solutions = [
  {
    title: 'Demand Planning & Sensing',
    description: 'Replace static forecasts with AI-driven demand sensing that adapts to market shifts in real time, feeding directly into SAP IBP for seamless planning execution.',
  },
  {
    title: 'Procurement Optimization',
    description: 'Automate supplier selection, contract management, and purchase order creation with intelligent agents that negotiate better terms and reduce cycle times.',
  },
  {
    title: 'Logistics & Transportation',
    description: 'Optimize routes, consolidate shipments, and manage carrier performance with AI agents that react to disruptions before they impact your operations.',
  },
  {
    title: 'Warehouse & Inventory',
    description: 'Balance inventory across your network with agents that predict stockouts, optimize replenishment, and coordinate warehouse operations autonomously.',
  },
  {
    title: 'Supply Chain Visibility',
    description: 'Gain real-time visibility across every tier of your supply network with AI-powered monitoring that connects SAP data with external signals.',
  },
  {
    title: 'Risk & Resilience',
    description: 'Identify supply chain risks before they materialize. Our agents monitor geopolitical events, supplier health, and market volatility to keep your operations resilient.',
  },
]

export default function SupplyChainPage() {
  const relatedArticles = articles.filter((a) => a.category === 'Supply Chain')

  return (
    <main id="main-content">
      <HeroText overline="Supply Chain Optimization" title="From Reactive to Predictive, from Manual to Autonomous" />
      <SubNav
        prefix="Services"
        links={subNavLinks.map((l) => ({ ...l, active: l.href === '/services/supply-chain' }))}
      />

      <section className="py-16 md:py-20">
        <div className="container-wide max-w-3xl">
          <p className="font-sans text-body-lg text-text-secondary mb-6">
            The modern supply chain is too complex for spreadsheets and static rules. LogiStack deploys AI agents that continuously monitor, analyze, and optimize every node in your supply network — from raw materials to final delivery.
          </p>
          <p className="font-sans text-body-md text-text-secondary">
            Built on SAP S/4HANA, SAP IBP, and SAP BTP, our solutions integrate seamlessly with your existing systems while delivering step-change improvements in cost, speed, and resilience.
          </p>
        </div>
      </section>

      <div className="container-wide"><hr className="border-gray-200" /></div>

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <SectionHeader overline="Solutions" title="Across the Entire Supply Chain" />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {solutions.map((s) => (
              <div key={s.title}>
                <h3 className="font-serif text-heading-lg text-text-primary mb-3">{s.title}</h3>
                <p className="font-sans text-body-sm text-text-secondary">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {relatedArticles.length > 0 && (
        <section className="py-16 md:py-20 bg-surface-raised">
          <div className="container-wide">
            <SectionHeader overline="Related insights" title="Supply Chain Perspectives" />
            <ArticleScroll articles={relatedArticles} />
          </div>
        </section>
      )}

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Transform Your Supply Chain</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            Let us show you what an AI-powered supply chain looks like for your business.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Book a Workshop</ButtonLink>
        </div>
      </section>
    </main>
  )
}
