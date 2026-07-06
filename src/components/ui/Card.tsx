import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  padding?: boolean
}

export default function Card({ children, className, hover = false, padding = true }: CardProps) {
  const reduced = useReducedMotion()
  const base = cn(
    'relative overflow-hidden rounded-3xl border border-border-strong bg-white/80 backdrop-blur-xl shadow-card',
    padding && 'p-8',
    hover && 'transition-all duration-500 ease-premium hover:border-accent/30 hover:shadow-elevated hover:-translate-y-1',
    className,
  )

  if (hover && !reduced) {
    return (
      <motion.div
        className={base}
        whileHover={{ y: -2 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {children}
      </motion.div>
    )
  }

  return <div className={base}>{children}</div>
}
