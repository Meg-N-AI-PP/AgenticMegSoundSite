import { createHash, createHmac, randomUUID } from 'node:crypto'
import type { Inquiry } from './inquiry-schema'

/** Payload delivered to the lead store (CRM / Dataverse via webhook). */
export interface LeadPayload {
  id: string
  receivedAt: string
  source: 'website'
  inquiryType: Inquiry['inquiryType']
  service: string
  status: 'new'
  contact: { fullName: string; email: string; company: string }
  requirements: string
  timeline: string | null
  privacyAccepted: true
}

export function buildLead(input: Inquiry, now = new Date()): LeadPayload {
  return {
    id: randomUUID(),
    receivedAt: now.toISOString(),
    source: 'website',
    inquiryType: input.inquiryType,
    service: input.service,
    status: 'new',
    contact: { fullName: input.fullName, email: input.email.toLowerCase(), company: input.company },
    requirements: input.requirements,
    timeline: input.timeline || null,
    privacyAccepted: true,
  }
}

/** Duplicate detection: the same email + message within 24h is delivered once. */
const recent = new Map<string, number>()
const DEDUPE_MS = 24 * 60 * 60 * 1000

function dedupeKey(input: Inquiry): string {
  return createHash('sha256').update(`${input.email.toLowerCase()}|${input.requirements}`).digest('hex')
}

export function isDuplicate(input: Inquiry, now = Date.now()): boolean {
  for (const [k, t] of recent) if (now - t > DEDUPE_MS) recent.delete(k)
  return recent.has(dedupeKey(input))
}

/** Call only after successful delivery, so a failed attempt can be retried. */
export function rememberDelivered(input: Inquiry, now = Date.now()): void {
  recent.set(dedupeKey(input), now)
}

export class LeadDeliveryError extends Error {
  constructor(
    message: string,
    readonly reason: 'not-configured' | 'upstream' | 'timeout',
  ) {
    super(message)
  }
}

/**
 * Deliver a lead to the configured webhook (e.g. a Power Automate HTTP flow
 * that creates the Dataverse lead, emails an acknowledgement and posts to Teams).
 * In development without a webhook, the lead is logged in redacted form.
 */
export async function deliverLead(lead: LeadPayload, env = process.env): Promise<{ delivered: 'webhook' | 'dev-log' }> {
  const url = env.LEAD_WEBHOOK_URL?.trim()
  if (!url) {
    if (env.NODE_ENV !== 'production') {
      console.info('[lead] No LEAD_WEBHOOK_URL configured; dev mode, not delivered:', {
        id: lead.id,
        service: lead.service,
        inquiryType: lead.inquiryType,
      })
      return { delivered: 'dev-log' }
    }
    throw new LeadDeliveryError('Lead webhook is not configured', 'not-configured')
  }

  const body = JSON.stringify(lead)
  const headers: Record<string, string> = { 'content-type': 'application/json' }
  const secret = env.LEAD_WEBHOOK_SECRET?.trim()
  if (secret) headers['x-lead-signature'] = createHmac('sha256', secret).update(body).digest('hex')

  let res: Response
  try {
    res = await fetch(url, { method: 'POST', headers, body, signal: AbortSignal.timeout(10_000) })
  } catch (err) {
    const timeout = err instanceof Error && err.name === 'TimeoutError'
    throw new LeadDeliveryError(timeout ? 'Lead webhook timed out' : 'Lead webhook request failed', timeout ? 'timeout' : 'upstream')
  }
  if (!res.ok) throw new LeadDeliveryError(`Lead webhook responded ${res.status}`, 'upstream')
  return { delivered: 'webhook' }
}
