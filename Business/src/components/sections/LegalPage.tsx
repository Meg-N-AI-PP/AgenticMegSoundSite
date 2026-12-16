import type { ReactNode } from 'react'
import { PageHero } from './PageHero'
import { Container } from '@/components/ui/primitives'

export function LegalPage({ id, title, path, children }: { id: string; title: string; path: string; children: ReactNode }) {
  return (
    <>
      <PageHero id={id} eyebrow="Legal" title={title} crumbs={[{ name: 'Home', path: '/' }, { name: title, path }]}>
        <p className="max-w-2xl rounded-xl border border-dashed border-line p-4 text-sm text-fg-2">
          <strong className="text-fg">Template: requires legal review.</strong> This page describes how the website currently
          behaves. Company details, jurisdiction, retention periods and lead-handling systems must be confirmed and the text
          reviewed by a qualified adviser before launch.
        </p>
      </PageHero>
      <Container className="py-14">
        <div className="max-w-3xl space-y-8 text-fg-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-fg [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-2 [&_ul]:mt-2 [&_ul]:space-y-1">
          {children}
        </div>
      </Container>
    </>
  )
}
