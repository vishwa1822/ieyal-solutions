import { ArrowRight, MapPin, Heart, BookOpen, Clock, GraduationCap, Users, Rocket } from 'lucide-react'
import { Section, SectionTitle, PageHeader, Badge, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { jobOpenings } from '@/data/careers'

const culture = [
  { icon: MapPin, title: 'Remote First', description: 'Work from anywhere. We value output over hours logged in a specific timezone.' },
  { icon: BookOpen, title: 'Continuous Learning', description: 'Annual stipends for courses, conferences, and books to keep you growing.' },
  { icon: Heart, title: 'Comprehensive Health', description: 'Top-tier medical, dental, and vision coverage for you and your dependents.' },
  { icon: Clock, title: 'Flexible Time Off', description: 'Take the time you need to recharge with our generous PTO policy.' },
]

const benefits = [
  { icon: GraduationCap, title: 'Learning Budget', desc: '$3,000/year for professional development' },
  { icon: Users, title: 'Team Retreats', desc: 'Annual in-person gatherings across global hubs' },
  { icon: Rocket, title: 'Equity Options', desc: 'Share in the success you help build' },
  { icon: Heart, title: 'Wellness Program', desc: 'Mental health support and fitness stipends' },
]

const hiringSteps = [
  { step: '01', title: 'Application', desc: 'Submit your resume and tell us what excites you' },
  { step: '02', title: 'Initial Chat', desc: '30-minute conversation with our talent team' },
  { step: '03', title: 'Technical Interview', desc: 'Real-world problem solving, not whiteboard puzzles' },
  { step: '04', title: 'Team Meet', desc: 'Meet the people you\'ll work alongside daily' },
  { step: '05', title: 'Offer', desc: 'Competitive package tailored to your experience' },
]

export default function Careers() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Join a team that builds software the world relies on"
        description="We're looking for engineers, designers, and strategists who care deeply about craft."
      />

      {/* Culture */}
      <Section className="bg-surface-50">
        <SectionTitle eyebrow="Culture" title="Why you'll love working here" align="center" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {culture.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-surface-100 p-6 transition-all duration-300 hover:border-accent/20">
                <item.icon size={24} className="text-accent" />
                <h3 className="mt-4 font-display font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Growth & Learning */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionTitle
            eyebrow="Growth"
            title="Invest in your craft, we'll invest in you"
            description="Every team member gets dedicated time and budget for learning. We believe the best engineers never stop growing."
            className="mb-0"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((b, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="rounded-xl border border-border bg-surface-50 p-5">
                  <b.icon size={20} className="text-accent" />
                  <h4 className="mt-3 font-display font-semibold text-ink">{b.title}</h4>
                  <p className="mt-1 text-sm text-ink-muted">{b.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      {/* Hiring Process — horizontal timeline */}
      <Section className="bg-surface-50">
        <SectionTitle eyebrow="The Process" title="How we hire — transparent and respectful of your time" align="center" />
        <div className="relative mt-4">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent md:block" />
          <div className="grid gap-6 md:grid-cols-5">
            {hiringSteps.map((step, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="text-center md:text-left">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/20 bg-surface-100 font-display text-lg font-bold text-accent md:mx-0">
                    {step.step}
                  </div>
                  <h4 className="font-display font-semibold text-ink">{step.title}</h4>
                  <p className="mt-1 text-sm text-ink-muted">{step.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      {/* Open Positions */}
      <Section id="open-roles">
        <SectionTitle eyebrow="Open Roles" title="Current opportunities" />
        <div className="space-y-4">
          {jobOpenings.map((job, i) => (
            <AnimatedSection key={job.id} delay={i * 0.08}>
              <div className="group rounded-2xl border border-border bg-surface-50 p-6 transition-all duration-300 hover:border-accent/20 hover:shadow-card sm:flex sm:items-center sm:justify-between">
                <div className="mb-6 sm:mb-0 lg:w-2/3">
                  <h3 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-accent">{job.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge>{job.department}</Badge>
                    <Badge variant="outline">{job.location}</Badge>
                    <Badge variant="outline">{job.type}</Badge>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">{job.description}</p>
                  {job.requirements && (
                    <ul className="mt-4 hidden space-y-1 md:block">
                      {job.requirements.map((req, j) => (
                        <li key={j} className="text-xs text-ink-faint">• {req}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <Button to="/contact" size="sm" magnetic className="shrink-0">
                  Apply Now
                  <ArrowRight size={14} />
                </Button>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Internship */}
      <Section className="section-padding-sm">
        <AnimatedSection>
          <div className="relative overflow-hidden rounded-3xl border border-accent/20 bg-surface-100">
            <div className="absolute inset-0 bg-radial-glow opacity-50" />
            <div className="relative grid items-center gap-8 p-10 md:p-16 lg:grid-cols-2">
              <div>
                <Badge variant="accent" className="mb-4">Internship Program</Badge>
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Ieyal Developer Internship</h2>
                <p className="mt-4 leading-relaxed text-ink-secondary">
                  Our 6-month intensive program bridges the gap between academic theory and enterprise engineering.
                  Work on real products under senior engineer mentorship.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Button to="/contact" magnetic>
                  Apply for Internship
                  <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </Section>
    </>
  )
}
