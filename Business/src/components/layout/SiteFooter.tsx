import Link from 'next/link'
import { services } from '@/content/services'
import { site } from '@/config/site'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { Icon } from '@/components/ui/Icon'
import { Container } from '@/components/ui/primitives'
import { ThemeSegmented } from './ThemeToggle'
import { Logo } from './Logo'

const linkClass = 'text-sm text-fg-2 hover:text-fg'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-fg-2">{site.tagline}</p>
            <div className="mt-6 space-y-2 text-sm text-fg-2">
              {site.contactEmail ? (
                <a href={`mailto:${site.contactEmail}`} className="flex items-center gap-2 hover:text-fg">
                  <Icon name="mail" className="size-4" />
                  {site.contactEmail}
                </a>
              ) : (
                <p className="flex items-center gap-2 text-muted">
                  <Icon name="mail" className="size-4" /> Business email to be confirmed
                </p>
              )}
              {site.location ? <p>{site.location}</p> : null}
              {site.linkedinUrl ? (
                <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-fg">
                  <Icon name="linkedin" className="size-4" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </div>

          <nav aria-label="Services">
            <p className="mb-3 text-sm font-semibold text-fg">Services</p>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={s.href} className={linkClass}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className="mb-3 text-sm font-semibold text-fg">Company</p>
            <ul className="space-y-2">
              <li><Link href="/about" className={linkClass}>About Us</Link></li>
              <li><Link href="/our-approach" className={linkClass}>Our Approach</Link></li>
              <li><Link href="/case-studies" className={linkClass}>Case Studies</Link></li>
              <li><Link href="/contact" className={linkClass}>Let’s Talk</Link></li>
            </ul>
          </nav>

          <nav aria-label="More">
            <p className="mb-3 text-sm font-semibold text-fg">More</p>
            <ul className="space-y-2">
              <li>
                <ExternalLink to="mai" className={`${linkClass} inline-flex items-center gap-1`} event="click_mai" location="footer">MAI</ExternalLink>
              </li>
              <li>
                <ExternalLink to="d365vn" className={`${linkClass} inline-flex items-center gap-1`} event="click_blog" location="footer">D365 VN blog</ExternalLink>
              </li>
              <li><Link href="/privacy" className={linkClass}>Privacy</Link></li>
              <li><Link href="/terms" className={linkClass}>Terms</Link></li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1 text-xs text-muted">
            <p>© {year} {site.name}. All rights reserved.</p>
            <p>Microsoft, Dynamics 365, Power Platform, Azure and related names are trademarks of the Microsoft group of companies. Replit is a trademark of Replit, Inc. Use of these names does not imply partnership or endorsement.</p>
          </div>
          <ThemeSegmented className="shrink-0" />
        </div>
      </Container>
    </footer>
  )
}
