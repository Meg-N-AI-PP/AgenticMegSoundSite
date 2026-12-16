import { notFound } from 'next/navigation'
import { getService, services } from '@/content/services'
import { pageMetadata } from '@/lib/seo'
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate'

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug)
  if (!service) return {}
  return pageMetadata({ title: `${service.name} services`, description: service.summary, path: service.href })
}

export default async function ServiceCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug)
  if (!service) notFound()
  return (
    <ServicePageTemplate
      service={service}
      inquirySlug={service.slug}
      childPages={service.children}
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: service.name, path: service.href },
      ]}
    />
  )
}
