import { useState } from 'react'
import { CheckCircle2, Sparkles, ArrowRight, ShieldCheck, Zap, HelpCircle } from 'lucide-react'
import { PageHeader, Section, Button, Badge } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { FAQ, FinalCTASection } from '@/components/sections'

const plans = [
  {
    name: 'Starter Architecture',
    badge: 'NODE_01 // STARTER',
    price: '₹14,999',
    period: '/ month',
    desc: 'Essential event-driven automation and WhatsApp messaging infrastructure for growing local commerce.',
    features: [
      'Up to 10,000 automated conversations/mo',
      'Meta Tier-1 direct API webhook pipe',
      'Standard POS & catalog integration',
      'Shared cloud infrastructure (99.9% uptime)',
      'Email & ticket technical support',
      'Standard SSL & data encryption',
    ],
    cta: 'Deploy Starter Pipe',
    href: '/book-demo',
    isPopular: false,
  },
  {
    name: 'Enterprise Growth Suite',
    badge: 'NODE_02 // RECOMMENDED',
    price: '₹39,999',
    period: '/ month',
    desc: 'Our flagship fault-tolerant suite for high-concurrency businesses requiring custom workflows and dedicated SLAs.',
    features: [
      'Unlimited automated conversations',
      'Dedicated high-concurrency messaging queue',
      'Full suite access: OwnChat, OwnCart, OwnRewards',
      'Custom ERP & POS bi-directional sync',
      '99.99% Guaranteed Uptime SLA contract',
      '24/7 dedicated DevOps & WhatsApp support',
      'Custom AI intent training & auto-replies',
      'Zero commission on processed orders',
    ],
    cta: 'Architect Growth Suite',
    href: '/book-demo',
    isPopular: true,
  },
  {
    name: 'Custom Infrastructure',
    badge: 'NODE_03 // SCALE',
    price: 'Custom',
    period: 'annual contract',
    desc: 'Bespoke architectural pipelines, on-premise cloud deployments, and dedicated engineering pods for large enterprises.',
    features: [
      'Everything in Enterprise Growth Suite',
      'Isolated VPC or on-premise deployment',
      'Custom AI model fine-tuning on proprietary data',
      'Dedicated founder & solutions architect pod',
      'Custom security compliance & SOC2 auditing',
      'Multi-region failover & disaster recovery',
      'Custom billing & invoicing workflows',
    ],
    cta: 'Contact Engineering Leadership',
    href: '/book-demo',
    isPopular: false,
  },
]

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual')

  return (
    <>
      <PageHeader
        eyebrow="Transparent Automation Plans"
        title="Predictable, modular pricing engineered with zero commission fees"
        description="We don't penalize your growth with percentage-based commissions on your sales. Pay a predictable, flat architectural fee for enterprise-grade automation infrastructure."
      />

      {/* Act I & II: Establish & Demonstrate — Interactive Pricing Tier Monument */}
      <Section ambient={true} className="py-20 md:py-28">
        {/* Billing Toggle */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="inline-flex items-center gap-3 p-1.5 rounded-full border border-border bg-surface-100 shadow-sm">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-full font-display text-sm font-semibold transition-all duration-300 ${
                billingCycle === 'monthly'
                  ? 'bg-ink text-white shadow-md'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`px-5 py-2 rounded-full font-display text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                billingCycle === 'annual'
                  ? 'bg-gradient-to-r from-[#8C1D40] to-[#7562E0] text-white shadow-md'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-300 text-ink font-mono text-[10px] font-bold uppercase tracking-wider">
                Save 20%
              </span>
            </button>
          </div>
          <p className="mt-4 text-xs font-mono text-ink-muted uppercase tracking-wider">
            SLA_GUARANTEED // ALL_PLANS_INCLUDE_META_VERIFICATION
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid gap-8 lg:grid-cols-3 items-stretch max-w-7xl mx-auto">
          {plans.map((plan, index) => {
            const isPopular = plan.isPopular
            return (
              <AnimatedSection key={plan.name} delay={index * 0.1} className="flex">
                <div
                  className={`w-full rounded-[2.5rem] p-8 sm:p-10 flex flex-col justify-between transition-all duration-500 relative ${
                    isPopular
                      ? 'bg-gradient-to-br from-[#8C1D40] via-[#7562E0] to-[#141B34] text-white shadow-2xl scale-[1.03] border-2 border-amber-300/40 z-10'
                      : 'bg-surface-100 border border-border text-ink shadow-card hover:border-accent/40 hover:-translate-y-1 hover:shadow-elevated'
                  }`}
                >
                  {/* Background architectural glow for recommended tier */}
                  {isPopular && (
                    <div className="absolute top-0 right-0 w-64 h-64 bg-radial-glow opacity-30 blur-2xl pointer-events-none" />
                  )}

                  <div>
                    {/* Header & Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider font-bold px-3 py-1 rounded-full border ${
                          isPopular
                            ? 'bg-white/10 border-white/20 text-amber-300 backdrop-blur-md'
                            : 'bg-accent/10 border-accent/20 text-accent'
                        }`}
                      >
                        {plan.badge}
                      </span>
                      {isPopular && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r from-amber-300 to-rose-300 text-ink shadow-sm">
                          <Sparkles size={13} className="fill-ink" />
                          Most Popular
                        </span>
                      )}
                    </div>

                    <h3 className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight ${isPopular ? 'text-white' : 'text-ink'}`}>
                      {plan.name}
                    </h3>
                    <p className={`mt-3 text-sm sm:text-base leading-relaxed font-normal ${isPopular ? 'text-slate-200' : 'text-ink-secondary'}`}>
                      {plan.desc}
                    </p>

                    {/* Price Display */}
                    <div className="mt-8 pt-6 border-t border-border/20 flex items-baseline gap-2">
                      <span className={`font-display text-4xl sm:text-5xl font-black tracking-tight ${isPopular ? 'text-white' : 'text-ink'}`}>
                        {billingCycle === 'annual' && plan.price !== 'Custom' ? '₹11,999' : plan.price}
                      </span>
                      <span className={`text-sm font-mono uppercase ${isPopular ? 'text-slate-300' : 'text-ink-muted'}`}>
                        {plan.period}
                      </span>
                    </div>

                    {/* Features List */}
                    <div className="mt-8 space-y-3.5">
                      <div className={`text-xs font-mono uppercase tracking-wider font-semibold ${isPopular ? 'text-amber-200' : 'text-ink-muted'}`}>
                        Included Architectural Specifications:
                      </div>
                      {plan.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-start gap-3">
                          <CheckCircle2
                            size={18}
                            className={`shrink-0 mt-0.5 ${isPopular ? 'text-amber-300' : 'text-accent'}`}
                          />
                          <span className={`text-sm font-normal leading-snug ${isPopular ? 'text-slate-100' : 'text-ink-secondary'}`}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA */}
                  <div className="mt-10 pt-6 border-t border-border/20">
                    <Button
                      to={plan.href}
                      variant={isPopular ? 'secondary' : 'primary'}
                      magnetic
                      className={`w-full justify-center py-4 text-base font-bold shadow-lg flex items-center gap-2 ${
                        isPopular
                          ? 'bg-white text-ink hover:bg-slate-100 border-0'
                          : ''
                      }`}
                    >
                      <span>{plan.cta}</span>
                      <ArrowRight size={18} />
                    </Button>
                    <div className="mt-3 text-center">
                      <span className={`text-[11px] font-mono uppercase ${isPopular ? 'text-slate-300' : 'text-ink-muted'}`}>
                        <ShieldCheck size={13} className="inline mr-1" />
                        Zero Commission // 30-Day Money Back SLA
                      </span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </Section>

      {/* Feature Comparison Highlights Band */}
      <Section className="py-16 bg-surface border-y border-border">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge variant="accent" className="font-mono text-xs">SLA_GUARANTEE // ZERO_BUREAUCRACY</Badge>
          <h2 className="font-display text-3xl font-bold text-ink">Why businesses migrate to iEYAL</h2>
          <div className="grid gap-6 sm:grid-cols-3 pt-6 text-left">
            <div className="p-6 rounded-2xl bg-surface-50 border border-border">
              <Zap size={24} className="text-accent mb-3" />
              <h4 className="font-display font-bold text-ink">No Aggregator Cuts</h4>
              <p className="mt-2 text-sm text-ink-secondary">Unlike generic platforms taking 2-5% per order, you keep 100% of your revenue.</p>
            </div>
            <div className="p-6 rounded-2xl bg-surface-50 border border-border">
              <ShieldCheck size={24} className="text-accent mb-3" />
              <h4 className="font-display font-bold text-ink">Direct Meta Piping</h4>
              <p className="mt-2 text-sm text-ink-secondary">We connect your business directly to Meta API servers with zero intermediary latency.</p>
            </div>
            <div className="p-6 rounded-2xl bg-surface-50 border border-border">
              <HelpCircle size={24} className="text-accent mb-3" />
              <h4 className="font-display font-bold text-ink">Dedicated Engineers</h4>
              <p className="mt-2 text-sm text-ink-secondary">Direct access to founder-led DevOps teams on WhatsApp—no chatbot support queues.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Act III: Validate — FAQ & Canonical CTA */}
      <FAQ />
      <FinalCTASection />
    </>
  )
}
