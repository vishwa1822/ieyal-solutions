import { ArrowRight } from 'lucide-react'
import { Section, SectionTitle, Button, Badge } from '@/components/ui'
import EcosystemHub from '@/components/visuals/EcosystemHub'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { products } from '@/data/products'

export default function ProductsPreview() {
  return (
    <Section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow opacity-40" />

      <div className="relative grid items-center gap-16 lg:grid-cols-2">
        <AnimatedSection>
          <SectionTitle
            eyebrow="Product Ecosystem"
            title="Four platforms. One unified vision."
            description="The Own suite connects communication, commerce, productivity, and loyalty into a seamless ecosystem that grows with your business."
          />

          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between rounded-xl border border-border bg-surface-100/80 px-5 py-4 transition-colors hover:border-accent/20"
              >
                <div className="flex items-center gap-4">
                  <div className="h-2 w-2 rounded-full bg-accent" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display font-semibold text-ink">{product.title}</span>
                      {product.isComingSoon && (
                        <Badge variant="outline" className="text-[10px]">Coming Soon</Badge>
                      )}
                    </div>
                    <p className="text-xs text-ink-muted">{product.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Button to="/products" className="mt-8" magnetic>
            Explore the Ecosystem
            <ArrowRight size={16} />
          </Button>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <EcosystemHub />
        </AnimatedSection>
      </div>
    </Section>
  )
}
