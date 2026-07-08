import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, ShoppingCart, Award, CheckSquare, ArrowRight, Layers, Shield, Zap, Activity, CheckCircle2, Terminal } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { productThemes } from '@/lib/productTheme'

interface ProductNode {
  id: string
  name: string
  role: string
  status: 'Live' | 'Beta'
  description: string
  icon: typeof MessageSquare
  color: string
  theme: (typeof productThemes)['ownchat']
  metric: string
  metricLabel: string
  telemetry: string
}

const productNodes: ProductNode[] = [
  {
    id: 'ownchat',
    name: 'Ownchat',
    role: 'WhatsApp CRM & Automation',
    status: 'Live',
    description: 'Turns WhatsApp into a shared team inbox with automated workflows, instant routing, and broadcast campaigns.',
    icon: MessageSquare,
    color: 'from-blue-600 to-indigo-600 text-blue-500 bg-blue-500/10 border-blue-500/30',
    theme: productThemes.ownchat,
    metric: '< 2 min',
    metricLabel: 'Average Response Time',
    telemetry: 'ROUTING_ENGINE_ACTIVE // 10,000+ MSGS/HR',
  },
  {
    id: 'owncart',
    name: 'Owncart',
    role: 'In-Chat Commerce Storefront',
    status: 'Beta',
    description: 'Launch an instant online catalog where customers browse, add to cart, and complete checkout natively in WhatsApp.',
    icon: ShoppingCart,
    color: 'from-rose-600 to-pink-600 text-rose-500 bg-rose-500/10 border-rose-500/30',
    theme: productThemes.owncart,
    metric: '3.4x',
    metricLabel: 'Checkout Conversion Lift',
    telemetry: 'CATALOG_SYNC_ONLINE // ZERO_DROP_OFF',
  },
  {
    id: 'ownrewards',
    name: 'OwnRewards',
    role: 'Automated Loyalty & Referrals',
    status: 'Beta',
    description: 'Enrolls buyers into automated cashback, feedback loops, and referral rewards without extra staff effort.',
    icon: Award,
    color: 'from-purple-600 to-violet-600 text-purple-500 bg-purple-500/10 border-purple-500/30',
    theme: productThemes.ownrewards,
    metric: '+42%',
    metricLabel: 'Repeat Customer Retention',
    telemetry: 'CASHBACK_FLOWS_ACTIVE // AUTO_ENROLL',
  },
  {
    id: 'owntask',
    name: 'OwnTask',
    role: 'SLA Workflow & Fulfillment',
    status: 'Beta',
    description: 'Shared workflow board managing order fulfillment, SLA tracking, and team follow-ups behind the scenes.',
    icon: CheckSquare,
    color: 'from-emerald-600 to-teal-600 text-emerald-500 bg-emerald-500/10 border-emerald-500/30',
    theme: productThemes.owntask,
    metric: '99.8%',
    metricLabel: 'SLA Fulfillment Rate',
    telemetry: 'KANBAN_DISPATCH_READY // ZERO_MISSING',
  },
]

export default function EcosystemShowcaseSection() {
  const [activeNodeId, setActiveNodeId] = useState<string>('ownchat')
  const activeNode = productNodes.find((n) => n.id === activeNodeId) || productNodes[0]

  return (
    <Section ambient={true} className="py-28 md:py-36 select-none border-b border-border" id="ecosystem">

      <Container className="relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs md:text-sm mb-4 backdrop-blur-md">
              <Layers size={14} className="text-accent" />
              <span>Integrated Ecosystem</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-balance text-ink">
              Four Specialized Products. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#7562E0] to-[#C48B5A]">
                One Connected Ecosystem.
              </span>
            </h2>

            <p className="mt-5 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
              No more data silos or duct-taped integrations. Every iEYAL product is architected from scratch on the same core messaging engine.
            </p>
          </AnimatedSection>
        </div>

        {/* ORBITAL COMMAND DASHBOARD (Asymmetric Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: Core Engine Monitor & Inspection Panel (5 Columns) */}
          <div className="lg:col-span-5 space-y-6 sticky top-28">
            <AnimatedSection>
              <div className="rounded-3xl mesh-card backdrop-blur-2xl border border-border-strong p-6 md:p-8 shadow-elevated relative overflow-hidden">
                
                {/* Top Status Bar */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-border font-mono text-xs text-slate-500">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold">
                    <Activity size={15} className="animate-pulse" />
                    <span>ENGINE_CORE // ONLINE</span>
                  </div>
                  <span>API_SYNC_V2</span>
                </div>

                {/* Active Product Showcase */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="relative">
                          <div
                            className="pointer-events-none absolute -inset-3 rounded-full blur-xl opacity-70"
                            style={{ background: `radial-gradient(circle, ${activeNode.theme.glow} 0%, transparent 70%)` }}
                          />
                          <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${activeNode.color.split(' ')[0]} ${activeNode.color.split(' ')[1]} text-white flex items-center justify-center shadow-lg font-bold`}>
                            <activeNode.icon size={26} />
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center gap-2.5">
                            <h3 className="font-display text-2xl font-bold text-ink tracking-tight">{activeNode.name}</h3>
                            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border ${
                              activeNode.status === 'Live' 
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                                : 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                            }`}>
                              {activeNode.status}
                            </span>
                          </div>
                          <div className={`text-xs font-mono mt-0.5 ${activeNode.theme.text}`}>{activeNode.role}</div>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-ink-secondary leading-relaxed font-normal">
                      {activeNode.description}
                    </p>

                    {/* Live Metric Display */}
                    <div className="p-4 rounded-2xl bg-surface-100 border border-border flex items-center justify-between">
                      <div>
                        <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">{activeNode.metricLabel}</div>
                        <div className="font-display text-3xl font-extrabold text-ink mt-1">{activeNode.metric}</div>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                        <Zap size={20} />
                      </div>
                    </div>

                    {/* Telemetry Output */}
                    <div className="p-3 rounded-xl bg-slate-100 border border-border font-mono text-[11px] text-slate-500 flex items-center gap-2">
                      <Terminal size={14} className="text-accent shrink-0" />
                      <span className="truncate">{activeNode.telemetry}</span>
                    </div>

                    {/* CTA Button */}
                    <div className="pt-2">
                      <Button
                        to={`/products#${activeNode.id}`}
                        variant="primary"
                        size="md"
                        className="w-full rounded-full font-semibold shadow-md justify-between px-6"
                        magnetic
                      >
                        <span>Explore {activeNode.name} Deep Dive</span>
                        <ArrowRight size={16} />
                      </Button>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Architectural Note */}
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Shield size={14} className="text-emerald-600" />
                    <span>Meta Sanctioned API</span>
                  </span>
                  <span className="font-mono">PORT_443_SECURE</span>
                </div>

              </div>
            </AnimatedSection>
          </div>

          {/* RIGHT COLUMN: Staggered Interactive Product Nodes (7 Columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 relative">
            
            {productNodes.map((node, index) => {
              const Icon = node.icon
              const isSelected = activeNodeId === node.id

              return (
                <AnimatedSection
                  key={node.id}
                  delay={index * 0.1}
                  className={`h-full ${index % 2 === 1 ? 'sm:translate-y-6' : ''}`}
                >
                  <motion.div
                    onClick={() => setActiveNodeId(node.id)}
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    whileHover={{ y: -6, scale: 1.015 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className={`group/node relative h-full cursor-pointer rounded-3xl transition-shadow duration-500 ${
                      isSelected ? 'shadow-[0_30px_70px_-16px_rgba(0,0,0,0.4)]' : 'shadow-[0_16px_40px_-14px_rgba(23,32,51,0.3)]'
                    }`}
                  >
                    {/* Outer glass rim — brightens when active */}
                    <div
                      className={`absolute -inset-px rounded-3xl transition-opacity duration-500 ${
                        isSelected ? 'opacity-100' : 'opacity-60 group-hover/node:opacity-100'
                      }`}
                      style={{ background: node.theme.rim }}
                    />

                    <div
                      className="relative h-full overflow-hidden rounded-3xl p-6 md:p-8 flex flex-col justify-between"
                      style={{ background: node.theme.meshSurface }}
                    >
                      {/* Fine grain film for a material, non-flat premium finish */}
                      <div
                        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
                        style={{
                          backgroundImage:
                            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                        }}
                      />

                      {/* Diagonal satin sheen — quiet-luxury signature */}
                      <div
                        className="pointer-events-none absolute inset-0 opacity-70"
                        style={{
                          background:
                            'linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.16) 42%, rgba(255,255,255,0.04) 52%, transparent 68%)',
                        }}
                      />

                      {/* Per-product hover bloom */}
                      <div
                        className={`pointer-events-none absolute -top-14 -right-10 h-40 w-40 rounded-full blur-3xl transition-opacity duration-700 ${
                          isSelected ? 'opacity-90' : 'opacity-0 group-hover/node:opacity-80'
                        }`}
                        style={{ background: `radial-gradient(circle, ${node.theme.glow} 0%, transparent 70%)` }}
                      />

                      <div className="relative z-10">
                        {/* Node Header */}
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md text-white shadow-[0_8px_24px_-6px_rgba(0,0,0,0.35)] ring-1 ring-white/40 transition-transform duration-500 group-hover/node:scale-110 group-hover/node:-rotate-3">
                            <Icon size={22} />
                          </div>
                          <span
                            className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider font-mono border backdrop-blur-md ${
                              node.status === 'Live'
                                ? 'bg-white/25 border-white/40 text-white'
                                : 'bg-white/10 border-white/25 text-white/85'
                            }`}
                          >
                            {node.status}
                          </span>
                        </div>

                        {/* Title & Role */}
                        <div className="text-xs font-mono uppercase tracking-wider mb-1 text-white/75">
                          {node.role}
                        </div>
                        <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-3 drop-shadow-sm">
                          {node.name}
                        </h3>

                        <p className="text-sm text-white/85 leading-relaxed font-normal mb-6">
                          {node.description}
                        </p>
                      </div>

                      {/* Node Footer Indicator */}
                      <div className="relative z-10 pt-4 border-t border-white/25 flex items-center justify-between text-xs font-mono">
                        <span className="text-white/70 flex items-center gap-1.5">
                          <CheckCircle2 size={14} className="text-white" />
                          <span>{node.metricLabel.split(' ')[0]} Verified</span>
                        </span>
                        <span className="font-bold text-white">
                          {node.metric}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              )
            })}

          </div>

        </div>

      </Container>
    </Section>
  )
}
