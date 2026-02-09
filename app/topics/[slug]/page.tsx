import { notFound } from 'next/navigation'
import { HeroText } from '@/components/sections/hero'
import { ArticleCard } from '@/components/cards/article-card'
import { ButtonLink } from '@/components/ui/button'
import { articles } from '@/lib/data'

const topicMeta: Record<string, { title: string; description: string }> = {
  'ai-agents': {
    title: 'AI Agents',
    description: 'Autonomous software agents that perceive, decide, and act within enterprise systems — transforming how companies manage supply chain operations.',
  },
  'sap-s-4hana': {
    title: 'SAP S/4HANA',
    description: 'The intelligent ERP backbone. Insights on migration, AI-native workflows, and getting the most out of the platform.',
  },
  'sap-ariba': {
    title: 'SAP Ariba',
    description: 'AI-powered procurement: from autonomous sourcing to intelligent contract management within the Ariba network.',
  },
  'sap-ibp': {
    title: 'SAP IBP',
    description: 'Integrated business planning supercharged with AI — demand sensing, scenario planning, and autonomous allocation.',
  },
  'sap-btp': {
    title: 'SAP BTP',
    description: 'Building agentic applications on SAP Business Technology Platform — architecture, patterns, and best practices.',
  },
  'supply-chain': {
    title: 'Supply Chain',
    description: 'End-to-end supply chain transformation with AI: visibility, planning, execution, and resilience.',
  },
  'supply-chain-planning': {
    title: 'Supply Chain Planning',
    description: 'From static forecasts to dynamic, AI-driven planning that adapts in real time.',
  },
  'warehouse-automation': {
    title: 'Warehouse Automation',
    description: 'Intelligent agents that optimize warehouse operations — from picking and packing to inventory management.',
  },
  'demand-sensing': {
    title: 'Demand Sensing',
    description: 'ML-powered demand sensing that goes beyond historical data to predict what customers will need next.',
  },
  'procurement': {
    title: 'Procurement',
    description: 'The future of procurement is autonomous. Explore how AI agents are transforming sourcing, negotiation, and spend management.',
  },
  'process-mining': {
    title: 'Process Mining',
    description: 'Discover what your processes actually look like and where AI agents can have the greatest impact.',
  },
  'automation': {
    title: 'Process Automation',
    description: 'Beyond RPA — agent-based automation that handles complexity, exceptions, and continuous improvement.',
  },
}

const allTopicSlugs = Object.keys(topicMeta)

export function generateStaticParams() {
  return allTopicSlugs.map((slug) => ({ slug }))
}

function matchArticles(slug: string) {
  const topic = topicMeta[slug]
  if (!topic) return []
  const keywords = topic.title.toLowerCase().split(/\s+/)
  return articles.filter((a) => {
    const cat = a.category.toLowerCase()
    const title = a.title.toLowerCase()
    return keywords.some((kw) => cat.includes(kw) || title.includes(kw))
  })
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const topic = topicMeta[slug]
  if (!topic) notFound()

  const matched = matchArticles(slug)
  const display = matched.length > 0 ? matched : articles.slice(0, 4)

  return (
    <main id="main-content">
      <HeroText overline="Topic" title={topic.title} />

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <p className="font-sans text-body-lg text-text-secondary max-w-3xl mb-12">
            {topic.description}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {display.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md text-white mb-6">
            Explore How LogiStack Can Help
          </h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            Our consultants specialize in {topic.title.toLowerCase()} — let&apos;s discuss your specific challenges.
          </p>
          <ButtonLink href="/contact" variant="accent" withArrow>Contact Us</ButtonLink>
        </div>
      </section>
    </main>
  )
}
