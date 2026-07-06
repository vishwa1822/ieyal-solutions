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
      case 'tech-meta': return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
      case 'tech-ai': return 'bg-[#FF9F0A]/10 text-[#FF9F0A] border-[#FF9F0A]/20'
      case 'tech-api': return 'bg-[#7562E0]/10 text-[#7562E0] border-[#7562E0]/20'
      case 'tech-messaging': return 'bg-[#8C1D40]/10 text-[#8C1D40] border-[#8C1D40]/20'
      case 'tech-purpose': return 'bg-[#FF007A]/10 text-[#FF007A] border-[#FF007A]/20'
      case 'tech-connected': return 'bg-teal-500/10 text-teal-600 border-teal-500/20'
      default: return 'bg-slate-100 text-slate-600 border-slate-200'
    }
  }

  const getTechBorderColor = (id: string) => {
    switch (id) {
      case 'tech-meta': return 'border-emerald-500/20'
      case 'tech-ai': return 'border-[#FF9F0A]/20'
      case 'tech-api': return 'border-[#7562E0]/20'
      case 'tech-messaging': return 'border-[#8C1D40]/20'
      case 'tech-purpose': return 'border-[#FF007A]/20'
      case 'tech-connected': return 'border-teal-500/20'
      default: return 'border-border-strong'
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8C1D40]/5 border border-[#8C1D40]/15 text-[#8C1D40] font-mono text-xs mb-4">
                <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5"><path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z"/></svg>
                <span className="tracking-wider uppercase font-semibold">TECHNICAL ARCHITECTURE</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-balance text-ink">
                Built for Scale. <br />
                <span className="text-[#8C1D40]">Engineered for </span>
                <span className="text-[#C48B5A]">Simplicity.</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-[#8C1D40] to-[#C48B5A] rounded-full mt-4" />

              <p className="mt-5 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
                We don&apos;t just wrap APIs. We build resilient, messaging-first infrastructure from the ground up, guaranteeing enterprise reliability without unofficial workaround risks.
              </p>
            </AnimatedSection>

            {/* Official Meta Verification Seal Card */}
            <AnimatedSection delay={0.15} className="p-6 rounded-3xl bg-gradient-to-br from-[#FFF2F5] via-[#FEFCFA] to-[#FFFBF2] border border-transparent shadow-elevated space-y-5 relative overflow-hidden before:absolute before:-inset-[1px] before:-z-10 before:rounded-3xl before:bg-gradient-to-br before:from-[#8C1D40] before:to-[#C48B5A]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#8C1D40]/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#8C1D40] text-white flex items-center justify-center shadow-lg font-bold">
                    <Shield size={24} />
                  </div>
                  <div>
                    <div className="font-display font-bold text-lg text-ink">Meta Business Partner</div>
                    <div className="text-xs font-mono text-[#8C1D40] font-bold">SANCTIONED_API_ACCESS</div>
                  </div>
                </div>
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_12px_rgba(52,211,153,0.6)]" />
              </div>

              <p className="text-xs text-ink-secondary leading-relaxed relative z-10">
                Direct integration with Meta&apos;s official Cloud API infrastructure. Zero risk of number bans, guaranteed message delivery SLAs, and end-to-end encryption.
              </p>

              <div className="pt-4 border-t border-border/40 grid grid-cols-2 gap-3 font-mono text-[11px] relative z-10">
                <div className="p-2.5 rounded-xl bg-white border border-slate-100 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#8C1D40]/5 flex items-center justify-center text-[#8C1D40] shrink-0">
                    <Lock size={13} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-ink text-[11px] leading-tight">256-BIT SSL</span>
                    <span className="text-[9px] text-slate-400 font-mono">ENCRYPTION</span>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-slate-100 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#8C1D40]/5 flex items-center justify-center text-[#8C1D40] shrink-0">
                    <Activity size={13} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-ink text-[11px] leading-tight">99.99% UPTIME</span>
                    <span className="text-[9px] text-slate-400 font-mono">GUARANTEED</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* System Telemetry Banner */}
            <AnimatedSection delay={0.2} className="p-4 rounded-2xl bg-surface-100 border border-border font-mono text-xs text-slate-500 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Terminal size={14} className="text-[#8C1D40]" />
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
              const borderClass = getTechBorderColor(pillar.id)

              return (
                <AnimatedSection
                  key={pillar.id}
                  delay={index * 0.1}
                  className={`group relative rounded-3xl bg-white/95 backdrop-blur-2xl border ${borderClass} p-8 shadow-card hover:shadow-elevated hover:bg-white transition-all duration-300 flex flex-col justify-between overflow-hidden`}
                >
                  {/* Subtle top indicator dot */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#8C1D40]/5 border border-[#8C1D40]/10 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-200">
                      <Icon size={22} className="text-[#8C1D40]" />
                    </div>
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase font-mono border ${badgeClass}`}>
                      {pillar.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-ink tracking-tight mb-3 group-hover:text-[#8C1D40] transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="text-sm text-ink-secondary leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Bottom technical specs indicator */}
                  <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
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
