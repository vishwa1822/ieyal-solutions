import { BookOpen, ArrowRight, Clock, Tag } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { blogPosts } from '@/data/blog'

export default function CompactResourcesSection() {
  const leadPost = blogPosts[0] || {
    id: 'whatsapp-crm-vs-api-guide',
    title: 'WhatsApp CRM vs. WhatsApp Business API: What SMBs Actually Need in 2026',
    excerpt: 'Stop getting confused by corporate jargon. Here is the straightforward breakdown of why personal WhatsApp numbers fail at scale and how API automation fixes it.',
    category: 'Architecture Guide',
    readTime: '6 min read',
    date: 'July 2026',
    linksTo: '/products#ownchat'
  }
  const secondaryPosts = blogPosts.slice(1)

  return (
    <Section className="py-20 md:py-28 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none" id="resources">
      <Container className="relative z-10">
        
        {/* Compact Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs mb-3">
                <BookOpen size={13} className="text-accent" />
                <span>Curated Knowledge Publication</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink tracking-tight leading-tight text-balance">
                Architectural Insights. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#C48B5A]">
                  Zero Marketing Fluff.
                </span>
              </h2>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.1} className="shrink-0">
            <Button 
              to="/blog" 
              variant="outline" 
              size="md" 
              className="rounded-full font-semibold border-transparent bg-white bg-clip-padding relative before:absolute before:-inset-[1.5px] before:-z-10 before:rounded-full before:bg-gradient-to-r before:from-[#FF007A] before:via-[#FF5E36] before:to-[#FF9F0A] hover:border-transparent hover:bg-slate-50 transition-all duration-300 shadow-sm group-hover:border-transparent group-hover:text-accent" 
              magnetic
            >
              <span>Explore All Publications</span>
              <ArrowRight size={16} />
            </Button>
          </AnimatedSection>
        </div>

        {/* COMPACT EDITORIAL PUBLICATION BAR (Replaces tall 2-column stacked grid!) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* HERO FEATURE ARTICLE (8 Columns Wide) */}
          <AnimatedSection className="lg:col-span-8 group relative rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border border-border-strong/80 p-8 sm:p-10 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#7562E0]" />

            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                <span className="px-3 py-1 rounded-full bg-accent/10 text-accent font-bold uppercase border border-accent/20">
                  ⚡ {leadPost.category}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={13} />
                  <span>{leadPost.readTime}</span>
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-snug group-hover:text-accent transition-colors">
                {leadPost.title}
              </h3>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed font-normal">
                {leadPost.excerpt}
              </p>

              <div className="p-3.5 rounded-xl bg-surface-100 border border-border/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-2 text-ink-secondary">
                  <Tag size={13} className="text-accent" />
                  <span>KEYWORDS: META_API, SMB_SCALE, AUTOMATION</span>
                </div>
                <span className="text-emerald-700 font-bold">100% TECHNICAL CLARITY</span>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border flex items-center justify-between">
              <span className="text-xs font-mono text-ink-muted">{leadPost.date} // FOUNDER EDITORIAL</span>
              <Button to={leadPost.linksTo || '/blog'} variant="ghost" size="sm" className="p-0 font-bold text-accent group-hover:translate-x-1 transition-transform">
                <span>Read Full Breakdown →</span>
              </Button>
            </div>
          </AnimatedSection>

          {/* SECONDARY GUIDES COMPACT STACK (4 Columns Wide) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            {secondaryPosts.map((post, index) => {
              return (
                <AnimatedSection
                  key={post.id}
                  delay={0.15 + index * 0.15}
                  className="flex-1 group relative rounded-[2rem] bg-white/90 backdrop-blur-xl border border-border-strong/80 p-6 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted">
                      <span className="px-2 py-0.5 rounded bg-surface-200 text-ink font-bold uppercase border border-border">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={11} />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-ink tracking-tight leading-snug group-hover:text-accent transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                  </div>

                  <div className="pt-4 mt-4 border-t border-border flex items-center justify-between">
                    <span className="text-[11px] font-mono text-ink-muted">{post.date}</span>
                    <Button to={post.linksTo || '/blog'} variant="ghost" size="sm" className="p-0 text-xs font-bold text-accent group-hover:translate-x-1 transition-transform">
                      <span>Read Guide →</span>
                    </Button>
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
