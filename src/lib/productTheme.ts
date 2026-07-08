/**
 * Single source of truth for each product's visual identity.
 * Every product card across the site (Home bento grid, Ecosystem hub,
 * Ecosystem flow pipeline, Solutions connector strip, Products page tilt
 * cards) pulls its gradient, glow, and hover treatment from here so the
 * four products read as one deliberate, hand-tuned palette everywhere
 * they appear — never a random per-section recolor.
 */

export type ProductKey = 'ownchat' | 'owncart' | 'ownrewards' | 'owntask' | 'platform'

export interface ProductTheme {
  /** Tailwind gradient stop classes, e.g. "from-[#6D8CFF] to-[#3730A3]" */
  iconGradient: string
  /** Tailwind 3-stop gradient classes for top accent bars / dividers */
  barGradient: string
  /** Raw CSS gradient string for mesh/tilt-card surfaces */
  meshSurface: string
  /** Raw CSS gradient string for a slim rim / border highlight */
  rim: string
  /** rgba glow color used behind icons and in hover blooms */
  glow: string
  /** rgba, stronger — used for the deepened hover shadow */
  shadow: string
  /** Tailwind text color class matching the hue */
  text: string
  /** Tailwind border color class (hover states) */
  borderHover: string
  /** Tailwind ring color class (selected / focus states) */
  ring: string
  /** Solid hex pair for inline styles */
  from: string
  to: string
}

export const productThemes: Record<ProductKey, ProductTheme> = {
  ownchat: {
    iconGradient: 'from-[#6D8CFF] to-[#3730A3]',
    barGradient: 'from-[#6D8CFF] via-[#4F46E5] to-[#3730A3]',
    meshSurface:
      'radial-gradient(115% 100% at 12% 8%, #8B9CFF 0%, transparent 52%), radial-gradient(120% 100% at 88% 22%, #4C3FC9 0%, transparent 55%), radial-gradient(140% 120% at 55% 105%, #6D28D9 0%, transparent 62%), linear-gradient(160deg, #4F46E5 0%, #3730A3 100%)',
    rim: 'linear-gradient(135deg, rgba(255,255,255,0.65), rgba(255,255,255,0.08) 45%, rgba(79,70,229,0.55) 100%)',
    glow: 'rgba(79,70,229,0.45)',
    shadow: 'rgba(55,48,163,0.35)',
    text: 'text-indigo-600',
    borderHover: 'group-hover:border-indigo-500/50',
    ring: 'ring-indigo-500/30',
    from: '#6D8CFF',
    to: '#3730A3',
  },
  owncart: {
    iconGradient: 'from-[#FFB199] to-[#8C1D40]',
    barGradient: 'from-[#FFB199] via-[#F0555F] to-[#8C1D40]',
    meshSurface:
      'radial-gradient(115% 100% at 14% 10%, #FFB199 0%, transparent 52%), radial-gradient(120% 100% at 90% 20%, #FF6B81 0%, transparent 55%), radial-gradient(140% 120% at 55% 105%, #8C1D40 0%, transparent 62%), linear-gradient(160deg, #F0555F 0%, #8C1D40 100%)',
    rim: 'linear-gradient(135deg, rgba(255,255,255,0.65), rgba(255,255,255,0.08) 45%, rgba(224,85,95,0.55) 100%)',
    glow: 'rgba(224,85,95,0.45)',
    shadow: 'rgba(140,29,64,0.35)',
    text: 'text-rose-600',
    borderHover: 'group-hover:border-rose-500/50',
    ring: 'ring-rose-500/30',
    from: '#FFB199',
    to: '#8C1D40',
  },
  ownrewards: {
    iconGradient: 'from-[#C4B5FD] to-[#4C1D95]',
    barGradient: 'from-[#C4B5FD] via-[#8B5CF6] to-[#4C1D95]',
    meshSurface:
      'radial-gradient(115% 100% at 14% 10%, #C4B5FD 0%, transparent 52%), radial-gradient(120% 100% at 88% 22%, #A78BFA 0%, transparent 55%), radial-gradient(140% 120% at 55% 105%, #4C1D95 0%, transparent 62%), linear-gradient(160deg, #8B5CF6 0%, #4C1D95 100%)',
    rim: 'linear-gradient(135deg, rgba(255,255,255,0.65), rgba(255,255,255,0.08) 45%, rgba(139,92,246,0.55) 100%)',
    glow: 'rgba(139,92,246,0.45)',
    shadow: 'rgba(76,29,149,0.35)',
    text: 'text-purple-600',
    borderHover: 'group-hover:border-purple-500/50',
    ring: 'ring-purple-500/30',
    from: '#C4B5FD',
    to: '#4C1D95',
  },
  owntask: {
    iconGradient: 'from-[#6EE7B7] to-[#115E59]',
    barGradient: 'from-[#6EE7B7] via-[#10B981] to-[#115E59]',
    meshSurface:
      'radial-gradient(115% 100% at 14% 10%, #6EE7B7 0%, transparent 52%), radial-gradient(120% 100% at 88% 22%, #2DD4BF 0%, transparent 55%), radial-gradient(140% 120% at 55% 105%, #0F766E 0%, transparent 62%), linear-gradient(160deg, #10B981 0%, #115E59 100%)',
    rim: 'linear-gradient(135deg, rgba(255,255,255,0.65), rgba(255,255,255,0.08) 45%, rgba(16,185,129,0.55) 100%)',
    glow: 'rgba(16,185,129,0.45)',
    shadow: 'rgba(17,94,89,0.35)',
    text: 'text-emerald-600',
    borderHover: 'group-hover:border-emerald-500/50',
    ring: 'ring-emerald-500/30',
    from: '#6EE7B7',
    to: '#115E59',
  },
  platform: {
    iconGradient: 'from-[#FCD34D] to-[#C2410C]',
    barGradient: 'from-[#FCD34D] via-[#F59E0B] to-[#C2410C]',
    meshSurface:
      'radial-gradient(115% 100% at 14% 10%, #FDE68A 0%, transparent 52%), radial-gradient(120% 100% at 88% 22%, #FBBF24 0%, transparent 55%), radial-gradient(140% 120% at 55% 105%, #C2410C 0%, transparent 62%), linear-gradient(160deg, #F59E0B 0%, #9A3412 100%)',
    rim: 'linear-gradient(135deg, rgba(255,255,255,0.65), rgba(255,255,255,0.08) 45%, rgba(245,158,11,0.55) 100%)',
    glow: 'rgba(245,158,11,0.45)',
    shadow: 'rgba(154,52,18,0.35)',
    text: 'text-amber-600',
    borderHover: 'group-hover:border-amber-500/50',
    ring: 'ring-amber-500/30',
    from: '#FCD34D',
    to: '#C2410C',
  },
}

/** Ordered list matching the canonical 4-product sequence used across the site. */
export const productOrder: ProductKey[] = ['ownchat', 'owncart', 'ownrewards', 'owntask']

export function themeForSlug(slug: string): ProductTheme {
  const key = slug.toLowerCase().replace(/\s+/g, '') as ProductKey
  return productThemes[key] ?? productThemes.ownchat
}
