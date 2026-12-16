import Link from 'next/link'
import { site } from '@/config/site'

/** Neutral placeholder mark until the logo is approved. */
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-md font-display text-base font-bold text-fg" aria-label={`${site.name} home`}>
      <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-fg text-bg">
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
          <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4z" />
          <path d="M13 13h7v7h-7z" opacity=".45" />
        </svg>
      </span>
      <span>{site.name}</span>
    </Link>
  )
}
