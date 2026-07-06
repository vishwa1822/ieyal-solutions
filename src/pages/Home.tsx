import {
  Hero,
  TrustIndicators,
  WhyIeyalExists,
  EcosystemShowcaseSection,
  ProductsSection,
  EcosystemFlowSection,
  IndustriesSection,
  TechShowcaseSection,
  CredibilityShowcase,
  LeadershipSection,
  CompactResourcesSection,
  FinalCTASection,
} from '@/components/sections'

// HOMEPAGE — 12-Section Premium Enterprise Experience
// Architecture: Hero → Trust → Origin → Ecosystem → Products → Flow → Industries → Tech → Credibility → Leadership → Resources → CTA
// Visual Rhythm: Warm → Warm → Light → DARK → Light → Light → Light → DARK → Light → Light → Light → GRADIENT
export default function Home() {
  return (
    <>
      {/* ━━━ ACT I: ESTABLISH ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}

      {/* 1. Hero — The Promise (LOCKED) */}
      <Hero />

      {/* 2. Trust Indicators — Social Proof Strip (LOCKED) */}
      <TrustIndicators />

      {/* 3. Why iEYAL Exists — Editorial Split + Architectural Glass Canvas */}
      {/*    Layout: 7/5 asymmetric | BG: Light warm with grid mesh */}
      <WhyIeyalExists />

      {/* 4. Connected Ecosystem — Dark Immersive Product Hub */}
      {/*    Layout: 5/7 sticky monitor + interactive node grid | BG: Dark navy #141B34 */}
      <EcosystemShowcaseSection />

      {/* ━━━ ACT II: DEMONSTRATE ━━━━━━━━━━━━━━━━━━━━━━━━━ */}

      {/* 5. Product Suite — Asymmetric Bento Grid + Bespoke Mockups */}
      {/*    Layout: 8/4 + 6/6 bento | BG: Light warm */}
      <ProductsSection />

      {/* 6. Ecosystem Flow — 5-Step Pipeline Visualization */}
      {/*    Layout: Full-width horizontal pipeline + dark inspection panel | BG: Light warm */}
      <EcosystemFlowSection />

      {/* 7. Industry Solutions — Tab-Based Interactive Stories */}
      {/*    Layout: Centered tabs → 6/6 content + mockup panel | BG: Light warm */}
      <IndustriesSection />

      {/* 8. Technology — Dark Engineering Blueprint */}
      {/*    Layout: 5/7 sticky manifesto + tech pillar grid | BG: Dark navy #141B34 */}
      <TechShowcaseSection />

      {/* ━━━ ACT III: VALIDATE ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}

      {/* 9. Credibility — TANSEED Monument + Stats + Testimonials */}
      {/*    Layout: 7/5 hero + tiles, then 3-col masonry | BG: Light warm */}
      <CredibilityShowcase />

      {/* 10. Leadership — CEO Spotlight + Founder Grid */}
      {/*     Layout: 5/7 dark anchor + 2×2 grid | BG: Light warm */}
      <LeadershipSection />

      {/* 11. Resources — Magazine Editorial */}
      {/*     Layout: 8/4 hero article + sidebar stack | BG: Light warm */}
      <CompactResourcesSection />

      {/* 12. Final CTA — Brand Gradient Monument */}
      {/*     Layout: Full-width centered | BG: Brand gradient #8C1D40 → #7562E0 → #141B34 */}
      <FinalCTASection />

      {/* Footer — Rendered automatically by MainLayout */}
    </>
  )
}
