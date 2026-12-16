import type { MetadataRoute } from 'next'
import { allServicePages } from '@/content/services'
import { caseStudies } from '@/content/case-studies'
import { absoluteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ['/', '/services', '/case-studies', '/about', '/our-approach', '/contact']
  return [
    ...staticPaths.map((p) => ({ url: absoluteUrl(p), changeFrequency: 'monthly' as const, priority: p === '/' ? 1 : 0.7 })),
    ...allServicePages.map((s) => ({ url: absoluteUrl(s.href), changeFrequency: 'monthly' as const, priority: 0.8 })),
    // Draft outlines are excluded until approved.
    ...caseStudies
      .filter((c) => c.status !== 'draft-outline')
      .map((c) => ({ url: absoluteUrl(`/case-studies/${c.slug}`), changeFrequency: 'yearly' as const, priority: 0.6 })),
  ]
}
