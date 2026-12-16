import { caseStudies } from '@/content/case-studies'
import { pageMetadata } from '@/lib/seo'
import { CaseStudyCard, CtaBand } from '@/components/sections/blocks'
import { Breadcrumbs } from '@/components/services/ServicePageTemplate'
import { Container, Section, SectionHeading } from '@/components/ui/primitives'

export const metadata = pageMetadata({
  title: 'Case studies',
  description: 'Project and team experience across Dynamics 365, Power Platform, integration and AI.',
  path: '/case-studies',
})

export default function CaseStudiesPage() {
  const experience = caseStudies.filter((c) => c.status === 'team-experience')
  const drafts = caseStudies.filter((c) => c.status === 'draft-outline')
  return (
    <>
      <section className="border-b border-line bg-surface" aria-labelledby="cs-title">
        <Container className="py-14 sm:py-20">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Case Studies', path: '/case-studies' }]} />
          <div className="mt-8">
            <SectionHeading
              as="h1"
              id="cs-title"
              eyebrow="Case studies"
              title="Real problems, practical solutions"
              intro="Stories are anonymised. Projects delivered while team members worked for previous employers are labelled as team experience."
            />
          </div>
        </Container>
      </section>
      <Section labelledBy="cs-exp">
        <h2 id="cs-exp" className="mb-6 font-display text-2xl font-semibold text-fg">Team experience</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {experience.map((c) => <CaseStudyCard key={c.slug} study={c} />)}
        </div>
      </Section>
      {drafts.length ? (
        <Section tone="subtle" labelledBy="cs-drafts">
          <h2 id="cs-drafts" className="font-display text-2xl font-semibold text-fg">In preparation</h2>
          <p className="mb-6 mt-2 text-fg-2">Proposed stories awaiting approved material and client consent.</p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {drafts.map((c) => <CaseStudyCard key={c.slug} study={c} />)}
          </div>
        </Section>
      ) : null}
      <CtaBand location="case-studies" />
    </>
  )
}
