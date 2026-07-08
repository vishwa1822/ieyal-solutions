import { useRef, MouseEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ProductItem } from '@/types'

export interface TiltCardMeta {
  icon: LucideIcon
  /** Layered mesh-gradient background — the card's unique, non-dark, jewel-toned identity. */
  surface: string
  /** Outer hairline rim gradient — a soft glass edge. */
  rim: string
  /** Bloom color used for the hover-activated ambient light pulse. */
  bloom: string
  /** Two-stop gradient (tailwind classes) — reused for icon chips elsewhere on the page. */
  iconGradient: string
  /** Solid text-color class matching the product's hue, for use on light surfaces elsewhere. */
  accentText: string
}

interface ProductTiltCardProps {
  product: ProductItem
  meta: TiltCardMeta
}

export default function ProductTiltCard({ product, meta }: ProductTiltCardProps) {
  const Icon = meta.icon
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 }
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [7, -7]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), springConfig)
  const glareX = useTransform(mouseX, (v) => `${v * 100}%`)
  const glareY = useTransform(mouseY, (v) => `${v * 100}%`)
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.45), transparent 45%)`
  )

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }

  function handleMouseLeave() {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: reduced ? 0 : rotateX,
        rotateY: reduced ? 0 : rotateY,
        transformPerspective: 1200,
      }}
      whileHover={{ scale: 1.02, y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group relative h-full rounded-[1.75rem] [transform-style:preserve-3d]"
    >
      {/* Outer glass rim — brightens on hover */}
      <div
        className="absolute -inset-px rounded-[1.75rem] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: meta.rim }}
      />

      <div
        className="relative h-full overflow-hidden rounded-[1.75rem] p-7 md:p-8 shadow-[0_16px_44px_-14px_rgba(23,32,51,0.35)] transition-shadow duration-500 group-hover:shadow-[0_36px_76px_-18px_rgba(23,32,51,0.5)]"
        style={{ background: meta.surface }}
      >
        {/* Fine grain film for a material, non-flat premium finish */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Diagonal satin sheen — the quiet luxury signature */}
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              'linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.16) 42%, rgba(255,255,255,0.04) 52%, transparent 68%)',
          }}
        />

        {/* Hover bloom — a soft light pulse unique to each product */}
        <div
          className="pointer-events-none absolute -top-16 -right-10 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-90"
          style={{ background: `radial-gradient(circle, ${meta.bloom} 0%, transparent 70%)` }}
        />

        {/* Cursor-tracking glare */}
        {!reduced && (
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glareBackground }}
          />
        )}

        <div className="relative z-10 flex h-full flex-col" style={{ transform: 'translateZ(40px)' }}>
          <div className="flex items-start justify-between gap-3 mb-6">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md text-white shadow-[0_8px_24px_-6px_rgba(0,0,0,0.35)] ring-1 ring-white/40 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3`}
            >
              <Icon size={22} />
            </div>
            <span
              className={`text-[10px] font-bold uppercase tracking-wider font-mono px-2.5 py-1 rounded-full border backdrop-blur-md ${
                product.status === 'Live'
                  ? 'bg-white/25 border-white/40 text-white'
                  : 'bg-white/10 border-white/25 text-white/85'
              }`}
            >
              {product.status === 'Live' ? 'Live' : 'Beta · Free Access'}
            </span>
          </div>

          <div className="text-xs font-mono font-semibold mb-1.5 tracking-wide text-white/75">
            {product.category}
          </div>
          <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-2.5 drop-shadow-sm">{product.title}</h3>
          <p className="text-sm text-white/85 leading-relaxed mb-6">{product.tagline}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {product.features?.slice(0, 3).map((f) => (
              <span
                key={f}
                className="text-[11px] font-medium text-white bg-white/15 border border-white/25 rounded-lg px-2.5 py-1 backdrop-blur-md transition-colors duration-300 group-hover:border-white/40 group-hover:bg-white/20"
              >
                {f}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-4 border-t border-white/25 flex items-center justify-between">
            <span className="text-[11px] font-mono text-white/65 uppercase tracking-wide">
              {product.benefits?.[0]}
            </span>
            <Button
              to={product.ctaLink ?? '/products'}
              variant="ghost"
              size="sm"
              className="p-0 font-bold text-white group-hover:translate-x-1 transition-transform"
            >
              <span>Explore</span>
              <ArrowUpRight size={15} />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
