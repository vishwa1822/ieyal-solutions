import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, ShoppingCart, Award, CheckSquare, ArrowUpRight, ShieldCheck, Zap, Layers, Sparkles } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { products } from '@/data/products'
import ProductTiltCard, { TiltCardMeta } from './ProductTiltCard'

/** Light, luxurious mesh-gradient identities — one unique jewel-toned gradient per
 *  product, reused everywhere the product is shown as a card across the site. */
const cardMeta: TiltCardMeta[] = [
  {
    // Ownchat — Sapphire / Indigo
    icon: MessageSquare,
    surface:
      'radial-gradient(115% 100% at 12% 8%, #8B9CFF 0%, transparent 52%), radial-gradient(120% 100% at 88% 22%, #4C3FC9 0%, transparent 55%), radial-gradient(140% 120% at 55% 105%, #6D28D9 0%, transparent 62%), linear-gradient(160deg, #4F46E5 0%, #3730A3 100%)',
    rim: 'linear-gradient(135deg, rgba(255,255,255,0.65), rgba(255,255,255,0.08) 45%, rgba(79,70,229,0.55) 100%)',
    bloom: 'rgba(255,255,255,0.55)',
    iconGradient: 'from-[#6D8CFF] to-[#3730A3]',
    accentText: 'text-[#4F46E5]',
  },
  {
    // Owncart — Sunset Rose / Copper
    icon: ShoppingCart,
    surface:
      'radial-gradient(115% 100% at 14% 10%, #FFB199 0%, transparent 52%), radial-gradient(120% 100% at 90% 20%, #FF6B81 0%, transparent 55%), radial-gradient(140% 120% at 55% 105%, #8C1D40 0%, transparent 62%), linear-gradient(160deg, #F0555F 0%, #8C1D40 100%)',
    rim: 'linear-gradient(135deg, rgba(255,255,255,0.65), rgba(255,255,255,0.08) 45%, rgba(224,85,95,0.55) 100%)',
    bloom: 'rgba(255,235,220,0.6)',
    iconGradient: 'from-[#FFB199] to-[#8C1D40]',
    accentText: 'text-[#C4415C]',
  },
  {
    // OwnRewards — Amethyst / Violet
    icon: Award,
    surface:
      'radial-gradient(115% 100% at 14% 10%, #C4B5FD 0%, transparent 52%), radial-gradient(120% 100% at 88% 22%, #A78BFA 0%, transparent 55%), radial-gradient(140% 120% at 55% 105%, #4C1D95 0%, transparent 62%), linear-gradient(160deg, #8B5CF6 0%, #4C1D95 100%)',
    rim: 'linear-gradient(135deg, rgba(255,255,255,0.65), rgba(255,255,255,0.08) 45%, rgba(139,92,246,0.55) 100%)',
    bloom: 'rgba(255,255,255,0.55)',
    iconGradient: 'from-[#C4B5FD] to-[#4C1D95]',
    accentText: 'text-[#8B5CF6]',
  },
  {
    // OwnTask — Emerald / Deep Teal
    icon: CheckSquare,
    surface:
      'radial-gradient(115% 100% at 14% 10%, #6EE7B7 0%, transparent 52%), radial-gradient(120% 100% at 88% 22%, #2DD4BF 0%, transparent 55%), radial-gradient(140% 120% at 55% 105%, #0F766E 0%, transparent 62%), linear-gradient(160deg, #10B981 0%, #115E59 100%)',
    rim: 'linear-gradient(135deg, rgba(255,255,255,0.65), rgba(255,255,255,0.08) 45%, rgba(16,185,129,0.55) 100%)',
    bloom: 'rgba(255,255,255,0.55)',
    iconGradient: 'from-[#6EE7B7] to-[#115E59]',
    accentText: 'text-[#0F9D8A]',
  },
]

export default function ProductsPremiumShowcase() {
  return (
    <Section ambient className="pt-4 pb-20 md:pb-28" id="products">
      <Container className="relative z-10">
        {/* Compact header */}
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs mb-4">
            <Layers size={13} />
            <span>The iEYAL Product Suite</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-ink tracking-tight leading-[1.1] text-balance">
            One engine.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 via-accent-400 to-accent-support">
              Four ways to grow.
            </span>
          </h2>
          <p className="mt-3 text-ink-secondary text-base md:text-lg leading-relaxed text-balance">
            Every product shares the same messaging core — deploy one, or run the full suite together.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-ink-muted">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-accent" />
              Meta Business Partner
            </span>
            <span className="flex items-center gap-1.5">
              <Zap size={13} className="text-accent-400" />
              99.99% Uptime SLA
            </span>
            <span className="flex items-center gap-1.5">
              <Layers size={13} className="text-accent-secondary" />
              4 Integrated Products
            </span>
          </div>
        </AnimatedSection>

        {/* Premium card grid — light jewel-toned mesh surfaces, unique per product, with pointer-driven 3D tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 [perspective:1500px]">
          {products.map((product, i) => {
            const meta = cardMeta[i % cardMeta.length]
            return (
              <AnimatedSection key={product.id} delay={i * 0.06}>
                <ProductTiltCard product={product} meta={meta} />
              </AnimatedSection>
            )
          })}
        </div>

        {/* Section 3 — How the Ecosystem Connects (new content, added per approved copy doc) */}
        <AnimatedSection delay={0.1} className="mt-16 md:mt-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs mb-4">
            <Layers size={13} />
            <span>How It Connects</span>
          </div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-ink tracking-tight">
            One customer journey. Four products working in sequence.
          </h3>
          <p className="mt-3 max-w-2xl mx-auto text-ink-secondary text-sm md:text-base leading-relaxed text-balance">
            A customer messages you on Ownchat, completes checkout through Owncart, earns rewards through OwnRewards,
            and your team manages fulfillment through OwnTask — without the customer leaving the conversation, and
            without your team switching tools.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-0">
            {products.map((product, i) => {
              const meta = cardMeta[i % cardMeta.length]
              const Icon = meta.icon
              return (
                <div key={product.id} className="flex items-center">
                  <div className="flex flex-col items-center gap-2 px-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${meta.iconGradient} text-white shadow-md`}
                    >
                      <Icon size={18} />
                    </div>
                    <span className="text-xs font-semibold text-ink whitespace-nowrap">{product.title}</span>
                  </div>
                  {i < products.length - 1 && (
                    <ArrowUpRight
                      size={16}
                      className="hidden sm:block rotate-45 text-ink-faint mx-1 shrink-0"
                    />
                  )}
                </div>
              )
            })}
          </div>
        </AnimatedSection>

        {/* Section 4 — Which Product Do You Need? (interactive animated visual, replaces static table) */}
        <ProductFitSelector />

        {/* Slim inline CTA — no separate monument section, keeps the page to one scroll */}
        <AnimatedSection delay={0.2} className="mt-12 md:mt-16">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-border-strong/70 bg-gradient-to-r from-accent-500 via-accent-600 to-[#5A1128] p-8 md:p-10 shadow-elevated">
            <div className="pointer-events-none absolute -top-20 -right-10 h-64 w-64 rounded-full bg-accent-support/20 blur-3xl" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-white tracking-tight">
                  Not sure which product fits your business?
                </h3>
                <p className="mt-1.5 text-white/80 text-sm md:text-base">
                  Talk to our team — we'll map the right combination to your workflow in one call.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Button to="/book-demo" variant="primary" size="md" className="rounded-full bg-white !from-white !to-white !text-accent-600 hover:!from-surface-50 hover:!to-surface-50 font-bold" magnetic>
                  Book a Demo
                </Button>
                <Button to="/contact" variant="outline" size="md" className="rounded-full border-white/30 text-white hover:bg-white/10 font-bold">
                  Talk to Sales
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </Section>
  )
}

/** Interactive "Which Product Do You Need?" visual — replaces a static comparison table.
 *  Selecting a need animates a highlight onto the matching product; framer-motion drives
 *  a sliding pill indicator and spring-based scale/glow transitions on the product row. */
const needs = [
  { label: 'Automate WhatsApp conversations', short: 'Automate Chats', productIndex: 0 },
  { label: 'Sell products online', short: 'Sell Online', productIndex: 1 },
  { label: 'Build customer loyalty & referrals', short: 'Build Loyalty', productIndex: 2 },
  { label: 'Manage team tasks & SLAs', short: 'Manage Tasks', productIndex: 3 },
]

function ProductFitSelector() {
  const [active, setActive] = useState(0)
  const activeNeed = needs[active]

  return (
    <AnimatedSection delay={0.15} className="mt-14 md:mt-16">
      <div className="text-center mb-8">
        <h3 className="font-display text-2xl md:text-3xl font-bold text-ink tracking-tight">
          Which Product Do You Need?
        </h3>
        <p className="mt-2 text-ink-secondary text-sm md:text-base">Tell us what you're trying to do — watch the right fit light up.</p>
      </div>

      {/* Need pills with a sliding animated highlight */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {needs.map((need, i) => (
          <button
            key={need.label}
            onClick={() => setActive(i)}
            className={`relative px-4 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-colors duration-300 ${
              active === i ? 'text-white' : 'text-ink-secondary hover:text-ink'
            }`}
          >
            {active === i && (
              <motion.span
                layoutId="need-pill-highlight"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-500 to-accent-600 shadow-md"
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
            <span className="relative z-10">{need.short}</span>
          </button>
        ))}
      </div>

      {/* Product row — matching product springs forward and glows, others settle back */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
        {products.map((product, i) => {
          const meta = cardMeta[i % cardMeta.length]
          const Icon = meta.icon
          const isMatch = i === activeNeed.productIndex
          return (
            <motion.div
              key={product.id}
              animate={{
                scale: isMatch ? 1.05 : 0.97,
                opacity: isMatch ? 1 : 0.55,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className={`relative overflow-hidden rounded-2xl border bg-white/75 backdrop-blur-xl p-5 flex flex-col items-center text-center gap-2.5 ${
                isMatch ? 'border-transparent shadow-elevated' : 'border-border-strong/60 shadow-small'
              }`}
            >
              {isMatch && (
                <motion.div
                  layoutId="fit-glow"
                  className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full blur-3xl"
                  style={{ background: `radial-gradient(circle, ${meta.bloom} 0%, transparent 70%)` }}
                />
              )}
              {isMatch && (
                <span
                  className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${meta.iconGradient}`}
                />
              )}
              <div
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${meta.iconGradient} text-white shadow-md`}
              >
                <Icon size={20} />
              </div>
              <span className="relative z-10 text-sm font-bold text-ink">{product.title}</span>

              <AnimatePresence mode="wait">
                {isMatch && (
                  <motion.span
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className={`relative z-10 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide ${meta.accentText}`}
                  >
                    <Sparkles size={11} />
                    Perfect Fit
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>

      <p className="mt-6 text-center text-sm text-ink-secondary">
        Still not sure?{' '}
        <Link to="/contact" className="font-semibold text-accent hover:text-accent-600 transition-colors">
          Talk to us →
        </Link>
      </p>
    </AnimatedSection>
  )
}
