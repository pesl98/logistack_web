import { HeroText } from '@/components/sections/hero'
import { ButtonLink } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Download } from 'lucide-react'

const whitepapers = [
  {
    title: 'The AI Agent Playbook for SAP Supply Chains',
    description: 'A comprehensive guide to designing, building, and deploying AI agents within SAP environments. Covers architecture patterns, integration approaches, and governance frameworks.',
    pages: 42,
    category: 'AI Agents',
  },
  {
    title: 'S/4HANA Migration: An AI-First Approach',
    description: 'Why your S/4HANA migration strategy should be designed around AI agent deployment from day one — and how to do it without adding complexity or risk.',
    pages: 28,
    category: 'SAP',
  },
  {
    title: 'Demand Sensing vs. Demand Forecasting',
    description: 'The technical and business case for replacing traditional forecasting with AI-driven demand sensing in SAP IBP. Includes benchmark data from real implementations.',
    pages: 35,
    category: 'Supply Chain',
  },
  {
    title: 'Building Agentic Applications on SAP BTP',
    description: 'A technical deep-dive into building production-grade AI agents on SAP Business Technology Platform — architecture, tooling, deployment, and monitoring.',
    pages: 50,
    category: 'Technical',
  },
]

export default function WhitepapersPage() {
  return (
    <main id="main-content">
      <HeroText overline="Whitepapers" title="In-Depth Research & Technical Guides" />

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <p className="font-sans text-body-lg text-text-secondary max-w-3xl mb-16">
            Our whitepapers combine deep technical expertise with practical business insights. Download them to explore the strategies, architectures, and methodologies behind our work.
          </p>

          <div className="space-y-0 divide-y divide-gray-200">
            {whitepapers.map((wp) => (
              <div key={wp.title} className="py-10 flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Badge variant="muted">{wp.category}</Badge>
                    <span className="font-sans text-label-md uppercase text-text-tertiary">{wp.pages} pages</span>
                  </div>
                  <h3 className="font-serif text-heading-lg text-text-primary mb-2">{wp.title}</h3>
                  <p className="font-sans text-body-sm text-text-secondary">{wp.description}</p>
                </div>
                <ButtonLink href="/contact" variant="outline" size="sm" className="shrink-0">
                  <Download className="w-4 h-4" strokeWidth={1.5} />
                  Download
                </ButtonLink>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
