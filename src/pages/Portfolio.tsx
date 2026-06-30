import { ArrowRight, TrendingUp } from 'lucide-react'
import { Section, PageHeader, Badge, Button, Counter } from '@/components/ui'
import TechDashboard from '@/components/visuals/TechDashboard'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { portfolioItems } from '@/data/portfolio'

const industries = ['E-commerce', 'FinTech', 'Healthcare', 'Telecom', 'Logistics', 'SaaS']

export default function Portfolio() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Case studies that demonstrate what's possible"
        description="Real challenges. Engineered solutions. Measurable impact."
      />

      {/* Impact stats */}
      <Section className="section-padding-sm border-y border-border bg-surface-100">
        <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[
            { value: 10, suffix: 'M+', label: 'Users Reached' },
            { value: 99, suffix: '.99%', label: 'Average Uptime' },
            { value: 40, suffix: '%', label: 'Avg. Efficiency Gain' },
            { value: 50, suffix: '+', label: 'Enterprise Clients' },
          ].map((stat, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <Counter value={stat.value} suffix={stat.suffix} className="text-accent" />
              <p className="mt-2 text-sm text-ink-muted">{stat.label}</p>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Industries */}
      <Section className="section-padding-sm">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-faint">Industries:</span>
          {industries.map((ind) => (
            <span key={ind} className="rounded-full border border-border px-4 py-1.5 text-sm text-ink-secondary">{ind}</span>
          ))}
        </div>
      </Section>

      {/* Case studies */}
      <div>
        {portfolioItems.map((item, index) => {
          const isEven = index % 2 === 0
          return (
            <Section key={item.id} className={index % 2 !== 0 ? 'bg-surface-50' : ''}>
              <div className="grid items-center gap-12 lg:grid-cols-2">
                <AnimatedSection className={!isEven ? 'lg:order-last' : ''}>
                  <Badge>{item.category}</Badge>
                  <h2 className="mt-4 font-display text-3xl font-bold text-ink">{item.title}</h2>
                  <p className="mt-1 text-sm font-medium text-accent">{item.client}</p>
                  <p className="mt-4 text-lg leading-relaxed text-ink-secondary">{item.description}</p>

                  <div className="mt-8 space-y-5">
                    {item.challenge && (
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">Challenge</h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.challenge}</p>
                      </div>
                    )}
                    {item.solution && (
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">Solution</h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.solution}</p>
                      </div>
                    )}
                  </div>

                  {item.results && (
                    <div className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-6">
                      <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                        <TrendingUp size={14} />
                        Key Results
                      </h4>
                      <ul className="mt-4 space-y-3">
                        {item.results.map((res, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm font-medium text-ink">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20 text-xs text-accent">↑</span>
                            {res}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.technologies && (
                    <div className="mt-8 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span key={tech} className="rounded-md border border-border bg-surface-100 px-2.5 py-1 text-xs text-ink-muted">{tech}</span>
                      ))}
                    </div>
                  )}
                </AnimatedSection>

                <AnimatedSection delay={0.15} className={!isEven ? 'lg:order-first' : ''}>
                  <TechDashboard variant={index % 2 === 0 ? 'analytics' : 'commerce'} className="shadow-elevated" />
                </AnimatedSection>
              </div>
            </Section>
          )
        })}
      </div>

      {/* CTA */}
      <Section className="section-padding-sm">
        <AnimatedSection>
          <div className="rounded-2xl border border-border bg-surface-100 p-10 text-center md:p-16">
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">Have a similar challenge?</h2>
            <p className="mt-3 text-ink-muted">Let's discuss how we can engineer the same level of impact for your organization.</p>
            <Button to="/contact" className="mt-8" magnetic>
              Start a Conversation
              <ArrowRight size={16} />
            </Button>
          </div>
        </AnimatedSection>
      </Section>
    </>
  )
}
