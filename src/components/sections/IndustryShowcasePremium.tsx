import { ReactNode, useRef, MouseEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'
import { Utensils, ShoppingBag, Truck, ArrowUpRight, Sparkles, MessageCircle, TrendingUp, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Section, Container } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { industries } from '@/data/industries'
import type { IndustryItem } from '@/types'

const ICONS: Record<string, typeof Utensils> = {
  Utensils,
  ShoppingBag,
  Truck,
}

/** Small bespoke floating-UI illustration per industry, rendered as frosted
 *  glass panels floating over the card's own vivid mesh gradient. */
function IndustryIllustration({ id }: { id: string }) {
  if (id === 'ind-restaurants') {
    return (
      <div className="relative h-full w-full">
        <motion.div
          className="absolute left-2 top-3 w-[78%] rounded-2xl bg-white/15 border border-white/25 shadow-lg p-3.5 backdrop-blur-xl"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-white/80">
            <MessageCircle size={12} className="text-white" />
            <span>MERRY BERRY CAFÉ</span>
          </div>
          <div className="mt-2 rounded-lg bg-white/15 px-2.5 py-1.5 text-[11px] font-medium text-white/90">
            &ldquo;Table 12 — add a cold coffee&rdquo;
          </div>
        </motion.div>
        <motion.div
          className="absolute right-1 bottom-4 w-[62%] rounded-xl bg-white/15 border border-white/25 shadow-lg p-3 backdrop-blur-xl"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        >
          <div className="flex items-center justify-between text-[10px] font-mono font-bold">
            <span className="text-white/70">Order #1092</span>
            <span className="rounded-full bg-white/25 text-white px-1.5 py-0.5">Paid</span>
          </div>
          <div className="mt-1 text-[11px] font-semibold text-white">+185 pts earned</div>
        </motion.div>
      </div>
    )
  }

  if (id === 'ind-retail') {
    return (
      <div className="relative h-full w-full">
        <motion.div
          className="absolute left-3 top-4 w-[70%] rounded-2xl bg-white/15 border border-white/25 shadow-lg p-3.5 backdrop-blur-xl"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-white/80">
            <TrendingUp size={12} className="text-white" />
            <span>CAMPAIGN LIVE</span>
          </div>
          <div className="mt-2 flex items-end gap-1 h-8">
            {[40, 65, 50, 80, 60, 95].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-white/25 to-white" style={{ height: `${h}%` }} />
            ))}
          </div>
        </motion.div>
        <motion.div
          className="absolute right-2 bottom-3 w-[58%] rounded-xl bg-white/15 border border-white/25 shadow-lg p-3 backdrop-blur-xl"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        >
          <div className="text-[10px] font-mono font-bold text-white/70">3.8x ROAS</div>
          <div className="mt-1 text-[11px] font-semibold text-white">Repeat buyers segment</div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full">
      <motion.div
        className="absolute left-2 top-4 w-[72%] rounded-2xl bg-white/15 border border-white/25 shadow-lg p-3.5 backdrop-blur-xl"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-white/80">
          <MapPin size={12} className="text-white" />
          <span>ORDER #9921 — IN TRANSIT</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-white/20 overflow-hidden">
          <motion.div
            className="h-full bg-white"
            animate={{ width: ['20%', '85%', '20%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
      <motion.div
        className="absolute right-1 bottom-3 w-[56%] rounded-xl bg-white/15 border border-white/25 shadow-lg p-3 backdrop-blur-xl"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <div className="text-[10px] font-mono font-bold text-white">12 min SLA</div>
        <div className="mt-1 text-[11px] font-semibold text-white">Rider 0.8km away</div>
      </motion.div>
    </div>
  )
}

function IndustryCard({ industry, index }: { industry: IndustryItem; index: number }) {
  const Icon = ICONS[industry.iconName] ?? Utensils
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const springX = useSpring(px, { stiffness: 220, damping: 22 })
  const springY = useSpring(py, { stiffness: 220, damping: 22 })

  // Max ~4.5° tilt, inverted so the card leans toward the cursor.
  const rotateX = useTransform(springY, [0, 1], [4.5, -4.5])
  const rotateY = useTransform(springX, [0, 1], [-4.5, 4.5])
  const glowX = useTransform(springX, [0, 1], ['0%', '100%'])
  const glowY = useTransform(springY, [0, 1], ['0%', '100%'])

  const [c1, c2, c3] = industry.meshColors ?? ['#C48B5A', '#6F1732', '#2A1410']
  const spotlight = useMotionTemplate`radial-gradient(460px circle at ${glowX} ${glowY}, rgba(231,197,138,0.20) 0%, rgba(231,197,138,0.06) 40%, transparent 72%)`
  const shadowX = useTransform(springX, [0, 1], [-16, 16])
  const shadowY = useTransform(springY, [0, 1], [14, 32])
  const dynamicShadow = useMotionTemplate`${shadowX}px ${shadowY}px 50px -12px ${c2}55`

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }
  function handleMouseLeave() {
    px.set(0.5)
    py.set(0.5)
  }

  // Full-bleed volumetric mesh — several blended radial blobs over a base
  // linear gradient, echoing the "product design" reference cards.
  const meshBackground = `
    radial-gradient(120% 140% at 15% 0%, ${c1} 0%, transparent 55%),
    radial-gradient(110% 130% at 100% 20%, ${c3} 0%, transparent 55%),
    radial-gradient(140% 140% at 30% 100%, ${c2} 0%, transparent 60%),
    linear-gradient(160deg, ${c2} 0%, ${c1} 55%, ${c3} 100%)
  `

  const cardInner: ReactNode = (
    <>
      {/* diagonal glass reflection sweep */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[2rem]">
        <div className="absolute -inset-y-10 -left-1/2 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[420%] transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]" />
      </div>
      {/* faint darkening film for text legibility over the mesh */}
      <div className="absolute inset-0 bg-black/5 pointer-events-none rounded-[2rem]" />

      <div className="relative z-10 flex h-full flex-col p-7 sm:p-8">
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E7C58A] to-[#C48B5A] border border-white/30 shadow-sm">
            <Icon size={22} className="text-[#2A1410]" strokeWidth={1.75} />
          </div>
          {industry.stat && (
            <div className="text-right">
              <div className="font-display text-lg font-bold text-white leading-none drop-shadow-sm">{industry.stat.value}</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-white/70 mt-1">{industry.stat.label}</div>
            </div>
          )}
        </div>

        {/* floating illustration stage */}
        <div className="relative mt-6 h-32 sm:h-36 rounded-2xl border border-white/20 bg-white/5 overflow-hidden">
          <IndustryIllustration id={industry.id} />
        </div>

        <div className="mt-6 text-[11px] font-mono font-bold uppercase tracking-wider text-white/70">
          {String(index + 1).padStart(2, '0')} · Industry Solution
        </div>
        <h3 className="mt-2 font-display text-2xl sm:text-[1.7rem] font-bold text-white tracking-tight leading-snug">
          {industry.title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-white/85 flex-1">{industry.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {(industry.features ?? []).map((f) => (
            <span
              key={f}
              className="rounded-full border border-[#E7C58A]/25 bg-white/10 px-3 py-1 text-[11px] font-medium text-[#F3E3C6] backdrop-blur-sm"
            >
              {f}
            </span>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-between">
          <Link
            to={industry.ctaLink}
            className="text-sm font-semibold text-[#F3E3C6] inline-flex items-center gap-1.5 group/link"
          >
            <span className="border-b border-[#E7C58A]/40 group-hover/link:border-[#E7C58A] transition-colors">
              {industry.cta.replace(' →', '')}
            </span>
          </Link>
          <Link
            to={industry.ctaLink}
            aria-label={industry.cta.replace(' →', '')}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E7C58A] to-[#C48B5A] text-[#2A1410] shadow-lg transition-transform duration-300 group-hover:rotate-45 group-hover:scale-105"
          >
            <ArrowUpRight size={20} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </>
  )

  if (reduced) {
    return (
      <AnimatedSection delay={index * 0.1} className="h-full">
        <div
          className="group relative overflow-hidden rounded-[2rem] shadow-elevated h-full"
          style={{ background: meshBackground }}
        >
          {cardInner}
        </div>
      </AnimatedSection>
    )
  }

  return (
    <AnimatedSection delay={index * 0.1} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformPerspective: 1200, boxShadow: dynamicShadow, background: meshBackground }}
        whileHover={{ y: -8, scale: 1.015 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="group relative overflow-hidden rounded-[2rem] h-full"
      >
        {/* soft border glow ring */}
        <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-[#E7C58A]/20 group-hover:ring-[#E7C58A]/45 transition-all duration-500" />
        {/* cursor-follow light spotlight */}
        <motion.div className="absolute inset-0 pointer-events-none" style={{ background: spotlight }} />
        {cardInner}
      </motion.div>
    </AnimatedSection>
  )
}

export default function IndustryShowcasePremium() {
  return (
    <Section ambient className="py-28 md:py-36 border-b border-border select-none" id="industries">
      <Container className="relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs md:text-sm mb-4">
              <Sparkles size={14} className="text-accent" />
              <span>Tailored Industry Solutions</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
              Built for Your Exact <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#C48B5A] to-[#E7C58A]">
                Business Model.
              </span>
            </h2>
            <p className="mt-4 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
              Whether you run a restaurant, a retail shop, or a delivery fleet, iEYAL adapts natively to your workflow without forcing you to change how you operate.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {industries.map((industry, i) => (
            <IndustryCard key={industry.id} industry={industry} index={i} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
