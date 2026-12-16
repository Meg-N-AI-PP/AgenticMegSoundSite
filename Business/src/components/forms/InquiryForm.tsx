'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { inquirySchema, serviceValues, timelineOptions, type Inquiry, type InquiryInput } from '@/lib/inquiry-schema'
import { serviceInterestOptions } from '@/content/services'
import { site } from '@/config/site'
import { track } from '@/lib/analytics'
import { Icon } from '@/components/ui/Icon'
import { buttonClass, cx } from '@/components/ui/primitives'

type Status = { kind: 'idle' } | { kind: 'success'; reference?: string } | { kind: 'error'; message: string }

const inputClass =
  'mt-1.5 block w-full rounded-lg border border-line bg-elevated px-3.5 py-2.5 text-fg placeholder:text-muted focus-visible:border-accent aria-[invalid=true]:border-danger'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-sm text-danger">
      <span aria-hidden="true">!</span> {message}
    </p>
  )
}

export function InquiryForm() {
  const params = useSearchParams()
  const presetService = params.get('service')
  const presetType = params.get('type') === 'assessment' ? 'assessment' : 'project'
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const startedAt = useRef<number>(0)
  const began = useRef(false)
  const resultRef = useRef<HTMLDivElement>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput, unknown, Inquiry>({
    resolver: zodResolver(inquirySchema),
    mode: 'onTouched',
    defaultValues: {
      service: (presetService && serviceValues.includes(presetService) ? presetService : '') as InquiryInput['service'],
      inquiryType: presetType,
      timeline: '',
      website: '',
    },
  })

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  useEffect(() => {
    if (status.kind !== 'idle') resultRef.current?.focus()
  }, [status])

  const onFirstFocus = () => {
    if (began.current) return
    began.current = true
    track('begin_inquiry', { service: presetService ?? undefined })
  }

  const onSubmit = async (values: Inquiry) => {
    setStatus({ kind: 'idle' })
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...values, elapsedMs: Date.now() - startedAt.current }),
      })
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
        reference?: string
        fieldErrors?: Record<string, string>
      }
      if (res.ok && body.ok) {
        track('submit_inquiry_success', { service: values.service, type: values.inquiryType })
        setStatus({ kind: 'success', reference: body.reference })
        return
      }
      if (body.fieldErrors) {
        for (const [field, message] of Object.entries(body.fieldErrors)) {
          setError(field as keyof InquiryInput, { message }, { shouldFocus: true })
        }
      }
      track('submit_inquiry_error', { status: res.status })
      setStatus({ kind: 'error', message: body.error ?? 'Something went wrong. Please try again.' })
    } catch {
      track('submit_inquiry_error', { status: 0 })
      setStatus({ kind: 'error', message: 'We could not reach the server. Please check your connection and try again.' })
    }
  }

  if (status.kind === 'success') {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="rounded-2xl border border-line bg-elevated p-8 outline-none">
        <span className="grid size-12 place-items-center rounded-full bg-accent-soft text-success">
          <Icon name="check" className="size-6" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold text-fg">Thank you, we’ve received your inquiry.</h2>
        <p className="mt-3 text-fg-2">
          We’ll review your requirements and reply by email with next steps.
          {status.reference ? (
            <>
              {' '}
              Your reference is <span className="font-mono text-fg">{status.reference}</span>.
            </>
          ) : null}
        </p>
        <Link href="/" className={buttonClass('secondary', 'mt-6')}>
          Back to home
        </Link>
      </div>
    )
  }

  const err = (name: keyof InquiryInput) => (errors[name]?.message as string | undefined) ?? undefined
  const described = (name: string, hint?: boolean) =>
    [errors[name as keyof InquiryInput] ? `${name}-error` : null, hint ? `${name}-hint` : null].filter(Boolean).join(' ') || undefined

  return (
    <form onSubmit={handleSubmit(onSubmit)} onFocus={onFirstFocus} noValidate className="space-y-6" aria-describedby="form-required-note">
      <p id="form-required-note" className="text-sm text-muted">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required. Please don’t include passwords, personal data about others or
        confidential business information.
      </p>

      {status.kind === 'error' ? (
        <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-xl border border-danger bg-elevated p-4 text-sm text-fg outline-none">
          <p className="font-semibold text-danger">Your inquiry was not sent.</p>
          <p className="mt-1 text-fg-2">
            {status.message}
            {site.contactEmail ? (
              <>
                {' '}
                You can also email{' '}
                <a className="font-semibold text-accent underline" href={`mailto:${site.contactEmail}`}>
                  {site.contactEmail}
                </a>
                .
              </>
            ) : null}
          </p>
        </div>
      ) : null}

      <fieldset>
        <legend className="text-sm font-semibold text-fg">What would you like to do?</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {(
            [
              ['project', 'Discuss a project'],
              ['assessment', 'Request a technical assessment'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-line bg-elevated px-4 text-sm text-fg has-[:checked]:border-accent has-[:checked]:bg-accent-soft">
              <input type="radio" value={value} {...register('inquiryType')} className="accent-[var(--accent)]" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="text-sm font-semibold text-fg">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input id="fullName" autoComplete="name" className={inputClass} aria-invalid={!!errors.fullName} aria-describedby={described('fullName')} {...register('fullName')} />
          <FieldError id="fullName-error" message={err('fullName')} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-fg">
            Business email <span aria-hidden="true">*</span>
          </label>
          <input id="email" type="email" autoComplete="email" inputMode="email" className={inputClass} aria-invalid={!!errors.email} aria-describedby={described('email')} {...register('email')} />
          <FieldError id="email-error" message={err('email')} />
        </div>
        <div>
          <label htmlFor="company" className="text-sm font-semibold text-fg">
            Company <span aria-hidden="true">*</span>
          </label>
          <input id="company" autoComplete="organization" className={inputClass} aria-invalid={!!errors.company} aria-describedby={described('company')} {...register('company')} />
          <FieldError id="company-error" message={err('company')} />
        </div>
        <div>
          <label htmlFor="service" className="text-sm font-semibold text-fg">
            Service of interest <span aria-hidden="true">*</span>
          </label>
          <select id="service" className={inputClass} aria-invalid={!!errors.service} aria-describedby={described('service')} {...register('service')}>
            <option value="" disabled>
              Select a service
            </option>
            {serviceInterestOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError id="service-error" message={err('service')} />
        </div>
      </div>

      <div>
        <label htmlFor="requirements" className="text-sm font-semibold text-fg">
          Your requirements <span aria-hidden="true">*</span>
        </label>
        <p id="requirements-hint" className="mt-1 text-sm text-muted">
          What are you trying to achieve, and which systems are involved today?
        </p>
        <textarea id="requirements" rows={6} className={inputClass} aria-invalid={!!errors.requirements} aria-describedby={described('requirements', true)} {...register('requirements')} />
        <FieldError id="requirements-error" message={err('requirements')} />
      </div>

      <div className="sm:max-w-xs">
        <label htmlFor="timeline" className="text-sm font-semibold text-fg">
          Timeline <span className="font-normal text-muted">(optional)</span>
        </label>
        <select id="timeline" className={inputClass} {...register('timeline')}>
          <option value="">Not sure</option>
          {timelineOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Honeypot: invisible to people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-fg-2">
          <input
            type="checkbox"
            className="mt-1 size-4 accent-[var(--accent)]"
            aria-invalid={!!errors.privacyAccepted}
            aria-describedby={described('privacyAccepted')}
            {...register('privacyAccepted')}
          />
          <span>
            I have read the{' '}
            <Link href="/privacy" className="font-semibold text-accent underline-offset-2 hover:underline">
              privacy notice
            </Link>{' '}
            and agree to be contacted about this inquiry. <span aria-hidden="true">*</span>
          </span>
        </label>
        <FieldError id="privacyAccepted-error" message={err('privacyAccepted')} />
      </div>

      <button type="submit" disabled={isSubmitting} className={cx(buttonClass('primary'), 'w-full sm:w-auto')}>
        {isSubmitting ? 'Sending…' : 'Send inquiry'}
        {!isSubmitting ? <Icon name="arrow-right" className="size-4" /> : null}
      </button>
    </form>
  )
}
