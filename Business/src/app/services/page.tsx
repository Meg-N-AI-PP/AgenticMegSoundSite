import { services } from '@/content/services'
import { pageMetadata } from '@/lib/seo'
import { CtaBand, ServiceCard } from '@/components/sections/blocks'
import { Breadcrumbs } from '@/components/services/ServicePageTemplate'
import { Container, Section, SectionHeading } from '@/components/ui/primitives'

export const metadata = pageMetadata({
  title: 'Services',
  description: 'Dynamics 365 CE, Power Platform, AI & Copilot, Replit enablement, integration and managed services.',
  path: '/services',
})

export default function ServicesIndexPage() {
  return (
    <>
      <section className="border-b border-line bg-surface" aria-labelledby="services-index-title">
        <Container className="py-14 sm:py-20">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]} />
          <div className="mt-8">
            <SectionHeading
              as="h1"
              id="services-index-title"
              eyebrow="Services"
              title="Connected Microsoft solutions, delivered with care"
              intro="Dynamics 365 and Power Platform at the core, supported by AI, integration, modern engineering and ongoing support."
            />
          </div>
        </Container>
      </section>
      <Section labelledBy="services-index-title">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} headline={s.cardHeadline} />
          ))}
        </div>
      </Section>
      <CtaBand location="services-index" />
    </>
  )
}
