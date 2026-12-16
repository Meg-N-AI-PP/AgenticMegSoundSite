'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { services } from '@/content/services'
import { mainNav } from '@/config/navigation'
import { site } from '@/config/site'
import { Icon } from '@/components/ui/Icon'
import { buttonClass, cx } from '@/components/ui/primitives'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { ThemeSegmented, ThemeToggle } from './ThemeToggle'
import { Logo } from './Logo'

const navLinkClass =
  'inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-medium text-fg-2 hover:bg-surface hover:text-fg aria-[current=page]:text-fg'

export function SiteHeader() {
  const pathname = usePathname()
  const [megaOpen, setMegaOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Close menus on navigation.
  useEffect(() => {
    setMegaOpen(false)
    setDrawerOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/75">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Main" className="ml-6 hidden lg:block">
          <ul className="flex items-center gap-1">
            <li>
              <ServicesMegaMenu open={megaOpen} setOpen={setMegaOpen} active={pathname.startsWith('/services')} />
            </li>
            {mainNav.map((item) => (
              <li key={item.label}>
                {item.external ? (
                  <ExternalLink
                    to={item.external}
                    className={navLinkClass}
                    event={item.external === 'mai' ? 'click_mai' : 'click_blog'}
                    location="header"
                  >
                    {item.label}
                  </ExternalLink>
                ) : (
                  <Link href={item.href!} className={navLinkClass} aria-current={pathname.startsWith(item.href!) ? 'page' : undefined}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <TrackedLink
            href="/contact"
            event="click_primary_cta"
            eventProps={{ location: 'header' }}
            className={buttonClass('primary', 'hidden min-h-10 sm:inline-flex')}
          >
            Let’s Talk
          </TrackedLink>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg text-fg hover:bg-surface lg:hidden"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <Icon name="menu" className="size-6" />
          </button>
        </div>
      </div>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  )
}

/* ─────────────────────────── Desktop mega menu ─────────────────────────── */

function ServicesMegaMenu({
  open,
  setOpen,
  active,
}: {
  open: boolean
  setOpen: (o: boolean) => void
  active: boolean
}) {
  const panelId = useId()
  const [selected, setSelected] = useState(services[0].slug)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | null>(null)
  const current = services.find((s) => s.slug === selected) ?? services[0]

  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
  }
  const scheduleClose = () => {
    cancelClose()
    closeTimer.current = window.setTimeout(() => setOpen(false), 180)
  }
  const isFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

  const close = useCallback(
    (returnFocus: boolean) => {
      setOpen(false)
      if (returnFocus) triggerRef.current?.focus()
    },
    [setOpen],
  )

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [open, setOpen])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault()
      close(true)
    }
  }
  const onBlur = (e: FocusEvent) => {
    if (!wrapRef.current?.contains(e.relatedTarget as Node)) setOpen(false)
  }

  return (
    <div
      ref={wrapRef}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      onPointerEnter={() => {
        if (!isFinePointer()) return
        cancelClose()
        setOpen(true)
      }}
      onPointerLeave={() => isFinePointer() && scheduleClose()}
    >
      <button
        ref={triggerRef}
        type="button"
        className={cx(navLinkClass, (open || active) && 'text-fg')}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        Services
        <Icon name="chevron-down" className={cx('size-4 transition-transform', open && 'rotate-180')} />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-16 border-b border-line bg-elevated shadow-card"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-[18rem_1fr] gap-8 px-8 py-8">
          <ul className="space-y-1 border-r border-line pr-6" aria-label="Service categories">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.href}
                  onPointerEnter={() => setSelected(s.slug)}
                  onFocus={() => setSelected(s.slug)}
                  aria-describedby={selected === s.slug ? `${panelId}-detail` : undefined}
                  className={cx(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold',
                    selected === s.slug ? 'bg-accent-soft text-accent' : 'text-fg hover:bg-surface',
                  )}
                >
                  <Icon name={s.icon} className="size-5" />
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>

          <div id={`${panelId}-detail`} aria-live="polite">
            <p className="font-display text-lg font-semibold text-fg">{current.cardHeadline}</p>
            <p className="mt-1 max-w-xl text-sm text-fg-2">{current.summary}</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1">
              {current.menuItems.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <Link href={item.href} className="flex min-h-9 items-center gap-2 rounded-md text-sm font-medium text-fg hover:text-accent">
                      <Icon name="arrow-right" className="size-3.5 text-muted" />
                      {item.label}
                    </Link>
                  ) : (
                    <span className="flex min-h-9 items-center gap-2 text-sm text-fg-2">
                      <span className="size-1.5 rounded-full bg-line" aria-hidden="true" />
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <Link href={current.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover">
              Explore {current.name}
              <Icon name="arrow-right" className="size-4" />
            </Link>
            {current.slug === 'power-platform' ? (
              <p className="mt-4 text-xs text-muted">Microsoft Fabric is a related Microsoft data capability, not a core Power Platform product.</p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────── Mobile drawer ─────────────────────────── */

function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('button, a')?.focus()
    return () => {
      document.body.style.overflow = ''
      previouslyFocused?.focus()
    }
  }, [open])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
      return
    }
    if (e.key !== 'Tab' || !panelRef.current) return
    // Simple focus trap.
    const focusables = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
    ).filter((el) => el.offsetParent !== null)
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  if (!open) return null

  // Portal to <body>: the header's backdrop-filter would otherwise become the
  // containing block for this fixed overlay and clip it to the header height.
  return createPortal(<DrawerPanel panelRef={panelRef} onKeyDown={onKeyDown} onClose={onClose} servicesOpen={servicesOpen} setServicesOpen={setServicesOpen} expanded={expanded} setExpanded={setExpanded} />, document.body)
}

function DrawerPanel({
  panelRef,
  onKeyDown,
  onClose,
  servicesOpen,
  setServicesOpen,
  expanded,
  setExpanded,
}: {
  panelRef: React.RefObject<HTMLDivElement | null>
  onKeyDown: (e: KeyboardEvent) => void
  onClose: () => void
  servicesOpen: boolean
  setServicesOpen: React.Dispatch<React.SetStateAction<boolean>>
  expanded: string | null
  setExpanded: React.Dispatch<React.SetStateAction<string | null>>
}) {
  const rowClass = 'flex min-h-12 w-full items-center justify-between border-b border-line text-base font-semibold text-fg'

  return (
    <div className="fixed inset-0 z-50 lg:hidden" onKeyDown={onKeyDown}>
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" onClick={onClose} />
      <div
        ref={panelRef}
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-bg px-5 pb-8"
      >
        <div className="flex h-16 shrink-0 items-center justify-between">
          <Logo />
          <button type="button" onClick={onClose} aria-label="Close menu" className="inline-flex size-10 items-center justify-center rounded-lg hover:bg-surface">
            <Icon name="close" className="size-6" />
          </button>
        </div>

        <nav aria-label="Mobile">
          <button type="button" className={rowClass} aria-expanded={servicesOpen} onClick={() => setServicesOpen((o) => !o)}>
            Services
            <Icon name="chevron-down" className={cx('size-5 transition-transform', servicesOpen && 'rotate-180')} />
          </button>
          {servicesOpen ? (
            <ul className="border-b border-line py-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <button
                    type="button"
                    className="flex min-h-11 w-full items-center gap-3 text-left text-sm font-semibold text-fg"
                    aria-expanded={expanded === s.slug}
                    onClick={() => setExpanded((x) => (x === s.slug ? null : s.slug))}
                  >
                    <Icon name={s.icon} className="size-5 text-accent" />
                    <span className="flex-1">{s.name}</span>
                    <Icon name="chevron-down" className={cx('size-4 text-muted transition-transform', expanded === s.slug && 'rotate-180')} />
                  </button>
                  {expanded === s.slug ? (
                    <ul className="mb-2 ml-8 space-y-0.5">
                      <li>
                        <Link href={s.href} className="flex min-h-10 items-center text-sm font-semibold text-accent">
                          {s.name} overview
                        </Link>
                      </li>
                      {s.menuItems.map((item) =>
                        item.href ? (
                          <li key={item.label}>
                            <Link href={item.href} className="flex min-h-10 items-center text-sm text-fg">
                              {item.label}
                            </Link>
                          </li>
                        ) : (
                          <li key={item.label} className="flex min-h-9 items-center text-sm text-fg-2">
                            {item.label}
                          </li>
                        ),
                      )}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : null}
          {mainNav.map((item) =>
            item.external ? (
              <ExternalLink
                key={item.label}
                to={item.external}
                className={cx(rowClass, 'justify-start gap-1.5')}
                event={item.external === 'mai' ? 'click_mai' : 'click_blog'}
                location="mobile-menu"
              >
                {item.label}
              </ExternalLink>
            ) : (
              <Link key={item.label} href={item.href!} className={rowClass}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <TrackedLink href="/contact" event="click_primary_cta" eventProps={{ location: 'mobile-menu' }} className={buttonClass('primary', 'mt-6 w-full')}>
          Discuss Your Project
        </TrackedLink>

        <div className="mt-8">
          <p className="mb-2 text-sm font-medium text-fg-2">Theme</p>
          <ThemeSegmented />
        </div>
        {site.isNamePlaceholder ? <p className="mt-6 text-xs text-muted">Brand name is a placeholder pending approval.</p> : null}
      </div>
    </div>
  )
}
