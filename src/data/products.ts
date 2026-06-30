import { ProductItem } from '@/types'

export const products: ProductItem[] = [
  {
    id: 'prod-chat',
    title: 'OwnChat',
    description: 'Intelligent customer messaging and team collaboration platform.',
    category: 'Platform',
    overview: 'OwnChat unifies internal team collaboration and external customer support into a single, seamless interface.',
    features: ['Omnichannel Inbox', 'AI-Powered Responses', 'Real-time Analytics', 'Custom Workflows'],
    benefits: ['Reduce response times by 60%', 'Improve customer satisfaction scores', 'Consolidate communication tools'],
    targetAudience: 'Mid-market to Enterprise organizations requiring scalable communication.',
    roadmap: ['Q3: Advanced AI sentiment analysis', 'Q4: Native CRM integrations'],
    isComingSoon: false
  },
  {
    id: 'prod-cart',
    title: 'OwnCart',
    description: 'High-performance, scalable headless e-commerce solution.',
    category: 'E-commerce',
    overview: 'OwnCart is a modern headless commerce engine designed for brands that need lightning-fast storefronts and flexible backends.',
    features: ['Headless Architecture', 'Global CDN Edge Delivery', 'Advanced Inventory Sync', 'Custom Checkout Flows'],
    benefits: ['Sub-second page loads', 'Higher conversion rates', 'Unlimited front-end flexibility'],
    targetAudience: 'Scaling retail brands handling 10k+ transactions daily.',
    roadmap: ['Q3: Multi-currency native support', 'Q4: B2B wholesale portals'],
    isComingSoon: false
  },
  {
    id: 'prod-task',
    title: 'OwnTask',
    description: 'Enterprise task, resource, and project management suite.',
    category: 'Productivity',
    overview: 'OwnTask is being built to handle complex, cross-functional project management with intelligent resource allocation capabilities.',
    features: ['Automated Resource Allocation', 'Cross-project Dependencies', 'Executive Dashboards', 'Time Tracking'],
    benefits: ['Eliminate resource bottlenecks', 'Gain complete portfolio visibility', 'Streamline cross-team workflows'],
    targetAudience: 'Large project management offices (PMOs) and engineering organizations.',
    roadmap: ['Beta testing beginning Q1 2027', 'General availability Q2 2027'],
    isComingSoon: true
  },
  {
    id: 'prod-rewards',
    title: 'OwnRewards',
    description: 'Data-driven customer loyalty and engagement engine.',
    category: 'Marketing',
    overview: 'OwnRewards will allow brands to easily create, manage, and scale complex loyalty programs tied directly to user behavior.',
    features: ['Dynamic Point Calculations', 'Tiered Memberships', 'API-First Integration', 'Campaign Automation'],
    benefits: ['Increase customer lifetime value', 'Drive repeat purchases', 'Build brand advocacy'],
    targetAudience: 'Direct-to-consumer brands and omnichannel retailers.',
    roadmap: ['Alpha testing late 2026', 'Full platform release mid-2027'],
    isComingSoon: true
  }
]
