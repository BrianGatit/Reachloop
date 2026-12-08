import { motion, useInView } from 'framer-motion'
import { Inbox, LineChart, ScanSearch, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { steps } from '../data/content'
import { SectionCTA } from './ui/SectionCTA'
import { Accent, SectionHeading } from './ui/SectionHeading'

const icons = [Inbox, ScanSearch, Sparkles, LineChart]
const ease = [0.22, 1, 0.36, 1] as const

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })

  return (
    <section id="how-it-works" className="section-light relative py-24 sm:py-32" aria-labelledby="how-title">
      <div className="container-x">
        <SectionHeading
          align="center"
          tone="light"
          eyebrow="How it works"
          title={
            <span id="how-title">
              From First Contact to <Accent tone="light">Lasting</Accent> Customers.
            </span>
          }
        />

        <div ref={ref} className="relative mt-16 sm:mt-20">
          <div className="absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-slate-200 lg:block" aria-hidden="true">
            <motion.div
              className="absolute inset-y-0 left-0 bg-mint"
              initial={{ width: 0 }}
              animate={inView ? { width: '100%' } : {}}
              transition={{ duration: 2.2, ease }}
            />
          </div>
          <div className="absolute top-2 bottom-2 left-7 w-px bg-slate-200 lg:hidden" aria-hidden="true">
            <motion.div
              className="absolute inset-x-0 top-0 bg-mint"
              initial={{ height: 0 }}
              animate={inView ? { height: '100%' } : {}}
              transition={{ duration: 2.2, ease }}
            />
          </div>

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {steps.map((s, i) => {
              const Icon = icons[i]
              return (
                <motion.li
                  key={s.no}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.45, ease }}
                  className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center"
                >
                  <motion.span
                    initial={{ scale: 0.6 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.3 + i * 0.45 }}
                    className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-mint shadow-[0_0_0_8px_#ffffff,0_14px_30px_-10px_rgba(15,23,42,0.45)]"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.span>
                  <div className="lg:mt-6">
                    <p className="font-display text-[0.72rem] font-semibold tracking-[0.14em] text-emerald-600">STEP {s.no}</p>
                    <h3 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-ink">{s.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-slate-600">{s.body}</p>
                    <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left text-[0.78rem] font-medium text-slate-700">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      {s.artifact}
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>

        <SectionCTA label="See It in Action" href="#platform" align="center" variant="dark" className="mt-14" />
      </div>
    </section>
  )
}
