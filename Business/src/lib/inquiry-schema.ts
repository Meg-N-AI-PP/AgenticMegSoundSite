import { z } from 'zod'
import { serviceInterestOptions } from '@/content/services'

export const serviceValues = serviceInterestOptions.map((o) => o.value) as [string, ...string[]]

export const timelineOptions = [
  { value: 'asap', label: 'As soon as possible' },
  { value: '1-3-months', label: 'Within 1–3 months' },
  { value: '3-6-months', label: 'Within 3–6 months' },
  { value: 'exploring', label: 'Just exploring' },
] as const

const timelineValues = timelineOptions.map((o) => o.value) as [string, ...string[]]

/**
 * Inquiry form schema, shared by the client form and the /api/inquiry route.
 * Deliberately asks for no sensitive data (plan section 12).
 */
export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, { error: 'Please enter your full name.' }).max(120, { error: 'Please keep your name under 120 characters.' }),
  email: z.string().trim().pipe(z.email({ error: 'Please enter a valid business email address.' })).pipe(z.string().max(254)),
  company: z.string().trim().min(1, { error: 'Please enter your company name.' }).max(160, { error: 'Please keep the company name under 160 characters.' }),
  service: z.enum(serviceValues, { error: 'Please choose the service you are interested in.' }),
  requirements: z
    .string()
    .trim()
    .min(20, { error: 'Please describe your needs in at least 20 characters.' })
    .max(4000, { error: 'Please keep your description under 4,000 characters.' }),
  timeline: z.union([z.enum(timelineValues), z.literal('')]).optional(),
  inquiryType: z.enum(['project', 'assessment']).default('project'),
  privacyAccepted: z.literal(true, { error: 'Please confirm you have read the privacy notice.' }),
  /** Honeypot: must stay empty. Hidden from people and assistive tech. */
  website: z.string().max(0).optional().or(z.literal('')),
  /** ms between form render and submit; very fast submissions are treated as bots. */
  elapsedMs: z.number().int().nonnegative().optional(),
})

export type InquiryInput = z.input<typeof inquirySchema>
export type Inquiry = z.output<typeof inquirySchema>
