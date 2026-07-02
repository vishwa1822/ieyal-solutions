import { useState, useEffect } from 'react'
import { NavLink as RouterNavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { mainNavLinks } from '@/data/navigation'
import { Container, Button } from '@/components/ui'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300 bg-gradient-to-r from-[#8C1D40]/6 via-[#FCFBF8]/92 to-[#7562E0]/6 backdrop-blur-[32px] relative',
        scrolled
          ? 'shadow-[0_4px_20px_rgba(23,32,51,0.02)]'
          : 'shadow-[0_2px_10px_rgba(23,32,51,0.01)]',
      )}
    >
      {/* Bottom Gradient Border Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#8C1D40]/20 via-border/60 to-[#7562E0]/20" />

      <Container className="relative z-10 flex h-[72px] items-center justify-between">
        <RouterNavLink to="/" className="group flex items-center gap-3 md:gap-4">
          <img
            src="/assets/ieyallogo.png"
            alt="Ieyal Solutions"
            className="h-10 sm:h-11 w-auto transition-opacity group-hover:opacity-80"
          />
          <div className="hidden md:flex items-center gap-3">
            <div className="h-5 w-px bg-border" />
            <span className="text-[10px] font-medium tracking-tight text-slate-500 max-w-[200px] leading-tight">
              Empowering businesses with innovative technology solutions
            </span>
          </div>
        </RouterNavLink>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {mainNavLinks.map((link) => (
            <RouterNavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'relative px-4 py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-accent' : 'text-slate-500 hover:text-accent',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute inset-x-2 -bottom-0.5 h-px bg-accent"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </>
              )}
            </RouterNavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button to="/contact" className="rounded-full px-6 py-2.5 text-xs font-semibold" size="sm" magnetic>
            Get in Touch
          </Button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-border bg-surface-50 lg:hidden"
            aria-label="Mobile navigation"
          >
            <Container className="flex flex-col gap-1 py-4">
              {mainNavLinks.map((link) => (
                <RouterNavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                      isActive ? 'bg-surface-200 text-ink' : 'text-ink-muted hover:bg-surface-100 hover:text-ink',
                    )
                  }
                >
                  {link.label}
                </RouterNavLink>
              ))}
              <Button to="/contact" size="sm" className="mt-2 w-fit rounded-full px-6 py-2.5 text-xs font-semibold" magnetic>
                Get in Touch
              </Button>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
