import { motion } from 'framer-motion'
import { Clock3, FileSpreadsheet, Mail, MessageCircleOff, ShoppingBag, UserMinus } from 'lucide-react'
import { createElement } from 'react'
import { problems } from '../data/content'
import { useEarlyAccess } from '../hooks/useEarlyAccess'
import { useSpotlight } from '../hooks/useSpotlight'
import { Reveal } from './ui/Reveal'
import { SectionCTA } from './ui/SectionCTA'
import { Accent, SectionHeading } from './ui/SectionHeading'
import { WhatsAppIcon } from './ui/SocialIcons'

export function ProblemSection() {
  const { open } = useEarlyAccess()
  const onMove = useSpotlight()

  return (
    <section id="problem" className="section-light relative py-24 sm:py-32" aria-labelledby="problem-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            tone="light"
            eyebrow="Why ReachLoop exists"
            title={
              <span id="problem-title">
                Great Businesses Lose Customers for <Accent tone="light">Simple Reasons.</Accent>
              </span>
            }
            description="Every missed follow-up is a lost sale."
          />
          <SectionCTA label="Stop Losing Customers" onClick={() => open({ kind: 'start' })} variant="dark" className="mt-9" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {problems.map((p, i) => (
            <Reveal key={p.no} delay={i * 0.08} className={i % 2 === 1 ? 'sm:translate-y-10' : ''}>
              <motion.article
                onMouseMove={onMove}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="spotlight group surface-light h-full overflow-hidden rounded-3xl p-6 transition-shadow duration-300 hover:shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)]"
              >
                <span className="font-serif text-5xl leading-none text-slate-300 italic transition-colors duration-300 group-hover:text-emerald-500">
                  {p.no}
                </span>
                <div className="mt-6 h-[118px]">{createElement(vignettes[i])}</div>
                <h3 className="mt-6 text-xl font-bold tracking-[-0.02em] text-ink">{p.title}</h3>
                <p className="mt-1.5 leading-relaxed text-slate-600">{p.body}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function MissedVignette() {
  return (
    <div className="relative h-full rounded-2xl bg-ink p-3 text-white ring-1 ring-ink/10">
      <div className="max-w-[80%] rounded-xl rounded-tl-sm bg-white/[0.07] px-3 py-2 text-[0.72rem] leading-snug">
        Do you have this in red? I’d like to order for Saturday 🙏
      </div>
      <div className="mt-2 flex items-center gap-2 text-[0.66rem] text-muted">
        <Clock3 className="h-3.5 w-3.5 text-amber" />
        Seen · no reply for 3 days
      </div>
      <MessageCircleOff className="absolute right-3 bottom-3 h-6 w-6 text-rose/70 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
    </div>
  )
}

function ScatteredVignette() {
  const chips = [
    { icon: <WhatsAppIcon className="h-3.5 w-3.5" />, label: 'WhatsApp', cls: 'left-1 top-2 rotate-[-6deg]' },
    { icon: <Mail className="h-3.5 w-3.5" />, label: 'Email', cls: 'right-3 top-5 rotate-[5deg]' },
    { icon: <FileSpreadsheet className="h-3.5 w-3.5" />, label: 'Sheet_v3_final.xlsx', cls: 'left-8 bottom-3 rotate-[3deg]' },
    { icon: <span className="text-[0.7rem]">📒</span>, label: 'Notebook', cls: 'right-1 bottom-6 rotate-[-4deg]' },
  ]
  return (
    <div className="relative h-full rounded-2xl bg-ink text-white ring-1 ring-ink/10">
      {chips.map((c) => (
        <span
          key={c.label}
          className={`absolute flex items-center gap-1.5 rounded-lg border border-white/10 bg-navy-3 px-2.5 py-1.5 text-[0.68rem] text-white/80 shadow-lg transition-transform duration-500 group-hover:rotate-0 ${c.cls}`}
        >
          {c.icon}
          {c.label}
        </span>
      ))}
    </div>
  )
}

function InconsistentVignette() {
  const bars = [70, 15, 0, 85, 10, 0, 0, 40, 0, 65, 5, 0]
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl bg-ink p-3 text-white ring-1 ring-ink/10">
      <div className="flex items-center justify-between text-[0.66rem] text-muted">
        <span>Messages to customers</span>
        <span className="font-mono">12 weeks</span>
      </div>
      <div className="flex h-16 items-end gap-1.5">
        {bars.map((h, i) => (
          <span
            key={i}
            className={`flex-1 rounded-sm transition-all duration-500 ${h === 0 ? 'bg-white/[0.06]' : 'bg-amber/60 group-hover:bg-amber/80'}`}
            style={{ height: `${Math.max(h, 6)}%` }}
          />
        ))}
      </div>
    </div>
  )
}

function RepeatVignette() {
  return (
    <div className="flex h-full items-center gap-3 rounded-2xl bg-ink p-3 text-white ring-1 ring-ink/10">
      <div className="flex flex-col items-center gap-1.5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint/15 text-mint">
          <ShoppingBag className="h-5 w-5" />
        </span>
        <span className="text-[0.6rem] text-muted">First order</span>
      </div>
      <div className="relative h-px flex-1 bg-white/15">
        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 font-mono text-[0.58rem] whitespace-nowrap text-muted">
          90 days of silence
        </span>
      </div>
      <div className="flex flex-col items-center gap-1.5 opacity-60 transition-opacity duration-500 group-hover:opacity-30">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-white/20 text-muted">
          <UserMinus className="h-5 w-5" />
        </span>
        <span className="text-[0.6rem] text-muted">Gone</span>
      </div>
    </div>
  )
}

const vignettes = [MissedVignette, ScatteredVignette, InconsistentVignette, RepeatVignette]
