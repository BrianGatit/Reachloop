import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Tone = 'dark' | 'light'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: Tone
  className?: string
}

export function Eyebrow({ children, tone = 'dark' }: { children: ReactNode; tone?: Tone }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-display text-[0.68rem] font-bold tracking-[0.16em] uppercase ${
        tone === 'dark'
          ? 'border-mint/20 bg-mint/[0.06] text-mint-soft'
          : 'border-emerald-600/15 bg-white text-emerald-700 shadow-[0_1px_2px_rgba(15,23,42,0.04)]'
      }`}
    >
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tone === 'dark' ? 'bg-mint' : 'bg-emerald-500'}`} />
      {children}
    </span>
  )
}

/** Editorial serif accent used inside headlines. */
export function Accent({ children, tone = 'dark' }: { children: ReactNode; tone?: Tone }) {
  return (
    <span
      className={`font-serif text-[1.1em] font-normal italic tracking-[-0.005em] ${
        tone === 'dark' ? 'text-mint-soft' : 'text-emerald-600'
      }`}
    >
      {children}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <Reveal>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h2
          className={`mt-5 text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance ${
            tone === 'dark' ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p
            className={`mt-5 max-w-2xl text-[1.125rem] leading-[1.7] text-pretty ${center ? 'mx-auto' : ''} ${
              tone === 'dark' ? 'text-muted' : 'text-slate-600'
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
