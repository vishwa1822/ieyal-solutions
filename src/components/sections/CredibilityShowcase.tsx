import { Award, TrendingUp, Users, Globe, ShieldCheck, Sparkles, Trophy, Star, Quote, CheckCircle2, Package } from 'lucide-react'
import { Section, Container, Counter } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { stats } from '@/data/stats'
import { testimonials } from '@/data/testimonials'

export default function CredibilityShowcase() {
  const getStatIconById = (id: string) => {
    switch (id) {
      case 'stat-grant': return Trophy
      case 'stat-dpiit': return Award
      case 'stat-team': return Users
      case 'stat-customers': return TrendingUp
      case 'stat-products': return Package
      default: return Globe
    }
  }

  const getIconContainerColor = (id: string) => {
    switch (id) {
      case 'stat-grant': return 'bg-[#FFF0F3] text-[#FF007A]'
      case 'stat-dpiit': return 'bg-[#FFF0F3] text-[#FF007A]'
      case 'stat-team': return 'bg-[#FFF3EB] text-[#FF5E36]'
      case 'stat-customers': return 'bg-[#FFF0F3] text-[#FF007A]'
      case 'stat-products': return 'bg-[#FFF3EB] text-[#FF5E36]'
      default: return 'bg-[#FFF0F3] text-[#FF007A]'
    }
  }

  const getOutcomeColor = (index: number) => {
    switch (index % 3) {
      case 0: return 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30'
      case 1: return 'bg-blue-500/10 text-blue-700 border-blue-500/30'
      case 2: return 'bg-purple-500/10 text-purple-700 border-purple-500/30'
      default: return 'bg-accent/10 text-accent border-accent/30'
    }
  }

  return (
    <Section className="py-28 md:py-36 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none" id="credibility">
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(140,29,64,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(117,98,228,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        
        {/* MASTER SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs md:text-sm mb-4">
              <Sparkles size={14} className="text-accent" />
              <span>Institutional Validation & Verified Outcomes</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
              Backed by Tamil Nadu. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#C48B5A]">
                Proven in the Field.
              </span>
            </h2>

            <p className="mt-4 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
              From winning State innovation grants to automating 30L+ customer interactions without missing an SLA — here is our documented proof of performance.
            </p>
          </AnimatedSection>
        </div>

        {/* TIER 1: GOVERNMENT & STATS MONUMENT (Merged Market Validation) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-20">
          
          {/* TANSEED 5.0 HERO GRANT WINNER CARD (7 Columns Wide) */}
          <AnimatedSection className="lg:col-span-7 group relative rounded-[2.5rem] bg-[linear-gradient(135deg,#FFF0F5_0%,#FFE6CC_100%)] p-8 sm:p-10 lg:p-12 shadow-sm border border-orange-100/50 overflow-hidden flex flex-col justify-between">
            
            {/* Confetti & Stars */}
            <div className="absolute top-1/4 right-[45%] w-2.5 h-2.5 bg-amber-400 rotate-45" />
            <div className="absolute top-[18%] right-[18%] w-3 h-3 bg-amber-400 rounded-sm rotate-12" />
            <div className="absolute top-1/3 left-[48%] w-2 h-4 bg-orange-400 rotate-[30deg]" />
            <div className="absolute top-1/2 left-[42%] w-2 h-2 bg-amber-400 rotate-45" />
            <div className="absolute bottom-[35%] right-[42%] w-3 h-1.5 bg-rose-400 -rotate-12" />
            <div className="absolute bottom-1/4 right-[28%] w-2 h-2 bg-amber-400 rotate-45" />

            {/* The 3D Podium & Trophy SVG Graphic */}
            <div className="absolute right-0 bottom-0 pointer-events-none select-none z-0 translate-x-12 sm:translate-x-6 lg:-translate-x-2 translate-y-10 w-[320px] h-[340px]">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <defs>
                  {/* Trophy Gradients */}
                  <linearGradient id="trophy-grad-svg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFA600" />
                    <stop offset="50%" stopColor="#FF5E36" />
                    <stop offset="100%" stopColor="#FF007A" />
                  </linearGradient>
                  {/* Platform Gradients */}
                  <linearGradient id="top-face" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#FFF2F5" />
                  </linearGradient>
                  <linearGradient id="left-face" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFE0E6" />
                    <stop offset="100%" stopColor="#FFB3C1" />
                  </linearGradient>
                  <linearGradient id="right-face" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFE8D6" />
                    <stop offset="100%" stopColor="#FFC499" />
                  </linearGradient>
                  <radialGradient id="platform-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FF5E36" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#FF5E36" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Glow behind podium */}
                <ellipse cx="200" cy="240" rx="140" ry="60" fill="url(#platform-glow)" />

                {/* BOTTOM STEP (Step 3) */}
                {/* Left Face */}
                <path d="M 80 250 L 200 285 L 200 315 L 80 280 Z" fill="url(#left-face)" />
                {/* Right Face */}
                <path d="M 200 285 L 320 250 L 320 280 L 200 315 Z" fill="url(#right-face)" />
                {/* Top Face */}
                <path d="M 80 250 L 200 215 L 320 250 L 200 285 Z" fill="url(#top-face)" />

                {/* MIDDLE STEP (Step 2) */}
                {/* Left Face */}
                <path d="M 110 205 L 200 230 L 200 255 L 110 230 Z" fill="url(#left-face)" />
                {/* Right Face */}
                <path d="M 200 230 L 290 205 L 290 230 L 200 255 Z" fill="url(#right-face)" />
                {/* Top Face */}
                <path d="M 110 205 L 200 175 L 290 205 L 200 230 Z" fill="url(#top-face)" />

                {/* TOP STEP (Step 1) */}
                {/* Left Face */}
                <path d="M 140 160 L 200 178 L 200 200 L 140 182 Z" fill="url(#left-face)" />
                {/* Right Face */}
                <path d="M 200 178 L 260 160 L 260 182 L 200 200 Z" fill="url(#right-face)" />
                {/* Top Face */}
                <path d="M 140 160 L 200 135 L 260 160 L 200 178 Z" fill="url(#top-face)" />

                {/* Trophy shape overlay drawn to match the actual trophy in the screenshot */}
                {/* Base connection */}
                <path d="M 185 140 L 215 140 L 210 132 L 190 132 Z" fill="url(#trophy-grad-svg)" />
                {/* Stem */}
                <path d="M 194 132 L 206 132 L 206 105 L 194 105 Z" fill="url(#trophy-grad-svg)" />
                {/* Cup Bowl */}
                <path d="M 170 65 C 170 95, 180 110, 200 110 C 220 110, 230 95, 230 65 L 170 65 Z" fill="url(#trophy-grad-svg)" />
                {/* Cup Rim */}
                <ellipse cx="200" cy="65" rx="30" ry="6" fill="#FFA600" />
                {/* Left Handle */}
                <path d="M 170 70 C 150 70, 150 95, 172 90 M 170 73 C 155 73, 155 90, 171 86" stroke="url(#trophy-grad-svg)" strokeWidth="3" fill="none" strokeLinecap="round" />
                {/* Right Handle */}
                <path d="M 230 70 C 250 70, 250 95, 228 90 M 230 73 C 245 73, 245 90, 229 86" stroke="url(#trophy-grad-svg)" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </div>

            <div className="space-y-6 relative z-10 flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/70 text-slate-800 font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm shadow-sm border border-white/60 w-max">
                <Award size={14} className="text-orange-500" />
                <span>OFFICIAL GOVT. INNOVATION RECOGNITION</span>
              </div>

              <h3 className="font-display text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[4rem] font-extrabold tracking-tight leading-[1.05]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5E36] to-[#FF9F0A] block">₹10,00,000</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007A] to-[#FF5E36] block">TANSEED 5.0</span>
                <span className="text-[#141B34] block">Grant Winner</span>
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-[1.6] font-medium max-w-[280px] sm:max-w-[320px] pb-2">
                Recognized and funded by StartupTN (Government of Tamil Nadu) and DPIIT for engineering breakthrough automation infrastructure from a Tier-3 ecosystem.
              </p>

              {/* Verified Institutional Seals */}
              <div className="flex flex-wrap items-center gap-3 text-[9px] sm:text-[10px] font-mono font-bold">
                <span className="px-3 py-1.5 rounded-lg border border-pink-200 bg-white/70 text-[#FF007A] flex items-center gap-1.5 shadow-sm">
                  <ShieldCheck size={14} />
                  <span>STARTUPTN SANCTIONED</span>
                </span>
                <span className="px-3 py-1.5 rounded-lg border border-pink-200 bg-white/70 text-[#FF007A] flex items-center gap-1.5 shadow-sm">
                  <Award size={14} />
                  <span>DPIIT RECOGNIZED // INDIA-FIRST</span>
                </span>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-6 p-4 sm:p-5 rounded-2xl bg-white/70 backdrop-blur-md border border-white w-max relative z-10 shadow-sm">
              <div className="flex items-center gap-3 border-r border-slate-300 pr-6">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <svg className="w-4 h-4 text-[#FF007A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12l10-8 10 8M2 12l10 8 10-8" /></svg>
                </div>
                <div>
                  <div className="text-[11px] font-bold text-[#141B34]">EDITION 5.0</div>
                  <div className="text-[9px] text-slate-500 font-mono uppercase tracking-wider mt-0.5">THIRUVARUR TECH HUB</div>
                </div>
              </div>
              <div>
                <div className="text-base font-bold text-[#FF5E36]">100%</div>
                <div className="text-[9px] text-slate-500 font-mono uppercase tracking-wider mt-0.5">AUDITED METRICS</div>
              </div>
            </div>
          </AnimatedSection>

          {/* ASYMMETRIC STAT TILES (5 Columns Wide) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat, idx) => {
              const Icon = getStatIconById(stat.id)
              const iconColors = getIconContainerColor(stat.id)
              return (
                <AnimatedSection
                  key={stat.id}
                  delay={0.1 + idx * 0.1}
                  className="p-5 sm:p-6 lg:p-7 rounded-[2rem] bg-white border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Concentric wave lines in the bottom right corner */}
                  <div className="absolute -bottom-10 -right-10 w-36 h-36 opacity-10 pointer-events-none group-hover:scale-110 transition-transform duration-500">
                    <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-[#FF5E36] stroke-[1.5]">
                      <circle cx="100" cy="100" r="30" />
                      <circle cx="100" cy="100" r="45" />
                      <circle cx="100" cy="100" r="60" />
                      <circle cx="100" cy="100" r="75" />
                      <circle cx="100" cy="100" r="90" />
                    </svg>
                  </div>

                  <div className={`w-12 h-12 rounded-full ${iconColors} flex items-center justify-center font-bold mb-6 relative z-10 group-hover:scale-110 transition-transform shadow-sm`}>
                    <Icon size={20} strokeWidth={2.5} />
                  </div>

                  <div className="relative z-10">
                    <div className="font-display text-[2rem] sm:text-[2.25rem] font-extrabold text-[#141B34] tracking-tight leading-none mb-2">
                      {stat.value === '₹10L' ? '₹10L' : stat.value === 'DPIIT' ? 'DPIIT' : stat.value === 'Global' ? 'Global' : <Counter value={typeof stat.value === 'number' ? stat.value : 0} suffix={stat.suffix} className="text-[2rem] sm:text-[2.25rem]" />}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-500 font-medium leading-snug">
                      {stat.label}
                    </div>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>

        </div>

        {/* TIER 2: VERIFIED CUSTOMER OUTCOME BOARD (Merged Testimonials) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-border font-mono text-xs text-ink-muted">
            <span className="flex items-center gap-2 font-bold text-ink">
              <CheckCircle2 size={15} className="text-emerald-600" />
              <span>VERIFIED_SLA_OUTCOMES // ZERO FABRICATION</span>
            </span>
            <span>META BUSINESS PARTNER TELEMETRY</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {testimonials.map((item, index) => {
              const outcomeClass = getOutcomeColor(index)

              return (
                <AnimatedSection
                  key={item.id}
                  delay={0.15 + index * 0.15}
                  className={`group relative rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border border-border-strong/80 p-8 md:p-10 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                    index === 1 ? 'md:-translate-y-3' : ''
                  }`}
                >
                  {/* Embossed quotation watermark */}
                  <div className="absolute -right-4 -bottom-6 text-accent/5 font-serif font-black text-[120px] leading-none pointer-events-none select-none">
                    &ldquo;
                  </div>

                  <div>
                    {/* Top: 5 Stars + Verified Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-1 text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill="currentColor" />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-surface-200 text-ink-muted font-bold uppercase border border-border">
                        VERIFIED_SLA
                      </span>
                    </div>

                    <Quote size={24} className="text-accent/30 mb-4" />

                    <p className="font-display text-base sm:text-lg text-ink font-medium leading-relaxed mb-6">
                      &ldquo;{item.quote}&rdquo;
                    </p>

                    <div className="mb-8 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold border shadow-2sm">
                      <span className={`px-2.5 py-1 rounded-full ${outcomeClass}`}>
                        ⚡ {item.resultMetric}
                      </span>
                    </div>
                  </div>

                  {/* Author Info */}
                  <div className="pt-6 border-t border-border flex items-center justify-between relative z-10">
                    <div>
                      <h4 className="font-display font-bold text-base text-ink tracking-tight">
                        {item.name}
                      </h4>
                      <div className="text-xs text-ink-secondary">
                        {item.role}, <span className="font-semibold text-ink">{item.company}</span>
                      </div>
                    </div>

                    <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200 shadow-sm" title="Verified Customer">
                      <ShieldCheck size={18} />
                    </div>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>

          {/* Documentation Transparency Footer */}
          <AnimatedSection delay={0.4} className="p-6 rounded-3xl bg-surface-100 border border-border-strong text-center text-xs font-mono text-ink-muted">
            <span>● iEYAL ETHICAL DESIGN STANDARD: All customer case studies represent documented operational deployments with Meta Business Partner telemetry. Zero synthetic testimonials.</span>
          </AnimatedSection>
        </div>

      </Container>
    </Section>
  )
}
