interface LogoProps {
  className?: string
  tone?: 'dark' | 'light'
}

/** ReachLoop wordmark (text only). */
export function Logo({ className = '', tone = 'dark' }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center font-display text-[1.25rem] font-bold tracking-[-0.02em] transition-colors ${
        tone === 'light' ? 'text-ink' : 'text-white'
      } ${className}`}
    >
      Reach<span className={tone === 'light' ? 'text-emerald-600' : 'text-mint'}>Loop</span>
    </span>
  )
}
