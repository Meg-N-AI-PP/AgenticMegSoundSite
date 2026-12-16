/**
 * Privacy-conscious analytics shim (plan section 15).
 *
 * Events are pushed to window.dataLayer (for GTM / GA4 / Clarity if the
 * business later adds one) and dispatched as a DOM CustomEvent. Nothing is
 * sent anywhere unless a tag manager is installed. Never pass personal data
 * or form message contents.
 */

export type AnalyticsEvent =
  | 'view_service'
  | 'view_case_study'
  | 'click_primary_cta'
  | 'click_mai'
  | 'click_blog'
  | 'begin_inquiry'
  | 'submit_inquiry_success'
  | 'submit_inquiry_error'
  | 'book_consultation'

type Props = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

export function track(event: AnalyticsEvent, props: Props = {}): void {
  if (typeof window === 'undefined') return
  const payload = { event, ...props }
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push(payload)
  window.dispatchEvent(new CustomEvent('analytics', { detail: payload }))
  if (process.env.NODE_ENV === 'development') console.debug('[analytics]', payload)
}
