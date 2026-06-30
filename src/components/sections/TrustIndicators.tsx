import { motion } from 'framer-motion'
import { Section } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

const trustedBrands = [
  { name: 'Apex Retail Group', abbr: 'AR' },
  { name: 'Nexus Capital', abbr: 'NC' },
  { name: 'MediTrack Health', abbr: 'MT' },
  { name: 'ConnectWave', abbr: 'CW' },
  { name: 'Global Logistics Co.', abbr: 'GL' },
  { name: 'Vertex Industries', abbr: 'VI' },
]

export default function TrustIndicators() {
  return (
    <Section className="section-padding-sm border-y border-border bg-surface-50">
      <AnimatedSection>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">
          Trusted by forward-thinking enterprises worldwide
        </p>
      </AnimatedSection>

      <div className="relative mt-10 overflow-hidden">
        <div className="absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-surface-50 to-transparent" />
        <div className="absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-surface-50 to-transparent" />

        <motion.div
          className="flex gap-12"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {[...trustedBrands, ...trustedBrands].map((brand, i) => (
            <div
              key={i}
              className="flex shrink-0 items-center gap-3 rounded-xl border border-border bg-surface-100 px-6 py-3"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-300 text-xs font-bold text-ink-muted">
                {brand.abbr}
              </div>
              <span className="whitespace-nowrap text-sm font-medium text-ink-secondary">{brand.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}
