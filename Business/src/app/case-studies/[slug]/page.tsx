import { notFound } from 'next/navigation'
import { caseStudies, getCaseStudy } from '@/content/case-studies'
import { getService } from '@/content/services'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'
import { CaseStudyStatusBadge, CtaBand } from '@/components/sections/blocks'
import { Breadcrumbs } from '@/components/services/ServicePageTemplate'
import { ViewEvent } from '@/components/ui/ViewEvent'
import { Icon } from '@/components/ui/Icon'
import { CheckList, Container, Eyebrow, TextLink } from '@/components/ui/primitives'

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCaseStudy((await params).slug)
  if (!study) return {}
  return {
    ...pageMetadata({ title: study.title, description: study.summary, path: `/case-studies/${study.slug}` }),
    // Draft outlines are visible for review but kept out of search results.
    ...(study.status === 'draft-outline' ? { robots: { index: false, follow: true } } : {}),
  }
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-8 first:border-t-0 first:pt-0">
      <h2 className="font-display text-xl font-semibold text-fg">{title}</h2>
      <div className="mt-3 text-fg-2">{children}</div>
    </section>
  )
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCaseStudy((await params).slug)
  if (!study) notFound()
  const cta = getService(study.ctaService)
  const path = `/case-studies/${study.slug}`
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: study.title, path },
  ]
  const isDraft = study.status === 'draft-outline'

  return (
    <>
      <ViewEvent event="view_case_study" id={study.slug} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <section className="border-b border-line bg-surface" aria-labelledby="study-title">
        <Container className="py-14 sm:py-20">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CaseStudyStatusBadge status={study.status} />
            <Eyebrow>{study.sector}</Eyebrow>
          </div>
          <h1 id="study-title" className="mt-4 max-w-3xl font-display text-4xl font-bold text-fg sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-fg-2">{study.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
            {study.technologies.map((t) => (
              <li key={t} className="rounded-md border border-line bg-elevated px-2.5 py-1 font-mono text-xs text-fg-2">{t}</li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_18rem]">
        <article>
          {isDraft ? (
            <div className="mb-10 rounded-2xl border border-dashed border-line p-6">
              <p className="flex items-center gap-2 font-semibold text-fg">
                <Icon name="shield" className="size-5 text-muted" /> Draft outline: not for publication
              </p>
              <p className="mt-2 text-sm text-fg-2">
                This story is proposed in the website plan but has no approved material yet. Before publishing, prepare:{' '}
                <strong className="text-fg">{study.evidenceNeeded}</strong>
              </p>
            </div>
          ) : (
            <p className="mb-10 rounded-xl bg-surface p-4 text-sm text-fg-2">
              Team experience: delivered by team members, including while working for previous employers. Client and employer
              names are withheld; outcomes describe observed changes rather than measured metrics.
            </p>
          )}
          <Block title="Business context"><p>{study.context}</p></Block>
          <Block title="Challenge"><p>{study.challenge}</p></Block>
          <Block title="Scope and team responsibility"><CheckList items={study.scope} /></Block>
          {study.solution.length ? <Block title="Solution"><CheckList items={study.solution} /></Block> : null}
          <Block title="Delivery approach"><p>{study.approach}</p></Block>
          {study.technicalChallenges.length ? <Block title="Technical challenges"><CheckList items={study.technicalChallenges} /></Block> : null}
          {study.outcomes.length ? <Block title="Outcomes"><CheckList items={study.outcomes} /></Block> : null}
        </article>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-elevated p-6">
            <p className="text-sm font-semibold text-fg">Facing something similar?</p>
            <p className="mt-2 text-sm text-fg-2">Let’s talk about your goals and current systems.</p>
            {cta ? <TextLink href={cta.href} className="mt-4 text-sm">{cta.name} services</TextLink> : null}
          </div>
        </aside>
      </Container>

      <CtaBand location={`case-${study.slug}`} href={`/contact?service=${study.ctaService}`} />
    </>
  )
}
