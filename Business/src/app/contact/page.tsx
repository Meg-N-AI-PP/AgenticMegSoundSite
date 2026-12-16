import { Suspense } from 'react'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/config/site'
import { InquiryForm } from '@/components/forms/InquiryForm'
import { BookingLink } from '@/components/forms/BookingLink'
import { PageHero } from '@/components/sections/PageHero'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { Icon } from '@/components/ui/Icon'
import { Card, CheckList, Container } from '@/components/ui/primitives'

export const metadata = pageMetadata({
  title: 'Let’s talk',
  description: 'Discuss your Dynamics 365, Power Platform, AI or Replit project, or request a technical assessment.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <PageHero
        id="contact-title"
        eyebrow="Let’s talk"
        title="Discuss your project"
        intro="Tell us what you’re trying to achieve. We’ll reply with next steps, usually a short discovery conversation."
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Let’s Talk', path: '/contact' }]}
      />
      <Container className="grid gap-10 py-14 lg:grid-cols-[1.6fr_1fr]">
        <Card className="p-6 sm:p-10 lg:self-start">
          <Suspense fallback={<p className="text-fg-2">Loading form…</p>}>
            <InquiryForm />
          </Suspense>
        </Card>
        <aside className="space-y-6">
          <Card>
            <h2 className="font-display text-lg font-semibold text-fg">What happens next</h2>
            <CheckList
              className="mt-4 text-sm"
              items={['We review your inquiry and reply by email', 'A short discovery call to understand your goals', 'A proposal with scope, estimate and milestones']}
            />
          </Card>
          <Card>
            <h2 className="font-display text-lg font-semibold text-fg">Prefer another way?</h2>
            <div className="mt-4 space-y-4">
              {site.contactEmail ? (
                <a href={`mailto:${site.contactEmail}`} className="flex items-center gap-2 text-sm font-semibold text-accent">
                  <Icon name="mail" className="size-4" /> {site.contactEmail}
                </a>
              ) : (
                <p className="text-sm text-muted">Direct business email to be confirmed.</p>
              )}
              <BookingLink />
            </div>
          </Card>
          <Card className="border-dashed">
            <h2 className="font-display text-lg font-semibold text-fg">Interested in MAI?</h2>
            <p className="mt-2 text-sm text-fg-2">Early access and product demos are handled on the MAI website.</p>
            <ExternalLink to="maiEarlyAccess" event="click_mai" location="contact" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-mai">
              MAI early access
            </ExternalLink>
          </Card>
        </aside>
      </Container>
    </>
  )
}
