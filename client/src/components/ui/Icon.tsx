import type { SVGProps } from 'react'

// Small inline icon set (stroke icons, 24x24) to avoid an icon library dependency.
const paths = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  phone:
    'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  arrow: 'M19 12H5m6-6-6 6 6 6',
  chef: 'M6 14a4 4 0 1 1 2-7.5 4 4 0 0 1 8 0A4 4 0 1 1 18 14v6H6v-6ZM6 17h12',
  leaf: 'M5 21c0-9 6-15 15-16-1 9-7 15-15 16Zm0 0 8-8',
  home: 'M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9Z',
  sparkle: 'M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6',
  clock: 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  pin: 'M12 21s-7-6-7-11a7 7 0 1 1 14 0c0 5-7 11-7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  mail: 'M4 6h16v12H4V6Zm0 0 8 7 8-7',
  quote: 'M10 11H6a2 2 0 0 1 0-4h2a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4m14-8h-4a2 2 0 0 1 0-4h2a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4',
} as const

export type IconName = keyof typeof paths

export default function Icon({ name, className = 'h-5 w-5', ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d={paths[name]} />
    </svg>
  )
}
