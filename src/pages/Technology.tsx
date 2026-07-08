import { PageHeader } from '@/components/ui'
import { TechShowcaseSection, EcosystemShowcaseSection, TechExpertise, Statistics, FinalCTASection } from '@/components/sections'

export default function Technology() {
  return (
    <>
      <PageHeader
        eyebrow="Engineering & Infrastructure"
        title="Fault-tolerant, event-driven architecture built for 99.99% uptime"
        description="We build on rock-solid engineering foundations. Explore our Meta Tier-1 direct API pipelines, distributed messaging queues, and sub-50ms query processing engines."
      />

      {/* Act I: Establish — Engineering Blueprint with Sticky Manifesto & Meta Verification */}
      <TechShowcaseSection />

      {/* Act II: Demonstrate — Connected Ecosystem Command Center & Core Tech Stack */}
      <EcosystemShowcaseSection />
      <TechExpertise />

      {/* Act III: Validate — Telemetry Statistics & Canonical Conversion Monument */}
      <Statistics />
      <FinalCTASection />
    </>
  )
}
