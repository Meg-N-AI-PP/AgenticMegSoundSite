import { pageMetadata } from '@/lib/seo'
import { CtaBand, DeliveryLifecycle, EngagementModels } from '@/components/sections/blocks'
import { PageHero } from '@/components/sections/PageHero'
import { CheckList, Section, SectionHeading } from '@/components/ui/primitives'

export const metadata = pageMetadata({
  title: 'Our approach',
  description: 'How we discover, design, build, validate, deploy and support Microsoft and AI solutions.',
  path: '/our-approach',
})

const principles = [
  'Understand the business problem before choosing a solution',
  'Clear data ownership and lifecycle for every system of record',
  'Prefer configuration and governance over fragile customisation',
  'Design Dataverse and CRM models for long-term evolution and AI readiness',
  'Honest estimates, visible milestones and agreed change control',
  'Documentation, agreed source-code rights and knowledge transfer as standard',
]

export default function ApproachPage() {
  return (
    <>
      <PageHero
        id="approach-page-title"
        eyebrow="Our approach"
        title="Clear scope. Visible progress. Solutions you own."
        intro="A transparent delivery lifecycle that combines AI-assisted engineering with human accountability, testing and quality controls."
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Our Approach', path: '/our-approach' }]}
      />
      <Section labelledBy="lifecycle-title">
        <SectionHeading id="lifecycle-title" eyebrow="Lifecycle" title="Discover → Design → Build → Validate → Deploy → Support" />
        <DeliveryLifecycle detailed />
      </Section>
      <Section tone="subtle" labelledBy="principles-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading id="principles-title" eyebrow="Principles" title="What guides our work" />
          <CheckList items={principles} />
        </div>
      </Section>
      <Section labelledBy="models-title">
        <SectionHeading id="models-title" eyebrow="Engagement models" title="Project-based delivery or managed services" />
        <EngagementModels />
      </Section>
      <CtaBand location="approach" />
    </>
  )
}
