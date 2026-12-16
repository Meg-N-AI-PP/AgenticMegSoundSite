'use client'

import { useEffect } from 'react'
import { track, type AnalyticsEvent } from '@/lib/analytics'

/** Fires a page-view style analytics event once on mount. */
export function ViewEvent({ event, id }: { event: AnalyticsEvent; id: string }) {
  useEffect(() => {
    track(event, { id })
  }, [event, id])
  return null
}
