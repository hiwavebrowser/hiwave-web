'use client'

export function HiWaveMark({
  className = 'w-8 h-8',
  decorative = true,
}: {
  className?: string
  decorative?: boolean
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'HiWave Logo'}
    >
      <defs>
        <linearGradient id="hiwave-crest" x1="4" y1="6" x2="44" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="45%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="hiwave-swell" x1="6" y1="24" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>
      <path
        d="M6 31C8.5 17 17.5 8 28.5 8C34.8 8 39.2 11.2 40.5 15.8C36.8 14.2 32.8 14.8 29.8 17.4C26.5 20.2 26.2 24.4 28.6 27.2C23.2 26.2 19.6 22.2 20.4 16.6C15.5 19.2 12.2 24.6 11.8 31.8C18.2 36.2 28.6 37.8 42 32.4C37.2 39.4 27.6 42.5 18.2 40.2C11.4 38.6 7.4 35.2 6 31Z"
        fill="url(#hiwave-crest)"
      />
      <path
        d="M8 36.5C15.4 40.8 26.8 41.2 39.5 35.6C35.2 41.6 25.8 44.5 16.4 42.2C12 41.1 9.4 39 8 36.5Z"
        fill="url(#hiwave-swell)"
        opacity="0.85"
      />
    </svg>
  )
}
