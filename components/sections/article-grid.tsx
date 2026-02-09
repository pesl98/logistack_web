import { cn } from '@/lib/utils'
import { ArticleCard } from '@/components/cards/article-card'
import { FeaturedCard } from '@/components/cards/featured-card'
import type { Article } from '@/lib/data'

type ArticleGridProps = {
  articles: Article[]
  className?: string
}

export function ArticleGrid({ articles, className }: ArticleGridProps) {
  const featured = articles.find((a) => a.featured)
  const rest = articles.filter((a) => !a.featured)

  return (
    <div
      className={cn(
        'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8',
        className
      )}
    >
      {featured && (
        <FeaturedCard
          article={featured}
          className="md:col-span-1 xl:col-span-1"
        />
      )}
      {rest.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  )
}

type ArticleScrollProps = {
  articles: Article[]
  className?: string
}

export function ArticleScroll({ articles, className }: ArticleScrollProps) {
  return (
    <div
      className={cn(
        'flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4',
        className
      )}
    >
      {articles.map((article) => (
        <div key={article.slug} className="min-w-[280px] max-w-[320px] snap-start shrink-0">
          <ArticleCard article={article} />
        </div>
      ))}
    </div>
  )
}
