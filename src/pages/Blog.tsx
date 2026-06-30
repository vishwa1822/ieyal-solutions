import { useState } from 'react'
import { Clock, ArrowRight } from 'lucide-react'
import { Section, PageHeader, Badge, Button, Input } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { blogPosts } from '@/data/blog'

const categories = ['All', 'Engineering', 'Insights', 'Case Studies', 'Design', 'Company News']

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')
  const featuredPost = blogPosts[0]
  const filteredPosts = activeCategory === 'All'
    ? blogPosts.slice(1)
    : blogPosts.slice(1).filter((p) => p.category === activeCategory)

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Engineering insights from the Ieyal team"
        description="Architecture deep-dives, product thinking, and lessons from building at enterprise scale."
      />

      {/* Featured — editorial hero */}
      <Section>
        <AnimatedSection>
          <article className="group grid overflow-hidden rounded-3xl border border-border bg-surface-100 lg:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden bg-surface-200 lg:aspect-auto lg:min-h-[420px]">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-surface-300 to-surface-200" />
              <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
              <div className="absolute bottom-6 left-6">
                <Badge variant="accent">{featuredPost.category}</Badge>
              </div>
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <div className="flex items-center gap-3 text-sm text-ink-muted">
                <Clock size={14} />
                {featuredPost.readTime}
                <span>·</span>
                {featuredPost.date}
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-ink transition-colors group-hover:text-accent md:text-3xl">
                {featuredPost.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-secondary">{featuredPost.excerpt}</p>
              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-300 font-display text-sm font-bold text-accent">
                  {(featuredPost.author ?? 'I').charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{featuredPost.author}</p>
                  <p className="text-xs text-ink-muted">Ieyal Solutions</p>
                </div>
              </div>
            </div>
          </article>
        </AnimatedSection>
      </Section>

      {/* Category filter */}
      <Section className="section-padding-sm">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-accent text-surface'
                  : 'border border-border text-ink-muted hover:border-accent/30 hover:text-ink-secondary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Section>

      {/* Posts grid — editorial masonry feel */}
      <Section className="pt-0">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, idx) => (
            <AnimatedSection key={post.id} delay={idx * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-50 transition-all duration-300 hover:border-accent/20 hover:shadow-elevated">
                <div className="relative aspect-[16/9] overflow-hidden bg-surface-200">
                  <div className="absolute inset-0 bg-gradient-to-br from-surface-300 to-surface-200 transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{post.category}</Badge>
                    <span className="text-xs text-ink-faint">{post.readTime}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold leading-tight text-ink transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted line-clamp-3">{post.excerpt}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs">
                    <span className="font-medium text-ink-secondary">{post.author}</span>
                    <span className="text-ink-faint">{post.date}</span>
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Newsletter */}
      <Section className="section-padding-sm">
        <AnimatedSection>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-100 p-10 md:p-14">
            <div className="absolute inset-0 bg-radial-glow opacity-40" />
            <div className="relative mx-auto max-w-xl text-center">
              <h2 className="font-display text-2xl font-bold text-ink">Stay ahead of the curve</h2>
              <p className="mt-3 text-ink-muted">Engineering insights and company updates, delivered monthly.</p>
              <form className="mt-8 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
                <Input id="newsletter-email" type="email" placeholder="you@company.com" className="flex-1" aria-label="Email address" />
                <Button type="submit" magnetic>
                  Subscribe
                  <ArrowRight size={16} />
                </Button>
              </form>
            </div>
          </div>
        </AnimatedSection>
      </Section>
    </>
  )
}
