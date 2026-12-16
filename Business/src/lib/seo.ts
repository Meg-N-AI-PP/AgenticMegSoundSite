import type { Metadata } from 'next'
import { site } from '@/config/site'

export function absoluteUrl(path = '/'): string {
  return new URL(path, site.url).toString()
}

/** Per-page metadata with canonical URL and Open Graph defaults. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: 'website', siteName: site.name },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: site.url,
    description: site.description,
    ...(site.contactEmail ? { email: site.contactEmail } : {}),
    ...(site.linkedinUrl ? { sameAs: [site.linkedinUrl] } : {}),
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function serviceJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: absoluteUrl(path),
    provider: { '@type': 'Organization', name: site.name, url: site.url },
  }
}
