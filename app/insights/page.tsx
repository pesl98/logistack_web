import { SectionHeader } from '@/components/ui/section-header'
import { ArticleCard } from '@/components/cards/article-card'
import { FeaturedCard } from '@/components/cards/featured-card'
import { HeroText } from '@/components/sections/hero'
import { articles } from '@/lib/data'

export default function InsightsPage() {
  const featured = articles[0]
  const rest = articles.slice(1)

  return (
    <main id="main-content">
      <HeroText overline="Insights" title="Perspectives on AI, SAP & Supply Chain" />

      <section className="py-16 md:py-20">
        <div className="container-wide">
          {/* Featured */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <FeaturedCard article={featured} />
            <div className="flex flex-col justify-center">
              <span className="font-sans text-label-md uppercase text-text-secondary mb-2">
                {featured.type} &middot; {featured.date}
              </span>
              <h2 className="font-serif text-display-md text-text-primary mb-4">
                {featured.title}
              </h2>
              <p className="font-sans text-body-md text-text-secondary mb-6">
                Discover how autonomous AI agents are reshaping supply chain planning within SAP — from demand sensing to procurement to logistics orchestration.
              </p>
              <a
                href={`/insights/${featured.slug}`}
                className="font-sans text-label-lg uppercase tracking-[0.06em] text-accent hover:text-accent-hover transition-colors duration-fast"
              >
                Read Article &rarr;
              </a>
            </div>
          </div>

          {/* Grid */}
          <SectionHeader overline="All articles" title="Latest Publications" />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {rest.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
