import { mission, team, vision, whyChooseUs } from '@/content/company'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/config/site'
import { CtaBand, EngagementModels } from '@/components/sections/blocks'
import { PageHero } from '@/components/sections/PageHero'
import { Icon } from '@/components/ui/Icon'
import { Badge, Card, DraftBadge, Section, SectionHeading, TextLink } from '@/components/ui/primitives'

export const metadata = pageMetadata({
  title: 'About us',
  description: 'Our mission, team, delivery approach and verified credentials.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <PageHero
        id="about-title"
        eyebrow="About us"
        title="Microsoft expertise. AI-powered innovation."
        intro={mission}
        crumbs={[{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }]}
      />

      <Section labelledBy="mv-title">
        <h2 id="mv-title" className="sr-only">Mission and vision</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Mission</p>
            <p className="mt-3 font-display text-xl font-semibold text-fg">{mission}</p>
          </Card>
          <Card className="p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Vision</p>
            <p className="mt-3 font-display text-xl font-semibold text-fg">{vision}</p>
          </Card>
        </div>
      </Section>

      <Section tone="subtle" labelledBy="team-title">
        <SectionHeading id="team-title" eyebrow="Team" title="The people behind the work" intro="Only verified certifications and actual partnership status are listed." />
        <ul className="grid gap-6 md:grid-cols-2">
          {team.map((m) => (
            <li key={m.name}>
              <Card className="h-full p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl font-semibold text-fg">{m.name}</h3>
                  {m.draft ? <DraftBadge /> : null}
                </div>
                <p className="text-sm font-medium text-accent">{m.role}</p>
                <p className="mt-4 text-fg-2">{m.bio}</p>
                {m.certifications.length ? (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {m.certifications.map((c) => <li key={c}><Badge tone="accent">{c}</Badge></li>)}
                  </ul>
                ) : null}
                {m.linkedin ? (
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-fg-2 hover:text-fg">
                    <Icon name="linkedin" className="size-4" /> LinkedIn profile<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="values-title">
        <SectionHeading id="values-title" eyebrow="How we work" title="Delivery, ownership and support" />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((w) => (
            <li key={w.title} className="border-t border-line pt-5">
              <h3 className="font-display text-lg font-semibold text-fg">{w.title}</h3>
              <p className="mt-2 text-sm text-fg-2">{w.description}</p>
            </li>
          ))}
        </ul>
        <TextLink href="/our-approach" className="mt-10">See our delivery approach</TextLink>
      </Section>

      <Section tone="subtle" labelledBy="eng-title">
        <SectionHeading id="eng-title" eyebrow="Engagement models" title="Two clear ways to work together" />
        <EngagementModels />
      </Section>

      <Section labelledBy="company-title">
        <SectionHeading id="company-title" eyebrow="Company" title="Company information" />
        <dl className="grid gap-4 sm:grid-cols-3">
          {[
            ['Company name', site.isNamePlaceholder ? null : site.name],
            ['Location', site.location],
            ['Contact', site.contactEmail],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-line bg-elevated p-5">
              <dt className="text-sm text-muted">{k}</dt>
              <dd className="mt-1 font-semibold text-fg">{v ?? <span className="font-normal text-muted">To be confirmed</span>}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CtaBand location="about" />
    </>
  )
}
