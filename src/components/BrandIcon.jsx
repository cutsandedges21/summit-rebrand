/**
 * The line icons a brand board can use by name. All drawn on one 32px grid at
 * one stroke weight, so any five of them read as a set. An `icon` that starts
 * with "/" is treated as the path of the brand's own SVG instead.
 */
const PATHS = {
  laser: 'M20 4l8 8-6 6-8-8zM14 10l-3 3 8 8 3-3M10 22l-5 5M5 19v2M13 27h-2M4 27l1 0',
  drop: 'M16 4c5 6 9 10.500 9 15.500a9 9 0 0 1-18 0C7 14.500 11 10 16 4zM12 20a4 4 0 0 0 4 4',
  face: 'M8 14a8 8 0 0 1 16 0v3c0 6-4 11-8 11s-8-5-8-11zM12.500 16h1.500M18 16h1.500M13.500 22c1.500 1.200 3.500 1.200 5 0M8 13c4 0 8-2 9-6 1 3 3 5 7 6',
  snowflake:
    'M16 4v24M5.600 10l20.800 12M26.400 10L5.600 22M13 6l3 3 3-3M13 26l3-3 3 3M5.800 14l4-1-1-4M26.200 18l-4 1 1 4M26.200 14l-4-1 1-4M5.800 18l4 1-1 4',
  calendar: 'M5 8h22v19H5zM5 14h22M11 4v6M21 4v6M12 20.500l3 3 5-5',
  leaf: 'M6 26C4 14 12 6 27 5c0 15-8 23-19 20M6 28c2-7 7-12 13-15',
  sun: 'M16 10a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM16 3v3M16 26v3M3 16h3M26 16h3M7 7l2 2M23 23l2 2M25 7l-2 2M9 23l-2 2',
  moon: 'M26 19A11 11 0 1 1 13 6a9 9 0 0 0 13 13z',
  shield: 'M16 4l10 4v8c0 6-4 10-10 12C10 26 6 22 6 16V8zM11.500 16l3 3 6-6',
  sparkle: 'M15 6c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9zM25 22v6M22 25h6',
}

export default function BrandIcon({ icon, color }) {
  if (icon.startsWith('/')) return <img src={icon} alt="" className="h-10 w-10" />

  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="h-10 w-10"
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[icon] ?? PATHS.sparkle} />
    </svg>
  )
}
