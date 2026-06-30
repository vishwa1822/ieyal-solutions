import { Link } from 'react-router-dom'
import { Linkedin, Twitter, Github, ArrowUpRight } from 'lucide-react'
import { company } from '@/data/company'
import { mainNavLinks, footerNavLinks } from '@/data/navigation'
import { socialLinks } from '@/data/socialLinks'
import { Container, Button } from '@/components/ui'

const iconMap = {
  linkedin: Linkedin,
  twitter: Twitter,
  facebook: Twitter,
  instagram: Twitter,
  github: Github,
}

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface-50">
      <div className="absolute inset-0 bg-radial-glow-bottom opacity-50" />

      {/* Pre-footer CTA strip */}
      <Container className="relative border-b border-border py-16">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
              Ready to build something exceptional?
            </h2>
            <p className="mt-2 text-ink-muted">Let's discuss how Ieyal can accelerate your digital transformation.</p>
          </div>
          <Button to="/contact" size="lg" magnetic>
            Start a Project
            <ArrowUpRight size={18} />
          </Button>
        </div>
      </Container>

      <Container className="relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
              <span className="font-display text-sm font-bold text-accent">I</span>
            </div>
            <span className="font-display text-lg font-bold text-ink">{company.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">{company.description}</p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((social) => {
              const Icon = iconMap[social.icon]
              return (
                <a
                  key={social.label}
                  href={social.url}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-ink-muted transition-all duration-300 hover:border-accent/30 hover:bg-surface-200 hover:text-accent"
                >
                  <Icon size={16} />
                </a>
              )
            })}
          </div>
        </div>

        <div className="lg:col-span-2 lg:col-start-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Navigation</h4>
          <ul className="mt-5 space-y-3">
            {mainNavLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-sm text-ink-secondary transition-colors hover:text-accent link-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Legal</h4>
          <ul className="mt-5 space-y-3">
            {footerNavLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-sm text-ink-secondary transition-colors hover:text-accent link-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm text-ink-secondary">
            <li>
              <a href={`mailto:${company.email}`} className="transition-colors hover:text-accent">
                {company.email}
              </a>
            </li>
            <li>{company.phone}</li>
            <li className="leading-relaxed">{company.address}</li>
          </ul>
        </div>
      </Container>

      <div className="relative border-t border-border py-6">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-ink-faint sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p>Engineering excellence since {company.foundedYear}.</p>
        </Container>
      </div>
    </footer>
  )
}
