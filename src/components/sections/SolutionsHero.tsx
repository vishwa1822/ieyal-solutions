import { motion } from 'framer-motion'
import { Utensils, ShoppingBag, Truck, Sparkles } from 'lucide-react'
import { Container } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// Evenly spaced 120° apart (top, bottom-right, bottom-left) at a radius clear
// of the central hub — positions are expressed as % of the 300x300 viewBox
// so they stay perfectly in sync with the SVG connector lines at any size.
const VIEW = 300
const CENTER = VIEW / 2
const RADIUS = 122
const NODES = [
  { icon: Utensils, label: 'Restaurants', angle: -90, gradient: 'linear-gradient(135deg,#E7C58A,#C48B5A)' },
  { icon: ShoppingBag, label: 'Retail & D2C', angle: 30, gradient: 'linear-gradient(135deg,#8B5FC9,#5B2A86)' },
  { icon: Truck, label: 'Delivery', angle: 150, gradient: 'linear-gradient(135deg,#B4123F,#6F1732)' },
]

const STATS = [
  { value: '3', label: 'Industries, One Platform' },
  { value: '200+', label: 'Businesses Live' },
  { value: '12 min', label: 'Avg. Fulfillment SLA' },
]

/** Solutions-page-only hero. Reuses the same 9-layer ambient backdrop system
 *  as every other PageHeader so the page still feels continuous with Home/
 *  About, but replaces the generic shared header with a bespoke, visually
 *  rich illustration in a deep, jewel-tone luxury palette (burgundy /
 *  copper / champagne gold / muted violet) rather than a candy-bright one. */
export default function SolutionsHero() {
  const reduced = useReducedMotion()

  return (
    <div className="relative overflow-hidden border-b border-border py-20 md:py-28">
      <div className="ambient-backdrop-container">
        <div className="ambient-grain" />
        <div className="ambient-layer-1" />
        <div className="ambient-layer-2" />
        <div className="ambient-layer-3" />
        <div className="ambient-layer-left-bottom" />
        <div className="ambient-layer-4" />
        <div className="ambient-layer-6" />
        <div className="ambient-layer-8" />
      </div>

      {/* Extra warm ambient wash — deep burgundy/copper, matching the luxury card palette */}
      <div className="absolute inset-0 pointer-events-none z-[1] overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(140,29,64,0.07),transparent_70%)] blur-[110px]" />
        <div className="absolute bottom-[-15%] right-[15%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(196,139,90,0.10),transparent_70%)] blur-[100px]" />
      </div>

      <Container className="relative z-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <AnimatedSection>
              <span className="mb-6 inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-wider text-slate-500">
                <span className="h-px w-8 bg-gradient-to-r from-[#8C1D40] to-transparent" />
                Solutions by Industry
              </span>

              <h1 className="font-display text-4xl leading-[1.08] tracking-tight md:text-5xl lg:text-6xl max-w-2xl font-extrabold text-[#141B34]">
                One ecosystem.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#C48B5A] to-[#E7C58A]">
                  Multiple industries.
                </span>{' '}
                Built for your business.
              </h1>

              <p className="mt-6 max-w-xl text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
                We don't sell one-size-fits-all software. Every iEYAL solution below is the same connected platform, shaped around how restaurants, retailers, and delivery businesses actually work.
              </p>

              <div className="mt-8 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs">
                <Sparkles size={13} />
                <span>Powered by one WhatsApp-native platform</span>
              </div>

              {/* Stat row — mirrors the Home hero's stat pattern for visual parity */}
              <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-border pt-8">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#C48B5A] to-[#E7C58A]">
                      {stat.value}
                    </div>
                    <div className="text-xs text-ink-muted mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Animated ecosystem illustration: three industries converging on one hub,
              staged over a deep jewel-tone glass canvas for visual weight. All node
              and hub positions are computed as percentages of a shared 300x300
              coordinate space, so the SVG connector lines and the HTML chips never
              drift out of sync at any viewport size. */}
          <div className="lg:col-span-5">
            <AnimatedSection delay={0.15}>
              <div className="relative mx-auto w-full max-w-[420px] aspect-square">
                {/* Deep jewel-tone gradient canvas — burgundy / copper / near-black */}
                <div
                  className="absolute inset-4 rounded-[2.5rem] opacity-95"
                  style={{
                    background:
                      'radial-gradient(120% 130% at 10% 0%, rgba(196,139,90,0.45) 0%, transparent 55%), radial-gradient(110% 120% at 100% 30%, rgba(91,42,134,0.35) 0%, transparent 55%), radial-gradient(130% 130% at 30% 100%, rgba(140,29,64,0.5) 0%, transparent 60%), linear-gradient(160deg, #2A1420 0%, #4C0F26 55%, #1C0E2E 100%)',
                  }}
                />
                <div className="absolute inset-4 rounded-[2.5rem] border border-[#E7C58A]/25 shadow-elevated backdrop-blur-sm" />

                {/* connecting lines */}
                <svg viewBox={`0 0 ${VIEW} ${VIEW}`} className="absolute inset-0 h-full w-full pointer-events-none">
                  {NODES.map((n, i) => {
                    const rad = (n.angle * Math.PI) / 180
                    const x = CENTER + RADIUS * Math.cos(rad)
                    const y = CENTER + RADIUS * Math.sin(rad)
                    return (
                      <motion.line
                        key={i}
                        x1={CENTER}
                        y1={CENTER}
                        x2={x}
                        y2={y}
                        stroke="#E7C58A"
                        strokeOpacity="0.5"
                        strokeWidth="1.5"
                        strokeDasharray="4 5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: 'easeOut' }}
                      />
                    )
                  })}
                </svg>

                {/* central hub */}
                <motion.div
                  className="absolute flex h-[22%] w-[22%] items-center justify-center rounded-full shadow-elevated border border-[#E7C58A]/50"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: 'linear-gradient(135deg,#8C1D40,#6F1732,#2A1410)',
                  }}
                  animate={reduced ? undefined : { scale: [1, 1.06, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <span className="font-display text-[#F3E3C6] font-extrabold text-sm tracking-tight">iEYAL</span>
                </motion.div>

                {/* orbiting industry chips — positioned as % of the shared coordinate space */}
                {NODES.map((n, i) => {
                  const rad = (n.angle * Math.PI) / 180
                  const xPct = ((CENTER + RADIUS * Math.cos(rad)) / VIEW) * 100
                  const yPct = ((CENTER + RADIUS * Math.sin(rad)) / VIEW) * 100
                  const Icon = n.icon
                  return (
                    <motion.div
                      key={n.label}
                      className="absolute flex items-center gap-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-white/60 shadow-card px-3.5 py-2.5"
                      style={{ left: `${xPct}%`, top: `${yPct}%`, transform: 'translate(-50%, -50%)' }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={
                        reduced
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 1, scale: 1, y: [0, -6, 0] }
                      }
                      transition={{
                        opacity: { duration: 0.5, delay: 0.5 + i * 0.15 },
                        scale: { duration: 0.5, delay: 0.5 + i * 0.15 },
                        y: { duration: 4.5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 },
                      }}
                    >
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-full text-white shrink-0 shadow-sm"
                        style={{ background: n.gradient }}
                      >
                        <Icon size={15} strokeWidth={1.75} />
                      </span>
                      <span className="text-xs font-semibold text-ink whitespace-nowrap">{n.label}</span>
                    </motion.div>
                  )
                })}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </Container>
    </div>
  )
}
