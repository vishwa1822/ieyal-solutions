import { Users, Sparkles, ArrowRight, Shield } from 'lucide-react'
import { Section, Container } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { teamMembers } from '@/data/team'

export default function LeadershipSection() {
  const ceo = teamMembers[0] || {
    name: 'Mohamed Rafiyudeen',
    role: 'CEO & Product Strategy',
    bio: 'Leading product vision and ecosystem strategy, hands-on every day with customers and roadmap execution.'
  }
  const otherFounders = teamMembers.slice(1)

  const getFounderInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
  }

  const getFounderAvatarBg = (id: string) => {
    switch (id) {
      case 'founder-2': return 'from-[#4F46E5] to-[#7C3AED]'
      case 'founder-3': return 'from-[#9333EA] to-[#EC4899]'
      case 'founder-4': return 'from-[#10B981] to-[#14B8A6]'
      case 'founder-5': return 'from-[#EA580C] to-[#F59E0B]'
      default: return 'from-[#4F46E5] to-[#7C3AED]'
    }
  }

  return (
    <Section className="py-28 md:py-36 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none" id="leadership">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(circle,rgba(140,29,64,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs md:text-sm mb-4">
              <Users size={14} className="text-accent" />
              <span>Founder-Led Engineering</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
              Built by Engineers. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#C48B5A]">
                Led by Founders.
              </span>
            </h2>

            <p className="mt-4 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
              iEYAL is led by a five-person founding team who are still hands-on with product and customers — not removed executives, but builders who ship, support, and iterate directly.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          <AnimatedSection className="lg:col-span-5 group relative rounded-[2.5rem] bg-gradient-to-br from-[#FFF2F5] via-[#FEFCFA] to-[#FFFBF2] p-8 sm:p-10 shadow-elevated border border-transparent flex flex-col justify-between overflow-hidden before:absolute before:-inset-[1px] before:-z-10 before:rounded-[2.5rem] before:bg-gradient-to-br before:from-[#8C1D40] before:via-[#7562E0] before:to-[#C48B5A]">
            <div 
              className="absolute top-0 right-0 w-32 h-32 opacity-20 pointer-events-none z-0"
              style={{
                backgroundImage: 'radial-gradient(#8C1D40 1.5px, transparent 1.5px)',
                backgroundSize: '10px 10px',
              }}
            />
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200/40 font-mono text-[10px] sm:text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-[#8C1D40] font-bold uppercase tracking-wider">
                  <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5"><path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z"/></svg>
                  <span>FOUNDER & EXECUTIVE LEAD</span>
                </span>
                <span className="uppercase tracking-wider font-semibold">HANDS-ON BUILDER</span>
              </div>

              <div className="flex items-center gap-5">
                <div className="relative w-20 h-20 shrink-0">
                  <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-[#8C1D40] via-[#E73B5B] to-[#FF9F0A] flex items-center justify-center font-display font-extrabold text-3xl text-white shadow-md group-hover:scale-105 transition-transform duration-300">
                    {getFounderInitials(ceo.name)}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#10B981] text-white flex items-center justify-center shadow border-2 border-white">
                    <svg className="w-3.5 h-3.5 stroke-white fill-none" viewBox="0 0 24 24" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-[26px] font-extrabold text-[#141B34] tracking-tight leading-none">{ceo.name}</h3>
                  <div className="text-sm font-bold text-[#FF5E36] mt-1.5">{ceo.role}</div>
                </div>
              </div>

              <div className="p-6 rounded-[1.5rem] bg-white border border-slate-100/50 shadow-sm space-y-3 relative">
                <div className="text-4xl font-serif font-black text-[#8C1D40] leading-none mb-1 select-none">“</div>
                <p className="font-display text-[15px] sm:text-base text-slate-700 italic leading-relaxed font-medium">
                  &ldquo;When you build software from a Tier-3 town, you quickly learn that complexity is an enemy. Our mission is to strip away corporate bloat and give SMB owners tools that simply work out of the box.&rdquo;
                </p>
                <div className="text-[11px] font-mono text-[#8C1D40] font-bold text-right">- Core Founder Standard</div>
              </div>

              <p className="text-[14px] text-slate-600 leading-relaxed font-medium">
                {ceo.bio}
              </p>
            </div>

            <div className="pt-4 flex items-center justify-between text-xs font-mono text-slate-400 relative z-10">
              <span className="flex items-center gap-1.5 font-sans font-medium text-slate-600">
                <Shield size={14} className="text-[#8C1D40]" />
                <span>Direct Implementation Access</span>
              </span>
              <span className="text-[#8C1D40] font-mono font-bold text-xs">iEYAL_01</span>
            </div>
          </AnimatedSection>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherFounders.map((member, index) => {
              const initials = getFounderInitials(member.name)
              const avatarBg = getFounderAvatarBg(member.id)

              return (
                <AnimatedSection
                  key={member.id}
                  delay={0.15 + index * 0.1}
                  className="group relative rounded-[2rem] bg-white border border-slate-100 p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="relative w-14 h-14">
                        <div className={`w-full h-full rounded-2xl bg-gradient-to-tr ${avatarBg} text-white flex items-center justify-center font-display font-extrabold text-lg shadow-sm group-hover:scale-105 transition-transform duration-200`}>
                          {initials}
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#10B981] text-white flex items-center justify-center shadow border border-white">
                          <svg className="w-2.5 h-2.5 stroke-white fill-none" viewBox="0 0 24 24" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono px-3 py-1 rounded bg-slate-50 text-slate-400 uppercase font-bold border border-slate-100">
                        BUILDER
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#141B34] tracking-tight mb-1">
                      {member.name}
                    </h3>

                    <div className="text-xs font-mono font-bold text-[#FF007A] mb-3 uppercase tracking-wider">
                      {member.role}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                      <span>Hands-On Engineering</span>
                    </span>
                    <span className="text-[#10B981] font-bold">✓ Active</span>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>

        <AnimatedSection delay={0.4} className="mt-16 p-6 rounded-[2rem] bg-white border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm border border-slate-100 text-[#FF007A]">
              <Sparkles size={18} className="shrink-0" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#141B34]">Zero Bureaucracy Guarantee</div>
              <div className="text-xs text-slate-500 font-medium">Direct access to leadership during onboarding, custom flow engineering, and implementation.</div>
            </div>
          </div>
          
          <a
            href="/about"
            className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-white bg-gradient-to-r from-[#FF007A] via-[#FF5E36] to-[#FF9F0A] hover:opacity-95 shadow-sm transition-all duration-300 cursor-pointer text-sm shrink-0"
          >
            <span>Meet the Full Team</span>
            <ArrowRight size={14} />
          </a>
        </AnimatedSection>

      </Container>
    </Section>
  )
}
