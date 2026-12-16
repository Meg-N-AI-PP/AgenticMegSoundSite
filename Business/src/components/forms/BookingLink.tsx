'use client'

import { site } from '@/config/site'
import { track } from '@/lib/analytics'
import { Icon } from '@/components/ui/Icon'
import { buttonClass } from '@/components/ui/primitives'

export function BookingLink() {
  if (!site.bookingUrl) {
    return <p className="text-sm text-muted">Online consultation booking will be available once the calendar link is configured.</p>
  }
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('book_consultation', { location: 'contact' })}
      className={buttonClass('secondary', 'w-full')}
    >
      <Icon name="calendar" className="size-4" /> Book a consultation
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
