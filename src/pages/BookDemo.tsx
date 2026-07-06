import { Mail, Phone, MapPin, Clock, ArrowRight, ShieldCheck, CheckCircle2, Sparkles, MessageSquare } from 'lucide-react'
import { PageHeader, Section, SectionTitle, Input, Textarea, Button, Accordion, Badge } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { FinalCTASection } from '@/components/sections'
import { company } from '@/data/company'

const bookDemoFaqs = [
  {
    id: 'demo-faq-1',
    title: 'How quickly will your engineering team respond?',
    content: 'Our founders and solutions architects respond to all consultation requests within 24 business hours to schedule an initial technical discovery call.',
  },
  {
    id: 'demo-faq-2',
    title: 'Do you sign Non-Disclosure Agreements (NDAs)?',
    content: 'Yes. As an enterprise engineering firm, we treat intellectual property and operational data with absolute confidentiality and sign NDAs prior to deep-dive architectural discussions.',
  },
  {
    id: 'demo-faq-3',
    title: 'What should we prepare for the architectural discovery call?',
    content: 'A high-level overview of your current transaction volume, messaging bottlenecks, POS/ERP software stack, and desired automation SLAs helps us prepare custom architectural diagrams for our first meeting.',
  },
  {
    id: 'demo-faq-4',
    title: 'Is there any commitment required for the demo?',
    content: 'Zero commitment. The consultation is a technical evaluation where we analyze your workflows and demonstrate live simulations of how iEYAL infrastructure can automate your operations.',
  },
]

const contactMethods = [
  { icon: Mail, label: 'Technical Architecture Inquiries', value: company.email, href: `mailto:${company.email}` },
  { icon: Mail, label: 'Enterprise Partnerships', value: company.salesEmail, href: `mailto:${company.salesEmail}` },
  { icon: Phone, label: 'Direct Engineering Line', value: company.phone, href: `tel:${company.phone}` },
  { icon: MapPin, label: 'Technical Headquarters', value: `${company.address} // THIRUVARUR_TN` },
  { icon: Clock, label: 'SLA Support Hours', value: '24/7 Monitoring // Office: Mon–Fri 9:00 AM – 7:00 PM IST' },
]

export default function BookDemo() {
  return (
    <>
      <PageHeader
        eyebrow="Architectural Consultation"
        title="Schedule a live technical evaluation with our founders"
        description="Skip the generic sales reps. Speak directly with the engineers who designed our fault-tolerant automation suites and discover how we can streamline your enterprise operations."
      />

      {/* Act I: Establish — Asymmetric 7/5 Consultation Booking Form & Contact Cards */}
      <Section className="py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          
          {/* Left Column (7-col): Interactive Consultation Form */}
          <AnimatedSection className="lg:col-span-7">
            <div className="rounded-[2.5rem] border border-border-strong bg-surface-100 p-8 sm:p-12 shadow-elevated relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-radial-glow opacity-30 blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between mb-8">
                <Badge variant="accent" className="font-mono text-xs px-3 py-1">
                  DIRECT_PIPE // ZERO_BUREAUCRACY
                </Badge>
                <span className="font-mono text-xs text-ink-muted uppercase tracking-wider">
                  SLA: 24HR RESPONSE
                </span>
              </div>

              <SectionTitle
                eyebrow="Initiate Discovery"
                title="Tell us about your infrastructure goals"
                description="Provide your operational context below so our solutions architects can prepare relevant telemetry and live interface mockups for your session."
                className="mb-8"
              />

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Input id="firstName" label="First Name" placeholder="Arun" required />
                  <Input id="lastName" label="Last Name" placeholder="Kumar" required />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Input id="email" type="email" label="Work Email Address" placeholder="arun@company.com" required />
                  <Input id="phone" type="tel" label="Phone / WhatsApp Number" placeholder="+91 98765 43210" required />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Input id="companyName" label="Company / Brand Name" placeholder="Enterprise Commerce Ltd." required />
                  <Input id="role" label="Your Role / Title" placeholder="Founder / CTO / VP Operations" />
                </div>
                
                <Textarea
                  id="projectDetails"
                  label="Operational Bottlenecks & Desired Outcomes"
                  placeholder="Tell us about your current messaging volume, POS integrations, or SLA bottlenecks..."
                  rows={4}
                  required
                />

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border">
                  <Button
                    type="submit"
                    variant="primary"
                    magnetic
                    className="w-full sm:w-auto px-8 py-4 text-base font-bold shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>Request Consultation Session</span>
                    <ArrowRight size={18} />
                  </Button>
                  <span className="text-xs font-mono text-ink-muted flex items-center gap-1.5">
                    <ShieldCheck size={15} className="text-emerald-600" />
                    100% Confidential // NDA Protected
                  </span>
                </div>
              </form>
            </div>
          </AnimatedSection>

          {/* Right Column (5-col): Direct Contact Channels & Founder Trust */}
          <AnimatedSection delay={0.15} className="lg:col-span-5 space-y-8">
            {/* What to Expect Card */}
            <div className="rounded-[2.5rem] bg-gradient-to-br from-[#8C1D40] via-[#7562E0] to-[#141B34] text-white p-8 sm:p-10 shadow-2xl border border-white/20 relative overflow-hidden">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-amber-300 font-mono text-xs mb-6 backdrop-blur-md">
                <Sparkles size={14} className="animate-pulse" />
                <span>EVALUATION PROTOCOL</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                What happens on the call?
              </h3>
              <ul className="mt-6 space-y-4 text-sm sm:text-base text-slate-200">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-amber-300 shrink-0 mt-0.5" />
                  <span><strong>Architecture Review:</strong> We analyze your current software stack and customer communication bottlenecks.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-amber-300 shrink-0 mt-0.5" />
                  <span><strong>Live Simulation:</strong> See working WhatsApp chatbot and POS automation mockups tailored to your industry.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-amber-300 shrink-0 mt-0.5" />
                  <span><strong>Transparent Roadmap:</strong> Get a predictable implementation timeline and flat architectural fee proposal with zero commissions.</span>
                </li>
              </ul>
            </div>

            {/* Direct Contact Channels */}
            <div className="rounded-[2rem] border border-border bg-surface-50 p-8 sm:p-10 space-y-6">
              <h3 className="font-display text-xl font-bold text-ink flex items-center gap-2">
                <MessageSquare size={20} className="text-accent" />
                <span>Direct Technical Channels</span>
              </h3>
              <div className="space-y-4 pt-2">
                {contactMethods.map((method, i) => {
                  const Icon = method.icon
                  return (
                    <div key={i} className="flex items-start gap-4 p-3 rounded-xl hover:bg-surface-100 transition-colors">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <Icon size={18} />
                      </div>
                      <div>
                        <div className="text-xs font-mono uppercase tracking-wider text-ink-muted">{method.label}</div>
                        {method.href ? (
                          <a href={method.href} className="text-sm font-semibold text-ink hover:text-accent transition-colors block mt-0.5 font-mono">
                            {method.value}
                          </a>
                        ) : (
                          <div className="text-sm font-semibold text-ink mt-0.5 font-mono">{method.value}</div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Section>

      {/* Act II: Demonstrate — What to Expect Timeline / Discovery FAQ */}
      <Section className="py-16 md:py-24 bg-surface-50 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="accent" className="font-mono text-xs mb-4">SLA_PROTOCOL // DISCOVERY_FAQ</Badge>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Frequently asked questions about our process
            </h2>
            <p className="mt-3 text-lg text-ink-secondary">
              Everything you need to know before initiating a technical discovery session with our engineering team.
            </p>
          </div>
          <div className="rounded-[2rem] border border-border bg-surface-100 p-6 sm:p-8 shadow-card">
            <Accordion items={bookDemoFaqs} />
          </div>
        </div>
      </Section>

      {/* Act III: Validate — Canonical Conversion Monument */}
      <FinalCTASection />
    </>
  )
}
