import { describe, expect, it } from 'vitest'
import { inquirySchema } from '@/lib/inquiry-schema'

const valid = {
  fullName: 'Alex Smith',
  email: 'alex@example.com',
  company: 'Contoso',
  service: 'dynamics-365',
  requirements: 'We need to customise our Customer Service case routing.',
  timeline: '',
  inquiryType: 'project',
  privacyAccepted: true,
  website: '',
}

describe('inquirySchema', () => {
  it('accepts a valid inquiry and trims values', () => {
    const r = inquirySchema.safeParse({ ...valid, fullName: '  Alex Smith  ' })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.fullName).toBe('Alex Smith')
  })

  it.each([
    ['fullName', 'A'],
    ['email', 'not-an-email'],
    ['company', ''],
    ['service', 'staffing'],
    ['requirements', 'too short'],
    ['privacyAccepted', false],
    ['inquiryType', 'other'],
    ['timeline', 'next-decade'],
  ])('rejects invalid %s', (field, value) => {
    const r = inquirySchema.safeParse({ ...valid, [field]: value })
    expect(r.success).toBe(false)
    if (!r.success) expect(r.error.issues[0].path[0]).toBe(field)
  })

  it('rejects a filled honeypot', () => {
    expect(inquirySchema.safeParse({ ...valid, website: 'http://spam' }).success).toBe(false)
  })

  it('defaults inquiryType to project', () => {
    const { inquiryType: _ignored, ...rest } = valid
    const r = inquirySchema.safeParse(rest)
    expect(r.success && r.data.inquiryType).toBe('project')
  })
})
