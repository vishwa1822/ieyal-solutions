import { MessageSquare, ShoppingCart, Award, CheckSquare, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'
import { Section, Container } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { ecosystemSteps } from '@/data/ecosystem'
import { productThemes, ProductKey } from '@/lib/productTheme'

const ICONS: Record<string, typeof MessageSquare> = {
  MessageSquare,
  ShoppingCart,
  Award,
  CheckSquare,
  TrendingUp,
}

/** Each node picks up its product's own identity — no more generic brand fade. */
const NODE_THEME_KEYS: ProductKey[] = ['ownchat', 'owncart', 'ownrewards', 'owntask', 'platform']

/** Thin, decorative "one ecosystem powers every industry" bridge that sits
 *  between the industry showcase and the final CTA. Distinct from the full
 *  interactive EcosystemFlowSection used elsewhere — this is a compact,
 *  single-row confirmation strip, not another deep-dive module. */
export default function EcosystemConnectorStrip() {
  return (
    <Section className="py-16 md:py-20 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[300px] bg-[radial-gradient(ellipse,rgba(140,29,64,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        <AnimatedSection className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-ink-muted">
            <span className="h-px w-8 bg-gradient-to-r from-[#8C1D40] to-transparent" />
            One Ecosystem, Every Industry
          </span>
          <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Every solution above runs on the same connected pipeline.
          </h3>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="relative">
          {/* connecting line with a traveling light pulse */}
          <div className="hidden md:block absolute top-6 left-[8%] right-[8%] h-px bg-border-strong overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full w-28 bg-gradient-to-r from-transparent via-[#C48B5A] to-transparent"
              animate={{ left: ['-10%', '110%'] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 md:gap-4 relative z-10">
            {ecosystemSteps.map((step, i) => {
              const Icon = ICONS[step.iconName] ?? MessageSquare
              const theme = productThemes[NODE_THEME_KEYS[i % NODE_THEME_KEYS.length]]
              return (
                <div key={step.id} className="relative flex flex-col items-center text-center gap-2 group">
                  <div
                    className="pointer-events-none absolute -top-3 h-20 w-20 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: `radial-gradient(circle, ${theme.glow} 0%, transparent 70%)` }}
                  />
                  <div
                    className="relative flex h-12 w-12 items-center justify-center rounded-full shadow-md text-white transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:rotate-[-6deg]"
                    style={{
                      background: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
                      boxShadow: `0 8px 20px -6px ${theme.shadow}`,
                    }}
                  >
                    <Icon size={19} strokeWidth={1.75} />
                  </div>
                  <div className="relative text-[11px] font-mono font-bold uppercase tracking-wide text-ink-muted transition-colors duration-300 group-hover:text-ink">
                    {step.product}
                  </div>
                  <div className="relative text-xs text-ink-secondary max-w-[9rem] leading-snug hidden sm:block">
                    {step.title}
                  </div>
                </div>
              )
            })}
          </div>
        </AnimatedSection>
      </Container>
    </Section>
  )
}
