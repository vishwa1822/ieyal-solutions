import { useRef, ReactNode, MouseEvent } from 'react'
import { ArrowRight, MessageSquare, ShieldCheck, Zap, CheckCircle2, Sparkles } from 'lucide-react'
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function FinalCTASection() {
  return (
    <Section className="py-16 md:py-20 bg-[#FCFBF8] relative overflow-hidden select-none" id="cta">
      <Container className="relative z-10">
        <AnimatedSection>
          <TiltAuroraCard>
            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-5">
              {/* Top Indicator */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white font-mono text-xs backdrop-blur-md shadow-sm">
                <Sparkles size={14} className="text-accent-support animate-pulse" />
                <span>Enterprise Onboarding</span>
              </div>

              {/* Headline — same copy, compacted scale */}
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance text-white">
                Ready to Upgrade Your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-support via-white to-accent-400">
                  Customer Architecture?
                </span>
              </h2>

              {/* Supporting Description */}
              <p className="text-base md:text-lg text-white/85 max-w-xl mx-auto font-normal leading-relaxed text-balance">
                Join over 200+ businesses running on iEYAL. Experience enterprise-grade reliability, Meta-sanctioned security, and automated workflows out of the box.
              </p>

              {/* Prominent Button Pairings */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Button
                  to="/contact"
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto rounded-full px-8 py-3.5 bg-white text-ink hover:bg-surface-50 font-bold shadow-xl text-sm group"
                  magnetic
                >
                  <span>Book an Architectural Demo</span>
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </Button>

                <Button
                  to="/contact?type=sales"
                  variant="outline"
                  size="md"
                  className="w-full sm:w-auto rounded-full px-8 py-3.5 border-white/30 text-white hover:bg-white/10 font-bold backdrop-blur-md text-sm"
                  magnetic
                >
                  <MessageSquare size={16} />
                  <span>Talk to Sales Engineering</span>
                </Button>
              </div>

              {/* Instant Trust Badges Footer */}
              <div className="pt-5 mt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center font-mono text-xs text-white/80">
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle2 size={14} className="text-accent-support" />
                  <span>14-Day Free Trial Available</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <ShieldCheck size={14} className="text-accent-support" />
                  <span>Meta Business Partner Access</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Zap size={14} className="text-accent-support" />
                  <span>Zero Setup Bureaucracy</span>
                </div>
              </div>
            </div>
          </TiltAuroraCard>
        </AnimatedSection>
      </Container>
    </Section>
  )
}

/** Tilts toward the cursor (3D perspective) and reveals a cursor-tracking aurora
 *  spotlight in the brand's burgundy/violet/copper/champagne palette. Falls back
 *  to a static aurora card when the user prefers reduced motion. */
function TiltAuroraCard({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const springX = useSpring(px, { stiffness: 200, damping: 25 })
  const springY = useSpring(py, { stiffness: 200, damping: 25 })

  const rotateX = useTransform(springY, [0, 1], [5, -5])
  const rotateY = useTransform(springX, [0, 1], [-5, 5])
  const glowX = useTransform(springX, [0, 1], ['0%', '100%'])
  const glowY = useTransform(springY, [0, 1], ['0%', '100%'])
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${glowX} ${glowY}, rgba(231,197,138,0.16) 0%, rgba(117,98,228,0.10) 35%, transparent 70%)`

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

  const meshLayers = (
    <>
      {/* Flowing mesh-gradient — screen-blended blobs create the organic color bleed,
          fully clipped by the parent's overflow-hidden so nothing escapes the box */}
      <div className="absolute -top-1/3 -left-1/4 w-[85%] h-[140%] rounded-full bg-[radial-gradient(circle,rgba(196,139,90,0.65)_0%,transparent_65%)] blur-[90px] mix-blend-screen pointer-events-none" />
      <div className="absolute -bottom-1/3 -right-1/4 w-[80%] h-[130%] rounded-full bg-[radial-gradient(circle,rgba(117,98,228,0.6)_0%,transparent_65%)] blur-[90px] mix-blend-screen pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[60%] h-[90%] rounded-full bg-[radial-gradient(circle,rgba(140,29,64,0.6)_0%,transparent_65%)] blur-[80px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[55%] h-[80%] rounded-full bg-[radial-gradient(circle,rgba(231,197,138,0.4)_0%,transparent_65%)] blur-[80px] mix-blend-screen pointer-events-none" />
      {/* Gentle darkening film so white text stays readable over the vivid mesh */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />
    </>
  )

  if (reduced) {
    return (
      <div className="relative rounded-[3rem] bg-[#1A0E19] text-white p-8 sm:p-10 md:p-14 shadow-2xl border border-white/10 overflow-hidden">
        {meshLayers}
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1400 }}
      className="relative rounded-[3rem] bg-[#1A0E19] text-white p-8 sm:p-10 md:p-14 shadow-2xl border border-white/10 overflow-hidden"
    >
      {meshLayers}
      {/* Cursor-tracking aurora spotlight */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ background: spotlight }} />
      {children}
    </motion.div>
  )
}
