import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button'
import { ArticleScroll } from '@/components/sections/article-grid'
import { SectionHeader } from '@/components/ui/section-header'
import { articles } from '@/lib/data'

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) notFound()

  const related = articles.filter((a) => a.slug !== slug).slice(0, 4)

  return (
    <main id="main-content">
      {/* Hero image */}
      <div className="relative h-[400px] md:h-[500px] mt-18">
        <Image src={article.image} alt={article.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute bottom-0 left-0 right-0 z-10 container-wide pb-10 md:pb-16">
          <Badge className="mb-4">{article.category}</Badge>
          <h1 className="font-serif text-display-md md:text-display-lg text-white max-w-3xl">
            {article.title}
          </h1>
          <span className="block font-sans text-label-md uppercase text-white/60 mt-4">
            {article.type} &middot; {article.date}
          </span>
        </div>
      </div>

      {/* Article body */}
      <article className="py-16 md:py-20">
        <div className="container-wide">
          <div className="max-w-content mx-auto">
            <p className="font-sans text-body-lg text-text-secondary mb-6">
              The convergence of AI agent technology and enterprise resource planning is creating a paradigm shift in how companies manage their supply chains. Organizations that embrace this shift early are seeing dramatic improvements in efficiency, cost, and resilience.
            </p>
            <h2 className="font-serif text-heading-lg text-text-primary mt-10 mb-4">
              The Case for AI Agents in Enterprise Systems
            </h2>
            <p className="font-sans text-body-md text-text-secondary mb-6">
              Traditional automation approaches — from scripted macros to RPA bots — operate on rigid, rule-based logic. They break when conditions change. AI agents are fundamentally different: they perceive context, reason about options, and take actions that adapt to the situation at hand.
            </p>
            <p className="font-sans text-body-md text-text-secondary mb-6">
              Within SAP environments, this means agents that can interpret unstructured supplier communications, detect anomalies in goods receipts that don&apos;t match any predefined rule, and make nuanced procurement decisions that balance cost, risk, and lead time dynamically.
            </p>
            <h2 className="font-serif text-heading-lg text-text-primary mt-10 mb-4">
              Implementation Approach
            </h2>
            <p className="font-sans text-body-md text-text-secondary mb-6">
              At LogiStack, we follow a proven methodology for deploying AI agents into production SAP environments. We start with a focused pilot on a single high-impact process, measure results rigorously, and then expand systematically across the supply chain.
            </p>
            <p className="font-sans text-body-md text-text-secondary mb-6">
              Every agent we build integrates natively with the SAP platform through standard APIs and event-driven architectures. We leverage SAP BTP as the runtime, SAP AI Core for model management, and HANA Cloud for the data backbone that agents need to make informed decisions.
            </p>
            <h2 className="font-serif text-heading-lg text-text-primary mt-10 mb-4">
              Measurable Impact
            </h2>
            <p className="font-sans text-body-md text-text-secondary mb-6">
              Our clients consistently report 40-70% reduction in manual processing time, 15-25% improvement in forecast accuracy, and significant cost savings in procurement through better supplier selection and negotiation. More importantly, they gain the agility to respond to supply chain disruptions in hours instead of days.
            </p>
            <p className="font-sans text-body-md text-text-secondary">
              The organizations that will lead their industries in the next decade are those building intelligent, agent-driven supply chains today. The technology is ready, the platforms are mature, and the business case is compelling.
            </p>
          </div>
        </div>
      </article>

      {/* Related */}
      <section className="py-16 md:py-20 bg-surface-raised">
        <div className="container-wide">
          <SectionHeader overline="Related" title="Continue Reading" />
          <ArticleScroll articles={related} />
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">Want to Discuss This Further?</h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            Our team is ready to explore how these ideas apply to your organization.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Get in Touch</ButtonLink>
        </div>
      </section>
    </main>
  )
}
