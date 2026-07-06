import { Shield, Zap, Cpu, MessageSquare, Layers, Share2, Terminal, Activity, Lock } from 'lucide-react'
import { Section, Container } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { techPillars } from '@/data/technology'

export default function TechShowcaseSection() {
  const getTechIcon = (id: string) => {
    switch (id) {
      case 'tech-meta': return Shield
      case 'tech-ai': return Zap
      case 'tech-api': return Cpu
      case 'tech-messaging': return MessageSquare
      case 'tech-purpose': return Layers
      case 'tech-connected': return Share2
      default: return Cpu
    }
  }

  const getTechBadgeColor = (id: string) => {
    switch (id) {
      case 'tech-meta': return 'bg-emerald-500/15 text-emerald-700 border-emerald-500/30'
      case 'tech-ai': return 'bg-amber-500/15 text-amber-700 border-amber-500/30'
      case 'tech-api': return 'bg-blue-500/15 text-blue-700 border-blue-500/30'
      case 'tech-messaging': return 'bg-rose-500/15 text-rose-700 border-rose-500/30'
      case 'tech-purpose': return 'bg-purple-500/15 text-purple-700 border-purple-500/30'
      case 'tech-connected': return 'bg-teal-500/15 text-teal-700 border-teal-500/30'
      default: return 'bg-slate-100 text-slate-600 border-slate-200'
    }
  }

  return (
    <Section ambient={true} className="py-28 md:py-36 select-none border-b border-border" id="technology">

      <Container className="relative z-10">
        
        {/* ASYMMETRIC ENGINEERING BLUEPRINT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Sticky Technical Manifesto & Meta Verification (5 Columns) */}
          <div className="lg:col-span-5 space-y-8 sticky top-28 pr-0 lg:pr-4">
            
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs md:text-sm mb-4 backdrop-blur-md">
                <Cpu size={14} className="text-accent" />
                <span>Technical Architecture</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-balance text-ink">
                Built for Scale. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#7562E0] to-[#C48B5A]">
                  Engineered for Simplicity.
                </span>
              </h2>

              <p className="mt-5 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
                We don&apos;t just wrap APIs. We build resilient, messaging-first infrastructure from the ground up, guaranteeing enterprise reliability without unofficial workaround risks.
              </p>
            </AnimatedSection>

            {/* Official Meta Verification Seal Card */}
            <AnimatedSection delay={0.15} className="p-6 rounded-3xl bg-white/95 border border-emerald-500/30 shadow-elevated space-y-5 relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-lg font-bold">
                    <Shield size={24} />
                  </div>
                  <div>
                    <div className="font-display font-bold text-lg text-ink">Meta Business Partner</div>
                    <div className="text-xs font-mono text-emerald-600">SANCTIONED_API_ACCESS</div>
                  </div>
                </div>
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_12px_rgba(52,211,153,0.6)]" />
              </div>

              <p className="text-xs text-ink-secondary leading-relaxed">
                Direct integration with Meta&apos;s official Cloud API infrastructure. Zero risk of number bans, guaranteed message delivery SLAs, and end-to-end encryption.
              </p>

              <div className="pt-4 border-t border-border grid grid-cols-2 gap-3 font-mono text-[11px]">
                <div className="p-2.5 rounded-xl bg-slate-100 border border-border flex items-center gap-2">
                  <Lock size={13} className="text-emerald-600 shrink-0" />
                  <span>256-BIT SSL</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-100 border border-border flex items-center gap-2">
                  <Activity size={13} className="text-purple-600 shrink-0" />
                  <span>99.99% UPTIME</span>
                </div>
              </div>
            </AnimatedSection>

            {/* System Telemetry Banner */}
            <AnimatedSection delay={0.2} className="p-4 rounded-2xl bg-surface-100 border border-border font-mono text-xs text-slate-500 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Terminal size={14} className="text-accent" />
                <span>INFRASTRUCTURE_CORE_V2</span>
              </span>
              <span className="text-emerald-600 font-bold">● ALL SYSTEMS NOMINAL</span>
            </AnimatedSection>

          </div>

          {/* RIGHT COLUMN: Vertical Stack of High-Precision Engineering Cards (7 Columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
            
            {techPillars.map((pillar, index) => {
              const Icon = getTechIcon(pillar.id)
              const badgeClass = getTechBadgeColor(pillar.id)

              return (
                <AnimatedSection
                  key={pillar.id}
                  delay={index * 0.1}
                  className="group relative rounded-3xl bg-white/95 backdrop-blur-2xl border border-border-strong p-8 shadow-card hover:shadow-elevated hover:border-accent/30 hover:bg-white transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  {/* Subtle top indicator dot */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-200">
                      <Icon size={22} className="text-accent" />
                    </div>
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase font-mono border ${badgeClass}`}>
                      {pillar.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-ink tracking-tight mb-3 group-hover:text-accent transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="text-sm text-ink-secondary leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Bottom technical specs indicator */}
                  <div className="mt-8 pt-4 border-t border-border flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>SPEC_VERIFIED</span>
                    </span>
                    <span className="text-ink font-semibold">ZERO_LATENCY</span>
                  </div>
                </AnimatedSection>
              )
            })}

          </div>

        </div>

      </Container>
    </Section>
  )
}
