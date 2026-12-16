'use client'

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { useTheme } from '@/components/ThemeProvider'
import type { ThemePreference } from '@/lib/theme'
import { Icon } from '@/components/ui/Icon'
import { cx } from '@/components/ui/primitives'

const options: { value: ThemePreference; label: string; icon: 'sun' | 'moon' | 'monitor' }[] = [
  { value: 'light', label: 'Light', icon: 'sun' },
  { value: 'dark', label: 'Dark', icon: 'moon' },
  { value: 'system', label: 'System', icon: 'monitor' },
]

/** Header theme menu: sun/moon trigger, Light / Dark / System choices. */
export function ThemeToggle() {
  const { preference, setPreference } = useTheme()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const current = menuRef.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')
    current?.focus()
    const onPointer = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node) && !triggerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [open])

  const onMenuKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? [])
    const i = items.indexOf(document.activeElement as HTMLButtonElement)
    if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
      triggerRef.current?.focus()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      items[(i + 1) % items.length]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      items[(i - 1 + items.length) % items.length]?.focus()
    } else if (e.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Colour theme"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex size-10 items-center justify-center rounded-lg text-fg-2 hover:bg-surface hover:text-fg"
      >
        {/* Icon driven by the data-theme attribute so server and client markup match. */}
        <Icon name="sun" className="size-5 [[data-theme=dark]_&]:hidden" />
        <Icon name="moon" className="hidden size-5 [[data-theme=dark]_&]:block" />
      </button>
      {open ? (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label="Colour theme"
          onKeyDown={onMenuKey}
          className="absolute right-0 top-12 z-50 w-40 rounded-xl border border-line bg-elevated p-1.5 shadow-card"
        >
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="menuitemradio"
              aria-checked={preference === o.value}
              onClick={() => {
                setPreference(o.value)
                setOpen(false)
                triggerRef.current?.focus()
              }}
              className={cx(
                'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm',
                preference === o.value ? 'bg-accent-soft font-semibold text-accent' : 'text-fg-2 hover:bg-surface hover:text-fg',
              )}
            >
              <Icon name={o.icon} className="size-4" />
              {o.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/** Inline segmented control for the mobile drawer and footer. */
export function ThemeSegmented({ className }: { className?: string }) {
  const { preference, setPreference } = useTheme()
  return (
    <div role="radiogroup" aria-label="Colour theme" className={cx('inline-flex rounded-lg border border-line p-1', className)}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={preference === o.value}
          onClick={() => setPreference(o.value)}
          className={cx(
            'inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 text-sm',
            preference === o.value ? 'bg-accent-soft font-semibold text-accent' : 'text-fg-2 hover:text-fg',
          )}
        >
          <Icon name={o.icon} className="size-4" />
          {o.label}
        </button>
      ))}
    </div>
  )
}
