import { NextResponse, type NextRequest } from 'next/server'
import { inquirySchema } from '@/lib/inquiry-schema'
import { createRateLimiter } from '@/lib/rate-limit'
import { buildLead, deliverLead, isDuplicate, LeadDeliveryError, rememberDelivered } from '@/lib/leads'

const MAX_BODY_BYTES = 16 * 1024
const MIN_FILL_MS = 2500
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 })

function json(status: number, body: Record<string, unknown>, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } })
}

function clientKey(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return fwd || req.headers.get('x-real-ip') || 'unknown'
}

/** Reject cross-site form posts: Origin, when present, must match the request host. */
function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin')
  if (!origin) return true
  try {
    return new URL(origin).host === (req.headers.get('x-forwarded-host') ?? req.headers.get('host'))
  } catch {
    return false
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json(403, { ok: false, error: 'Forbidden.' })
  if (!req.headers.get('content-type')?.includes('application/json')) {
    return json(415, { ok: false, error: 'Unsupported content type.' })
  }

  const rate = limiter(clientKey(req))
  if (!rate.allowed) {
    return json(429, { ok: false, error: 'Too many requests. Please try again later.' }, { 'retry-after': String(rate.retryAfterSec) })
  }

  const raw = await req.text()
  if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: 'Request too large.' })

  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return json(400, { ok: false, error: 'Invalid request.' })
  }

  // Honeypot / time-trap: pretend success so bots learn nothing.
  const probe = data as { website?: unknown; elapsedMs?: unknown }
  if ((typeof probe?.website === 'string' && probe.website.length > 0) || (typeof probe?.elapsedMs === 'number' && probe.elapsedMs < MIN_FILL_MS)) {
    return json(200, { ok: true })
  }

  const parsed = inquirySchema.safeParse(data)
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form')
      fieldErrors[key] ??= issue.message
    }
    return json(422, { ok: false, error: 'Please check the highlighted fields.', fieldErrors })
  }

  if (isDuplicate(parsed.data)) return json(200, { ok: true, duplicate: true })

  const lead = buildLead(parsed.data)
  try {
    await deliverLead(lead)
    rememberDelivered(parsed.data)
    return json(200, { ok: true, reference: lead.id.slice(0, 8) })
  } catch (err) {
    // Log the failure without personal data or secrets.
    const reason = err instanceof LeadDeliveryError ? err.reason : 'unknown'
    console.error('[lead] delivery failed', { id: lead.id, service: lead.service, reason })
    return json(502, { ok: false, error: 'We could not send your inquiry right now. Please try again or email us directly.' })
  }
}

export function GET() {
  return json(405, { ok: false, error: 'Method not allowed.' }, { allow: 'POST' })
}
