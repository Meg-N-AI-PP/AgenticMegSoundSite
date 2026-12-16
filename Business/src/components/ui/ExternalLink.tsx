'use client'

import type { ReactNode } from 'react'
import { externalLinks, type ExternalLinkKey } from '@/config/site'
import { track, type AnalyticsEvent } from '@/lib/analytics'
import { Icon } from './Icon'
import { cx } from './primitives'

/**
 * Link to a configured external destination (MAI, D365 VN).
 * When the URL is not configured, renders a non-interactive, clearly
 * labelled preview state instead of a placeholder link (plan section 16).
 */
export function ExternalLink({
  to,
  children,
  className,
  event,
  location,
  showIcon = true,
}: {
  to: ExternalLinkKey
  children: ReactNode
  className?: string
  event?: AnalyticsEvent
  /** Where on the page the link sits, for analytics. */
  location?: string
  showIcon?: boolean
}) {
  const href = externalLinks[to]

  if (!href) {
    return (
      <span
        className={cx(className, 'cursor-not-allowed opacity-70')}
        aria-disabled="true"
        title="Link not configured yet (preview)"
      >
        {children}
        <span className="ml-1.5 inline-block w-fit rounded border border-dashed border-current px-1 text-[0.65rem] font-medium uppercase tracking-wide">
          Soon
        </span>
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => event && track(event, { location })}
    >
      {children}
      {showIcon ? <Icon name="external" className="size-3.5" /> : null}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
