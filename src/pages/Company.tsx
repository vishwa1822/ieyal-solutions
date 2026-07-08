import { PageHeader, Section, SectionTitle } from '@/components/ui'
import TechDashboard from '@/components/visuals/TechDashboard'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { WhyChooseUs, LeadershipSection, CredibilityShowcase, FinalCTASection } from '@/components/sections'
import { company } from '@/data/company'

export default function Company() {
  return (
    <>
      <PageHeader
        eyebrow="Company & Origin"
        title="We exist to engineer the software that powers tomorrow's enterprises"
        description="Discover who we are, what we believe in, and the engineering rigor that drives every line of code we ship."
      />

      {/* Act I: Establish — Origin Story Editorial Split + Architectural Canvas */}
      <Section ambient={true} className="py-20 md:py-28">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-6">
              <span>ORIGIN_ROOTS // THIRUVARUR_TN</span>
            </div>
            <SectionTitle
              eyebrow="Our Story"
              title="Born from a frustration with mediocre enterprise software"
              description={`Since ${company.foundedYear}, iEYAL Solutions has been driven by one conviction: complex business problems deserve elegant, fault-tolerant engineering—not patchwork fixes on legacy systems or exorbitant aggregator commissions.`}
              className="mb-0"
            />
            <div className="mt-8 space-y-4 text-ink-secondary leading-relaxed font-normal text-base md:text-lg">
              <p>
                We recognized that growing organizations across Tier-2 and Tier-3 ecosystems were trapped by software that couldn&apos;t scale, couldn&apos;t adapt, and required massive internal IT overhead just to maintain basic workflows.
              </p>
              <p>
                We chose to build iEYAL Solutions in Thiruvarur because we believe world-class engineering talent exists everywhere. By operating grounded in real operational challenges, we build resilient, high-concurrency event-driven infrastructure engineered for the next decade of Indian and global commerce.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.15} className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 bg-radial-glow opacity-60 blur-2xl pointer-events-none" />
              <TechDashboard variant="analytics" className="relative shadow-elevated rounded-[2.5rem] border border-border-strong bg-surface-100" />
            </div>
          </AnimatedSection>
        </div>
      </Section>

      {/* Act II: Mission & Vision — Premium Glass Cards */}
      <Section ambient={true} className="py-24 md:py-32 border-y border-border select-none">
        
        <div className="relative z-10 grid gap-8 md:grid-cols-2">
          <AnimatedSection>
            <div className="h-full rounded-[2rem] border border-border-strong bg-white/95 p-8 md:p-12 backdrop-blur-xl transition-all duration-300 hover:border-accent/30 hover:-translate-y-1 shadow-elevated flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 font-mono text-[11px] uppercase tracking-wider mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  MISSION_DIRECTIVE // DEMOCRATIZE_SCALE
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">Our Mission</h3>
                <p className="mt-4 text-lg leading-relaxed text-ink-secondary font-normal">{company.mission}</p>
              </div>
              <div className="mt-8 pt-6 border-t border-border flex items-center justify-between text-xs font-mono text-slate-500">
                <span>TARGET: 99.99% UPTIME SLA</span>
                <span>STATUS: ACTIVE</span>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <div className="h-full rounded-[2rem] border border-amber-300/20 bg-gradient-to-br from-amber-50/80 via-white/95 to-transparent p-8 md:p-12 backdrop-blur-xl transition-all duration-300 hover:border-amber-300/40 hover:-translate-y-1 shadow-elevated flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-300/10 border border-amber-400/20 text-amber-700 font-mono text-[11px] uppercase tracking-wider mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  VISION_HORIZON // 2030_SCALE
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">Our Vision</h3>
                <p className="mt-4 text-lg leading-relaxed text-ink-secondary font-normal">{company.vision}</p>
              </div>
              <div className="mt-8 pt-6 border-t border-border flex items-center justify-between text-xs font-mono text-amber-700/70">
                <span>TARGET: 1,000,000+ ENTERPRISES</span>
                <span>SCOPE: GLOBAL COMMERCE</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Section>

      {/* Engineering Pillars */}
      <WhyChooseUs />

      {/* Act III: Validate — Credibility, Recognition & Social Proof */}
      <CredibilityShowcase />

      {/* Leadership & Founder Transparency */}
      <LeadershipSection />

      {/* Canonical Brand Gradient Conversion Monument */}
      <FinalCTASection />
    </>
  )
}
