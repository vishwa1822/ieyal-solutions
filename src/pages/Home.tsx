import {
  Hero,
  TrustIndicators,
  AboutPreview,
  ProductsPreview,
  ServicesPreview,
  TechExpertise,
  Achievements,
  CTA,
} from '@/components/sections'

export default function Home() {
  return (
    <>
      <Hero />
      <TrustIndicators />
      <AboutPreview />
      <ServicesPreview />
      <ProductsPreview />
      <TechExpertise />
      <Achievements />
      <CTA />
    </>
  )
}
