import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { Section, Button, Badge } from '@/components/ui'
import TechDashboard from '@/components/visuals/TechDashboard'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { company } from '@/data/company'
import { fadeUp, staggerContainer, defaultTransition } from '@/lib/motion'

export default function Hero() {
  return (
    <Section className="relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-16" containerClassName="relative">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
      <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 bg-radial-glow" />

      <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} transition={defaultTransition}>
            <Badge variant="accent">{company.tagline}</Badge>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.1 }}
            className="mt-6 font-display text-display-md sm:text-display-lg text-balance"
          >
            We build{' '}
            <span className="text-gradient">enterprise software</span>{' '}
            that scales with ambition
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.2 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ink-secondary"
          >
            Ieyal Solutions engineers resilient platforms, cloud infrastructure, and product ecosystems
            trusted by organizations that refuse to compromise on quality.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button to="/contact" size="lg" magnetic>
              Start Your Project
              <ArrowRight size={18} />
            </Button>
            <Button to="/products" variant="outline" size="lg">
              <Play size={16} />
              Explore Products
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.4 }}
            className="mt-12 flex items-center gap-8 border-t border-border pt-8"
          >
            {[
              { value: '50+', label: 'Enterprise Clients' },
              { value: '99.99%', label: 'System Uptime' },
              { value: '6yr', label: 'Engineering Excellence' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-xl font-bold text-ink">{stat.value}</div>
                <div className="text-xs text-ink-muted">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <AnimatedSection delay={0.2} className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-accent/5 blur-2xl" />
          <TechDashboard variant="analytics" className="relative shadow-elevated" />
        </AnimatedSection>
      </div>
    </Section>
  )
}
