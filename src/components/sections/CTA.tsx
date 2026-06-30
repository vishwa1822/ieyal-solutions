import { ArrowRight } from 'lucide-react'
import { Section, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

export default function CTA() {
  return (
    <Section className="section-padding-sm">
      <AnimatedSection>
        <div className="relative overflow-hidden rounded-3xl border border-accent/20 bg-surface-100">
          <div className="absolute inset-0 bg-radial-glow" />
          <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-15" />

          <div className="relative flex flex-col items-center gap-8 px-8 py-16 text-center md:px-16 md:py-20 lg:flex-row lg:text-left">
            <div className="flex-1">
              <h2 className="font-display text-display-sm text-balance">
                Let's build something{' '}
                <span className="text-gradient">world-class</span>{' '}
                together
              </h2>
              <p className="mt-4 max-w-lg text-lg text-ink-secondary">
                Whether you're scaling an existing platform or starting from zero, our team is ready to engineer your next chapter.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button to="/contact" size="lg" magnetic>
                Start a Conversation
                <ArrowRight size={18} />
              </Button>
              <Button to="/portfolio" variant="outline" size="lg">
                View Our Work
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </Section>
  )
}
