import { ReactNode, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import Container from './Container'

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  className?: string
  containerClassName?: string
  id?: string
  ambient?: boolean
  ambientDark?: boolean
}

export default function Section({ children, className, containerClassName, id, ambient = false, ambientDark = false, ...props }: SectionProps) {
  return (
    <section id={id} className={cn('section-padding relative overflow-hidden', className)} {...props}>
      {ambient && !ambientDark && (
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
      )}
      {ambientDark && (
        <div className="ambient-dark-backdrop-container">
          <div className="ambient-grain" />
          <div className="ambient-dark-grid" />
          <div className="ambient-dark-layer-1" />
          <div className="ambient-dark-layer-2" />
        </div>
      )}
      <Container className={cn('relative z-20', containerClassName)}>{children}</Container>
    </section>
  )
}
