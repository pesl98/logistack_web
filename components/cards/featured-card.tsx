import Image from 'next/image'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import type { Article } from '@/lib/data'

type FeaturedCardProps = {
  article: Article
  className?: string
}

export function FeaturedCard({ article, className }: FeaturedCardProps) {
  return (
    <article className={cn('group relative', className)}>
      <a href={`/insights/${article.slug}`} className="block">
        <div className="relative aspect-portrait overflow-hidden">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover brightness-[0.95] transition-transform duration-slow group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-card-overlay" />
          <Badge className="absolute top-4 left-4">{article.category}</Badge>
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className="font-sans text-label-md uppercase text-white/70">
              {article.type} &middot; {article.date}
            </span>
            <h3 className="font-serif text-heading-lg text-white mt-2 group-hover:text-accent transition-colors duration-fast">
              {article.title}
            </h3>
          </div>
        </div>
      </a>
    </article>
  )
}
