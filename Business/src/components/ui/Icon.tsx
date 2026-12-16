import type { SVGProps } from 'react'
import type { IconName } from '@/content/services'

type UiIcon =
  | IconName
  | 'arrow-right'
  | 'external'
  | 'chevron-down'
  | 'menu'
  | 'close'
  | 'sun'
  | 'moon'
  | 'monitor'
  | 'check'
  | 'shield'
  | 'spark'
  | 'mail'
  | 'calendar'
  | 'linkedin'

/** Consistent 24px stroke icon set (plan: "use consistent icons"). Decorative by default. */
const paths: Record<UiIcon, string> = {
  crm: 'M4 5h16v10H4z M8 19h8 M12 15v4 M7 9h4 M7 12h7',
  platform: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M16.5 13v7 M13 16.5h7',
  ai: 'M12 3v3 M12 18v3 M3 12h3 M18 12h3 M7 7h10v10H7z M10 10h4v4h-4z',
  replit: 'M6 4h6v5H6z M12 9h6v6h-6z M6 15h6v5H6z',
  cloud: 'M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 10.5 3.75 3.75 0 0 0 7 18z',
  support: 'M4 13a8 8 0 0 1 16 0 M4 13v4h3v-5H4 M20 13v4h-3v-5h3 M17 17c0 2-2 3-5 3',
  apps: 'M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h4',
  flow: 'M5 6h4v4H5z M15 14h4v4h-4z M9 8h3a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2',
  chart: 'M4 20h16 M7 16v-5 M12 16V7 M17 16v-8',
  portal: 'M3 5h18v14H3z M3 9h18 M7 13h4 M7 16h7',
  data: 'M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3z M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6 M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3',
  agent: 'M8 9h8v8H8z M12 5v4 M10 13h.01 M14 13h.01 M5 12v3 M19 12v3',
  'arrow-right': 'M5 12h14 M13 6l6 6-6 6',
  external: 'M14 4h6v6 M20 4l-9 9 M18 14v5H5V6h5',
  'chevron-down': 'M6 9l6 6 6-6',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  close: 'M6 6l12 12 M18 6L6 18',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',
  monitor: 'M3 5h18v11H3z M8 20h8 M12 16v4',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  shield: 'M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z M9 12l2 2 4-4',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z',
  mail: 'M3 6h18v12H3z M3 7l9 6 9-6',
  calendar: 'M4 6h16v14H4z M4 10h16 M8 3v4 M16 3v4',
  linkedin: 'M5 9h3v10H5z M6.5 4.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z M11 9h3v1.5c.6-1 1.8-1.7 3.2-1.7 2.3 0 3.8 1.4 3.8 4.3V19h-3v-5.4c0-1.4-.6-2.2-1.8-2.2-1.3 0-2.2.9-2.2 2.4V19h-3z',
}

export type IconProps = SVGProps<SVGSVGElement> & { name: UiIcon; title?: string }

export function Icon({ name, title, className = 'size-5', ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <path d={paths[name]} />
    </svg>
  )
}
