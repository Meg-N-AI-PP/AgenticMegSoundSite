import { afterEach, describe, expect, it, vi } from 'vitest'
import { createHmac } from 'node:crypto'
import { buildLead, deliverLead, isDuplicate, LeadDeliveryError, rememberDelivered } from '@/lib/leads'
import type { Inquiry } from '@/lib/inquiry-schema'

const inquiry: Inquiry = {
  fullName: 'Alex Smith',
  email: 'Alex@Example.com',
  company: 'Contoso',
  service: 'power-platform',
  requirements: 'Automate our procurement approvals end to end.',
  timeline: '',
  inquiryType: 'assessment',
  privacyAccepted: true,
}

afterEach(() => vi.restoreAllMocks())

describe('buildLead', () => {
  it('normalises email, sets source and status, drops empty timeline', () => {
    const lead = buildLead(inquiry, new Date('2026-12-16T00:00:00Z'))
    expect(lead.contact.email).toBe('alex@example.com')
    expect(lead).toMatchObject({ source: 'website', status: 'new', timeline: null, inquiryType: 'assessment', receivedAt: '2026-12-16T00:00:00.000Z' })
  })
})

describe('duplicates', () => {
  it('only treats an inquiry as duplicate after it was delivered', () => {
    const i = { ...inquiry, requirements: 'Unique requirement text for dedupe test.' }
    expect(isDuplicate(i)).toBe(false)
    expect(isDuplicate(i)).toBe(false)
    rememberDelivered(i)
    expect(isDuplicate(i)).toBe(true)
  })
})

describe('deliverLead', () => {
  const lead = buildLead(inquiry)

  it('logs in development when no webhook is configured', async () => {
    vi.spyOn(console, 'info').mockImplementation(() => {})
    await expect(deliverLead(lead, { NODE_ENV: 'development' } as NodeJS.ProcessEnv)).resolves.toEqual({ delivered: 'dev-log' })
  })

  it('fails in production when no webhook is configured', async () => {
    await expect(deliverLead(lead, { NODE_ENV: 'production' } as NodeJS.ProcessEnv)).rejects.toMatchObject({ reason: 'not-configured' })
  })

  it('posts signed JSON to the webhook', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 202 }))
    await deliverLead(lead, { NODE_ENV: 'production', LEAD_WEBHOOK_URL: 'https://hooks.example.com/lead', LEAD_WEBHOOK_SECRET: 's3cret' } as NodeJS.ProcessEnv)
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe('https://hooks.example.com/lead')
    const body = init!.body as string
    expect(JSON.parse(body).id).toBe(lead.id)
    expect((init!.headers as Record<string, string>)['x-lead-signature']).toBe(createHmac('sha256', 's3cret').update(body).digest('hex'))
  })

  it('raises an upstream error on a non-2xx response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 500 }))
    const p = deliverLead(lead, { NODE_ENV: 'production', LEAD_WEBHOOK_URL: 'https://hooks.example.com/lead' } as NodeJS.ProcessEnv)
    await expect(p).rejects.toBeInstanceOf(LeadDeliveryError)
    await expect(p).rejects.toMatchObject({ reason: 'upstream' })
  })
})
