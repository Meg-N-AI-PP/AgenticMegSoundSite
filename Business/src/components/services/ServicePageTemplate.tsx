import Link from 'next/link'
import type { ServicePage } from '@/content/services'
import { caseStudiesBySlugs } from '@/content/case-studies'
import { breadcrumbJsonLd, serviceJsonLd } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'
import { CaseStudyCard, CtaBand, DeliveryLifecycle, FaqList, ServiceCard } from '@/components/sections/blocks'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { ViewEvent } from '@/components/ui/ViewEvent'
import { Icon } from '@/components/ui/Icon'
import { buttonClass, Card, CheckList, Container, Eyebrow, IconTile, Section, SectionHeading } from '@/components/ui/primitives'

export interface Crumb {
  name: string
  path: string
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-muted">
        {items.map((c, i) => (
          <li key={c.path} className="flex items-center gap-1.5">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-fg-2">
                {c.name}
              </span>
            ) : (
              <Link href={c.path} className="hover:text-fg">
                {c.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function ServicePageTemplate({
  service,
  crumbs,
  inquirySlug,
  childPages,
  parent,
}: {
  service: ServicePage
  crumbs: Crumb[]
  /** Service value pre-selected in the inquiry form. */
  inquirySlug: string
  childPages?: ServicePage[]
  parent?: { name: string; href: string }
}) {
  const evidence = caseStudiesBySlugs(service.evidence)
  const inquiryHref = `/contact?service=${inquirySlug}`
  const assessmentHref = `/contact?service=${inquirySlug}&type=assessment`

  return (
    <>
      <ViewEvent event="view_service" id={service.slug} />
      <JsonLd data={serviceJsonLd({ name: service.name, description: service.summary, path: service.href })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      {/* Hero */}
      <section aria-labelledby="service-title" className="border-b border-line bg-surface">
        <Container className="py-14 sm:py-20">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 flex items-center gap-3">
            <IconTile name={service.icon} />
            <Eyebrow>{service.name}</Eyebrow>
          </div>
          <h1 id="service-title" className="mt-5 max-w-3xl font-display text-4xl font-bold text-fg sm:text-5xl">
            {service.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-fg-2">{service.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <TrackedLink href={inquiryHref} event="click_primary_cta" eventProps={{ location: `service-hero-${service.slug}` }} className={buttonClass('primary')}>
              {service.ctaLabel} <Icon name="arrow-right" className="size-4" />
            </TrackedLink>
            <Link href={assessmentHref} className={buttonClass('secondary')}>
              Request a technical assessment
            </Link>
          </div>
          {parent ? (
            <p className="mt-6 text-sm text-muted">
              Part of our{' '}
              <Link href={parent.href} className="font-medium text-accent hover:underline">
                {parent.name}
              </Link>{' '}
              services.
            </p>
          ) : null}
        </Container>
      </section>

      {/* Audience + challenges */}
      <Section labelledBy="fit-title">
        <h2 id="fit-title" className="sr-only">
          Who this is for
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-8">
            <h3 className="font-display text-xl font-semibold text-fg">Who this is for</h3>
            <CheckList items={service.audience} className="mt-5" />
          </Card>
          <Card className="p-8">
            <h3 className="font-display text-xl font-semibold text-fg">Challenges we help with</h3>
            <CheckList items={service.challenges} className="mt-5" />
          </Card>
        </div>
      </Section>

      {/* Outcomes */}
      <Section tone="subtle" labelledBy="outcomes-title">
        <SectionHeading id="outcomes-title" eyebrow="Outcomes" title="What you can expect" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.outcomes.map((o) => (
            <li key={o} className="border-t-2 border-accent pt-4 font-medium text-fg">
              {o}
            </li>
          ))}
        </ul>
      </Section>

      {/* Capabilities */}
      <Section labelledBy="capabilities-title">
        <SectionHeading id="capabilities-title" eyebrow="Capabilities" title="What we deliver" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {service.capabilities.map((c) => (
            <li key={c.title} className="rounded-2xl border border-line bg-elevated p-6">
              <h3 className="font-display text-lg font-semibold text-fg">{c.title}</h3>
              <p className="mt-2 text-sm text-fg-2">{c.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Child capability pages (Power Platform) */}
      {childPages?.length ? (
        <Section tone="subtle" labelledBy="children-title">
          <SectionHeading id="children-title" eyebrow="Explore" title={`${service.name} capabilities`} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {childPages.map((c) => (
              <ServiceCard key={c.slug} service={c} />
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">Microsoft Fabric is a related Microsoft data capability, not a core Power Platform product.</p>
        </Section>
      ) : null}

      {/* Service-specific journey */}
      {service.journey ? (
        <Section tone="subtle" labelledBy="journey-title">
          <SectionHeading id="journey-title" eyebrow="How it works" title={service.journey.title} />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {service.journey.steps.map((s, i) => (
              <li key={s} className="flex gap-4 rounded-xl border border-line bg-elevated p-5">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-medium text-fg">{s}</span>
              </li>
            ))}
          </ol>
        </Section>
      ) : null}

      {service.checklist ? (
        <Section labelledBy="checklist-title">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <SectionHeading id="checklist-title" eyebrow="Customer ownership" title={service.checklist.title} intro={service.checklist.intro} />
            <CheckList items={service.checklist.items} />
          </div>
        </Section>
      ) : null}

      {/* Delivery process */}
      <Section tone={service.journey ? 'default' : 'subtle'} labelledBy="process-title">
        <SectionHeading id="process-title" eyebrow="Delivery process" title="How we deliver" />
        <DeliveryLifecycle />
      </Section>

      {/* Evidence */}
      {evidence.length ? (
        <Section labelledBy="evidence-title">
          <SectionHeading id="evidence-title" eyebrow="Relevant experience" title="Related case studies" />
          <div className="grid gap-5 md:grid-cols-3">
            {evidence.map((c) => (
              <CaseStudyCard key={c.slug} study={c} />
            ))}
          </div>
        </Section>
      ) : null}

      {/* FAQs */}
      <Section tone="subtle" labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Common questions" />
          <FaqList faqs={service.faqs} />
        </div>
        {service.note ? (
          <p className="mt-8 flex gap-3 rounded-xl border border-line bg-elevated p-4 text-sm text-fg-2">
            <Icon name="shield" className="mt-0.5 size-5 shrink-0 text-muted" />
            {service.note}
          </p>
        ) : null}
      </Section>

      <CtaBand location={`service-${service.slug}`} label={service.ctaLabel} href={inquiryHref} />
    </>
  )
}
