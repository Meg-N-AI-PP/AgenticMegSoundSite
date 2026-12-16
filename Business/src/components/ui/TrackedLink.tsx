'use client'

import Link from 'next/link'
import type { ComponentProps } from 'react'
import { track, type AnalyticsEvent } from '@/lib/analytics'

/** Internal link that records an analytics event on click. */
export function TrackedLink({
  event,
  eventProps,
  onClick,
  ...rest
}: ComponentProps<typeof Link> & { event: AnalyticsEvent; eventProps?: Record<string, string> }) {
  return (
    <Link
      {...rest}
      onClick={(e) => {
        track(event, eventProps)
        onClick?.(e)
      }}
    />
  )
}
