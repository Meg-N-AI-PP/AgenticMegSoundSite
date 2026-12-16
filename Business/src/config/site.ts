/**
 * Central site configuration.
 *
 * Every business fact the plan lists as an open decision (company name,
 * domain, contact, MAI / D365 VN URLs, booking link) is read from an
 * environment variable. When a value is missing the UI shows a clearly
 * labelled placeholder instead of a dead or fake link.
 */

function env(value: string | undefined): string | null {
  const v = value?.trim()
  return v ? v : null
}

/** Accept only absolute http(s) URLs so a typo never becomes a broken link. */
function url(value: string | undefined): string | null {
  const v = env(value)
  if (!v) return null
  try {
    const u = new URL(v)
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : null
  } catch {
    return null
  }
}

const companyName = env(process.env.NEXT_PUBLIC_COMPANY_NAME)

export const site = {
  /** Display name. Placeholder until the brand is approved. */
  name: companyName ?? 'Your Brand',
  isNamePlaceholder: companyName === null,
  tagline: 'Microsoft expertise. AI-powered innovation.',
  description:
    'Dynamics 365, Power Platform and AI consulting. We combine Microsoft ecosystem expertise with modern engineering to deliver connected, maintainable solutions with greater confidence in cost and timeline.',
  url: url(process.env.NEXT_PUBLIC_SITE_URL) ?? 'http://localhost:3000',
  location: env(process.env.NEXT_PUBLIC_COMPANY_LOCATION),
  contactEmail: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  bookingUrl: url(process.env.NEXT_PUBLIC_BOOKING_URL),
  linkedinUrl: url(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  showDraftBadges: process.env.NEXT_PUBLIC_SHOW_DRAFT_BADGES !== 'false',
} as const

/** External destinations. `null` = not configured → render preview state. */
export const externalLinks = {
  mai: url(process.env.NEXT_PUBLIC_MAI_URL),
  maiEarlyAccess:
    url(process.env.NEXT_PUBLIC_MAI_EARLY_ACCESS_URL) ?? url(process.env.NEXT_PUBLIC_MAI_URL),
  d365vn: url(process.env.NEXT_PUBLIC_D365VN_URL),
} as const

export type ExternalLinkKey = keyof typeof externalLinks
