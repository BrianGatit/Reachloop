import type { MouseEventHandler, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'dark' | 'light'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: ReactNode
  variant?: Variant
  size?: Size
  href?: string
  onClick?: MouseEventHandler<HTMLElement>
  className?: string
  type?: 'button' | 'submit'
  ariaLabel?: string
}

const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] whitespace-nowrap transition-[transform,background-color,box-shadow,color,border-color] duration-300 ease-out active:scale-[0.98]'

const variants: Record<Variant, string> = {
  primary:
    'bg-mint text-ink shadow-[0_0_0_1px_rgba(52,211,153,0.4),0_8px_30px_-8px_rgba(52,211,153,0.6)] hover:-translate-y-0.5 hover:bg-mint-soft hover:shadow-[0_0_0_1px_rgba(167,243,208,0.6),0_14px_40px_-8px_rgba(52,211,153,0.75)]',
  secondary:
    'border border-white/12 bg-white/[0.04] text-white backdrop-blur hover:-translate-y-0.5 hover:border-mint/40 hover:bg-white/[0.08]',
  ghost: 'text-muted hover:text-white',
  light:
    'border border-slate-200 bg-white text-ink shadow-[0_1px_2px_rgba(15,23,42,0.06)] hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_10px_24px_-12px_rgba(15,23,42,0.25)]',
  dark: 'bg-ink text-white shadow-[0_8px_24px_-10px_rgba(11,18,32,0.6)] hover:-translate-y-0.5 hover:bg-navy-3',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[0.95rem]',
  lg: 'h-13 px-7 text-base',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  type = 'button',
  ariaLabel,
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls} aria-label={ariaLabel}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={cls} aria-label={ariaLabel}>
      {children}
    </button>
  )
}
