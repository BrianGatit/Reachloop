import { ArrowRight, MessageCircle } from 'lucide-react'
import { useEarlyAccess } from '../hooks/useEarlyAccess'
import { Button } from './ui/Button'
import { solidHue } from './ui/hues'
import { LogoMark } from './ui/Logo'
import { Reveal } from './ui/Reveal'
import { Accent } from './ui/SectionHeading'

const orbit = [
  { ini: 'WM', hue: 'from-emerald-300 to-teal-500', angle: 0 },
  { ini: 'AO', hue: 'from-amber-200 to-orange-400', angle: 72 },
  { ini: 'BK', hue: 'from-sky-200 to-indigo-400', angle: 144 },
  { ini: 'FH', hue: 'from-rose-200 to-pink-400', angle: 216 },
  { ini: 'NK', hue: 'from-violet-200 to-purple-400', angle: 288 },
]

export function FinalCTA() {
  const { open } = useEarlyAccess()

  return (
    <section className="relative py-20 sm:py-28" aria-labelledby="cta-title">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-navy-2 px-6 py-20 sm:rounded-[2.5rem] sm:px-12 sm:py-28">

          <div className="pointer-events-none absolute top-1/2 left-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 opacity-70 sm:h-[760px] sm:w-[760px]" aria-hidden="true">
            <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-mint/20" />
            <div className="absolute inset-[14%] animate-spin-slower rounded-full border border-white/[0.06]" />
            <div className="absolute inset-0 animate-spin-slow">
              {orbit.map((o) => {
                const rad = (o.angle * Math.PI) / 180
                return (
                  <span
                    key={o.ini}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${50 + 50 * Math.cos(rad)}%`, top: `${50 + 50 * Math.sin(rad)}%` }}
                  >
                    <span
                      className={`flex h-10 w-10 animate-spin-slow items-center justify-center rounded-full ${solidHue[o.hue]} text-[0.68rem] font-semibold text-ink shadow-[0_0_0_4px_rgba(11,18,32,0.9),0_0_24px_rgba(52,211,153,0.35)]`}
                      style={{ animationDirection: 'reverse' }}
                    >
                      {o.ini}
                    </span>
                  </span>
                )
              })}
            </div>
          </div>

          <div className="relative mx-auto max-w-3xl text-center">
            <Reveal>
              <LogoMark className="mx-auto h-14 w-14 drop-shadow-[0_0_30px_rgba(52,211,153,0.5)]" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="cta-title" className="mt-8 text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-balance">
                Every Opportunity Deserves a <Accent>Follow-Up.</Accent>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mx-auto mt-6 max-w-md text-lg text-muted">Start today. Your next customer is waiting.</p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button size="lg" onClick={() => open({ kind: 'start' })}>
                  Start Growing with ReachLoop
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button size="lg" variant="secondary" onClick={() => open({ kind: 'talk' })}>
                  <MessageCircle className="h-4 w-4 text-mint" />
                  Talk to Our Team
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
