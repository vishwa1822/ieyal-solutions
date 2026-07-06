import * as Icons from 'lucide-react'
import { AlertTriangle, Lightbulb, TrendingUp, CheckCircle2, Shield, Zap, Users } from 'lucide-react'
import { PageHeader, Section, Badge, Container } from '@/components/ui'
import TechDashboard from '@/components/visuals/TechDashboard'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { IndustriesSection, BusinessProcess, FinalCTASection } from '@/components/sections'
import { services } from '@/data/services'

const dashboardVariants = ['analytics', 'chat', 'commerce', 'analytics', 'analytics', 'tasks'] as const

export default function Solutions() {
  return (
    <>
      <PageHeader
        eyebrow="Enterprise Solutions & Services"
        title="Technology architectures engineered for measurable business outcomes"
        description="We don't sell hours or generic wrappers. We architect fault-tolerant infrastructure, automate complex workflows, and deliver measurable ROI."
      />

      {/* Self-Contained Value Proposition — Why iEYAL Solutions */}
      <Section ambient={true} className="py-16 md:py-20 border-b border-border">
        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <AnimatedSection>
              <p className="text-lg md:text-xl text-ink-secondary leading-relaxed font-normal text-balance">
                iEYAL Solutions is a DPIIT-recognized, TANSEED-funded engineering firm building enterprise automation infrastructure from Thiruvarur, Tamil Nadu. As a Meta Business Partner with direct API access, we deliver sanctioned, fault-tolerant solutions — not unofficial workarounds.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="flex flex-wrap items-center justify-center gap-6 pt-4 font-mono text-xs text-slate-500 uppercase tracking-wider">
                <span className="flex items-center gap-2">
                  <Shield size={14} className="text-emerald-600" />
                  <span>₹10L TANSEED Grant Winner</span>
                </span>
                <span className="flex items-center gap-2">
                  <Zap size={14} className="text-amber-600" />
                  <span>200+ Enterprise Customers</span>
                </span>
                <span className="flex items-center gap-2">
                  <Users size={14} className="text-accent" />
                  <span>22+ Member Engineering Team</span>
                </span>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </Section>

      {/* Act I: Establish — Numbered Problem -> Solution -> Outcome Pipeline Cards */}
      <div className="py-8">
        {services.map((service, index) => {
          const Icon = (Icons as unknown as Record<string, typeof Icons.Code2>)[service.icon] ?? Icons.Code2
          const isEven = index % 2 === 0
          const variant = dashboardVariants[index] ?? 'analytics'

          return (
            <Section ambient={true} key={service.id} className={isEven ? '' : 'border-y border-border'} id={service.id}>
              <div className="grid items-center gap-12 lg:grid-cols-12">
                <AnimatedSection className={`lg:col-span-6 ${!isEven ? 'lg:order-last' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 shadow-sm">
                        <Icon size={26} className="text-accent" strokeWidth={1.5} />
                      </div>
                      <Badge variant="accent" className="font-mono text-xs px-3 py-1">
                        ARCH_0{index + 1} // ENTERPRISE_GRADE
                      </Badge>
                    </div>
                    <span className="font-mono text-xs text-ink-muted uppercase tracking-wider">
                      SLA_VERIFIED
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">{service.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink-secondary font-normal">{service.description}</p>

                  {/* Problem → Solution → Outcome Architectural Box */}
                  <div className="mt-8 space-y-4">
                    <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5 transition-all duration-300 hover:border-red-500/30">
                      <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-red-600">
                        <AlertTriangle size={15} />
                        LEGACY BOTTLENECK // THE PROBLEM
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink font-normal">{service.problem}</p>
                    </div>
                    
                    <div className="rounded-2xl border border-accent/20 bg-accent/5 p-5 transition-all duration-300 hover:border-accent/40">
                      <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-accent">
                        <Lightbulb size={15} />
                        iEYAL ARCHITECTURE // OUR SOLUTION
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink font-normal">{service.solution}</p>
                    </div>

                    <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent p-5 shadow-sm">
                      <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700">
                        <TrendingUp size={15} />
                        MEASURABLE ROI // BUSINESS OUTCOME
                      </div>
                      <p className="mt-2 text-base font-semibold text-ink flex items-center gap-2">
                        <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                        <span>{service.businessValue}</span>
                      </p>
                    </div>
                  </div>
                </AnimatedSection>

                <AnimatedSection delay={0.15} className="lg:col-span-6">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-radial-glow opacity-40 blur-2xl pointer-events-none" />
                    <TechDashboard variant={variant} className="relative shadow-elevated rounded-[2.5rem] border border-border-strong bg-surface-100 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl" />
                  </div>
                </AnimatedSection>
              </div>
            </Section>
          )
        })}
      </div>

      {/* Act II: Demonstrate — Industry Specific Solutions & Methodology */}
      <IndustriesSection />
      <BusinessProcess />

      {/* Act III: Validate — Canonical Conversion Monument */}
      <FinalCTASection />
    </>
  )
}
