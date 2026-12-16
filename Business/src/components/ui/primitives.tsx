import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import { site } from '@/config/site'
import { Icon } from './Icon'

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ')
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('mx-auto w-full max-w-6xl px-5 sm:px-8', className)}>{children}</div>
}

export function Section({
  id,
  tone = 'default',
  className,
  children,
  labelledBy,
}: {
  id?: string
  tone?: 'default' | 'subtle'
  className?: string
  children: ReactNode
  labelledBy?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx('py-16 sm:py-24', tone === 'subtle' && 'bg-surface', className)}
    >
      <Container>{children}</Container>
    </section>
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx('font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted', className)}>{children}</p>
  )
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = 'left',
  as: As = 'h2',
}: {
  id?: string
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={cx('mb-10 max-w-3xl sm:mb-14', align === 'center' && 'mx-auto text-center')}>
      {eyebrow ? <Eyebrow className="mb-3">{eyebrow}</Eyebrow> : null}
      <As id={id} className={cx('font-display font-semibold text-fg', As === 'h1' ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl')}>
        {title}
      </As>
      {intro ? <p className="mt-4 text-lg text-fg-2">{intro}</p> : null}
    </div>
  )
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'mai'

const buttonBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60'

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-btn text-btn-fg hover:bg-btn-hover',
  secondary: 'border border-line bg-elevated text-fg hover:border-fg-2',
  ghost: 'text-accent hover:text-accent-hover',
  mai: 'bg-mai text-mai-fg hover:opacity-90',
}

export function buttonClass(variant: ButtonVariant = 'primary', className?: string) {
  return cx(buttonBase, buttonVariants[variant], className)
}

export function ButtonLink({
  variant = 'primary',
  className,
  arrow,
  children,
  ...rest
}: ComponentProps<typeof Link> & { variant?: ButtonVariant; arrow?: boolean }) {
  return (
    <Link className={buttonClass(variant, className)} {...rest}>
      {children}
      {arrow ? <Icon name="arrow-right" className="size-4" /> : null}
    </Link>
  )
}

export function TextLink({ className, children, ...rest }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cx('inline-flex items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:text-accent-hover hover:underline', className)}
      {...rest}
    >
      {children}
      <Icon name="arrow-right" className="size-4" />
    </Link>
  )
}

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode
  tone?: 'neutral' | 'accent' | 'mai' | 'warning'
  className?: string
}) {
  const tones = {
    neutral: 'border-line bg-surface text-fg-2',
    accent: 'border-transparent bg-accent-soft text-accent',
    mai: 'border-transparent bg-mai-soft text-mai',
    warning: 'border-dashed border-muted bg-transparent text-muted',
  }
  return (
    <span className={cx('inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium', tones[tone], className)}>
      {children}
    </span>
  )
}

/** Marks unapproved / placeholder content. Hidden when NEXT_PUBLIC_SHOW_DRAFT_BADGES=false. */
export function DraftBadge({ label = 'Draft · needs approval' }: { label?: string }) {
  if (!site.showDraftBadges) return null
  return <Badge tone="warning">{label}</Badge>
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('rounded-2xl border border-line bg-elevated p-6 shadow-card', className)}>{children}</div>
}

export function IconTile({ name, tone = 'accent' }: { name: Parameters<typeof Icon>[0]['name']; tone?: 'accent' | 'mai' }) {
  return (
    <span
      className={cx(
        'inline-flex size-11 items-center justify-center rounded-xl',
        tone === 'accent' ? 'bg-accent-soft text-accent' : 'bg-mai-soft text-mai',
      )}
    >
      <Icon name={name} className="size-5" />
    </span>
  )
}

export function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cx('space-y-3', className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-fg-2">
          <Icon name="check" className="mt-1 size-4 shrink-0 text-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
