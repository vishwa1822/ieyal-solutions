import { Shield, Star, Award, Trophy, CheckCircle2 } from 'lucide-react'
import { PageHeader, Section, Container } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { CompactResourcesSection, BlogPreview, FinalCTASection } from '@/components/sections'
import { stats } from '@/data/stats'

export default function Resources() {
  return (
    <>
      <PageHeader
        eyebrow="Knowledge Hub & Credentials"
        title="Institutional recognition, technical research, and architectural insights"
        description="We verify our expertise through official audits, government grants, Tier-1 platform sanctions, and deep-dive engineering articles."
      />

      {/* Act I: Establish — Institutional Credentials & Strategic Alliances */}
      <Section ambient={true} className="py-16 md:py-24 border-b border-border">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-4">
            <span>VERIFIED_CREDENTIALS // AUDITED_SLA</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Certified by global technology leaders
          </h2>
          <p className="mt-4 text-lg text-ink-secondary">
            Our infrastructure meets the strict security, concurrency, and reliability benchmarks required by world-class platform partners.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Meta Certified Team',
              desc: 'Officially sanctioned strategists and developers specialized in Meta messaging architectures, WhatsApp API scale, and automated webhook pipelines.',
              icon: Star,
              badge: 'TIER-1 DIRECT PIPE',
              color: 'text-blue-600 bg-blue-500/10 border-blue-500/20',
            },
            {
              title: 'Official Razorpay Partner',
              desc: 'Recognized partner for high-frequency payment gateways, automated UPI checkouts, and secure escrow transaction workflows.',
              icon: Shield,
              badge: 'PCI-DSS COMPLIANT',
              color: 'text-emerald-600 bg-emerald-500/10 border-emerald-500/20',
            },
            {
              title: 'Official Petpooja Partner',
              desc: 'Empowering POS automation, digital ordering pipelines, and sub-second restaurant kitchen management integrations.',
              icon: Award,
              badge: 'POS INTEGRATED',
              color: 'text-purple-600 bg-purple-500/10 border-purple-500/20',
            },
            {
              title: 'TANSEED Grant Winner',
              desc: 'Backed by the Tamil Nadu Startup & Innovation Mission for pioneering scalable SaaS automation and event-driven infrastructure.',
              icon: Trophy,
              badge: 'GOVT SANCTIONED',
              color: 'text-amber-600 bg-amber-500/10 border-amber-500/20',
            },
          ].map((item, i) => {
            const Icon = item.icon
            return (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="h-full rounded-[2rem] border border-border bg-surface-100 p-8 transition-all duration-300 hover:border-accent/40 hover:-translate-y-1 hover:shadow-elevated flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}>
                        <Icon size={26} strokeWidth={1.75} />
                      </div>
                      <span className="font-mono text-[10px] uppercase font-bold px-2.5 py-1 rounded-full bg-surface-200 border border-border text-ink-secondary">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-ink">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary font-normal">{item.desc}</p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-border flex items-center gap-1.5 text-xs font-semibold text-accent">
                    <CheckCircle2 size={15} />
                    <span>Verified Audit Status</span>
                  </div>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </Section>

      {/* Telemetry Statistics Banner */}
      <Section ambient={true} className="py-16 border-b border-border select-none">
        <Container className="relative z-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-center">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.id} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-white/95 border border-border-strong backdrop-blur-md shadow-card">
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#7562E0] to-[#C48B5A]">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="mt-2 font-mono text-xs uppercase tracking-wider text-ink-secondary font-medium">
                    {stat.label}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </Section>

      {/* Act II: Demonstrate — Magazine Editorial Technical Articles */}
      <CompactResourcesSection />

      {/* Act III: Validate — Blog Exploration & Canonical CTA */}
      <BlogPreview />
      <FinalCTASection />
    </>
  )
}
