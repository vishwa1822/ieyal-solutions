import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Globe, ArrowRight, ShieldCheck, Cpu, CheckCircle2, Users, Quote, MessageSquare, ShoppingCart, Award, CheckSquare, Activity, Zap } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { teamMembers } from '@/data/team'

interface ProductNode {
  id: string
  name: string
  role: string
  status: 'Live' | 'Beta'
  description: string
  icon: typeof MessageSquare
  color: string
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
    metric: '99.8%',
    metricLabel: 'SLA Fulfillment Rate',
    telemetry: 'KANBAN_DISPATCH_READY // ZERO_MISSING',
  },
]

export default function VisionAndEcosystem() {
  const [activeNodeId, setActiveNodeId] = useState<string>('ownchat')
  const activeNode = productNodes.find((n) => n.id === activeNodeId) || productNodes[0]

  const ceo = teamMembers[0] || {
    name: 'Mohamed Rafiyudeen',
    role: 'CEO & Product Strategy',
    bio: 'Leads product vision, platform architecture, and growth strategy. Hands-on builder focused on delivering enterprise-grade simplicity.'
  }

  const getFounderInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
  }

  return (
    <Section className="py-28 md:py-36 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none" id="vision-ecosystem">
      {/* Architectural grid mesh background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(to right, #8C1D40 1px, transparent 1px), linear-gradient(to bottom, #8C1D40 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      
      {/* Ambient radial lighting */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(140,29,64,0.04)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(117,98,228,0.03)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        
        {/* MASTER SECTION HEADER */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-200 border border-border text-ink-secondary font-mono text-xs tracking-wider uppercase mb-3 shadow-2sm">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span>Vision & Ecosystem Architecture</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
              Building From India, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#7562E0]">
                For the World.
              </span>
            </h2>

            <p className="mt-5 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
              Most enterprise software is built for corporations with endless budgets and dedicated IT teams. We design from scratch for growing SMBs — uniting four specialized messaging products into one zero-compromise ecosystem.
            </p>
          </AnimatedSection>
        </div>

        {/* ASYMMETRIC SPLIT-LEVEL SHOWCASE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Origin Story & Founder-Led Engineering (6 Columns) */}
          <div className="lg:col-span-6 space-y-8 pr-0 lg:pr-4">
            
            {/* Architectural Origin Card */}
            <AnimatedSection className="p-6 sm:p-8 rounded-[2.5rem] bg-white/90 backdrop-blur-2xl border border-border-strong shadow-card space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-border/80 font-mono text-xs text-ink-muted">
                <span className="flex items-center gap-2 font-bold text-ink">
                  <MapPin size={15} className="text-accent" />
                  <span>THIRUVARUR ORIGIN MATRIX</span>
                </span>
                <span className="text-accent font-semibold">10°46&apos;N, 79°38&apos;E</span>
              </div>

              <p className="font-display text-xl text-ink font-medium leading-snug tracking-tight">
                &ldquo;We&apos;re not localizing global tools. We&apos;re designing from scratch for the businesses everyone else leaves behind.&rdquo;
              </p>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed font-normal">
                iEYAL Solutions started in Thiruvarur, Tamil Nadu — a Tier-3 town — with a singular standard: bring the exact same enterprise-grade reliability, security, and automation that powers Fortune 500 companies to growing SMBs across India, Southeast Asia, and MENA.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-surface-100 border border-border/80 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0 font-bold">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <div className="font-display font-bold text-xs text-ink">Sanctioned Meta API</div>
                    <div className="text-[11px] text-ink-secondary">Zero workaround risks</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-surface-100 border border-border/80 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center shrink-0 font-bold">
                    <Cpu size={16} />
                  </div>
                  <div>
                    <div className="font-display font-bold text-xs text-ink">Native Automation</div>
                    <div className="text-[11px] text-ink-secondary">Mobile-first workflows</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Founder-Led Engineering Showcase (Merged Leadership) */}
            <AnimatedSection delay={0.15} className="p-6 sm:p-8 rounded-[2.5rem] bg-gradient-to-br from-slate-900 to-[#141B34] text-white border border-slate-800 shadow-elevated space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/15 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between pb-3 border-b border-white/10 font-mono text-xs text-slate-400">
                <span className="flex items-center gap-2 text-accent-400 font-bold">
                  <Users size={14} />
                  <span>FOUNDER-LED ENGINEERING</span>
                </span>
                <span>HANDS-ON BUILDERS</span>
              </div>

              {/* CEO Spotlight & Founder Ring */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8C1D40] to-[#A63A5B] text-white flex items-center justify-center font-display font-bold text-xl shadow-lg shrink-0">
                    {getFounderInitials(ceo.name)}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white leading-tight">{ceo.name}</h3>
                    <div className="text-xs font-mono text-accent-400 mt-0.5">{ceo.role}</div>
                  </div>
                </div>

                {/* 5-Founder Avatar Ring */}
                <div className="flex items-center -space-x-2 overflow-hidden">
                  {teamMembers.map((member) => (
                    <div 
                      key={member.id} 
                      className="inline-block h-9 w-9 rounded-full ring-2 ring-slate-900 bg-gradient-to-br from-purple-500 to-indigo-600 text-white font-display font-bold text-xs flex items-center justify-center shadow-sm"
                      title={`${member.name} (${member.role})`}
                    >
                      {getFounderInitials(member.name)}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 relative">
                <Quote size={16} className="text-accent-400/40" />
                <p className="font-display text-xs sm:text-sm text-slate-200 italic leading-relaxed">
                  &ldquo;When you build software from a Tier-3 town, you learn complexity is an enemy. Our 5-person founding team ships, supports, and iterates directly with zero corporate bureaucracy.&rdquo;
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 size={13} />
                  <span>Direct Implementation Access</span>
                </span>
                <Button to="/about" variant="ghost" size="sm" className="p-0 font-bold text-white hover:text-accent-400">
                  <span>Meet the 5 Founders →</span>
                </Button>
              </div>
            </AnimatedSection>

          </div>

          {/* RIGHT COLUMN: Interactive Ecosystem Command Hub (6 Columns) */}
          <div className="lg:col-span-6 space-y-6">
            
            <AnimatedSection delay={0.1}>
              <div className="rounded-[2.5rem] bg-[#141B34] text-white border border-slate-800 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                
                {/* Hub Header */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 font-mono text-xs text-slate-400">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <Activity size={15} className="animate-pulse" />
                    <span>INTEGRATED_ECOSYSTEM // 4 PRODUCTS</span>
                  </div>
                  <span>SHARED_ENGINE_V2</span>
                </div>

                {/* Staggered Product Selector Tabs */}
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {productNodes.map((node) => {
                    const Icon = node.icon
                    const isSelected = activeNodeId === node.id

                    return (
                      <button
                        key={node.id}
                        onClick={() => setActiveNodeId(node.id)}
                        className={`p-4 rounded-2xl text-left transition-all duration-200 border flex flex-col justify-between ${
                          isSelected
                            ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-accent-400 shadow-[0_0_25px_rgba(140,29,64,0.3)] ring-1 ring-accent-400/50 scale-[1.02]'
                            : 'bg-slate-900/60 hover:bg-slate-900/90 border-white/10 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${node.color.split(' ')[0]} ${node.color.split(' ')[1]} text-white flex items-center justify-center shadow font-bold`}>
                            <Icon size={18} />
                          </div>
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase font-mono border ${
                            node.status === 'Live'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                              : 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                          }`}>
                            {node.status}
                          </span>
                        </div>

                        <div>
                          <div className="text-[10px] font-mono text-accent-400 uppercase tracking-wider line-clamp-1">{node.role}</div>
                          <div className="font-display font-bold text-lg text-white mt-0.5">{node.name}</div>
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Active Product Deep Dive Display */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${activeNode.color.split(' ')[0]} ${activeNode.color.split(' ')[1]} text-white flex items-center justify-center shadow-lg font-bold`}>
                          <activeNode.icon size={22} />
                        </div>
                        <div>
                          <h4 className="font-display text-2xl font-bold text-white">{activeNode.name}</h4>
                          <span className="text-xs font-mono text-accent-400">{activeNode.role}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                      {activeNode.description}
                    </p>

                    {/* Live Metric & Telemetry */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] font-mono text-slate-400 uppercase">{activeNode.metricLabel}</div>
                          <div className="font-display text-2xl font-bold text-white mt-0.5">{activeNode.metric}</div>
                        </div>
                        <Zap size={18} className="text-accent-400" />
                      </div>

                      <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 font-mono text-[10px] text-slate-400 flex flex-col justify-center gap-1">
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 size={12} />
                          <span>SANCTIONED_API</span>
                        </span>
                        <span className="truncate">{activeNode.telemetry}</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Button
                        to={`/products#${activeNode.id}`}
                        variant="primary"
                        size="md"
                        className="w-full rounded-full font-semibold shadow-md justify-between px-6"
                        magnetic
                      >
                        <span>Explore {activeNode.name} Architecture</span>
                        <ArrowRight size={16} />
                      </Button>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Hub Footer */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Globe size={14} className="text-purple-400" />
                    <span>Global Enterprise SLA</span>
                  </span>
                  <span className="font-mono text-[11px] font-semibold">PORT_443_SECURE</span>
                </div>

              </div>
            </AnimatedSection>

          </div>

        </div>

      </Container>
    </Section>
  )
}
