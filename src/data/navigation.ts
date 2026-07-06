import { NavLink } from '@/types'

// FROZEN NAVIGATION ARCHITECTURE
// Permanent structure: Home | Products | Solutions | Technology | Company | Resources | Pricing | Book Demo
export const mainNavLinks: NavLink[] = [
  {
    label: 'Products',
    path: '/products',
    type: 'dropdown',
    sections: [
      {
        title: 'Customer Engagement',
        items: [
          {
            id: 'ownchat',
            label: 'Ownchat',
            path: '/products#ownchat',
            icon: 'MessageSquare',
            badge: 'Live',
            description: 'WhatsApp automation, CRM, and campaigns — all in one.',
          },
        ],
      },
      {
        title: 'Business Operations',
        items: [
          {
            id: 'owncart',
            label: 'Owncart',
            path: '/products#owncart',
            icon: 'ShoppingCart',
            badge: 'Beta',
            description: 'A Shopify alternative built for India-first commerce.',
          },
          {
            id: 'ownrewards',
            label: 'OwnRewards',
            path: '/products#ownrewards',
            icon: 'Award',
            badge: 'Beta',
            description: 'Smart loyalty and feedback journeys on WhatsApp.',
          },
          {
            id: 'owntask',
            label: 'OwnTask',
            path: '/products#owntask',
            icon: 'CheckSquare',
            badge: 'Beta',
            description: 'Organize everything. Automate the rest.',
          },
        ],
      },
    ],
    footerAction: {
      label: 'View All Products →',
      path: '/products',
    },
  },
  {
    label: 'Solutions',
    path: '/solutions',
    type: 'mega-solutions',
    sections: [
      {
        title: 'Industry Verticals',
        items: [
          {
            id: 'restaurants',
            label: 'Restaurants & Food',
            path: '/solutions#restaurants',
            icon: 'Utensils',
            description: 'Take orders, manage loyalty, and automate customer chat — all on WhatsApp.',
          },
          {
            id: 'retail',
            label: 'Retail & D2C',
            path: '/solutions#retail',
            icon: 'Store',
            description: 'Run campaigns, sell online, and reward repeat customers.',
          },
          {
            id: 'local-delivery',
            label: 'Local Delivery',
            path: '/solutions#delivery',
            icon: 'Truck',
            description: 'Manage orders, checkout, and delivery workflows on WhatsApp.',
          },
        ],
      },
    ],
    footerAction: {
      label: 'View All Solutions →',
      path: '/solutions',
    },
  },
  {
    label: 'Technology',
    path: '/technology',
    type: 'link',
  },
  {
    label: 'Company',
    path: '/company',
    type: 'dropdown',
    sections: [
      {
        title: 'Company Architecture',
        items: [
          {
            id: 'mission',
            label: 'Mission & Vision',
            path: '/company#mission',
            icon: 'Building2',
            description: 'Why we exist and where we are going.',
          },
          {
            id: 'journey',
            label: 'Origin Journey',
            path: '/company#journey',
            icon: 'MapPin',
            description: 'From Thiruvarur to Global Enterprise Cloud.',
          },
          {
            id: 'leadership',
            label: 'Leadership',
            path: '/company#leadership',
            icon: 'Users2',
            description: 'A founder-led team, hands-on every day.',
          },
          {
            id: 'recognition',
            label: 'Recognition',
            path: '/company#recognition',
            icon: 'Trophy',
            description: 'TANSEED 5.0, DPIIT, and StartupTN validation.',
          },
          {
            id: 'careers',
            label: 'Careers',
            path: '/company#careers',
            icon: 'Briefcase',
            description: 'Build the future of SMB software with us.',
          },
        ],
      },
    ],
    footerAction: {
      label: 'Explore Company Overview →',
      path: '/company',
    },
  },
  {
    label: 'Resources',
    path: '/resources',
    type: 'dropdown',
    sections: [
      {
        title: 'Knowledge Hub',
        items: [
          {
            id: 'articles',
            label: 'Featured Articles',
            path: '/resources#articles',
            icon: 'BookOpen',
            description: 'Architectural guides and technical breakdowns.',
          },
          {
            id: 'case-studies',
            label: 'Case Studies',
            path: '/resources#case-studies',
            icon: 'FileText',
            description: 'Documented SMB deployments and verified metrics.',
          },
          {
            id: 'news',
            label: 'Company News',
            path: '/resources#news',
            icon: 'Newspaper',
            description: 'Announcements, product updates, and press releases.',
          },
          {
            id: 'downloads',
            label: 'Downloads & Media',
            path: '/resources#downloads',
            icon: 'Download',
            description: 'Media kit, brand assets, and technical documentation.',
          },
        ],
      },
    ],
    footerAction: {
      label: 'Explore All Resources →',
      path: '/resources',
    },
  },
  {
    label: 'Pricing',
    path: '/pricing',
    type: 'link',
  },
  {
    label: 'Book Demo',
    path: '/book-demo',
    type: 'link',
  },
]

export const footerNavLinks: NavLink[] = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
]
