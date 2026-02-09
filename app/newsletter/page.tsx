import { HeroText } from '@/components/sections/hero'
import { Badge } from '@/components/ui/badge'

export default function NewsletterPage() {
  return (
    <main id="main-content">
      <HeroText overline="Newsletter" title="Stay Ahead of the Curve" />

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <div className="max-w-2xl mx-auto text-center">
            <p className="font-sans text-body-lg text-text-secondary mb-8">
              Get monthly insights on AI agents, SAP innovation, and supply chain transformation delivered straight to your inbox. No spam, just substance.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-12">
              <Badge variant="outline">AI Agent Trends</Badge>
              <Badge variant="outline">SAP Updates</Badge>
              <Badge variant="outline">Supply Chain Insights</Badge>
              <Badge variant="outline">Case Studies</Badge>
            </div>

            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Your work email"
                className="flex-1 h-12 px-4 bg-white border border-gray-200 rounded-input font-sans text-body-md text-text-primary focus:border-accent outline-none transition-colors duration-fast placeholder:text-gray-500"
              />
              <button
                type="submit"
                className="h-12 px-6 rounded-button bg-accent text-black font-sans text-label-lg uppercase tracking-[0.06em] hover:bg-accent-hover transition-all duration-fast shrink-0"
              >
                Subscribe
              </button>
            </form>

            <p className="font-sans text-body-sm text-text-tertiary mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      {/* Past editions preview */}
      <section className="py-16 md:py-20 bg-surface-raised">
        <div className="container-wide">
          <h2 className="font-serif text-heading-lg text-text-primary text-center mb-10">Recent Editions</h2>
          <div className="max-w-2xl mx-auto space-y-0 divide-y divide-gray-200">
            {[
              { title: 'AI Agents Go Mainstream in SAP: What You Need to Know', date: 'January 2026' },
              { title: 'The S/4HANA 2025 Release: Top Features for Supply Chain', date: 'December 2025' },
              { title: 'Demand Sensing Benchmarks: How Top Companies Forecast', date: 'November 2025' },
              { title: 'Building vs. Buying AI Agents for Enterprise', date: 'October 2025' },
            ].map((edition) => (
              <div key={edition.title} className="py-5 flex items-center justify-between gap-4">
                <span className="font-sans text-body-md text-text-primary">{edition.title}</span>
                <span className="font-sans text-label-md uppercase text-text-tertiary shrink-0">{edition.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
