import { ArrowRight, Check, X } from 'lucide-react'
import { comparisons } from '../data/content'
import { useEarlyAccess } from '../hooks/useEarlyAccess'
import { LogoMark } from './ui/Logo'
import { Reveal } from './ui/Reveal'
import { SectionCTA } from './ui/SectionCTA'
import { Accent, SectionHeading } from './ui/SectionHeading'

export function WhyReachLoop() {
  const { open } = useEarlyAccess()

  return (
    <section id="about" className="relative py-24 sm:py-32" aria-labelledby="why-title">
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Why ReachLoop"
          title={
            <span id="why-title">
              Stop Managing Contacts. Start Growing <Accent>Relationships.</Accent>
            </span>
          }
        />

        <Reveal delay={0.1} className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white shadow-[0_40px_90px_-40px_rgba(0,0,0,0.7)]">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_56px_1fr]">
              <div className="border-b border-ink/[0.07] px-6 py-5 text-sm font-semibold text-slate-500">The manual way</div>
              <div className="hidden border-b border-ink/[0.07] md:block" />
              <div className="flex items-center gap-3 border-b border-white/[0.06] bg-navy-3 px-6 py-5 text-sm font-semibold text-white">
                <LogoMark className="h-7 w-7" /> With ReachLoop
              </div>

              {comparisons.map((row) => (
                <div key={row.reach} className="group contents">
                  <div className="flex items-start gap-3 px-6 pt-5 pb-2 text-slate-500 md:border-b md:border-ink/[0.06] md:py-5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{row.manual}</span>
                  </div>
                  <div className="hidden items-center justify-center border-b border-ink/[0.06] md:flex">
                    <ArrowRight className="h-4 w-4 text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-mint-deep" />
                  </div>
                  <div className="flex items-start gap-3 border-b border-white/[0.06] bg-navy-3 px-6 pt-2 pb-5 font-medium text-white transition-colors md:py-5 md:group-hover:bg-[#22304b]">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-mint">
                      <Check className="h-2.5 w-2.5 text-ink" strokeWidth={3.5} />
                    </span>
                    <span>{row.reach}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <SectionCTA label="Switch to ReachLoop" onClick={() => open({ kind: 'start' })} align="center" className="mt-12" />
      </div>
    </section>
  )
}
