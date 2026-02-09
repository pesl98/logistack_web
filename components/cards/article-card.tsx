import Image from 'next/image'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import type { Article } from '@/lib/data'

type ArticleCardProps = {
  article: Article
  className?: string
}

export function ArticleCard({ article, className }: ArticleCardProps) {
  return (
    <article className={cn('group', className)}>
      <a href={`/insights/${article.slug}`} className="block">
        <div className="relative aspect-card overflow-hidden">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className="object-cover brightness-[0.95] transition-transform duration-slow group-hover:scale-[1.03]"
          />
          <Badge className="absolute top-4 left-4">{article.category}</Badge>
        </div>
        <div className="pt-4">
          <span className="font-sans text-label-md uppercase text-text-secondary">
            {article.type} &middot; {article.date}
          </span>
          <h3 className="font-serif text-heading-lg text-text-primary mt-2 group-hover:text-accent transition-colors duration-fast">
            {article.title}
          </h3>
        </div>
      </a>
    </article>
  )
}
