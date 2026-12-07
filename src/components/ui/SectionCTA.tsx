import { ArrowRight } from 'lucide-react'
import { Button } from './Button'
import { Reveal } from './Reveal'

interface SectionCTAProps {
  label: string
  href?: string
  onClick?: () => void
  align?: 'left' | 'center'
  variant?: 'primary' | 'secondary' | 'dark'
  className?: string
}

/** The single call to action that closes each section. */
export function SectionCTA({ label, href, onClick, align = 'left', variant = 'primary', className = '' }: SectionCTAProps) {
  return (
    <Reveal delay={0.1} className={`${align === 'center' ? 'flex justify-center' : ''} ${className}`}>
      <Button href={href} onClick={onClick} variant={variant} size="lg">
        {label}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>
    </Reveal>
  )
}
