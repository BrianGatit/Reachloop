import { motion } from 'framer-motion'
import { ArrowRight, CalendarClock, Globe, HeartHandshake, Magnet, Megaphone, RefreshCw, Send, Sparkles, Target } from 'lucide-react'
import type { ReactNode } from 'react'
import { useEarlyAccess } from '../hooks/useEarlyAccess'
import { useSpotlight } from '../hooks/useSpotlight'
import { Avatar } from './ui/Avatar'
import { Reveal } from './ui/Reveal'
import { SectionCTA } from './ui/SectionCTA'
import { Accent, SectionHeading } from './ui/SectionHeading'
import { InstagramIcon, WhatsAppIcon } from './ui/SocialIcons'

const loop = [
  { key: 'FIND', icon: Magnet },
  { key: 'CONVERT', icon: Target },
  { key: 'ENGAGE', icon: Megaphone },
  { key: 'RETAIN', icon: HeartHandshake },
]

export function SolutionSection() {
  const { open } = useEarlyAccess()

  return (
    <section id="solutions" className="relative py-24 sm:py-32" aria-labelledby="solutions-title">
      <div className="container-x relative">
        <SectionHeading
          align="center"
          eyebrow="Introducing ReachLoop"
          title={
            <span id="solutions-title">
              One Platform. <Accent>Every</Accent> Customer Connection.
            </span>
          }
        />

        <Reveal delay={0.15} className="mt-10 flex justify-center">
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] p-1.5">
            {loop.map(({ key, icon: Icon }, i) => (
              <div key={key} className="flex items-center gap-2">
                <span className="flex items-center gap-2 rounded-full bg-navy-3/80 px-3.5 py-2 font-mono text-[0.68rem] font-medium tracking-[0.14em] text-white/90">
                  <Icon className="h-3.5 w-3.5 text-mint" />
                  {key}
                </span>
                {i < loop.length - 1 ? (
                  <ArrowRight className="h-3.5 w-3.5 text-muted/60" />
                ) : (
                  <RefreshCw className="mr-2 h-3.5 w-3.5 text-mint" />
                )}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          <FeatureCard className="lg:col-span-7" tag="FIND" label="Capture every lead" icon={<Magnet className="h-4 w-4" />} visual={<FindVisual />} />
          <FeatureCard className="lg:col-span-5" tag="CONVERT" label="Follow up on time" icon={<Target className="h-4 w-4" />} visual={<ConvertVisual />} accent />
          <FeatureCard className="lg:col-span-5" tag="ENGAGE" label="Stay in touch" icon={<Megaphone className="h-4 w-4" />} visual={<EngageVisual />} />
          <FeatureCard className="lg:col-span-7" tag="RETAIN" label="Bring customers back" icon={<HeartHandshake className="h-4 w-4" />} visual={<RetainVisual />} />
        </div>

        <SectionCTA label="Start Growing" onClick={() => open({ kind: 'start' })} align="center" className="mt-12" />
      </div>
    </section>
  )
}

function FeatureCard({
  tag,
  label,
  icon,
  visual,
  className = '',
  accent = false,
}: {
  tag: string
  label: string
  icon: ReactNode
  visual: ReactNode
  className?: string
  accent?: boolean
}) {
  const onMove = useSpotlight()
  return (
    <Reveal className={className}>
      <motion.article
        onMouseMove={onMove}
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className={`spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7 ${
          accent ? 'ring-gradient bg-navy-2' : 'surface'
        }`}
      >
        <div className="flex items-center gap-3">
          <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${accent ? 'bg-mint text-white' : 'bg-white/[0.06] text-mint'}`}>
            {icon}
          </span>
          <div>
            <p className="font-mono text-[0.66rem] font-semibold tracking-[0.2em] text-mint">{tag}</p>
            <h3 className="text-lg font-semibold tracking-[-0.02em]">{label}</h3>
          </div>
        </div>
        <div className="mt-6 flex-1">{visual}</div>
      </motion.article>
    </Reveal>
  )
}

function FindVisual() {
  const sources = [
    { icon: <WhatsAppIcon className="h-3.5 w-3.5" />, label: 'WhatsApp' },
    { icon: <InstagramIcon className="h-3.5 w-3.5" />, label: 'Instagram' },
    { icon: <Globe className="h-3.5 w-3.5" />, label: 'Inquiry form' },
  ]
  return (
    <div className="grid h-full gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
      <div className="space-y-2">
        {sources.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-ink/50 px-3 py-2 text-[0.75rem] text-white/80"
          >
            <span className="text-mint">{s.icon}</span>
            {s.label}
            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-mint/70" />
          </motion.div>
        ))}
      </div>
      <div className="hidden flex-col items-center gap-1 sm:flex" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <ArrowRight key={i} className="h-3.5 w-3.5 text-mint/50 transition-transform duration-500 group-hover:translate-x-1" />
        ))}
      </div>
      <div className="rounded-2xl border border-mint/20 bg-mint/[0.05] p-3.5">
        <p className="font-mono text-[0.6rem] tracking-[0.16em] text-mint uppercase">New lead</p>
        <div className="mt-2 flex items-center gap-2.5">
          <Avatar initials="FH" hue="from-rose-200 to-pink-400" />
          <div className="min-w-0">
            <p className="truncate text-[0.8rem] font-semibold">Fatuma Hassan</p>
            <p className="truncate text-[0.68rem] text-muted">Abaya · size L</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function ConvertVisual() {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2 rounded-xl bg-ink/50 p-2.5 ring-1 ring-white/[0.06]">
        <CalendarClock className="h-4 w-4 shrink-0 text-amber" />
        <p className="min-w-0 flex-1 truncate text-[0.75rem] font-medium">Follow up with Kevin O.</p>
        <span className="rounded-full bg-amber/10 px-2 py-0.5 text-[0.6rem] text-amber">Due today</span>
      </div>
      <div className="rounded-xl border border-mint/25 bg-ink/60 p-3">
        <p className="flex items-center gap-1.5 text-[0.64rem] font-medium text-mint">
          <Sparkles className="h-3 w-3" /> Suggested message
        </p>
        <p className="mt-1.5 text-[0.75rem] leading-relaxed text-white/85">“Hi Kevin! The sneakers in size 43 are back. Keep a pair for you?”</p>
        <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-mint px-2.5 py-1 text-[0.64rem] font-medium text-white">
          <Send className="h-3 w-3" /> Approve
        </span>
      </div>
    </div>
  )
}

function EngageVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-ink/50">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-3.5 py-2.5">
        <p className="text-[0.72rem] font-medium">Festive Collection · Email</p>
        <span className="rounded-full bg-sky/10 px-2 py-0.5 text-[0.6rem] text-sky">Scheduled</span>
      </div>
      <div className="flex gap-3 p-3.5">
        <div className="fabric-kitenge h-16 w-14 shrink-0 rounded-lg" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <p className="text-[0.74rem] font-semibold">New arrivals just landed ✨</p>
          <div className="h-1.5 w-full rounded bg-white/10" />
          <div className="h-1.5 w-4/5 rounded bg-white/10" />
          <div className="mt-2 inline-block rounded-md bg-mint/90 px-2 py-0.5 text-[0.6rem] font-medium text-ink">Shop now</div>
        </div>
      </div>
    </div>
  )
}

function RetainVisual() {
  const people = [
    { ini: 'NK', name: 'Njeri K.', last: '64 days ago', hue: 'from-violet-200 to-purple-400' },
    { ini: 'LM', name: 'Lucy M.', last: '71 days ago', hue: 'from-amber-200 to-orange-400' },
    { ini: 'JW', name: 'Joy W.', last: '88 days ago', hue: 'from-sky-200 to-indigo-400' },
  ]
  return (
    <div className="grid gap-3 sm:grid-cols-[1.2fr_1fr]">
      <div className="space-y-1.5 rounded-2xl border border-white/[0.07] bg-ink/50 p-3">
        <p className="mb-1 text-[0.66rem] text-muted">Haven’t returned</p>
        {people.map((p) => (
          <div key={p.ini} className="flex items-center gap-2.5 px-1 py-1">
            <Avatar initials={p.ini} hue={p.hue} size="xs" />
            <span className="text-[0.74rem] font-medium">{p.name}</span>
            <span className="ml-auto text-[0.64rem] text-muted">{p.last}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col justify-between rounded-2xl bg-mint/10 p-3.5 ring-1 ring-mint/25">
        <p className="text-[0.8rem] leading-snug font-medium">“We miss you, Njeri! New kitenge just arrived.”</p>
        <p className="mt-3 flex items-center gap-1.5 text-[0.66rem] text-mint-soft">
          <RefreshCw className="h-3 w-3 transition-transform duration-700 group-hover:rotate-180" /> Win-back after 60 days
        </p>
      </div>
    </div>
  )
}
