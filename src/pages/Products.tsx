import { PageHeader } from '@/components/ui'
import { ProductsPremiumShowcase } from '@/components/sections'

export default function Products() {
  return (
    <>
      <PageHeader
        eyebrow="The iEYAL Product Ecosystem"
        title="Bespoke automation engines built for high-concurrency enterprise scale"
        description="From WhatsApp conversational commerce to POS automation and SLA dispatch tracking — engineered to work seamlessly together or as powerful standalone modules."
      />

      <ProductsPremiumShowcase />
    </>
  )
}
