import Link from 'next/link'
import { services, getService } from '@/content/services'
import { caseStudiesBySlugs, featuredCaseStudySlugs } from '@/content/case-studies'
import { businessChallenges, technologies, whyChooseUs } from '@/content/company'
import { EcosystemVisual } from '@/components/sections/EcosystemVisual'
import { CaseStudyCard, CtaBand, DeliveryLifecycle, EngagementModels, MaiBlock, ServiceCard } from '@/components/sections/blocks'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { Icon } from '@/components/ui/Icon'
import { buttonClass, Container, Eyebrow, Section, SectionHeading } from '@/components/ui/primitives'

export default function HomePage() {
  const [primaryA, primaryB, ...otherServices] = services
  const featured = caseStudiesBySlugs(featuredCaseStudySlugs)

  return (
    <>
      {/* 01 / Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:56px_56px] opacity-40 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]"
        />
        <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Eyebrow>Your trusted Microsoft &amp; AI technology partner</Eyebrow>
            <h1 id="hero-title" className="mt-5 font-display text-5xl font-bold text-fg sm:text-6xl">
              Build smarter.
              <br />
              <span className="text-fg-2">Deliver with confidence.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-fg-2">
              Transform your business with Dynamics 365, Power Platform and intelligent AI solutions. We combine enterprise
              expertise and modern engineering to deliver connected, maintainable solutions with greater confidence in cost and
              timeline.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <TrackedLink href="/contact" event="click_primary_cta" eventProps={{ location: 'hero' }} className={buttonClass('primary')}>
                Discuss Your Project <Icon name="arrow-right" className="size-4" />
              </TrackedLink>
              <Link href="#services" className={buttonClass('secondary')}>
                Explore Our Services
              </Link>
            </div>
          </div>
          <EcosystemVisual />
        </Container>
      </section>

      {/* 02 / Technology expertise */}
      <section aria-labelledby="tech-title" className="border-b border-line py-10">
        <Container>
          <h2 id="tech-title" className="text-center text-sm font-medium text-muted">
            Technologies we work with
          </h2>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {technologies.map((t) => (
              <li key={t} className="font-display text-base font-semibold text-fg-2">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-center text-xs text-muted">Product names are shown for reference only and do not imply partnership.</p>
        </Container>
      </section>

      {/* 03 / Business challenges */}
      <Section labelledBy="challenges-title">
        <SectionHeading id="challenges-title" eyebrow="Where to start" title="What do you need to solve?" intro="Choose the challenge closest to yours." />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {businessChallenges.map((c) => {
            const inner = (
              <>
                <span className="font-semibold text-fg">{c.need}</span>
                <span className="mt-1 flex items-center gap-1.5 text-sm text-accent">
                  {c.service === 'mai' ? 'MAI product website' : getService(c.service)?.name}
                  <Icon name={c.service === 'mai' ? 'external' : 'arrow-right'} className="size-3.5" />
                </span>
              </>
            )
            const cls = 'flex min-h-20 flex-col justify-center rounded-xl border border-line bg-elevated px-5 py-4 hover:border-accent'
            return (
              <li key={c.need}>
                {c.service === 'mai' ? (
                  <ExternalLink to="mai" className={cls} event="click_mai" location="home-challenges" showIcon={false}>
                    {inner}
                  </ExternalLink>
                ) : (
                  <Link href={getService(c.service)!.href} className={cls}>
                    {inner}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </Section>

      {/* 04 / Services overview */}
      <Section id="services" tone="subtle" labelledBy="services-title">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title="Microsoft expertise, end to end"
          intro="Dynamics 365 and Power Platform at the core, supported by AI, integration, engineering and ongoing support."
        />
        <div className="grid gap-5 md:grid-cols-2">
          <ServiceCard service={primaryA} headline={primaryA.cardHeadline} featured />
          <ServiceCard service={primaryB} headline={primaryB.cardHeadline} featured />
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {otherServices.map((s) => (
            <ServiceCard key={s.slug} service={s} headline={s.cardHeadline} />
          ))}
        </div>
      </Section>

      {/* 05 / Connected ecosystem */}
      <Section labelledBy="ecosystem-title">
        <SectionHeading
          id="ecosystem-title"
          eyebrow="Connected ecosystem"
          title="One connected foundation, not disconnected tools"
          intro="Every solution is tailored. Not every component is required. We use what fits your business."
        />
        <ConnectedEcosystem />
      </Section>

      {/* 06 / Why choose us */}
      <Section tone="subtle" labelledBy="why-title">
        <SectionHeading id="why-title" eyebrow="Why choose us" title="Expertise you can rely on, solutions you can own" />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((w) => (
            <li key={w.title} className="border-t border-line pt-5">
              <h3 className="font-display text-lg font-semibold text-fg">{w.title}</h3>
              <p className="mt-2 text-sm text-fg-2">{w.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 07 / Case studies */}
      <Section labelledBy="cases-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="cases-title" eyebrow="Case studies" title="Real problems, practical solutions" />
          <Link href="/case-studies" className="mb-10 inline-flex items-center gap-1.5 text-sm font-semibold text-accent sm:mb-14">
            All case studies <Icon name="arrow-right" className="size-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {featured.map((c) => (
            <CaseStudyCard key={c.slug} study={c} />
          ))}
        </div>
      </Section>

      {/* 08 / MAI introduction */}
      <Section tone="subtle" labelledBy="mai-heading">
        <MaiBlock />
      </Section>

      {/* 09 / Delivery approach */}
      <Section labelledBy="approach-title">
        <SectionHeading
          id="approach-title"
          eyebrow="Delivery approach"
          title="Discover → Design → Build → Validate → Deploy → Support"
          intro="A transparent lifecycle with clear deliverables and human review at every stage."
        />
        <DeliveryLifecycle />
      </Section>

      {/* 10 / Engagement models */}
      <Section tone="subtle" labelledBy="engagement-title">
        <SectionHeading id="engagement-title" eyebrow="Engagement models" title="Two clear ways to work together" />
        <EngagementModels />
      </Section>

      {/* 11 / Insights & Blog */}
      <Section labelledBy="insights-title">
        <div className="flex flex-col gap-6 rounded-3xl border border-line bg-elevated p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div className="max-w-2xl">
            <Eyebrow>Insights &amp; Blog</Eyebrow>
            <h2 id="insights-title" className="mt-3 font-display text-2xl font-semibold text-fg sm:text-3xl">
              Practical Dynamics 365 and Power Platform knowledge on D365 VN
            </h2>
            <p className="mt-3 text-fg-2">Technical articles, guides and lessons learned, published on our dedicated blog.</p>
          </div>
          <ExternalLink to="d365vn" className={buttonClass('secondary', 'shrink-0')} event="click_blog" location="home-insights">
            Visit D365 VN
          </ExternalLink>
        </div>
      </Section>

      {/* 12 / Final CTA */}
      <CtaBand location="home-final" />
    </>
  )
}

function ConnectedEcosystem() {
  const layers = [
    {
      title: 'Experiences',
      items: [
        { name: 'CRM', detail: 'Dynamics 365 Sales & Customer Service' },
        { name: 'Business applications', detail: 'Power Apps · Power Pages' },
        { name: 'Collaboration', detail: 'Microsoft 365 · Teams · SharePoint' },
      ],
    },
    {
      title: 'Connected data & integration',
      items: [
        { name: 'Dataverse', detail: 'Shared, secure business data' },
        { name: 'Microsoft Fabric', detail: 'Analytics and data engineering' },
        { name: 'Connectors & APIs', detail: 'Power Automate · REST · webhooks' },
      ],
    },
    {
      title: 'Intelligence & governance',
      items: [
        { name: 'AI & Copilot', detail: 'Agents, assistants, AI workflows' },
        { name: 'Azure', detail: 'Cloud services, identity, governance' },
      ],
    },
  ]
  return (
    <ol className="space-y-3">
      {layers.map((layer, i) => (
        <li key={layer.title} className="grid gap-3 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-[13rem_1fr] sm:items-center sm:p-5">
          <p className="flex items-center gap-3 px-1 text-sm font-semibold text-fg">
            <span className="grid size-7 place-items-center rounded-full bg-accent-soft font-mono text-xs text-accent" aria-hidden="true">
              {i + 1}
            </span>
            {layer.title}
          </p>
          <ul className="grid gap-3 sm:grid-cols-3">
            {layer.items.map((it) => (
              <li key={it.name} className="rounded-xl border border-line bg-elevated px-4 py-3">
                <p className="text-sm font-semibold text-fg">{it.name}</p>
                <p className="text-xs text-fg-2">{it.detail}</p>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
