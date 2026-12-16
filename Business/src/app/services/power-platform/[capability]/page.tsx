import { notFound } from 'next/navigation'
import { getPowerPlatformCapability, getService, powerPlatformCapabilities } from '@/content/services'
import { pageMetadata } from '@/lib/seo'
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate'

export const dynamicParams = false

export function generateStaticParams() {
  return powerPlatformCapabilities.map((c) => ({ capability: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ capability: string }> }) {
  const page = getPowerPlatformCapability((await params).capability)
  if (!page) return {}
  return pageMetadata({ title: `${page.name} consulting and development`, description: page.summary, path: page.href })
}

export default async function PowerPlatformCapabilityPage({ params }: { params: Promise<{ capability: string }> }) {
  const page = getPowerPlatformCapability((await params).capability)
  const parent = getService('power-platform')!
  if (!page) notFound()
  return (
    <ServicePageTemplate
      service={page}
      inquirySlug="power-platform"
      parent={{ name: parent.name, href: parent.href }}
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: parent.name, path: parent.href },
        { name: page.name, path: page.href },
      ]}
    />
  )
}
