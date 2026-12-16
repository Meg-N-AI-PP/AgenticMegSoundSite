import type { ReactNode } from 'react'
import { Breadcrumbs, type Crumb } from '@/components/services/ServicePageTemplate'
import { Container, SectionHeading } from '@/components/ui/primitives'

export function PageHero({ id, eyebrow, title, intro, crumbs, children }: { id: string; eyebrow: string; title: ReactNode; intro?: ReactNode; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <section className="border-b border-line bg-surface" aria-labelledby={id}>
      <Container className="py-14 sm:py-20">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8">
          <SectionHeading as="h1" id={id} eyebrow={eyebrow} title={title} intro={intro} />
          {children}
        </div>
      </Container>
    </section>
  )
}
