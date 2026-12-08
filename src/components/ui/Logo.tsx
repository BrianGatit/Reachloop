import { useId } from 'react'

interface LogoProps {
  className?: string
  withWordmark?: boolean
  tone?: 'dark' | 'light'
}

/** ReachLoop mark: an open loop catching a lead (the dot). */
export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34D399" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill={`url(#${id})`} />
      <path d="M10.5 20.5a7 7 0 1 1 11 0" fill="none" stroke="#0B1220" strokeWidth="3" strokeLinecap="round" />
      <circle cx="16" cy="23.6" r="2.3" fill="#0B1220" />
    </svg>
  )
}

export function Logo({ className = '', withWordmark = true, tone = 'dark' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      {withWordmark && (
        <span className={`text-[1.15rem] font-semibold tracking-[-0.02em] transition-colors ${tone === 'light' ? 'text-ink' : 'text-white'}`}>
          Reach<span className={tone === 'light' ? 'text-emerald-600' : 'text-mint'}>Loop</span>
        </span>
      )}
    </span>
  )
}
