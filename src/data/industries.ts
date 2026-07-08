import { IndustryItem } from '@/types'

export const industries: IndustryItem[] = [
  {
    id: 'ind-restaurants',
    title: 'Restaurants & Food',
    description: 'Take orders, manage loyalty, and automate customer chat — all on WhatsApp.',
    cta: 'See Restaurant Tools →',
    ctaLink: '/services#restaurants',
    iconName: 'Utensils',
    features: ['Take Orders', 'WhatsApp Automation', 'Customer Loyalty', 'Team Operations'],
    meshColors: ['#C48B5A', '#6F1732', '#2A1410'],
    stat: { value: '+185 pts', label: 'avg. loyalty earned / order' },
  },
  {
    id: 'ind-retail',
    title: 'Retail & D2C',
    description: 'Run campaigns, sell online, and reward repeat customers.',
    cta: 'See Retail Tools →',
    ctaLink: '/services#retail',
    iconName: 'ShoppingBag',
    features: ['Campaigns', 'Commerce', 'Customer Retention', 'Analytics'],
    meshColors: ['#5B2A86', '#6F1732', '#1C0E2E'],
    stat: { value: '3.8x', label: 'return on ad spend' },
  },
  {
    id: 'ind-delivery',
    title: 'Local & Hyperlocal Delivery',
    description: 'Manage orders, checkout, and delivery workflows in one place.',
    cta: 'See Delivery Tools →',
    ctaLink: '/services#delivery',
    iconName: 'Truck',
    features: ['Order Tracking', 'Smart Routing', 'Task Automation', 'Delivery Management'],
    meshColors: ['#8C1D40', '#4C0F26', '#C48B5A'],
    stat: { value: '12 min', label: 'avg. dispatch SLA' },
  },
]
