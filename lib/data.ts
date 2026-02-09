export const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Insights', href: '/insights' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const megaMenuSections = [
  {
    title: 'Services',
    links: [
      { label: 'AI Agent Implementation', href: '/services/ai-agents' },
      { label: 'SAP Transformation', href: '/services/sap' },
      { label: 'Supply Chain Optimization', href: '/services/supply-chain' },
    ],
  },
  {
    title: 'Insights',
    links: [
      { label: 'Featured Insights', href: '/insights' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Whitepapers', href: '/whitepapers' },
      { label: 'Newsletter', href: '/newsletter' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About LogiStack', href: '/about' },
      { label: 'Our Team', href: '/team' },
      { label: 'Partners', href: '/partners' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

export const megaMenuFeatured = {
  image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=340&fit=crop',
  title: 'AI Agents for SAP',
  description: 'Discover how AI agents are transforming SAP-driven supply chains — from demand sensing to autonomous procurement.',
  href: '/insights',
  categories: [
    { label: 'AI Agents', href: '/topics/ai-agents' },
    { label: 'SAP S/4HANA', href: '/topics/sap-s4hana' },
    { label: 'Supply Chain', href: '/topics/supply-chain' },
    { label: 'Process Automation', href: '/topics/automation' },
  ],
}

export type Article = {
  slug: string
  title: string
  category: string
  type: string
  date: string
  image: string
  featured?: boolean
}

export const articles: Article[] = [
  {
    slug: 'ai-agents-revolutionize-sap-supply-chain',
    title: 'How AI Agents Are Revolutionizing SAP Supply Chain Planning',
    category: 'AI Agents',
    type: 'Article',
    date: 'January 12, 2026',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop',
    featured: true,
  },
  {
    slug: 'autonomous-procurement-sap-ariba',
    title: 'Autonomous Procurement: Deploying AI Agents in SAP Ariba',
    category: 'SAP',
    type: 'Article',
    date: 'December 5, 2025',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
  },
  {
    slug: 'demand-sensing-machine-learning',
    title: 'From Forecasting to Demand Sensing: ML-Powered Supply Chains',
    category: 'Supply Chain',
    type: 'Article',
    date: 'November 18, 2025',
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5eb19?w=600&h=400&fit=crop',
  },
  {
    slug: 'sap-s4hana-migration-ai-first',
    title: 'Making Your S/4HANA Migration AI-First: A Practical Guide',
    category: 'SAP',
    type: 'Guide',
    date: 'October 22, 2025',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop',
  },
  {
    slug: 'warehouse-automation-intelligent-agents',
    title: 'Intelligent Agents in Warehouse Management: Beyond the Hype',
    category: 'Automation',
    type: 'Article',
    date: 'September 30, 2025',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=400&fit=crop',
  },
  {
    slug: 'real-time-visibility-supply-networks',
    title: 'Real-Time Visibility Across Global Supply Networks with AI',
    category: 'Supply Chain',
    type: 'Article',
    date: 'September 8, 2025',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=600&h=400&fit=crop',
  },
  {
    slug: 'agentic-workflows-sap-btp',
    title: 'Building Agentic Workflows on SAP Business Technology Platform',
    category: 'AI Agents',
    type: 'Technical',
    date: 'August 14, 2025',
    image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=600&h=400&fit=crop',
  },
  {
    slug: 'predictive-maintenance-supply-chain',
    title: 'Predictive Maintenance Meets Supply Chain: An Agent-Based Approach',
    category: 'Automation',
    type: 'Case Study',
    date: 'July 20, 2025',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&h=400&fit=crop',
  },
]

export const subNavLinks = [
  { label: 'Overview', href: '/services', active: true },
  { label: 'AI Agents', href: '/services/ai-agents' },
  { label: 'SAP Transformation', href: '/services/sap' },
  { label: 'Supply Chain', href: '/services/supply-chain' },
]

export const footerSections = [
  {
    title: 'Services',
    links: [
      { label: 'AI Agent Implementation', href: '/services/ai-agents' },
      { label: 'SAP Transformation', href: '/services/sap' },
      { label: 'Supply Chain Optimization', href: '/services/supply-chain' },
      { label: 'Process Automation', href: '/services/automation' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'SAP S/4HANA', href: '/solutions/s4hana' },
      { label: 'SAP Ariba', href: '/solutions/ariba' },
      { label: 'SAP IBP', href: '/solutions/ibp' },
      { label: 'SAP BTP', href: '/solutions/btp' },
    ],
  },
  {
    title: 'Insights',
    links: [
      { label: 'Articles', href: '/insights' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Whitepapers', href: '/whitepapers' },
      { label: 'Newsletter', href: '/newsletter' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Lichtstraat 50', href: '/contact' },
      { label: '5611 XA Eindhoven', href: '/contact' },
      { label: '+31 6 34 20 40 37', href: 'tel:+31634204037' },
      { label: 'Get in Touch', href: '/contact' },
    ],
  },
]
