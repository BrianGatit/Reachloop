import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import {
  Bot,
  CircleCheckBig,
  MessageSquareText,
  MessagesSquare,
  Pause,
  Play,
  Send,
  ShoppingBag,
  Sparkles,
  Tag,
  UserCheck,
  UserPlus,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { workflow } from '../data/content'
import type { WorkflowActor } from '../data/content'
import { useEarlyAccess } from '../hooks/useEarlyAccess'
import { Reveal } from './ui/Reveal'
import { SectionCTA } from './ui/SectionCTA'
import { Accent, SectionHeading } from './ui/SectionHeading'

const nodeIcons = [MessageSquareText, UserPlus, Tag, Sparkles, UserCheck, Send, MessagesSquare, ShoppingBag]

const actorLabel: Record<WorkflowActor, { label: string; cls: string; icon: typeof Bot }> = {
  customer: { label: 'Customer', cls: 'bg-sky/10 text-sky ring-sky/25', icon: MessagesSquare },
  system: { label: 'ReachLoop', cls: 'bg-white/[0.06] text-white/80 ring-white/10', icon: Bot },
  ai: { label: 'Smart suggestion', cls: 'bg-mint/10 text-mint ring-mint/30', icon: Sparkles },
  human: { label: 'You decide', cls: 'bg-amber/10 text-amber ring-amber/30', icon: UserCheck },
}

export function AutomationSection() {
  const { open } = useEarlyAccess()
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-100px' })

  useEffect(() => {
    if (!playing || reduce || !inView) return
    const t = window.setInterval(() => setActive((a) => (a + 1) % workflow.length), 2200)
    return () => window.clearInterval(t)
  }, [playing, reduce, inView])

  const step = workflow[active]
  const actor = actorLabel[step.actor]

  return (
    <section id="automation" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="automation-title">

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Smart automation"
            title={
              <span id="automation-title">
                Automate the Follow-Up. <Accent>Keep</Accent> the Control.
              </span>
            }
            description="ReachLoop drafts and reminds. You approve."
          />
          <SectionCTA label="Automate My Follow-Ups" onClick={() => open({ kind: 'start' })} className="mt-9" />
        </div>

        <Reveal delay={0.1}>
          <div ref={ref} className="surface relative rounded-3xl p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[0.62rem] tracking-[0.18em] text-mint uppercase">Inquiry → Purchase</p>
              <button
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause workflow animation' : 'Play workflow animation'}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-muted transition hover:border-mint/40 hover:text-white"
              >
                {playing && !reduce ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <ol className="relative">
                <span className="absolute top-5 bottom-5 left-[20px] w-px bg-white/10" aria-hidden="true">
                  <motion.span
                    className="absolute inset-x-0 top-0 bg-mint shadow-[0_0_10px_rgba(59,130,246,0.9)]"
                    animate={{ height: `${(active / (workflow.length - 1)) * 100}%` }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                </span>
                {workflow.map((w, i) => {
                  const Icon = nodeIcons[i]
                  const done = i < active
                  const isActive = i === active
                  const isHuman = w.actor === 'human'
                  return (
                    <li key={w.key}>
                      <button
                        onClick={() => {
                          setActive(i)
                          setPlaying(false)
                        }}
                        aria-current={isActive ? 'step' : undefined}
                        className={`relative flex w-full items-center gap-3 rounded-xl px-1 py-1.5 text-left transition ${
                          isActive ? 'bg-white/[0.04]' : 'hover:bg-white/[0.025]'
                        }`}
                      >
                        <span
                          className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isActive
                              ? isHuman
                                ? 'border-amber bg-amber text-white shadow-[0_0_20px_rgba(251,191,36,0.5)]'
                                : 'border-mint bg-mint text-white shadow-[0_0_20px_rgba(59,130,246,0.6)]'
                              : done
                                ? 'border-mint/50 bg-navy text-mint'
                                : 'border-white/15 bg-navy text-muted'
                          }`}
                        >
                          {done ? <CircleCheckBig className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                        </span>
                        <span className={`text-sm transition-colors ${isActive ? 'font-medium text-white' : done ? 'text-white/70' : 'text-muted'}`}>
                          {w.title}
                        </span>
                        {isHuman && <span className="ml-auto rounded-full bg-amber/10 px-2 py-0.5 text-[0.6rem] text-amber">You</span>}
                      </button>
                    </li>
                  )
                })}
              </ol>

              <div className="relative min-h-[220px] overflow-hidden rounded-2xl border border-white/[0.07] bg-ink/60 p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step.key}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="relative flex h-full flex-col"
                    aria-live="polite"
                  >
                    <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] font-medium ring-1 ring-inset ${actor.cls}`}>
                      <actor.icon className="h-3 w-3" />
                      {actor.label}
                    </span>
                    <p className="mt-4 font-mono text-[0.62rem] tracking-[0.16em] text-muted">
                      STEP {String(active + 1).padStart(2, '0')} / {String(workflow.length).padStart(2, '0')}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em]">{step.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-white/75">{step.detail}</p>
                    {step.actor === 'human' && (
                      <div className="mt-auto flex gap-2 pt-5">
                        <span className="rounded-full bg-mint px-3 py-1.5 text-xs font-medium text-white">Approve</span>
                        <span className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/80">Edit</span>
                      </div>
                    )}
                    {step.key === 'purchase' && (
                      <div className="mt-auto flex items-center justify-between rounded-xl bg-mint/10 px-3 py-2.5 text-sm text-mint ring-1 ring-mint/25">
                        <span>Wrap dress · M</span>
                        <span className="font-semibold">KSh 3,500</span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <p className="mt-4 text-[0.68rem] text-muted/80">Preview of the planned workflow. WhatsApp sending is in development.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
