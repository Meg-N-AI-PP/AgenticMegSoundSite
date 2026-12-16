import Link from 'next/link'
import type { ServicePage } from '@/content/services'
import type { CaseStudy } from '@/content/case-studies'
import type { Faq } from '@/content/services'
import { deliveryLifecycle, engagementModels, humanReviewNote, mai } from '@/content/company'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { Icon } from '@/components/ui/Icon'
import { Badge, buttonClass, Card, CheckList, cx, DraftBadge, Eyebrow, IconTile, Section, SectionHeading } from '@/components/ui/primitives'

/* ───────────── Service card ───────────── */

export function ServiceCard({ service, headline, featured }: { service: ServicePage; headline?: string; featured?: boolean }) {
  return (
    <Link
      href={service.href}
      className={cx(
        'group flex h-full flex-col rounded-2xl border border-line bg-elevated p-6 shadow-card transition-colors hover:border-accent',
        featured && 'sm:p-8',
      )}
    >
      <IconTile name={service.icon} />
      <p className="mt-5 text-sm font-semibold text-accent">{service.name}</p>
      <h3 className={cx('mt-1 font-display font-semibold text-fg', featured ? 'text-2xl' : 'text-lg')}>{headline ?? service.headline}</h3>
      <p className="mt-2 flex-1 text-sm text-fg-2">{service.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-fg group-hover:text-accent">
        Learn more <Icon name="arrow-right" className="size-4 transition-transform group-hover:translate-x-0.5" />
        <span className="sr-only">about {service.name}</span>
      </span>
    </Link>
  )
}

/* ───────────── Case study card ───────────── */

export function CaseStudyStatusBadge({ status }: { status: CaseStudy['status'] }) {
  return status === 'team-experience' ? (
    <Badge tone="neutral">Team experience</Badge>
  ) : (
    <DraftBadge label="Draft outline · awaiting approved material" />
  )
}

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className={cx(
        'group flex h-full flex-col rounded-2xl border bg-elevated p-6 shadow-card transition-colors hover:border-accent',
        study.status === 'draft-outline' ? 'border-dashed border-line' : 'border-line',
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <CaseStudyStatusBadge status={study.status} />
        <span className="text-xs text-muted">{study.sector}</span>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-fg">{study.title}</h3>
      <p className="mt-2 flex-1 text-sm text-fg-2">{study.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
        {study.technologies.slice(0, 4).map((t) => (
          <li key={t} className="rounded-md bg-surface px-2 py-0.5 font-mono text-[0.7rem] text-fg-2">
            {t}
          </li>
        ))}
      </ul>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-fg group-hover:text-accent">
        Read story <Icon name="arrow-right" className="size-4" />
      </span>
    </Link>
  )
}

/* ───────────── FAQ ───────────── */

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-elevated">
      {faqs.map((f) => (
        <details key={f.question} className="group px-6 py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-fg [&::-webkit-details-marker]:hidden">
            {f.question}
            <Icon name="chevron-down" className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
          </summary>
          <p className="pb-5 text-fg-2">{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

/* ───────────── Delivery lifecycle ───────────── */

export function DeliveryLifecycle({ detailed = false }: { detailed?: boolean }) {
  return (
    <div>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {deliveryLifecycle.map((s, i) => (
          <li key={s.step} className="rounded-2xl border border-line bg-elevated p-6">
            <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-2 font-display text-lg font-semibold text-fg">{s.step}</h3>
            <p className="mt-1.5 text-sm text-fg-2">{s.description}</p>
            {detailed ? (
              <p className="mt-4 border-t border-line pt-3 text-xs text-muted">
                <span className="font-semibold text-fg-2">Deliverables:</span> {s.deliverables}
              </p>
            ) : null}
          </li>
        ))}
      </ol>
      <p className="mt-6 flex max-w-3xl gap-3 rounded-xl bg-accent-soft p-4 text-sm text-fg">
        <Icon name="shield" className="mt-0.5 size-5 shrink-0 text-accent" />
        {humanReviewNote}
      </p>
    </div>
  )
}

/* ───────────── Engagement models ───────────── */

export function EngagementModels() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {engagementModels.map((m) => (
        <Card key={m.name} className="p-8">
          <h3 className="font-display text-xl font-semibold text-fg">{m.name}</h3>
          <p className="mt-2 text-fg-2">{m.description}</p>
          <CheckList items={m.points} className="mt-6" />
        </Card>
      ))}
    </div>
  )
}

/* ───────────── MAI ───────────── */

export function MaiBlock() {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-elevated">
      <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="mai">MAI · Product</Badge>
            <Badge tone="neutral">{mai.status}</Badge>
          </div>
          <h2 id="mai-heading" className="mt-5 font-display text-3xl font-semibold text-fg sm:text-4xl">
            {mai.tagline}
          </h2>
          <p className="mt-4 text-lg text-fg-2">{mai.headline}</p>
          <p className="mt-3 text-fg-2">{mai.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ExternalLink to="mai" className={buttonClass('mai')} event="click_mai" location="home-mai">
              Discover MAI
            </ExternalLink>
            <ExternalLink to="maiEarlyAccess" className={buttonClass('secondary')} event="click_mai" location="home-mai-early-access">
              Request early access
            </ExternalLink>
          </div>
          <p className="mt-4 text-xs text-muted">MAI pricing, licensing and onboarding live on the MAI website.</p>
        </div>

        <figure className="rounded-2xl border border-dashed border-line bg-surface p-5 sm:p-6" aria-labelledby="mai-concept-cap">
          <div className="flex items-center justify-between gap-2">
            <Eyebrow>Module creation</Eyebrow>
            <Badge tone="warning">Concept illustration · not a live demo</Badge>
          </div>
          <div className="mt-4 rounded-xl bg-elevated p-4 text-sm text-fg">
            <p className="flex gap-2">
              <Icon name="spark" className="mt-0.5 size-4 shrink-0 text-mai" />
              <span>“{mai.conceptPrompt}”</span>
            </p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {(
              [
                ['Entities', mai.conceptOutput.entities],
                ['Screens', mai.conceptOutput.screens],
                ['Workflows', mai.conceptOutput.workflows],
              ] as const
            ).map(([label, items]) => (
              <div key={label} className="rounded-xl border border-line bg-elevated p-3">
                <p className="font-mono text-[0.7rem] uppercase tracking-wider text-mai">{label}</p>
                <ul className="mt-2 space-y-1 text-xs text-fg-2">
                  {items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <figcaption id="mai-concept-cap" className="mt-4 text-xs text-muted">
            Conceptual example of an AI-assisted module proposal. Permissions and business rules are reviewed before anything
            is generated. Shown for illustration until demonstrated on the product.
          </figcaption>
        </figure>
      </div>
    </div>
  )
}

/* ───────────── CTA band ───────────── */

export function CtaBand({
  title = 'Let’s build your next solution together.',
  text = 'Tell us about your goals and current systems. We’ll respond with next steps, usually starting with a short discovery conversation.',
  label = 'Discuss Your Project',
  href = '/contact',
  location,
}: {
  title?: string
  text?: string
  label?: string
  href?: string
  location: string
}) {
  return (
    <Section labelledBy={`cta-${location}`}>
      <div className="rounded-3xl bg-fg px-8 py-14 text-center text-bg sm:px-16">
        <h2 id={`cta-${location}`} className="mx-auto max-w-2xl font-display text-3xl font-semibold sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl opacity-80">{text}</p>
        <TrackedLink
          href={href}
          event="click_primary_cta"
          eventProps={{ location }}
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg bg-bg px-6 py-2.5 text-sm font-semibold text-fg hover:opacity-90"
        >
          {label}
          <Icon name="arrow-right" className="size-4" />
        </TrackedLink>
      </div>
    </Section>
  )
}

export { SectionHeading, Section }
