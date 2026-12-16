import { describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'
import { POST } from '@/app/api/inquiry/route'

function req(body: unknown, headers: Record<string, string> = {}) {
  return new NextRequest('http://localhost:3000/api/inquiry', {
    method: 'POST',
    headers: { 'content-type': 'application/json', host: 'localhost:3000', 'x-forwarded-for': headers.ip ?? '10.0.0.1', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

const valid = {
  fullName: 'Alex Smith',
  email: 'alex@example.com',
  company: 'Contoso',
  service: 'replit',
  requirements: 'Our Replit app needs CI/CD and a production deployment.',
  inquiryType: 'project',
  privacyAccepted: true,
  website: '',
  elapsedMs: 10_000,
}

describe('POST /api/inquiry', () => {
  it('accepts a valid inquiry (dev delivery)', async () => {
    vi.spyOn(console, 'info').mockImplementation(() => {})
    const res = await POST(req(valid, { ip: '10.0.0.2' }))
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.ok).toBe(true)
    expect(json.reference).toMatch(/^[0-9a-f]{8}$/)
  })

  it('returns field errors for invalid input', async () => {
    const res = await POST(req({ ...valid, email: 'bad' }, { ip: '10.0.0.3' }))
    expect(res.status).toBe(422)
    expect((await res.json()).fieldErrors.email).toBeTruthy()
  })

  it('silently accepts honeypot and too-fast submissions without delivering', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {})
    expect((await POST(req({ ...valid, website: 'x' }, { ip: '10.0.0.4' }))).status).toBe(200)
    expect((await POST(req({ ...valid, elapsedMs: 100 }, { ip: '10.0.0.4' }))).status).toBe(200)
    expect(info).not.toHaveBeenCalled()
  })

  it('rejects cross-origin posts and wrong content types', async () => {
    expect((await POST(req(valid, { origin: 'https://evil.example', ip: '10.0.0.5' }))).status).toBe(403)
    expect((await POST(req(valid, { 'content-type': 'text/plain', ip: '10.0.0.5' }))).status).toBe(415)
  })

  it('rejects malformed JSON', async () => {
    expect((await POST(req('{not json', { ip: '10.0.0.6' }))).status).toBe(400)
  })

  it('rate limits repeated requests from one client', async () => {
    const statuses = []
    for (let i = 0; i < 6; i++) statuses.push((await POST(req({ ...valid, email: 'bad' }, { ip: '10.0.0.9' }))).status)
    expect(statuses.slice(0, 5).every((s) => s === 422)).toBe(true)
    expect(statuses[5]).toBe(429)
  })
})
