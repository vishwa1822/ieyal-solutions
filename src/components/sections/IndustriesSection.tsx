import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Utensils, ShoppingBag, Truck, ArrowRight, Sparkles, CheckCircle2, Clock, MapPin, Tag } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { industries } from '@/data/industries'

export default function IndustriesSection() {
  const [activeTabId, setActiveTabId] = useState<string>('ind-restaurants')
  const activeIndustry = industries.find((ind) => ind.id === activeTabId) || industries[0]

  const getIndustryIcon = (id: string) => {
    switch (id) {
      case 'ind-restaurants': return Utensils
      case 'ind-retail': return ShoppingBag
      case 'ind-delivery': return Truck
      default: return Utensils
    }
  }

  const getIndustryUIEnvironment = (id: string) => {
    switch (id) {
      case 'ind-restaurants':
        return (
          <div className="w-full rounded-2xl bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-surface-100 p-6 border border-amber-500/20 shadow-inner relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-amber-500/20 text-xs font-mono text-amber-900 font-bold">
              <span className="flex items-center gap-2">
                <Utensils size={16} className="text-amber-600" />
                <span>WHATSAPP_POS_RECEIPT // LIVE</span>
              </span>
              <span className="text-emerald-700 font-sans font-bold">● PAID VIA UPI</span>
            </div>
            <div className="space-y-3 text-xs font-sans">
              <div className="flex items-center justify-between text-ink font-bold text-sm">
                <span>Table 12 // Dine-In Order</span>
                <span className="font-mono">₹1,850</span>
              </div>
              <div className="flex items-center justify-between text-xs text-ink-secondary">
                <span>2x Paneer Tikka + Butter Naan</span>
                <span className="font-mono text-emerald-600 font-bold">+185 Pts Earned</span>
              </div>
              <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-ink-muted border-t border-amber-500/10">
                <span>AUTO_LOYALTY_SYNC</span>
                <span>INSTANT_BILLING</span>
              </div>
            </div>
          </div>
        )
      case 'ind-retail':
        return (
          <div className="w-full rounded-2xl bg-gradient-to-br from-purple-500/10 via-pink-500/5 to-surface-100 p-6 border border-purple-500/20 shadow-inner relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-purple-500/20 text-xs font-mono text-purple-900 font-bold">
              <span className="flex items-center gap-2">
                <ShoppingBag size={16} className="text-purple-600" />
                <span>D2C_BROADCAST_ENGINE // LIVE</span>
              </span>
              <span className="text-purple-700 font-sans font-bold">📢 98% OPEN RATE</span>
            </div>
            <div className="space-y-3 text-xs font-sans">
              <div className="p-3.5 rounded-xl bg-white/90 border border-purple-200 text-ink shadow-sm">
                <div className="font-bold flex items-center justify-between text-sm">
                  <span>🎉 Festival Flash Sale Live!</span>
                  <Tag size={15} className="text-purple-600" />
                </div>
                <div className="text-xs text-ink-secondary mt-1">&ldquo;Use code VIP20 in chat for 20% off your favorites.&rdquo;</div>
              </div>
              <div className="pt-1 flex items-center justify-between text-[11px] font-mono text-ink-muted">
                <span>SEGMENT: REPEAT_BUYERS</span>
                <span className="text-emerald-700 font-bold">3.8x ROAS</span>
              </div>
            </div>
          </div>
        )
      case 'ind-delivery':
        return (
          <div className="w-full rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-surface-100 p-6 border border-emerald-500/20 shadow-inner relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-emerald-500/20 text-xs font-mono text-emerald-900 font-bold">
              <span className="flex items-center gap-2">
                <Truck size={16} className="text-emerald-600" />
                <span>HYPERLOCAL_DISPATCH_SLA // LIVE</span>
              </span>
              <span className="text-emerald-700 font-sans font-bold flex items-center gap-1">
                <Clock size={13} />
                <span>12 MIN SLA</span>
              </span>
            </div>
            <div className="space-y-3 text-xs font-sans">
              <div className="p-3.5 rounded-xl bg-white/90 border border-emerald-200 text-ink shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <MapPin size={16} className="text-emerald-600" />
                  <div>
                    <div className="font-bold text-ink text-sm">Order #9921 // In Transit</div>
                    <div className="text-xs text-ink-secondary">Rider: Suresh K. (0.8 km away)</div>
                  </div>
                </div>
                <span className="font-mono font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded text-xs">ON TIME</span>
              </div>
              <div className="pt-1 flex items-center justify-between text-[11px] font-mono text-ink-muted">
                <span>AUTO_STATUS_WHATSAPP</span>
                <span>ZERO_CALLS</span>
              </div>
            </div>
          </div>
        )
      default: return null
    }
  }

  return (
    <Section ambient={true} className="py-28 md:py-36 border-b border-border select-none" id="industries">

      <Container className="relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs md:text-sm mb-4">
              <Sparkles size={14} className="text-accent" />
              <span>Tailored Industry Solutions</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
              Built for Your Exact <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#C48B5A]">
                Business Model.
              </span>
            </h2>

            <p className="mt-4 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
              Whether you run a restaurant, a retail shop, or a delivery fleet, iEYAL adapts natively to your workflow without forcing you to change how you operate.
            </p>
          </AnimatedSection>
        </div>

        {/* INTERACTIVE TABBED BENTO SHOWCASE (Replaces 3 vertical viewports of scrolling!) */}
        <AnimatedSection className="max-w-5xl mx-auto">
          
          {/* Industry Selector Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {industries.map((ind) => {
              const Icon = getIndustryIcon(ind.id)
              const isSelected = activeTabId === ind.id

              return (
                <button
                  key={ind.id}
                  onClick={() => setActiveTabId(ind.id)}
                  className={`px-6 py-3.5 rounded-full font-display font-bold text-sm sm:text-base transition-all duration-200 flex items-center gap-2.5 shadow-sm border ${
                    isSelected
                      ? 'bg-ink text-white border-ink shadow-md scale-105'
                      : 'bg-white/80 text-ink-secondary hover:text-ink border-border hover:border-border-strong'
                  }`}
                >
                  <Icon size={18} className={isSelected ? 'text-accent-400' : 'text-accent'} />
                  <span>{ind.title}</span>
                </button>
              )
            })}
          </div>

          {/* Active Industry Deep Dive Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border border-border-strong p-8 sm:p-12 shadow-elevated grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Left Info (6 Cols) */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                  <CheckCircle2 size={15} />
                  <span>Verified Native WhatsApp Workflow</span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
                  {activeIndustry.title}
                </h3>

                <p className="text-base sm:text-lg text-ink-secondary leading-relaxed font-normal">
                  {activeIndustry.description}
                </p>

                <div className="pt-2">
                  <Button
                    to={activeIndustry.ctaLink}
                    variant="primary"
                    size="lg"
                    className="rounded-full font-semibold shadow-md px-8"
                    magnetic
                  >
                    <span>{activeIndustry.cta}</span>
                    <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>

              {/* Right: Bespoke UI Environment Snippet (6 Cols) */}
              <div className="lg:col-span-6">
                {getIndustryUIEnvironment(activeIndustry.id)}
              </div>
            </motion.div>
          </AnimatePresence>

        </AnimatedSection>

      </Container>
    </Section>
  )
}
