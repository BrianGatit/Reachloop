import { solidHue } from './hues'

interface AvatarProps {
  initials: string
  hue?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  xs: 'h-6 w-6 text-[0.58rem]',
  sm: 'h-8 w-8 text-[0.68rem]',
  md: 'h-10 w-10 text-xs',
  lg: 'h-12 w-12 text-sm',
}

export function Avatar({ initials, hue = 'from-emerald-300 to-teal-500', size = 'sm', className = '' }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-ink ${solidHue[hue] ?? 'bg-emerald-300'} ${sizes[size]} ${className}`}
    >
      {initials}
    </span>
  )
}
