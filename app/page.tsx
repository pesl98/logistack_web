import { HeroImage } from '@/components/sections/hero'
import { ArticleGrid, ArticleScroll } from '@/components/sections/article-grid'
import { SectionHeader } from '@/components/ui/section-header'
import { SubNav } from '@/components/navigation/sub-nav'
import { ButtonLink } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { articles, subNavLinks } from '@/lib/data'

export default function HomePage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <HeroImage
        title="AI Agents That Transform Your SAP Supply Chain"
        description="LogiStack helps companies deploy intelligent AI agents across SAP landscapes to automate procurement, optimize logistics, and unlock real-time supply chain visibility."
        image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1600&h=900&fit=crop"
        cta={{ label: 'Explore Our Services', href: '/services' }}
      />

      {/* Sub-navigation */}
      <SubNav prefix="Services" links={subNavLinks} />

      {/* Latest Insights */}
      <section className="py-16 md:py-20">
        <div className="container-wide">
          <SectionHeader
            overline="Latest insights"
            title="Our Thinking on AI, SAP & Supply Chain"
          />
          <ArticleGrid articles={articles.slice(0, 5)} />
        </div>
      </section>

      <div className="container-wide">
        <hr className="border-gray-200" />
      </div>

      {/* Expertise Areas */}
      <section className="py-16 md:py-20">
        <div className="container-wide">
          <SectionHeader
            overline="Our expertise"
            title="Where AI Meets Enterprise"
            description="We operate at the intersection of AI agent technology and SAP enterprise systems, helping companies build smarter, faster, and more resilient supply chains."
          />
          <div className="flex flex-wrap gap-3">
            {[
              'AI Agents',
              'SAP S/4HANA',
              'SAP Ariba',
              'SAP IBP',
              'SAP BTP',
              'Supply Chain Planning',
              'Warehouse Automation',
              'Demand Sensing',
              'Procurement',
              'Process Mining',
            ].map((topic) => (
              <a key={topic} href={`/topics/${topic.toLowerCase().replace(/[\s\/]+/g, '-')}`}>
                <Badge variant="outline">{topic}</Badge>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* More Insights — Scrollable */}
      <section className="py-16 md:py-20 bg-surface-raised">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-12">
            <SectionHeader
              overline="Deep dives"
              title="Trending Now"
              className="mb-0"
            />
            <ButtonLink
              href="/insights"
              variant="outline"
              size="sm"
              withArrow
              className="hidden md:inline-flex"
            >
              View All
            </ButtonLink>
          </div>
          <ArticleScroll articles={articles.slice(2)} />
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 md:py-32 bg-gray-950">
        <div className="container-wide text-center">
          <h2 className="font-serif text-display-md md:text-display-lg text-white mb-6">
            Ready to Make Your Supply Chain Intelligent?
          </h2>
          <p className="font-sans text-body-lg text-white/70 max-w-2xl mx-auto mb-10">
            Let&apos;s discuss how AI agents can streamline your SAP operations,
            reduce costs, and give you end-to-end supply chain visibility.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <ButtonLink href="/contact" variant="accent" withArrow>
              Get in Touch
            </ButtonLink>
            <ButtonLink href="/about" variant="outline" className="text-white border-white/30 hover:bg-white hover:text-black hover:border-white">
              About LogiStack
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  )
}
