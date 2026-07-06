import { cn } from '@/lib/utils'
import Container from './Container'
import AnimatedSection from '@/components/motion/AnimatedSection'

interface PageHeaderProps {
  title: string
  description?: string
  className?: string
  eyebrow?: string
}

export default function PageHeader({ title, description, className, eyebrow }: PageHeaderProps) {
  return (
    <div className={cn('relative overflow-hidden border-b border-border py-24 md:py-32', className)}>
      {/* 9-Layer Ambient Studio Backdrop — matches Hero section atmosphere */}
      <div className="ambient-backdrop-container">
        <div className="ambient-grain" />
        <div className="ambient-layer-1" />
        <div className="ambient-layer-2" />
        <div className="ambient-layer-3" />
        <div className="ambient-layer-left-bottom" />
        <div className="ambient-layer-4" />
        <div className="ambient-layer-6" />
        <div className="ambient-layer-8" />
      </div>
      
      <Container className="relative z-20">
        <AnimatedSection>
          {eyebrow && (
            <span className="mb-6 inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-wider text-slate-500">
              <span className="h-px w-8 bg-gradient-to-r from-[#8C1D40] to-transparent" />
              {eyebrow}
            </span>
          )}
          <h1 className="font-display text-4xl leading-[1.1] tracking-tight md:text-5xl lg:text-6xl max-w-4xl font-extrabold text-[#141B34]">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
              {description}
            </p>
          )}
        </AnimatedSection>
      </Container>
    </div>
  )
}
