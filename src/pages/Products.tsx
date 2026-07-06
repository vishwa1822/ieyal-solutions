import { Shield, Zap, Layers } from 'lucide-react'
import { PageHeader, Section, Container } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { ProductsSection, EcosystemFlowSection, ProductsSuiteAndTech, FAQ, FinalCTASection } from '@/components/sections'

export default function Products() {
  return (
    <>
      <PageHeader
        eyebrow="The iEYAL Product Ecosystem"
        title="Bespoke automation engines built for high-concurrency enterprise scale"
        description="Explore our integrated suite of SaaS products. From WhatsApp conversational commerce to POS automation and SLA dispatch tracking—engineered to work seamlessly together or as powerful standalone modules."
      />

      {/* Act I: Establish — Ecosystem Context & Value Proposition */}
      <Section ambient={true} className="py-16 md:py-20 border-b border-border">
        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <AnimatedSection>
              <p className="text-lg md:text-xl text-ink-secondary leading-relaxed font-normal text-balance">
                iEYAL Solutions is a founder-led precision engineering firm based in Thiruvarur, Tamil Nadu, building fault-tolerant, event-driven automation infrastructure. Our product ecosystem is designed to eliminate data silos and duct-taped integrations — every product shares the same core messaging engine, built on Meta-sanctioned WhatsApp Business API.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="flex flex-wrap items-center justify-center gap-6 pt-4 font-mono text-xs text-slate-500 uppercase tracking-wider">
                <span className="flex items-center gap-2">
                  <Shield size={14} className="text-emerald-600" />
                  <span>Meta Business Partner</span>
                </span>
                <span className="flex items-center gap-2">
                  <Zap size={14} className="text-amber-600" />
                  <span>99.99% Uptime SLA</span>
                </span>
                <span className="flex items-center gap-2">
                  <Layers size={14} className="text-accent" />
                  <span>4 Integrated Products</span>
                </span>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </Section>

      {/* Act II: Demonstrate — Interactive Bento Grid with Live Simulators */}
      <ProductsSection />

      {/* Connected Pipeline & Deep Integration Architecture */}
      <EcosystemFlowSection />
      <ProductsSuiteAndTech />

      {/* Act III: Validate — FAQ & Canonical Conversion Monument */}
      <FAQ />
      <FinalCTASection />
    </>
  )
}
